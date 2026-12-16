import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { CopyButton } from "@kaushal07wick/freeui";
import { references } from "../examples";
import { catalog, type Slug } from "../site";
import { Demo } from "./Demo";

type Props = { slug: Slug; tsx: string; css: string; implementation?: ReactNode; stylesheet?: ReactNode };
const views = ["Preview", "Code"] as const;

export function Playground({ slug, tsx, css, implementation, stylesheet }: Props) {
  const { variants, replayControl } = references[slug];
  const names = Object.keys(variants);
  const [choice, setChoice] = useState(names[0]);
  const [view, setView] = useState<typeof views[number]>("Preview");
  const [file, setFile] = useState<"tsx" | "css" | "usage">("tsx");
  const [replay, setReplay] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const id = useId();
  const element = variants[choice];
  const symbol = catalog.find(item => item.slug === slug)!.symbol;
  const { children, ...props } = element.props;
  const attrs = Object.entries(props).map(([name, value]) => {
    if (value === true) return name;
    return typeof value === "string" ? `${name}=${JSON.stringify(value)}` : `${name}={${value}}`;
  });
  const tag = [symbol, ...attrs].join(" ");
  const usage = `import { ${symbol} } from "@kaushal07wick/freeui";\nimport "@kaushal07wick/freeui/styles.css";\n\nexport default function Example() {\n  return ${children == null ? `<${tag} />` : `<${tag}>${children}</${symbol}>`};\n}`;
  const files = {
    tsx: { name: symbol + ".tsx", text: tsx, code: implementation },
    css: { name: symbol + ".css", text: css, code: stylesheet },
    usage: { name: "Usage.tsx", text: usage, code: <pre><code>{usage}</code></pre> },
  };
  const source = files[file];
  const trigger = props.disabled ? undefined : replayControl;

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
      {view === "Preview" && trigger && <button type="button" className="replay" onClick={() => setReplay(n => n + 1)}>
        <span aria-hidden="true">↻</span> Replay
      </button>}
    </div>
    <div id={id + "Preview-panel"} role="tabpanel" aria-labelledby={id + "Preview"} hidden={view !== "Preview"}>
      <div ref={stage} className={`detail-stage stage-${slug}`}>
        <Demo key={choice + ":" + replay} slug={slug} choice={choice} />
      </div>
    </div>
    <div id={id + "Code-panel"} role="tabpanel" aria-labelledby={id + "Code"} hidden={view !== "Code"}>
      <div className="source-tools">
        <select aria-label="Source file" value={file} onChange={event => setFile(event.target.value as keyof typeof files)}>
          {Object.entries(files).map(([key, data]) => <option key={key} value={key}>{data.name}</option>)}
        </select>
        <CopyButton key={file + choice} text={source.text} label="Copy code" />
      </div>
      <div key={file} className="source-view" tabIndex={0} aria-label={source.name}>{source.code}</div>
    </div>
    <div className="play-tools"><label>Example <select value={choice} onChange={event => { setChoice(event.target.value); setReplay(0); }}>
      {names.map(name => <option key={name}>{name}</option>)}
    </select></label></div>
  </section>;
}
