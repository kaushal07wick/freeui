import { Button } from "@kaushal07wick/freeui";
import { useState } from "react";
import { references } from "../examples";
import type { Slug } from "../site";

export function Demo({ slug }: { slug: Slug }) {
  const [saved, setSaved] = useState(false);
  if (slug === "button") {
    return <Button aria-pressed={saved} onClick={() => setSaved(!saved)}>{saved ? "Saved" : "Save item"}</Button>;
  }
  return Object.values(references[slug].variants)[0];
}
