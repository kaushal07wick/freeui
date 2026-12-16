import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { CopyButton } from "./CopyButton";
import { references } from "../examples";
import { base, type Slug } from "../site";
import { Demo } from "./Demo";
import type { SourceFile, ExampleFiles } from "../examples/source";

type Props = { slug: Slug; tsx: SourceFile; css: SourceFile; examples: Record<string, ExampleFiles> };
const views = ["Preview", "Code"] as const;

export function Playground({ slug, tsx, css, examples }: Props) {
  const { variants, replayControl } = references[slug];
  const names = Object.keys(variants);
  const [choice, setChoice] = useState(names[0]);
  const [view, setView] = useState<typeof views[number]>("Preview");
  const [file, setFile] = useState<"tsx" | "css" | "usage" | "html">("tsx");
  const [replay, setReplay] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const id = useId();
  const files = { tsx, css, ...examples[choice] };
  const source = files[file]!;
  const trigger = variants[choice].props.disabled ? undefined : replayControl;
  const fullScreen = slug === "shop-shutter" && (choice === "Halftone" || choice === "Oracle");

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
        <select aria-label="Example" value={choice} onChange={event => { setChoice(event.target.value); setReplay(0); }}>
          {names.map(name => <option key={name}>{name}</option>)}
        </select>
        {view === "Preview" && trigger && <button type="button" className="replay" aria-label="Replay" title="Replay" onClick={() => setReplay(n => n + 1)}>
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
      <div ref={stage} className={`detail-stage stage-${slug}`}>
        <Demo key={choice + ":" + replay} slug={slug} choice={choice} />
      </div>
    </div>
    <div id={id + "Code-panel"} role="tabpanel" aria-labelledby={id + "Code"} hidden={view !== "Code"}>
      {view === "Code" && <>
        <div className="source-tools">
          <select aria-label="Source file" value={file} onChange={event => setFile(event.target.value as keyof typeof files)}>
            {Object.entries(files).map(([key, data]) => <option key={key} value={key}>{data.name}</option>)}
          </select>
          <CopyButton key={file + choice} text={source.text} label="Copy code" />
        </div>
        <div className="source-view" key={file + choice} tabIndex={0} aria-label={source.name} dangerouslySetInnerHTML={{ __html: source.highlighted }} />
      </>}
    </div>
  </section>;
}
