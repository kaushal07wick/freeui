import type { ComponentProps } from "react";

export type ButtonProps = ComponentProps<"button"> & { variant?: "solid" | "outline" };

export function Button({ variant = "solid", type = "button", className = "", ...props }: ButtonProps) {
  return <button {...props} type={type} data-variant={variant} className={`fu-button ${className}`} />;
}
