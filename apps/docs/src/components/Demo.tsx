import { references } from "../examples";
import type { ReactSlug } from "../site";

export function Demo({ slug, choice }: { slug: ReactSlug; choice: string }) {
  return references[slug].variants[choice];
}
