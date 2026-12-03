import type { Metadata } from "next";
import { absoluteUrl, SITE_NAME } from "./schema";

export const HOME_TITLE = "Free Online Tools for PDFs, Images & More";
export const HOME_DESCRIPTION =
  "Merge PDFs, compress images, count words, format code, or calculate loan payments. Use QuickToolz free in your browser, with no account required.";

const shareImage = {
  url: absoluteUrl("/social-card.png"),
  width: 1200,
  height: 630,
  alt: "QuickToolz — Free online tools for everyday work",
};

export function buildPageMetadata(
  title: string,
  description: string,
  path: string,
  { brandTitle = false }: { brandTitle?: boolean } = {},
): Metadata {
  const url = absoluteUrl(path);
  const brandedTitle = `${title} | ${SITE_NAME}`;
  return {
    title: { absolute: brandTitle ? brandedTitle : title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      url,
      title: brandedTitle,
      description,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description,
      images: [shareImage],
    },
  };
}
