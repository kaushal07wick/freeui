import { references } from "../examples";
import type { Slug } from "../site";

export function Demo({ slug, choice }: { slug: Slug; choice: string }) {
  return references[slug].variants[choice];
}
