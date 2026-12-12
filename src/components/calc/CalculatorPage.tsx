import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, Lock } from "lucide-react";

import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { ToolIcon } from "@/components/ui/ToolCard";
import {
  BenefitsSection,
  ExamplesSection,
  FaqSection,
  HowToSection,
  LimitationsSection,
} from "@/components/tool-page/sections";
import {
  Disclaimer,
  FormulaBlock,
  QuickAnswer,
  ReferenceTable,
  Sources,
  WorkedExample,
} from "@/components/calc/sections";
import { getCategoryThemeVars } from "@/lib/categories/theme";
import { getCalculator, getRelatedCalculators } from "@/lib/calc/tools.config";
import ToolGuideLinks from "@/components/tool-page/ToolGuideLinks";
import { getCalculatorPath } from "@/lib/calc/types";
import {
  buildBreadcrumbSchema,
  buildDefinedTermSchema,
  buildFAQPageSchema,
  buildHowToSchema,
  buildSoftwareApplicationSchema,
  buildWebPageSchema,
} from "@/lib/seo/schema";

const GROUP_LABELS: Record<string, string> = {
  finance: "Financial Calculators",
  health: "Health Calculators",
  education: "Education Calculators",
};

/** Keeps calculator inputs interactive and the supporting content in the initial HTML. */
export default function CalculatorPage({
  slug,
  children,
}: {
  slug: string;
  children: ReactNode;
}) {
  const config = getCalculator(slug);
  const related = getRelatedCalculators(slug);
  const path = getCalculatorPath(config);

  const groupLabel = config.group ? GROUP_LABELS[config.group] : null;
  const groupPath = config.group ? `/calculators/${config.group}` : null;

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Calculators", path: "/calculators" },
    ...(groupLabel && groupPath ? [{ name: groupLabel, path: groupPath }] : []),
    { name: config.name, path },
  ];

  const schema = [
    buildWebPageSchema({ name: config.title, description: config.description, path }),
    buildBreadcrumbSchema(crumbs),
    buildSoftwareApplicationSchema({
      name: config.name,
      description: config.description,
      path,
      applicationCategory: config.applicationCategory,
      featureList: config.features,
    }),
    buildHowToSchema({
      name: `How to use the ${config.name}`,
      description: config.description,
      path,
      steps: config.steps,
    }),
    buildFAQPageSchema(
      [
        { question: config.primaryQuestion, answer: config.quickAnswer },
        ...config.faqs.map(({ question, answer }) => ({ question, answer })),
      ],
      path,
    ),
    buildDefinedTermSchema({
      term: config.term,
      definition: config.termDefinition,
      path,
      formula: config.formula,
    }),
  ];

  const sections = [
    { href: "#calculator", label: "Calculator" },
    { href: "#how-to-use", label: "How to use" },
    ...(config.formula ? [{ href: "#formula", label: "Formula" }] : []),
    ...(config.workedExample ? [{ href: "#worked-example", label: "Worked example" }] : []),
    ...(config.faqs.length ? [{ href: "#faq", label: "Questions" }] : []),
  ];

  return (
    <>
      <JsonLd schema={schema} />

      {/* Blue is the calculator category accent. */}
      <div className="flex min-h-screen flex-col" style={getCategoryThemeVars("blue")}>
        <Header />

        <main data-calculator className="mx-auto w-full max-w-[1200px] flex-grow px-4 py-8 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-text-2">
              {crumbs.map((crumb, index) => {
                const isLast = index === crumbs.length - 1;
                return (
                  <li key={crumb.path} className="flex items-center gap-1.5">
                    {index > 0 && (
                      <ChevronRight size={12} className="opacity-40" aria-hidden="true" />
                    )}
                    {isLast ? (
                      <span aria-current="page" className="font-semibold text-text-custom">
                        {crumb.name}
                      </span>
                    ) : (
                      <Link href={crumb.path} className="transition-colors hover:text-primary">
                        {crumb.name}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <header className="mb-5 rounded-2xl border border-[#dfe6f2] bg-[#f6f9ff] p-5 sm:p-7">
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[var(--cat-accent)] shadow-custom-sm" aria-hidden="true">
                <ToolIcon name={config.iconName} size={22} />
              </span>
              <h1 className="text-[clamp(1.9rem,4.4vw,3rem)] font-extrabold leading-tight tracking-[-0.04em] text-text-custom">
                {config.h1}
              </h1>
            </div>
            <p id="calculator-intro" className="mt-3 max-w-[76ch] text-base leading-7 text-text-2">
              {config.intro}
            </p>
          </header>

          <nav aria-label="Calculator sections" className="mb-5 flex flex-wrap gap-1.5">
            {sections.map(({ href, label }) => (
              <a key={href} href={href} className="rounded-lg border border-border-custom px-3 py-2 text-sm font-semibold text-text-2 hover:border-[var(--cat-border)] hover:bg-[#f6f9ff] hover:text-[var(--cat-accent)]">
                {label}
              </a>
            ))}
          </nav>

          <section id="calculator" aria-label={`${config.name} tool`} className="mb-9 scroll-mt-24">
            <Disclaimer config={config} />
            {children}
            <p className="mt-3 flex items-center gap-2 text-sm text-text-2">
              <Lock size={15} className="shrink-0 text-[var(--cat-accent)]" aria-hidden="true" />
              Your inputs are processed in your browser.
            </p>
          </section>

          <QuickAnswer config={config} />
          <ToolGuideLinks path={path} />
          <HowToSection toolName={config.name} steps={config.steps} />
          <FormulaBlock config={config} />
          <WorkedExample config={config} />
          <ReferenceTable config={config} />
          <ExamplesSection toolName={config.name} examples={config.examples} />
          <BenefitsSection
            title={`What the ${config.name} gives you`}
            benefits={config.benefits}
          />
          <LimitationsSection
            title={`${config.name} limitations`}
            limitations={config.limitations}
          />
          <Sources config={config} />
          <FaqSection title={`${config.name} questions`} faqs={config.faqs} />

          {related.length > 0 && (
            <section className="border-t border-border-custom py-14">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-bold tracking-tight text-text-custom sm:text-3xl">Related calculators</h2>
                <Link href={groupPath ?? "/calculators"} className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                  {groupLabel ?? "All calculators"} <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={getCalculatorPath(item)}
                    prefetch={false}
                    className="group flex flex-col gap-3 rounded-custom-md border border-border-custom bg-bg p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-custom-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
                  >
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-custom-sm"
                      style={{ background: "var(--cat-surface)", color: "var(--cat-accent)" }}
                    >
                      <ToolIcon name={item.iconName} size={18} />
                    </span>
                    <span className="text-[15px] font-semibold text-text-custom">
                      {item.name}
                    </span>
                    <span className="line-clamp-2 text-[13px] leading-relaxed text-text-2">
                      {item.description}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </main>

        <Footer />
      </div>
    </>
  );
}
