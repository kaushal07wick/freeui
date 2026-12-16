import type { ButtonHTMLAttributes } from "react";
import "./recessed-inset.css";

export type RecessedInsetProps = ButtonHTMLAttributes<HTMLButtonElement>;

/** Use aria-pressed for a toggle, or omit it for a momentary action. */
export function RecessedInset({ className = "", type = "button", ...props }: RecessedInsetProps) {
  return <button type={type} className={`fu-recessed-inset ${className}`.trim()} {...props} />;
}
