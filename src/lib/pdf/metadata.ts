import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPdfTool } from "./tools.config";

export function buildPdfToolMetadata(slug: string): Metadata {
  const tool = getPdfTool(slug);
  return buildPageMetadata(tool.title, tool.description, `/pdf-tools/${tool.slug}`);
}
