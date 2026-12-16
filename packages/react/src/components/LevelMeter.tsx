import type { ComponentProps } from "react";

export type LevelMeterProps = Omit<ComponentProps<"div">, "role" | "children"> & {
  label: string;
  value: number;
};

export function LevelMeter({ label, value, className = "", ...props }: LevelMeterProps) {
  const percent = Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : 0;
  const lit = Math.round(percent / 5);
  return (
    <div {...props} className={`fu-meter ${className}`} role="meter" aria-label={label}
      aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-valuetext={`${percent}%`}>
      <div className="fu-meter-label" aria-hidden="true"><span>{label}</span><strong>{percent}%</strong></div>
      <div className="fu-meter-bars" aria-hidden="true">
        {Array.from({ length: 20 }, (_, index) => <i key={index} data-lit={index < lit} />)}
      </div>
    </div>
  );
}
