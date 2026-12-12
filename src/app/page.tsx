import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown, CircleCheck, LayoutGrid, ShieldCheck } from "lucide-react";

import HomeSearch from "@/components/ui/HomeSearch";
import JsonLd from "@/components/seo/JsonLd";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import CategoryCard from "@/components/ui/CategoryCard";
import { ToolIcon } from "@/components/ui/ToolCard";
import { getActiveCategories, getLiveTools } from "@/lib/categories/derive";
import { getToolPath } from "@/lib/categories/tool-path";
import { buildPageMetadata, HOME_DESCRIPTION, HOME_TITLE } from "@/lib/seo/metadata";
import { buildFAQPageSchema, buildWebPageSchema } from "@/lib/seo/schema";

export const metadata = buildPageMetadata(HOME_TITLE, HOME_DESCRIPTION, "/", { brandTitle: true });

const QUICK_START = [
  { slug: "merge-pdf", label: "Combine PDF files", detail: "Put several documents into one PDF.", color: "bg-rose-50 text-rose-700" },
  { slug: "image-compressor", label: "Compress an image", detail: "Make a JPG, PNG or WebP smaller.", color: "bg-amber-50 text-amber-800" },
  { slug: "word-counter", label: "Count words", detail: "Check length and estimate reading time.", color: "bg-sky-50 text-sky-700" },
  { slug: "json-viewer", label: "View JSON", detail: "Explore JSON as an expandable tree.", color: "bg-violet-50 text-violet-700" },
];

const TASK_LINKS = [
  {
    heading: "Meet an upload limit",
    links: [
      { href: "/compress-image-to-100kb", label: "Compress an image to 100 KB" },
      { href: "/pdf-tools/compress-pdf", label: "Reduce PDF file size" },
      { href: "/blog/pdf-compress-free", label: "Choose a PDF compression setting" },
    ],
  },
  {
    heading: "Plan your finances",
    links: [
      { href: "/calculators/finance/sip-calculator", label: "Compare regular and step-up SIP returns" },
      { href: "/calculators/finance/emi-calculator", label: "Estimate a loan EMI" },
      { href: "/gst-calculator", label: "Add or remove GST" },
      { href: "/calculators/finance", label: "Browse financial calculators" },
    ],
  },
  {
    heading: "Work with files and data",
    links: [
      { href: "/data-converter", label: "Convert storage units" },
      { href: "/developer-tools/json-compare", label: "Compare two JSON files" },
      { href: "/image-tools/webp-converter", label: "Convert JPG or PNG to WebP" },
    ],
  },
  {
    heading: "Everyday calculators",
    links: [
      { href: "/calculators/age-calculator", label: "Find your age on a cutoff date" },
      { href: "/calculators/education/gpa-calculator", label: "Calculate GPA by credit hours" },
      { href: "/calculators/health/bmi-calculator", label: "Compare adult BMI references" },
    ],
  },
];

const FAQS = [
  { question: "What is QuickToolz?", answer: "QuickToolz is a collection of free online tools for editing PDFs and images, formatting code and text, running calculations, creating business documents, and building SEO metadata." },
  { question: "Do I need an account to use QuickToolz?", answer: "You can use the tools without creating an account or installing an app. Open a tool in your browser to get started." },
  { question: "Are my PDFs and images uploaded?", answer: "PDF and image files are processed in your browser, including when you compress or unlock a PDF. The Canonical Tag Checker sends the public URL you enter to our server so it can inspect the page’s tags." },
  { question: "Can I use QuickToolz on my phone?", answer: "Yes. Open QuickToolz in your mobile browser. Large files may take longer to process on devices with limited memory." },
  { question: "Which tool should I use to make a file smaller?", answer: "Use Compress PDF for a PDF and Image Compressor for a JPG, PNG, or WebP. Start with the original file and check the quality of the downloaded copy." },
];

