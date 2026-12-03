import { buildPageMetadata } from "@/lib/seo/metadata";
import { CATEGORIES_CONFIG } from "@/lib/categories.config";
import TaskLinks from "@/components/category/TaskLinks";
import CategoryPage from "@/components/category/CategoryPage";

const config = CATEGORIES_CONFIG["business-tools"];

const tasks = [
  { href: "/business-tools/quote-generator", title: "Create a quote", description: "Show the proposed price, scope, and valid-until date.", icon: "FileSignature" },
  { href: "/business-tools/invoice-generator", title: "Create an invoice", description: "Request payment with an itemized PDF.", icon: "FileText" },
  { href: "/business-tools/receipt-generator", title: "Record a payment", description: "Download a receipt showing the amount paid.", icon: "Receipt" },
];

export const metadata = buildPageMetadata(config.title, config.description, "/business-tools");

export default function BusinessToolsPage() {
  return <CategoryPage heroAside={<TaskLinks items={tasks} />} config={config} path={`/${config.slug}`} />;
}
