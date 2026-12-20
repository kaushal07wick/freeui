"use client";
import type { CSSProperties } from "react";
import Original from "./ConfidentialFolder.original.js";

export interface ConfidentialFolderProps {
  className?: string;
  style?: CSSProperties;
}

export function ConfidentialFolder(props: ConfidentialFolderProps) {
  return <Original {...props} />;
}