export default function HomePage() {
  const tools = getLiveTools();
  const categories = getActiveCategories();
  const quickStart = QUICK_START.flatMap((entry) => {
    const tool = tools.find(({ slug }) => slug === entry.slug);
    return tool ? [{ ...entry, href: getToolPath(tool), iconName: tool.iconName }] : [];
  });

  return (
    <>
      <JsonLd schema={[
        buildWebPageSchema({ name: HOME_TITLE, description: HOME_DESCRIPTION, path: "/" }),
        buildFAQPageSchema(FAQS, "/"),
      ]} />
      <Header />

      <main id="main-content" className="flex-1">
        <section className="home-hero border-b border-[#e3e7f3] px-5 sm:px-8">
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] lg:gap-16 lg:py-[72px]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#dcdffe] bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#4039b5]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#574cf2]" aria-hidden="true" />
                {tools.length} free online tools
              </p>
              <h1 className="mt-5 text-[clamp(2.65rem,5.3vw,4.8rem)] leading-[1.02] font-extrabold tracking-[-0.064em] text-[#14172e]">
                Free online tools<br className="hidden sm:block" /> for <span className="text-[#4b40d4]">everyday work.</span>
              </h1>
              <p className="mt-5 max-w-[51ch] text-[17px] leading-7 text-[#495269]">
                Work with PDFs and images, count words, format code, or run a calculation. Pick a tool and get started right in your browser.
              </p>
              <HomeSearch tools={tools.map((tool) => ({
                name: tool.name,
                href: getToolPath(tool),
                description: tool.description,
                category: tool.category,
              }))} />
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-medium text-[#495269]">
                <li className="flex items-center gap-1.5"><CircleCheck size={15} className="text-primary" aria-hidden="true" /> No account required</li>
                <li className="flex items-center gap-1.5"><ShieldCheck size={15} className="text-primary" aria-hidden="true" /> PDFs and images stay on your device</li>
              </ul>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#e1e3f4] bg-white shadow-[0_18px_56px_-29px_#25298555]">
              <div className="flex items-center gap-2.5 border-b border-[#eceef7] px-5 py-3.5 sm:px-6">
                <LayoutGrid size={17} className="text-primary" aria-hidden="true" />
                <h2 className="text-sm font-bold text-[#222642]">Quick start</h2>
              </div>
              <ul className="divide-y divide-[#edf0f6] px-2.5 py-1 sm:px-3">
                {quickStart.map(({ slug, href, label, detail, iconName, color }) => (
                  <li key={slug}>
                    <Link href={href} prefetch={false} className="group flex items-center gap-3.5 rounded-xl px-2.5 py-3.5 transition-colors hover:bg-[#f5f5ff] sm:px-3">
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${color}`} aria-hidden="true">
                        <ToolIcon name={iconName} size={19} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold text-[#222642] group-hover:text-primary">{label}</span>
                        <span className="mt-0.5 block text-[13px] leading-5 text-[#5e667d]">{detail}</span>
                      </span>
                      <ArrowUpRight size={16} className="shrink-0 text-[#626c87] group-hover:text-primary" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/all-tools" className="group flex items-center justify-between gap-3 border-t border-[#eceef7] bg-[#fafaff] px-5 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-[#f1f0ff] sm:px-6">
                Browse all {tools.length} tools <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section id="categories" aria-labelledby="categories-title" className="mx-auto max-w-[1264px] scroll-mt-24 px-5 py-12 sm:px-8 sm:py-16">
          <h2 id="categories-title" className="text-3xl font-extrabold tracking-[-0.035em] text-[#14172e] sm:text-4xl">Browse by category</h2>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => <CategoryCard key={category.slug} {...category} />)}
          </div>
        </section>

        <section aria-labelledby="task-links-title" className="border-t border-[#e7e9f4] bg-white px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-[1200px]">
            <h2 id="task-links-title" className="text-3xl font-extrabold tracking-[-0.035em] text-[#14172e]">Find a tool by task</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TASK_LINKS.map(({ heading, links }) => (
                <div key={heading} className="rounded-xl border border-[#e4e7f3] px-5 py-4">
                  <h3 className="font-bold text-[#222642]">{heading}</h3>
                  <ul className="mt-2 divide-y divide-[#edf0f6]">
                    {links.map(({ href, label }) => (
                      <li key={href}>
                        <Link href={href} prefetch={false} className="group flex items-center justify-between gap-3 rounded-md py-2.5 text-sm text-[#535c73] hover:text-primary">
                          {label} <ArrowUpRight size={15} className="shrink-0 text-primary" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="quicktoolz-faq" className="border-t border-[#e7e9f4] bg-[#f8f9ff] px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto grid max-w-[1200px] gap-7 md:grid-cols-[1fr_1.65fr] md:gap-12">
            <div>
              <h2 id="quicktoolz-faq" className="text-3xl font-extrabold tracking-[-0.035em] text-[#14172e]">Questions about QuickToolz</h2>
              <p className="mt-3 max-w-[32ch] text-sm leading-6 text-[#535c73]">Have a question about a tool? <Link href="/contact" className="font-semibold text-primary underline underline-offset-4">Contact the QuickToolz team</Link>.</p>
            </div>
            <div className="overflow-hidden rounded-xl border border-[#e4e7f3] bg-white">
              {FAQS.map(({ question, answer }) => (
                <details key={question} className="group border-b border-[#edf0f6] last:border-b-0">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4.5 text-sm font-bold text-[#222642] transition-colors hover:bg-[#f8f9ff] [&::-webkit-details-marker]:hidden">
                    {question}<ChevronDown size={16} className="shrink-0 text-primary transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="px-5 pb-4.5 text-sm leading-6 text-[#535c73]">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
