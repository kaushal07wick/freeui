import type { APIRoute } from "astro";
import { base, catalog } from "../site";

export const GET: APIRoute = ({ site }) => {
  const paths = ["/", "/components/", "/components/marks/", "/guides/installation/", "/guides/cli-mcp/",
    ...catalog.map(item => `/components/${item.slug}/`)];
  const urls = paths.map(path => `  <url><loc>${new URL(base + path, site).href}</loc></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
