import type { APIRoute } from "astro";
import { catalog } from "../../site";
import { registryItem } from "../../examples/shadcn";

export function getStaticPaths() {
  return catalog.map(item => ({ params: { slug: item.slug }, props: { item } }));
}

export const GET: APIRoute<{ item: typeof catalog[number] }> = async ({ props }) =>
  Response.json(await registryItem(props.item));
