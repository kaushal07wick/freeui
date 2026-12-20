"use client";
import type { CSSProperties } from "react";
import Original from "./SocialLinksButton.original.js";

export interface SocialLinksButtonProps {
  variant?: "Dark" | "Light" | "Rainbow";
  buttonText?: string;
  emailLink?: string;
  phoneLink?: string;
  formLink?: string;
  framerLink?: string;
  xLink?: string;
  instagramLink?: string;
  className?: string;
  style?: CSSProperties;
}

export function SocialLinksButton({ variant = "Dark", ...props }: SocialLinksButtonProps) {
  return <Original {...props} variant={variant} emailVisible={!!props.emailLink} phoneVisible={!!props.phoneLink}
      formVisible={!!props.formLink} framerVisible={!!props.framerLink} xVisible={!!props.xLink}
      instagramVisible={!!props.instagramLink} />;
}
