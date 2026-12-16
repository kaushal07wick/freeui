import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { DeviceDesktopIcon, DownloadIcon, FileCodeIcon, ScreenFullIcon, ScreenNormalIcon, TerminalIcon, VersionsIcon } from "@primer/octicons-react";
import { CopyButton } from "./CopyButton";
import { InstallOptions } from "./InstallOptions";
import { references } from "../examples";
import { base, install, reactCatalog, repo, type ReactSlug } from "../site";
import { Demo } from "./Demo";
import type { FileSet, SourceFile } from "../examples/source";
import type { NativeEntry } from "../examples/native-catalog";

type Props = { shared: FileSet; examples: Record<string, FileSet> } & (
  { slug: ReactSlug; native?: undefined } | { slug: NativeEntry["slug"]; native: NativeEntry }
);
const views = ["Preview", "Code"] as const;

export function Playground({ slug, native, shared, examples }: Props) {
  const reference = native ? undefined : references[slug];
  const names = Object.keys(examples);
  const [choice, setChoice] = useState(names[0]);
  const [view, setView] = useState<typeof views[number]>("Preview");
  const [file, setFile] = useState(native ? "html" : "tsx");
  const [htmlFilename, setHtmlFilename] = useState("index.html");
  const [replay, setReplay] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [fullscreenAvailable, setFullscreenAvailable] = useState(false);
  const [fullscreenError, setFullscreenError] = useState("");
  const viewer = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const id = useId();
  const example = examples[choice];
  const files: FileSet = native ? shared : { ...shared, ...example };
  const selectedFile = file in files ? file : "html";
  const fileInfo = files[selectedFile];
  const [loaded, setLoaded] = useState<FileSet>({});
  const [sourceError, setSourceError] = useState("");
  const [retry, setRetry] = useState(0);
  const source = loaded[selectedFile] ?? fileInfo;
  const trigger = reference?.replayControl;
  const canReplay = trigger || native?.scripted;
  const fullScreen = slug === "shop-shutter" && (choice === "Halftone" || choice === "Oracle");
  const picker = native && "variantPicker" in native && native.variantPicker;
  const previewFile = picker ? htmlFilename : "index.html";
  const preview = native && base + "/lab/" + slug + "/" + previewFile;
  useEffect(() => {
    if (!picker || view !== "Code" || source.highlighted) return;
    const controller = new AbortController();
    setSourceError("");
    fetch(base + "/source/" + slug + "/" + fileInfo.name + ".json", { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error();
        return response.json() as Promise<SourceFile>;
      })
      .then(value => { if (!controller.signal.aborted) setLoaded(prev => ({ ...prev, [selectedFile]: value })); })
      .catch(() => { if (!controller.signal.aborted) setSourceError(fileInfo.name); });
    return () => controller.abort();
  }, [picker, view, slug, fileInfo.name, selectedFile, source.highlighted, retry]);
  const reactItem = reactCatalog.find(item => item.slug === slug);
  const componentName = native?.name ?? reactItem!.name;
  const sourceUrl = reactItem && "sourceDir" in reactItem ? repo + "/tree/main/" + reactItem.sourceDir : undefined;
  const prompt = native
    ? `Integrate the FreeUI ${componentName} component into my project. ${native.description} Preserve its styling, assets, and keyboard interactions. Use the standalone files at ${repo}/tree/main/apps/docs/public/lab/${slug}. Start with ${view === "Code" && source.name.endsWith(".html") ? source.name : previewFile} and its linked stylesheet and scripts.`
    : sourceUrl ? `Integrate FreeUI’s ${componentName} in my React project. Use ${slug}.tsx and ${slug}.css from ${sourceUrl} and retain their license notices.\n\n${example.usage.text}`
    : `Integrate FreeUI’s ${componentName} into my React project using the ${choice} example. Install the React package with:\n${install}\n\n${example.usage.text}`;

  async function copyComponent() {
    const { nativeCopy, reactCopy } = await import("../examples/copy-component");
    return native ? nativeCopy(slug, htmlFilename) : reactCopy(shared, example);
  }

  useEffect(() => {
    setFullscreenAvailable(document.fullscreenEnabled);
    const sync = () => setExpanded(document.fullscreenElement === viewer.current);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  async function toggleFullscreen() {
    setFullscreenError("");
    try {
      if (document.fullscreenElement === viewer.current) await document.exitFullscreen();
      else await viewer.current?.requestFullscreen();
    } catch {
      setFullscreenError("Fullscreen is unavailable in this browser.");
    }
  }

  useEffect(() => {
    if (!trigger || !replay) return;
    const control = stage.current?.querySelector<HTMLElement>(trigger);
    if (!control) return;
    // Lay out the fresh example before activating its native transition.
    control.getBoundingClientRect();
    control.click();
  }, [trigger, replay]);

  useEffect(() => {
    if (slug !== "stamps" || view !== "Preview") return;
    const frame = stage.current?.querySelector("iframe");
    if (!frame) return;
    const listeners = new AbortController();
    function openSource(event: MouseEvent) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>("a[data-source-file]");
      const filename = link?.dataset.sourceFile;
      if (!filename || !Object.hasOwn(shared, filename)) return;
      event.preventDefault();
      setFile(filename);
      setHtmlFilename(filename);
      setView("Code");
      document.getElementById(id + "Code")?.focus();
    }
    const bind = () => frame.contentDocument?.addEventListener("click", openSource, { signal: listeners.signal });
    frame.addEventListener("load", bind, { signal: listeners.signal });
    bind();
    return () => listeners.abort();
  }, [slug, view, shared, id]);

  function switchTab(event: KeyboardEvent<HTMLButtonElement>) {
    let next: typeof view;
    switch (event.key) {
      case "Home": next = "Preview"; break;
      case "End": next = "Code"; break;
      case "ArrowLeft": case "ArrowRight": next = view === "Preview" ? "Code" : "Preview"; break;
      default: return;
    }
    event.preventDefault();
    setView(next);
    document.getElementById(id + next)?.focus();
  }

  return <section ref={viewer} className="playground" aria-label="Component playground">
    <div className="viewer-toolbar">
      <div className="viewer-tabs" role="tablist" aria-label="Component view">
        {views.map(name => <button type="button" key={name} id={id + name} role="tab" aria-controls={id + name + "-panel"}
          aria-selected={view === name} tabIndex={view === name ? 0 : -1} onKeyDown={switchTab} onClick={() => setView(name)}>
          {name === "Preview" ? <DeviceDesktopIcon size={14} /> : <TerminalIcon size={14} />} {name}
        </button>)}
      </div>
      {picker && view === "Preview" && <freeui-picker class="design-picker" data-value={htmlFilename}>
        <span slot="icon"><VersionsIcon size={16} aria-hidden="true" /></span>
        <select aria-label="Design" value={htmlFilename} onChange={event => {
          const filename = event.target.value;
          setHtmlFilename(filename);
          setFile(filename === "index.html" ? "html" : filename);
          setReplay(0);
        }}>
          {Object.entries(native.variants).map(([name, filename]) =>
            <option key={filename} value={filename}>{name}</option>)}
        </select>
      </freeui-picker>}
      <div className="viewer-actions">
        {names.length > 1 && <div className="example-options" role="group" aria-label="Example">
          {names.map(name => <button key={name} type="button" aria-pressed={choice === name}
            onClick={() => { setChoice(name); setReplay(0); }}>{name}</button>)}
        </div>}
        {view === "Preview" && canReplay && <button type="button" className="replay" aria-label="Replay" title="Replay" onClick={() => setReplay(n => n + 1)}>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v5l4-3-4-3M12 5a8 8 0 1 0 7.6 5.5" /></svg>
          <span>Replay</span>
        </button>}
        <InstallOptions slug={slug} standalone={!!native} sourceUrl={sourceUrl} />
        <CopyButton text={prompt} label="Copy prompt" />
        {view === "Preview" && fullScreen && !expanded ? <a className="full-screen" href={base + (choice === "Oracle" ? "/oracle/" : "/")}
          aria-label={`Open ${choice} full screen`} title={`Open ${choice} full screen`}>
          <ScreenFullIcon size={16} />
        </a> : !fullscreenAvailable && preview && view === "Preview"
          ? <a className="full-screen" href={preview} aria-label="Open full screen" title="Open full screen"><ScreenFullIcon size={16} /></a>
          : <button type="button" className="full-screen" disabled={!fullscreenAvailable} onClick={toggleFullscreen}
            aria-label={expanded ? "Exit full screen" : "Open full screen"} title={expanded ? "Exit full screen" : "Open full screen"}>
            {expanded ? <ScreenNormalIcon size={16} /> : <ScreenFullIcon size={16} />}
          </button>}
      </div>
    </div>
    {fullscreenError && <span role="status">{fullscreenError}</span>}
    <div id={id + "Preview-panel"} role="tabpanel" aria-labelledby={id + "Preview"} hidden={view !== "Preview"}>
      <div ref={stage} className={`detail-stage stage-${native ? "native" : slug}`}>
        {native ? view === "Preview" && <iframe key={choice + ":" + replay} src={preview} title={native.name}
          onLoad={replay > 0 && slug === "folders" ? event => {
            const frame = event.currentTarget.contentWindow;
            if (!frame) return;
            frame.document.querySelector<HTMLButtonElement>(".glass-folder")?.click();
            const cards = frame.document.querySelectorAll("article");
            frame.document.body.getBoundingClientRect();
            cards.forEach(card => card.setAttribute("data-replay", ""));
            frame.setTimeout(() => cards.forEach(card => card.removeAttribute("data-replay")), 1300);
          } : undefined} />
          : <Demo key={choice + ":" + replay} slug={slug} choice={choice} />}
      </div>
    </div>
    <div className="source-panel" id={id + "Code-panel"} role="tabpanel" aria-labelledby={id + "Code"} hidden={view !== "Code"}>
      {view === "Code" && <>
        <div className="source-tools">
          <freeui-picker class="source-file" data-value={selectedFile}>
            <span slot="icon"><FileCodeIcon size={16} aria-hidden="true" /></span>
            <select aria-label="Source file" value={selectedFile} onChange={event => {
              const key = event.target.value;
              setFile(key);
              if (native && files[key].name.endsWith(".html")) setHtmlFilename(files[key].name);
            }}>
              {Object.entries(files).map(([key, data]) => <option key={key} value={key}>{data.name}</option>)}
            </select>
          </freeui-picker>
          <div className="source-actions">
            {native && <a className="source-download" href={base + "/downloads/" + slug + ".zip"} download aria-label="Download ZIP" title="Download ZIP"><DownloadIcon size={16} aria-hidden="true" /></a>}
            {source.highlighted && <CopyButton key={"file-" + file + choice} text={source.text} label="Copy file" iconOnly />}
            <CopyButton key={"component-" + htmlFilename + choice + selectedFile} text={copyComponent} label="Copy component"
              title={native ? `Copy self-contained ${htmlFilename}` : "Copy a complete App.tsx"} />
          </div>
        </div>
        {!source.highlighted && (sourceError === fileInfo.name
          ? <p role="status">Could not load this file. <button type="button" onClick={() => setRetry(n => n + 1)}>Retry</button></p>
          : <p role="status">Loading source…</p>)}
        <div className="source-view" key={file + choice} role="region" tabIndex={0} aria-label={source.name} dangerouslySetInnerHTML={{ __html: source.highlighted }} />
      </>}
    </div>
  </section>;
}
