"use client";
import type { CSSProperties } from "react";
import Original from "./IOKnob.original.js";

export interface IOKnobProps {
  label?: string;
  defaultOn?: boolean;
  onToggle?: (on: boolean) => void;
  className?: string;
  style?: CSSProperties;
}

export function IOKnob({ label = "Power", defaultOn = false, onToggle, ...props }: IOKnobProps) {
  return <Original {...props} switchLabel={label} onToggle={onToggle} variant={defaultOn ? "On" : "Off"} />;
}
