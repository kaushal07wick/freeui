import "../styles/copy-button.css";

import { useEffect, useRef, useState } from "react";

export function CopyButton({ text, label }: { text: string; label: string }) {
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
  return (
    <button className="fu-copy" type="button" onClick={copy}>
      <span aria-hidden="true" className="fu-copy-icon" />
      <span aria-live="polite">{message || label}</span>
    </button>
  );
}
