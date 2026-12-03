import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getBusinessTool } from "./tools.config";

export function buildBusinessToolMetadata(slug: string): Metadata {
  const tool = getBusinessTool(slug);
  return buildPageMetadata(tool.title, tool.description, `/business-tools/${tool.slug}`);
}
