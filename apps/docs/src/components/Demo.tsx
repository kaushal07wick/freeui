import { cloneElement, useState, type ComponentProps, type ReactElement } from "react";
import { Button } from "@kaushal07wick/freeui";
import { references } from "../examples";
import type { Slug } from "../site";

export function Demo({ slug, choice }: { slug: Slug; choice: string }) {
  const [saved, setSaved] = useState(false);
  const example = references[slug].variants[choice];
  if (slug === "button" && !example.props.disabled) {
    return cloneElement(example as ReactElement<ComponentProps<typeof Button>>, {
      "aria-pressed": saved, onClick: () => setSaved(!saved),
    }, saved ? "Saved" : example.props.children);
  }
  return example;
}
