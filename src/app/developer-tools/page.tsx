import { buildPageMetadata } from "@/lib/seo/metadata";
import { CATEGORIES_CONFIG } from "@/lib/categories.config";
import CategoryPage from "@/components/category/CategoryPage";

const config = CATEGORIES_CONFIG["developer-tools"];

export const metadata = buildPageMetadata(config.title, config.description, "/developer-tools");

export default function DeveloperToolsPage() {
  return <CategoryPage config={config} path={`/${config.slug}`} />;
}
