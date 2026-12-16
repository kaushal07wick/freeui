import "../styles/copy-button.css";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { CheckIcon, CopyIcon } from "@primer/octicons-react";

export function CopyButton({ text, label, iconOnly = false, title }: { text: string | (() => Promise<string>); label: string; iconOnly?: boolean; title?: string }) {
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const request = useRef(0);
  useEffect(() => () => { request.current++; clearTimeout(timer.current); }, []);
  async function copy(event: MouseEvent<HTMLButtonElement>) {
    const id = ++request.current;
    clearTimeout(timer.current);
    let result: string;
    try {
      if (!navigator.clipboard && typeof text === "string") {
        // HTTP previews can still copy a selected command during a user click.
        const trigger = event.currentTarget;
        const input = document.createElement("textarea");
        input.value = text;
        input.readOnly = true;
        input.style.cssText = "position:fixed;inset:0 auto auto 0;opacity:0;pointer-events:none";
        trigger.after(input);
        try {
          input.select();
          if (!document.execCommand("copy")) throw new Error("Copy unavailable");
        } finally {
          trigger.focus({ preventScroll: true });
          input.remove();
        }
      } else if (typeof text === "string") {
        await navigator.clipboard.writeText(text);
      } else {
        setMessage("Copying…");
        if (typeof ClipboardItem !== "undefined" && navigator.clipboard.write) {
          // Start the clipboard write during the click, before loading the source assets.
          const blob = text().then(value => new Blob([value], { type: "text/plain" }));
          await navigator.clipboard.write([new ClipboardItem({ "text/plain": blob })]);
        } else {
          await navigator.clipboard.writeText(await text());
        }
      }
      result = "Copied";
    } catch {
      result = "Copy unavailable";
    }
    if (id !== request.current) return;
    setMessage(result);
    timer.current = setTimeout(() => setMessage(""), 2000);
  }
  const Icon = message === "Copied" ? CheckIcon : CopyIcon;
  return (
    <button className="fu-copy" type="button" onClick={copy} title={title ?? (iconOnly ? message || label : undefined)}>
      {iconOnly ? <Icon size={16} aria-hidden="true" /> : <span aria-hidden="true" className="fu-copy-icon" />}
      <span aria-live="polite" className={iconOnly && message !== "Copy unavailable" ? "sr-only" : undefined}>{message || label}</span>
    </button>
  );
}
