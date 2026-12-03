import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE } from "@/lib/site.config";
import { absoluteUrl } from "@/lib/seo/schema";
import { buildPageMetadata, HOME_DESCRIPTION, HOME_TITLE } from "@/lib/seo/metadata";
import JsonLd from "@/components/seo/JsonLd";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";

const homeUrl = absoluteUrl("/");

export const metadata: Metadata = {
  ...buildPageMetadata(HOME_TITLE, HOME_DESCRIPTION, "/", { brandTitle: true }),
  metadataBase: new URL(SITE.url),
  title: { default: `${HOME_TITLE} | ${SITE.name}`, template: `%s | ${SITE.name}` },
  alternates: undefined,
  manifest: "/manifest.json",
  robots: {
    googleBot: { "max-image-preview": "large" },
  },
};

export const viewport: Viewport = { themeColor: "#4F46E5" };

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE.url}#website`,
      name: SITE.name,
      url: homeUrl,
      publisher: { "@id": `${SITE.url}#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE.url}#organization`,
      name: SITE.name,
      url: homeUrl,
      logo: absoluteUrl("/logo.png"),
      email: SITE.contactEmail,
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-[#111827]">
        <JsonLd schema={siteSchema} />
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
