import { renderToStaticMarkup } from "react-dom/server";
import { format } from "prettier";
import { codeToHtml } from "shiki";
import { references } from "./index";
import { catalog } from "../site";

export type SourceFile = { name: string; text: string; highlighted: string };
export type ExampleFiles = { usage: SourceFile; html?: SourceFile };

const source = import.meta.glob<string>("../../../../packages/react/src/components/*", { query: "?raw", import: "default", eager: true });
const artwork = "https://raw.githubusercontent.com/kaushal07wick/freeui/v0.2.0/apps/docs/public/";

async function highlight(name: string, text: string, lang: "tsx" | "css" | "html"): Promise<SourceFile> {
  return { name, text, highlighted: await codeToHtml(text, { lang, theme: "github-dark" }) };
}

export async function componentFiles({ slug, symbol }: (typeof catalog)[number]) {
  const reference = references[slug];
  const examples: Record<string, ExampleFiles> = {};
  for (const [name, element] of Object.entries(reference.variants)) {
    const { children, ...props } = element.props;
    const attrs = Object.entries(props).map(([key, value]) => {
      if (value === true) return key;
      if (typeof value !== "string") return `${key}={${value}}`;
      const src = key === "sign" || key === "texture" ? artwork + value.split("/").pop()!.split("?")[0] : value;
      return `${key}=${JSON.stringify(src)}`;
    });
    const tag = [symbol, ...attrs].join(" ");
    const usage = `import { ${symbol} } from "@kaushal07wick/freeui";
import "@kaushal07wick/freeui/styles.css";

export default function Example() {
  return ${children == null ? `<${tag} />` : `<${tag}>${children}</${symbol}>`};
}`;
    examples[name] = { usage: await highlight("Usage.tsx", await format(usage, { parser: "typescript" }), "tsx") };
    if (reference.html) {
      const html = `<link rel="stylesheet" href="./${symbol}.css">\n${renderToStaticMarkup(element)}`;
      examples[name].html = await highlight(symbol + ".html", await format(html, { parser: "html" }), "html");
    }
  }
  const path = "../../../../packages/react/src/components/" + symbol;
  return {
    tsx: await highlight(symbol + ".tsx", source[path + ".tsx"], "tsx"),
    css: await highlight(symbol + ".css", source[path + ".css"], "css"),
    examples,
  };
}
