import type { Metadata } from "next";
import { getToolPath } from "@/lib/categories/tool-path";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getDevTool } from "./tools.config";

export function buildDevToolMetadata(slug: string): Metadata {
  const tool = getDevTool(slug);
  return buildPageMetadata(tool.title, tool.description, getToolPath({ slug: tool.slug, categorySlug: "developer-tools" }));
}
