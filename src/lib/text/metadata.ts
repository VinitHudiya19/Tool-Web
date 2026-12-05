import type { Metadata } from "next";
import { getToolPath } from "@/lib/categories/tool-path";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getTextTool } from "./tools.config";

export function buildTextToolMetadata(slug: string): Metadata {
  const tool = getTextTool(slug);
  return buildPageMetadata(tool.title, tool.description, getToolPath({ slug: tool.slug, categorySlug: "text-tools" }));
}
