import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import { getCategoryThemeVars } from "@/lib/categories/theme";
import { buildBreadcrumbSchema, buildFAQPageSchema, buildSoftwareApplicationSchema, buildWebPageSchema } from "@/lib/seo/schema";
import { FaqSection, type Faq } from "./sections";

export interface StandaloneToolDetails {
  name: string;
  title: string;
  description: string;
  path: string;
  category: { name: string; path: string };
  faqs: Faq[];
}

export default function StandaloneToolPage({ details, tool, children }: {
  details: StandaloneToolDetails;
  tool: ReactNode;
  children: ReactNode;
}) {
  const { name, title, description, path, category, faqs } = details;
  return (
    <>
      <JsonLd schema={[
        buildWebPageSchema({ name: title, description, path }),
        buildBreadcrumbSchema([{ name: "Home", path: "/" }, category, { name, path }]),
        buildSoftwareApplicationSchema({ name, description, path }),
        buildFAQPageSchema(faqs, path),
      ]} />
      <Header />
      <main className="mx-auto w-full max-w-[940px] flex-1 px-5 pb-12 pt-8 sm:px-8" style={getCategoryThemeVars("blue")}>
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-text-2">
          <Link href="/" className="hover:text-primary">Home</Link>
          <ChevronRight size={13} aria-hidden="true" />
          <Link href={category.path} className="hover:text-primary">{category.name}</Link>
          <ChevronRight size={13} aria-hidden="true" />
          <span aria-current="page" className="font-semibold text-text-custom">{name}</span>
        </nav>
        <h1 className="text-4xl font-extrabold tracking-tight text-text-custom">{name}</h1>
        <p className="mb-7 mt-3 max-w-[65ch] leading-7 text-text-2">{description}</p>
        <section aria-label={`${name} tool`} className="mb-10">{tool}</section>
        <div className="space-y-4 border-t border-border-custom py-8 leading-7 text-text-2 [&_a]:font-semibold [&_a]:text-primary [&_a]:underline [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-text-custom">{children}</div>
        <FaqSection title={`${name} questions`} faqs={faqs} />
      </main>
      <Footer />
    </>
  );
}
