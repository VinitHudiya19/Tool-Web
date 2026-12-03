import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getSeoTool } from "./tools.config";

export function buildSeoToolMetadata(slug: string): Metadata {
  const tool = getSeoTool(slug);
  return buildPageMetadata(tool.title, tool.description, `/seo-tools/${tool.slug}`);
}
