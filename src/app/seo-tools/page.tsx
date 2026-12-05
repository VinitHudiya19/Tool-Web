import { buildPageMetadata } from "@/lib/seo/metadata";
import { CATEGORIES_CONFIG } from "@/lib/categories.config";
import CategoryPage from "@/components/category/CategoryPage";
import TaskLinks from "@/components/category/TaskLinks";

const config = CATEGORIES_CONFIG["seo-tools"];

const tasks = [
  { href: "/seo-tools/meta-title-generator", title: "Preview a search title", description: "Compare draft titles and estimate their display width.", icon: "Heading" },
  { href: "/seo-tools/canonical-tag-checker", title: "Check a canonical URL", description: "See which URL a public page declares as preferred.", icon: "Link2" },
  { href: "/seo-tools/sitemap-generator", title: "Build an XML sitemap", description: "Turn your preferred URLs into a sitemap.xml file.", icon: "Network" },
];

export const metadata = buildPageMetadata(config.title, config.description, "/seo-tools");

export default function SEOToolsPage() {
  return <CategoryPage config={config} path={`/${config.slug}`} heroAside={<TaskLinks items={tasks} />} />;
}
