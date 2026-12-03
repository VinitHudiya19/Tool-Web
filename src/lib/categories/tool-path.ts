import type { Tool } from "@/lib/mockData";

const rootTools = new Set(["typing-test", "compress-image-to-100kb", "data-converter", "gst-calculator"]);

export function getToolPath({ slug, categorySlug }: Pick<Tool, "slug" | "categorySlug">): string {
  return rootTools.has(slug) ? `/${slug}` : `/${categorySlug}/${slug}`;
}
