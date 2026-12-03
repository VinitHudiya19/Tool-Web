import { buildPageMetadata } from "@/lib/seo/metadata";
import { CATEGORIES_CONFIG } from "@/lib/categories.config";
import CategoryPage from "@/components/category/CategoryPage";

const config = CATEGORIES_CONFIG["text-tools"];

export const metadata = buildPageMetadata(config.title, config.description, "/text-tools");

export default function TextToolsPage() {
  return <CategoryPage config={config} path={`/${config.slug}`} />;
}
