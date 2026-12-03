import { buildPageMetadata } from "@/lib/seo/metadata";
import { CATEGORIES_CONFIG } from "@/lib/categories.config";
import CategoryPage from "@/components/category/CategoryPage";

const config = CATEGORIES_CONFIG["business-tools"];

export const metadata = buildPageMetadata(config.title, config.description, "/business-tools");

export default function BusinessToolsPage() {
  return <CategoryPage config={config} path={`/${config.slug}`} />;
}
