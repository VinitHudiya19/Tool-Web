import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getToolPath } from "@/lib/categories/tool-path";
import { getImageTool } from "./tools.config";

export function buildImageToolMetadata(slug: string): Metadata {
  const tool = getImageTool(slug);
  return buildPageMetadata(tool.title, tool.description, getToolPath({ slug: tool.slug, categorySlug: "image-tools" }));
}
