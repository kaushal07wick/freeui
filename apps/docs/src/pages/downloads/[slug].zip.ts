import type { APIRoute } from "astro";
import { nativeCatalog, type NativeEntry } from "../../examples/native-catalog";
import { nativeArchive } from "../../examples/native-source";

export function getStaticPaths() {
  return nativeCatalog.map(item => ({ params: { slug: item.slug }, props: { item } }));
}

export const GET: APIRoute<{ item: NativeEntry }> = async ({ props }) =>
  new Response(new Uint8Array(await nativeArchive(props.item)), { headers: { "Content-Type": "application/zip" } });
