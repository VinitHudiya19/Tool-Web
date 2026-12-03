import { buildPageMetadata } from "@/lib/seo/metadata";
import { CATEGORIES_CONFIG } from "@/lib/categories.config";
import CategoryPage from "@/components/category/CategoryPage";

const config = CATEGORIES_CONFIG["seo-tools"];

export const metadata = buildPageMetadata(config.title, config.description, "/seo-tools");

export default function SEOToolsPage() {
  return <CategoryPage config={config} path={`/${config.slug}`} />;
}
