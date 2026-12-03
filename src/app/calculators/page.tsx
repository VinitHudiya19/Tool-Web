import CalculatorDirectoryLinks from "@/components/calc/CalculatorDirectoryLinks";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { CATEGORIES_CONFIG } from "@/lib/categories.config";
import CategoryPage from "@/components/category/CategoryPage";

const config = CATEGORIES_CONFIG["calculators"];

export const metadata = buildPageMetadata(config.title, config.description, "/calculators");

export default function CalculatorsPage() {
  return <CategoryPage shortcuts={<CalculatorDirectoryLinks group="all" />} config={config} path={`/${config.slug}`} />;
}
