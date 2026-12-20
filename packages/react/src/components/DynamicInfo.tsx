"use client";
import type { CSSProperties } from "react";
import Original from "./DynamicInfo.original.js";

export interface DynamicInfoProps {
  name?: string;
  info?: string;
  image?: { src: string; alt?: string };
  available?: boolean;
  onClick?: () => void;
  className?: string;
  style?: CSSProperties;
}

export function DynamicInfo({ name, available = true, onClick, ...props }: DynamicInfoProps) {
  return <Original {...props} name1={name} availability={available ? "zt94Kgoc1" : "JYbXnzNgH"} click={onClick} />;
}
