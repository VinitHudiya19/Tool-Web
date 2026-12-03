import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { SITE } from "@/lib/site.config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/seo/schema";

const title = "About QuickToolz";
const description = "Learn how QuickToolz builds free browser tools, handles your files, and responds to bug reports and tool suggestions.";
const path = "/about";

export const metadata = buildPageMetadata(title, description, path);

export default function AboutPage() {
  return (
    <>
      <JsonLd schema={[
        { ...buildWebPageSchema({ name: title, description, path }), "@type": "AboutPage", about: { "@id": `${SITE.url}#organization` } },
        buildBreadcrumbSchema([{ name: "Home", path: "/" }, { name: title, path }]),
      ]} />
      <Header />
      <main className="mx-auto w-full max-w-[840px] flex-1 px-5 py-12 sm:px-8 sm:py-16">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-sm text-text-2">
          <Link href="/" className="hover:text-primary">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">{title}</span>
        </nav>
        <h1 className="text-4xl font-extrabold tracking-tight text-text-custom sm:text-5xl">{title}</h1>
        <p className="mt-5 text-lg leading-8 text-text-2">QuickToolz makes free online tools for everyday tasks such as combining PDFs, resizing images, counting words, and estimating loan payments. Anyone can open a tool in their browser and use it without an account.</p>
        <div className="mt-9 space-y-7 border-t border-border-custom pt-7 text-[15px] leading-7 text-text-2">
          <section>
            <h2 className="mb-2 text-xl font-bold text-text-custom">How your files are handled</h2>
            <p>PDF and image processing happens on your device. The Canonical Tag Checker sends the public URL you enter to our server so it can read the page’s tags. The <Link href="/privacy" className="font-semibold text-primary underline underline-offset-4">privacy policy</Link> explains how these tools handle data.</p>
          </section>
          <section>
            <h2 className="mb-2 text-xl font-bold text-text-custom">How to check a result</h2>
            <p>Tool pages explain their inputs and limits and include worked examples so you can compare an expected result. Finance and health calculators provide estimates based on the inputs and assumptions shown on each page.</p>
          </section>
          <section>
            <h2 className="mb-2 text-xl font-bold text-text-custom">Get in touch</h2>
            <p><Link href="/contact" className="font-semibold text-primary underline underline-offset-4">Contact QuickToolz</Link> to ask a question or report a problem. Include the tool name and the steps you followed. You can also <Link href="/submit" className="font-semibold text-primary underline underline-offset-4">suggest a tool</Link>.</p>
          </section>
        </div>
        <Link href="/all-tools" className="mt-9 inline-flex rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-h">Browse all tools</Link>
      </main>
      <Footer />
    </>
  );
}
