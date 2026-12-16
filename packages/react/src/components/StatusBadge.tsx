import type { ComponentProps } from "react";

export type StatusBadgeProps = ComponentProps<"span"> & { tone?: "neutral" | "success" | "warning" };

export function StatusBadge({ tone = "neutral", className = "", ...props }: StatusBadgeProps) {
  return <span {...props} className={`fu-badge ${className}`} data-tone={tone} />;
}
