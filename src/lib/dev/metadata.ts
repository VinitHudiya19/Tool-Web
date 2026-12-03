import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getDevTool } from "./tools.config";

export function buildDevToolMetadata(slug: string): Metadata {
  const tool = getDevTool(slug);
  return buildPageMetadata(tool.title, tool.description, `/developer-tools/${tool.slug}`);
}
