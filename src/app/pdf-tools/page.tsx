import { buildPageMetadata } from "@/lib/seo/metadata";
import { CATEGORIES_CONFIG } from "@/lib/categories.config";
import CategoryPage from "@/components/category/CategoryPage";

const config = CATEGORIES_CONFIG["pdf-tools"];

export const metadata = buildPageMetadata(config.title, config.description, "/pdf-tools");

export default function PDFToolsPage() {
  return <CategoryPage config={config} path={`/${config.slug}`} />;
}
