import { useState } from "react";
import { CopyButton } from "@kaushal07wick/freeui";
import { references } from "../examples";
import { catalog, type Slug } from "../site";

export function Playground({ slug }: { slug: Slug }) {
  const { variants } = references[slug];
  const names = Object.keys(variants);
  const [choice, setChoice] = useState(names[0]);
  const element = variants[choice];
  const symbol = catalog.find(item => item.slug === slug)!.symbol;
  const { children, ...props } = element.props;
  const attrs = Object.entries(props).map(([name, value]) => {
    if (value === true) return name;
    return typeof value === "string" ? `${name}=${JSON.stringify(value)}` : `${name}={${value}}`;
  });
  const tag = [symbol, ...attrs].join(" ");
  const usage = `import { ${symbol} } from "@kaushal07wick/freeui";\nimport "@kaushal07wick/freeui/styles.css";\n\nexport default function Example() {\n  return ${children == null ? `<${tag} />` : `<${tag}>${children}</${symbol}>`};\n}`;
  return (
    <section className="playground" aria-label="Component playground">
      <div className={`detail-stage stage-${slug}`} key={choice}>{element}</div>
      <div className="play-tools"><label>Example <select value={choice} onChange={event => setChoice(event.target.value)}>{names.map(name => <option key={name}>{name}</option>)}</select></label></div>
      <div className="code-head"><strong>Usage</strong><CopyButton text={usage} label="Copy example" /></div>
      <pre><code>{usage}</code></pre>
    </section>
  );
}
