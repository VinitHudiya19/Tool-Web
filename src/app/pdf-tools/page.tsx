import { buildPageMetadata } from "@/lib/seo/metadata";
import { CATEGORIES_CONFIG } from "@/lib/categories.config";
import CategoryPage from "@/components/category/CategoryPage";
import TaskLinks from "@/components/category/TaskLinks";

const config = CATEGORIES_CONFIG["pdf-tools"];

const tasks = [
  { href: "/pdf-tools/merge-pdf", title: "Combine PDF files", description: "Put reports, scans, or attachments into one PDF.", icon: "FileText" },
  { href: "/pdf-tools/compress-pdf", title: "Reduce PDF file size", description: "Compare sizes before downloading a smaller copy.", icon: "FileArchive" },
  { href: "/pdf-tools/jpg-to-pdf", title: "Turn photos into a PDF", description: "Put JPG, PNG, or WebP images in page order.", icon: "Images" },
];

export const metadata = buildPageMetadata(config.title, config.description, "/pdf-tools");

export default function PDFToolsPage() {
  return <CategoryPage config={config} path={`/${config.slug}`} heroAside={<TaskLinks items={tasks} />} />;
}
