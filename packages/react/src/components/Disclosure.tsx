import type { ComponentProps, ReactNode } from "react";

export type DisclosureProps = ComponentProps<"details"> & { summary: ReactNode };

export function Disclosure({ summary, children, className = "", ...props }: DisclosureProps) {
  return (
    <details {...props} className={`fu-disclosure ${className}`}>
      <summary>{summary}</summary>
      <div>{children}</div>
    </details>
  );
}
