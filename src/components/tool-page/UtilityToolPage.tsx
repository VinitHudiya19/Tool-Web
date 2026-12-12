import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, ServerCog, ShieldCheck } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import { ToolIcon } from "@/components/ui/ToolCard";
import { getToolPath } from "@/lib/categories/tool-path";
import { getCategoryThemeVars } from "@/lib/categories/theme";
import type { SeoToolConfig } from "@/lib/seo-tools/types";
import {
  buildBreadcrumbSchema,
  buildFAQPageSchema,
  buildHowToSchema,
  buildSoftwareApplicationSchema,
  buildWebPageSchema,
} from "@/lib/seo/schema";
import { BenefitsSection, ExamplesSection, FaqSection, HowToSection, LimitationsSection } from "./sections";
import ToolGuideLinks from "./ToolGuideLinks";

const categories = {
  "developer-tools": { name: "Developer Tools", accent: "purple", privacy: "Code and files are processed in your browser." },
  "business-tools": { name: "Business Tools", accent: "teal", privacy: "Client details stay in your browser." },
  "pdf-tools": { name: "PDF Tools", accent: "coral", privacy: "Your files are processed in your browser." },
  "image-tools": { name: "Image Tools", accent: "pink", privacy: "Your images are processed in your browser." },
  "text-tools": { name: "Text Tools", accent: "blue", privacy: "Your text is processed in your browser." },
  "seo-tools": { name: "SEO Tools", accent: "amber", privacy: "Your browser generates the output." },
};

export default function UtilityToolPage({ categorySlug, tool, related, processing, children }: {
  categorySlug: keyof typeof categories;
  tool: SeoToolConfig;
  related: SeoToolConfig[];
  processing?: { note: string; onServer: boolean };
  children: ReactNode;
}) {
  const { name, accent, privacy } = categories[categorySlug];
  const categoryLabel = /^(PDF|SEO) /.test(name) ? name.replace("Tools", "tools") : name.toLowerCase();
  const ProcessingIcon = processing?.onServer ? ServerCog : ShieldCheck;
  const categoryPath = `/${categorySlug}`;
  const path = getToolPath({ slug: tool.slug, categorySlug });
  const crumbs = [{ name: "Home", path: "/" }, { name, path: categoryPath }, { name: tool.name, path }];
  const sections = [
    { label: "Open tool", href: "#tool" },
    { label: "How to use", href: "#how-to-use" },
    { label: "Examples", href: "#examples" },
    { label: "Questions", href: "#faq" },
  ];

  return (
    <>
      <JsonLd schema={[
        buildWebPageSchema({ name: tool.title, description: tool.description, path }),
        buildBreadcrumbSchema(crumbs),
        buildSoftwareApplicationSchema({
          name: tool.name,
          description: tool.description,
          path,
          applicationCategory: tool.applicationCategory,
          featureList: tool.features,
        }),
        buildHowToSchema({ name: `How to use the ${tool.name}`, description: tool.description, path, steps: tool.steps }),
        buildFAQPageSchema(tool.faqs, path),
      ]} />
      <div className="flex min-h-screen flex-col" style={getCategoryThemeVars(accent)}>
        <div className="sticky top-0 z-50 print:hidden"><Header /></div>
        <main className="flex-1" data-utility-tool>
          <header className="home-hero border-b border-[#e3e7f3] print:hidden">
            <div className="mx-auto max-w-[1264px] px-5 pb-7 pt-6 sm:px-8 sm:pb-9">
              <nav aria-label="Breadcrumb" className="mb-5">
                <ol className="flex flex-wrap items-center gap-2 text-sm text-[#535c73]">
                  {crumbs.map((crumb, index) => (
                    <li key={crumb.path} className="flex items-center gap-2">
                      {index > 0 && <ChevronRight size={13} aria-hidden="true" />}
                      {index === crumbs.length - 1
                        ? <span aria-current="page" className="font-semibold text-[#222642]">{crumb.name}</span>
                        : <Link href={crumb.path} prefetch={false} className="hover:text-primary hover:underline">{crumb.name}</Link>}
                    </li>
                  ))}
                </ol>
              </nav>
              <div className="flex items-center gap-3 sm:gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#e1e3f4] bg-white text-[var(--cat-accent)] shadow-custom-sm sm:size-13" aria-hidden="true">
                  <ToolIcon name={tool.iconName} size={24} />
                </span>
                <h1 className="text-[clamp(1.9rem,4.6vw,3.3rem)] font-extrabold leading-tight tracking-[-0.045em] text-[#14172e]">{tool.h1}</h1>
              </div>
              <p className="mt-3 max-w-[74ch] text-base leading-7 text-[#495269]">{tool.intro}</p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                <nav aria-label="Page sections" className="flex flex-wrap gap-1.5">
                  {sections.map(({ label, href }) => (
                    <a key={href} href={href} className={`inline-flex min-h-9 items-center rounded-lg px-3 text-sm font-semibold transition-colors ${href === "#tool" ? "bg-primary text-white hover:bg-primary-h" : "border border-[#dce1ef] bg-white/85 text-[#343c58] hover:border-primary/50 hover:text-primary"}`}>
                      {label}
                    </a>
                  ))}
                </nav>
                <p className="inline-flex items-center gap-2 text-sm text-[#495269]">
                  <ProcessingIcon size={16} className="shrink-0 text-[var(--cat-accent)]" aria-hidden="true" />
                  {processing?.note ?? privacy}
                </p>
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-[1264px] px-5 py-7 sm:px-8 sm:py-10 print:max-w-none print:p-0">
            <section id="tool" aria-label={`${tool.name} tool`} className="mb-10 print:mb-0">{children}</section>
            <div className="print:hidden">
              <ToolGuideLinks path={path} />
              <HowToSection toolName={tool.name} steps={tool.steps} />
              <ExamplesSection toolName={tool.name} examples={tool.examples} />
              <BenefitsSection title={`What the ${tool.name} gives you`} benefits={tool.benefits} />
              <LimitationsSection title={`${tool.name} limitations`} limitations={tool.limitations} />
              <FaqSection title={`${tool.name} questions`} faqs={tool.faqs} />
              <section className="border-t border-border-custom py-10">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-2xl font-bold tracking-tight text-[#14172e]">Related {categoryLabel}</h2>
                  <Link href={categoryPath} prefetch={false} className="flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                    Browse {categoryLabel} <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link href={getToolPath({ slug: item.slug, categorySlug })} prefetch={false} className="group flex h-full flex-col gap-2.5 rounded-xl border border-[#e4e7f3] bg-white p-4 transition-colors hover:border-primary/40 hover:bg-[#fafaff]">
                        <span className="flex items-center justify-between">
                          <span className="flex size-9 items-center justify-center rounded-lg bg-[var(--cat-surface)] text-[var(--cat-accent)]" aria-hidden="true">
                            <ToolIcon name={item.iconName} size={18} />
                          </span>
                          <ArrowUpRight size={15} className="text-[#626c87] group-hover:text-primary" aria-hidden="true" />
                        </span>
                        <span className="font-semibold text-[#222642] group-hover:text-primary">{item.name}</span>
                        <span className="text-sm leading-5 text-[#535c73]">{item.description}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </main>
        <div className="print:hidden"><Footer /></div>
      </div>
    </>
  );
}
