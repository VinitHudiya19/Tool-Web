import { buildPageMetadata } from "@/lib/seo/metadata";
import { CATEGORIES_CONFIG } from "@/lib/categories.config";
import TaskLinks from "@/components/category/TaskLinks";
import CategoryPage from "@/components/category/CategoryPage";

const config = CATEGORIES_CONFIG["developer-tools"];

const tasks = [
  { href: "/developer-tools/json-viewer", title: "View and format JSON", description: "Expand nested data or find a syntax error.", icon: "FileJson" },
  { href: "/developer-tools/csv-to-json", title: "Convert CSV to JSON", description: "Turn spreadsheet rows into JSON objects.", icon: "Braces" },
  { href: "/developer-tools/css-grid-generator", title: "Build a CSS grid", description: "Preview columns, rows, and gaps.", icon: "Grid" },
];

export const metadata = buildPageMetadata(config.title, config.description, "/developer-tools");

export default function DeveloperToolsPage() {
  return <CategoryPage heroAside={<TaskLinks items={tasks} />} config={config} path={`/${config.slug}`} />;
}
