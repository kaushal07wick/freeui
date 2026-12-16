import type { ComponentProps } from "react";

export type StepSliderProps = Omit<ComponentProps<"input">, "type" | "children"> & { label: string };

export function StepSlider({ label, className = "", step = 1, ...props }: StepSliderProps) {
  return <input {...props} className={`fu-slider ${className}`} type="range" step={step} aria-label={label} />;
}
