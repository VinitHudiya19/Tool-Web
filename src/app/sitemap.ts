import type { MetadataRoute } from "next";
import { CATEGORIES_CONFIG } from "@/lib/categories.config";
import { getActiveCategories, getLiveTools, getSubcategoryStats } from "@/lib/categories/derive";
import { getToolPath } from "@/lib/categories/tool-path";
import { GUIDES, GUIDE_PATH, guidePath } from "@/lib/seo/guides";
import { absoluteUrl } from "@/lib/seo/schema";

export default function sitemap(): MetadataRoute.Sitemap {
  const categories = getActiveCategories();
  const subcategoryPaths = categories.flatMap(({ slug }) =>
    getSubcategoryStats(CATEGORIES_CONFIG[slug]).flatMap(({ href }) => href ? [href] : []),
  );
  const paths = new Set([
    "/", "/all-tools", "/about", "/contact", "/privacy", "/terms", "/submit",
    GUIDE_PATH,
    ...GUIDES.map(({ slug }) => guidePath(slug)),
    ...categories.map(({ slug }) => `/${slug}`),
    ...subcategoryPaths,
    ...getLiveTools().map(getToolPath),
  ]);

  // A build date is unrelated to when individual pages changed.
  return Array.from(paths, (path) => ({ url: absoluteUrl(path) }));
}
