import { buildPageMetadata } from "@/lib/seo/metadata";
import { CATEGORIES_CONFIG } from "@/lib/categories.config";
import CategoryPage from "@/components/category/CategoryPage";

const config = CATEGORIES_CONFIG["image-tools"];

export const metadata = buildPageMetadata(config.title, config.description, "/image-tools");

export default function ImageToolsPage() {
  return <CategoryPage config={config} path={`/${config.slug}`} />;
}
