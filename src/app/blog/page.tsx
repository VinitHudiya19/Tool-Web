import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { GUIDE_PATH, GUIDES, guidePath } from "@/lib/seo/guides";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { absoluteUrl, buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/seo/schema";

const title = "QuickToolz Guides";
const description = "Work through examples of monthly SIP returns, speech timing, application upload limits and QR codes. Each guide links to the tool used in the example.";
export const metadata = buildPageMetadata(title, description, GUIDE_PATH);

export default function GuidesPage() {
  return (
    <>
      <JsonLd schema={[
        { ...buildWebPageSchema({ name: title, description, path: GUIDE_PATH }), "@type": "CollectionPage" },
        buildBreadcrumbSchema([{ name: "Home", path: "/" }, { name: title, path: GUIDE_PATH }]),
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: GUIDES.map((guide, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: guide.title,
            url: absoluteUrl(guidePath(guide.slug)),
          })),
        },
      ]} />
      <Header />
      <main className="mx-auto w-full max-w-[1100px] flex-1 px-5 py-12 sm:px-8 sm:py-16">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-sm text-text-2">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Guides</span>
        </nav>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-[63ch] leading-7 text-text-2">{description}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {GUIDES.map((guide) => (
            <Link key={guide.slug} href={guidePath(guide.slug)} className="group flex flex-col gap-3 rounded-xl border border-border-custom p-5 transition-colors hover:border-primary/50 hover:bg-[#f8f7ff]">
              <span className="flex items-center justify-between text-xs font-semibold text-primary">
                {guide.category}<ArrowUpRight size={16} aria-hidden="true" />
              </span>
              <h2 className="text-xl font-bold group-hover:text-primary">{guide.title}</h2>
              <p className="text-sm leading-6 text-text-2">{guide.description}</p>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
