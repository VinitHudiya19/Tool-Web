import type { Metadata } from "next";
import AllToolsPage from "@/components/category/AllToolsPage";
import { getTotalToolCount } from "@/lib/categories/derive";
import { buildPageMetadata } from "@/lib/seo/metadata";

const path = "/all-tools";
const title = "All Online Tools — QuickToolz Directory";
const description = `Browse ${getTotalToolCount()} free tools for PDF editing, image conversion, calculations, code, text, SEO, and business documents. Search the full directory.`;

type Props = { searchParams: Promise<{ q?: string | string[] }> };

function getQuery({ q }: Awaited<Props["searchParams"]>) {
  return (Array.isArray(q) ? q[0] : q)?.trim().slice(0, 120) ?? "";
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const metadata = buildPageMetadata(title, description, path);
  return getQuery(await searchParams)
    ? { ...metadata, title: "Tool Search", robots: { index: false, follow: true } }
    : metadata;
}

export default async function AllToolsRoute({ searchParams }: Props) {
  return <AllToolsPage query={getQuery(await searchParams)} />;
}
