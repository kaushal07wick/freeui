import type { ComponentProps } from "react";

export type CheckboxProps = Omit<ComponentProps<"input">, "type" | "children"> & { label: string };

export function Checkbox({ label, className = "", ...props }: CheckboxProps) {
  return <label className={`fu-check ${className}`}><input {...props} type="checkbox" />{label}</label>;
}
