import { nativeCatalog } from "../../../examples/native-catalog";
import { nativeSourceFile, nativeSourceNames } from "../../../examples/native-source";
import type { NativeEntry } from "../../../examples/native-catalog";
import type { APIRoute } from "astro";

export function getStaticPaths() {
  return nativeCatalog.flatMap(item => "variantPicker" in item
    ? nativeSourceNames(item).map(name => ({ params: { slug: item.slug, name }, props: { item, name } }))
    : []);
}

export const GET: APIRoute<{ item: NativeEntry; name: string }> = async ({ props }) =>
  Response.json(await nativeSourceFile(props.item, props.name));
