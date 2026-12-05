import { buildPageMetadata } from "@/lib/seo/metadata";
import { CATEGORIES_CONFIG } from "@/lib/categories.config";
import CategoryPage from "@/components/category/CategoryPage";
import TaskLinks from "@/components/category/TaskLinks";

const config = CATEGORIES_CONFIG["image-tools"];

const tasks = [
  { href: "/compress-image-to-100kb", title: "Make an image 100 KB or smaller", description: "Check the final file size before uploading to a form.", icon: "ImageDown" },
  { href: "/image-tools/image-resizer", title: "Resize a photo in pixels", description: "Set the width or height and keep its proportions.", icon: "Scaling" },
  { href: "/image-tools/webp-converter", title: "Convert images to WebP", description: "Convert JPG or PNG for the web and compare file sizes.", icon: "FileImage" },
];

export const metadata = buildPageMetadata(config.title, config.description, "/image-tools");

export default function ImageToolsPage() {
  return <CategoryPage config={config} path={`/${config.slug}`} heroAside={<TaskLinks items={tasks} />} />;
}
