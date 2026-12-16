import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { DownloadIcon, FileCodeIcon } from "@primer/octicons-react";
import { CopyButton } from "./CopyButton";
import { references } from "../examples";
import { base, type ReactSlug } from "../site";
import { Demo } from "./Demo";
import type { FileSet } from "../examples/source";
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
  const [replay, setReplay] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const id = useId();
  const files = native ? { ...examples[choice], ...shared } : { ...shared, ...examples[choice] };
  const source = files[file];
  const trigger = reference?.variants[choice].props.disabled ? undefined : reference?.replayControl;
  const canReplay = trigger || native?.scripted || slug === "skynet-folders";
  const fullScreen = slug === "shop-shutter" && (choice === "Halftone" || choice === "Oracle");
  const preview = native && base + "/lab/" + slug + "/" + examples[choice].html.name;

  useEffect(() => {
    if (!trigger || !replay) return;
    const control = stage.current?.querySelector<HTMLElement>(trigger);
    if (!control) return;
    // Lay out the fresh example before activating its native transition.
    control.getBoundingClientRect();
    control.click();
  }, [trigger, replay]);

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

  return <section className="playground" aria-label="Component playground">
    <div className="viewer-toolbar">
      <div className="viewer-tabs" role="tablist" aria-label="Component view">
        {views.map(name => <button type="button" key={name} id={id + name} role="tab" aria-controls={id + name + "-panel"}
          aria-selected={view === name} tabIndex={view === name ? 0 : -1} onKeyDown={switchTab} onClick={() => setView(name)}>
          {name}
        </button>)}
      </div>
      <div className="viewer-actions">
        {names.length > 1 && <select aria-label="Example" value={choice} onChange={event => { setChoice(event.target.value); setReplay(0); }}>
          {names.map(name => <option key={name}>{name}</option>)}
        </select>}
        {view === "Preview" && canReplay && <button type="button" className="replay" aria-label="Replay" title="Replay" onClick={() => setReplay(n => n + 1)}>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v5l4-3-4-3M12 5a8 8 0 1 0 7.6 5.5" /></svg>
          <span>Replay</span>
        </button>}
        {view === "Preview" && fullScreen && <a className="full-screen" href={base + (choice === "Oracle" ? "/oracle/" : "/")}
          aria-label={`Open ${choice} full screen`} title={`Open ${choice} full screen`}>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5" /></svg>
        </a>}
      </div>
    </div>
    <div id={id + "Preview-panel"} role="tabpanel" aria-labelledby={id + "Preview"} hidden={view !== "Preview"}>
      <div ref={stage} className={`detail-stage stage-${native ? "native" : slug}`}>
        {native ? view === "Preview" && <iframe key={choice + ":" + replay} src={preview} title={native.name}
          onLoad={replay > 0 && (slug === "glass-folder" || slug === "skynet-folders") ? event => {
            const frame = event.currentTarget.contentWindow;
            if (!frame) return;
            if (slug === "glass-folder") {
              frame.document.querySelector<HTMLButtonElement>(".glass-folder")?.click();
              return;
            }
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
          <label className="source-file">
            <FileCodeIcon size={16} aria-hidden="true" />
            <select aria-label="Source file" value={file} onChange={event => setFile(event.target.value)}>
              {Object.entries(files).map(([key, data]) => <option key={key} value={key}>{data.name}</option>)}
            </select>
          </label>
          <div className="source-actions">
            {native && <a className="source-download" href={base + "/downloads/" + slug + ".zip"} download aria-label="Download ZIP" title="Download ZIP"><DownloadIcon size={16} aria-hidden="true" /></a>}
            <CopyButton key={file + choice} text={source.text} label="Copy code" iconOnly />
          </div>
        </div>
        <div className="source-view" key={file + choice} role="region" tabIndex={0} aria-label={source.name} dangerouslySetInnerHTML={{ __html: source.highlighted }} />
      </>}
    </div>
  </section>;
}
