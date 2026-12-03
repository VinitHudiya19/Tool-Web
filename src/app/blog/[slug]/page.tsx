import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { GUIDE_PATH, GUIDES, guidePath } from "@/lib/seo/guides";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { absoluteUrl, buildBreadcrumbSchema, buildWebPageSchema, SITE_URL } from "@/lib/seo/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map(({ slug }) => ({ slug }));
}

type PageProps = { params: Promise<{ slug: string }> };

async function resolveGuide(params: PageProps["params"]) {
  const { slug } = await params;
  const guide = GUIDES.find((item) => item.slug === slug);
  if (!guide) notFound();
  return guide;
}

export async function generateMetadata({ params }: PageProps) {
  const guide = await resolveGuide(params);
  return buildPageMetadata(guide.title, guide.description, guidePath(guide.slug));
}

export default async function GuidePage({ params }: PageProps) {
  const guide = await resolveGuide(params);
  const path = guidePath(guide.slug);
  return (
    <>
      <JsonLd schema={[
        buildWebPageSchema({ name: guide.title, description: guide.description, path }),
        buildBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Guides", path: GUIDE_PATH }, { name: guide.title, path }]),
        {
          "@context": "https://schema.org",
          "@type": "Article",
          "@id": `${absoluteUrl(path)}#article`,
          headline: guide.title,
          description: guide.description,
          mainEntityOfPage: { "@id": `${absoluteUrl(path)}#webpage` },
          publisher: { "@id": `${SITE_URL}#organization` },
          inLanguage: "en",
        },
      ]} />
      <Header />
      <main className="mx-auto w-full max-w-[860px] flex-1 px-5 py-12 sm:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-text-2">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href={GUIDE_PATH} className="hover:text-primary">Guides</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{guide.category}</span>
        </nav>
        <article>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight">{guide.title}</h1>
          <p className="mt-3 leading-7 text-text-2">{guide.description}</p>
          <Link href={guide.tool.href} className="mt-5 inline-flex rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-h">Open {guide.tool.name}</Link>
          <div className="mt-9 space-y-7 border-t border-border-custom pt-7">
            {guide.sections.map(({ heading, text }) => (
              <section key={heading}>
                <h2 className="mb-2 text-xl font-bold">{heading}</h2>
                <p className="leading-7 text-text-2">{text}</p>
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
