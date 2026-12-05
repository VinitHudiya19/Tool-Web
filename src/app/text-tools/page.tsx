import { buildPageMetadata } from "@/lib/seo/metadata";
import { CATEGORIES_CONFIG } from "@/lib/categories.config";
import CategoryPage from "@/components/category/CategoryPage";
import TaskLinks from "@/components/category/TaskLinks";

const config = CATEGORIES_CONFIG["text-tools"];

const tasks = [
  { href: "/text-tools/word-counter", title: "Count words in a draft", description: "Check the length and estimated reading time.", icon: "AlignLeft" },
  { href: "/text-tools/character-counter", title: "Check a character limit", description: "See how much room is left for a post or SMS.", icon: "Hash" },
  { href: "/text-tools/case-converter", title: "Change capitalization", description: "Convert headings, sentences, or code identifiers.", icon: "Type" },
];

export const metadata = buildPageMetadata(config.title, config.description, "/text-tools");

export default function TextToolsPage() {
  return <CategoryPage config={config} path={`/${config.slug}`} heroAside={<TaskLinks items={tasks} />} />;
}
