"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";

export type CopyButtonProps = Omit<ComponentProps<"button">, "children" | "onClick" | "type"> & {
  text: string;
  label?: string;
};

export function CopyButton({ text, label = "Copy", className = "", ...props }: CopyButtonProps) {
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
    <button {...props} className={`fu-copy ${className}`} type="button" onClick={copy}>
      <span aria-hidden="true" className="fu-copy-icon" />
      <span aria-live="polite">{message || label}</span>
    </button>
  );
}
