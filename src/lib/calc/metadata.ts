import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getCalculator } from "./tools.config";
import { getCalculatorPath } from "./types";

export function buildCalculatorMetadata(slug: string): Metadata {
  const tool = getCalculator(slug);
  return buildPageMetadata(tool.title, tool.description, getCalculatorPath(tool));
}
