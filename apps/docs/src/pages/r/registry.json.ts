import type { APIRoute } from "astro";
import { base, catalog } from "../../site";
import { registrySummary } from "../../examples/shadcn";

export const GET: APIRoute = ({ site }) => Response.json({
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "freeui", homepage: new URL(base + "/", site).href,
  items: catalog.map(registrySummary),
});
