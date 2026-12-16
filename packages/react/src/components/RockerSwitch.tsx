import type { ComponentProps } from "react";

export type RockerSwitchProps = Omit<ComponentProps<"input">, "type" | "role" | "children"> & {
  label: string;
};

export function RockerSwitch({ label, className = "", ...props }: RockerSwitchProps) {
  return (
    <label className={`fu-rocker ${className}`}>
      <input {...props} type="checkbox" role="switch" aria-label={label} />
      <span className="fu-rocker-track" aria-hidden="true">
        <span className="fu-rocker-knob" />
      </span>
    </label>
  );
}
