import type { APIRoute } from "astro";
import { nativeCatalog } from "../../examples/native-catalog";
import { reactCatalog } from "../../examples/react-catalog";
import { componentArchive } from "../../examples/native-source";

const downloads = [...nativeCatalog, ...reactCatalog.filter(item => "runtime" in item)];

export function getStaticPaths() {
  return downloads.map(item => ({ params: { slug: item.slug }, props: { item } }));
}

export const GET: APIRoute<{ item: typeof downloads[number] }> = async ({ props }) =>
  new Response(new Uint8Array(await componentArchive(props.item)), { headers: { "Content-Type": "application/zip" } });
