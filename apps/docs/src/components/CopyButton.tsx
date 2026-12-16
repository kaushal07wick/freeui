import "../styles/copy-button.css";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "@primer/octicons-react";

export function CopyButton({ text, label, iconOnly = false }: { text: string; label: string; iconOnly?: boolean }) {
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const request = useRef(0);
  useEffect(() => () => { request.current++; clearTimeout(timer.current); }, []);
  async function copy() {
    const id = ++request.current;
    clearTimeout(timer.current);
    let result: string;
    try {
      await navigator.clipboard.writeText(text);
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
    <button className="fu-copy" type="button" onClick={copy} title={iconOnly ? message || label : undefined}>
      {iconOnly ? <Icon size={16} aria-hidden="true" /> : <span aria-hidden="true" className="fu-copy-icon" />}
      <span aria-live="polite" className={iconOnly && message !== "Copy unavailable" ? "sr-only" : undefined}>{message || label}</span>
    </button>
  );
}
