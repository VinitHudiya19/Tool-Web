import type { NextConfig } from "next";

// Preserve old tool URLs and incorrect links from earlier directories.
const movedPaths: Record<string, string> = {
  "/finance-calculators": "/calculators/finance",
  "/home-loan-calculator": "/calculators/finance/emi-calculator",
  "/privacy-policy": "/privacy",
  "/opengraph-image": "/social-card.png",
  "/merge-pdf": "/pdf-tools/merge-pdf",
  "/split-pdf": "/pdf-tools/split-pdf",
  "/compress-pdf": "/pdf-tools/compress-pdf",
  "/pdf-editor": "/pdf-tools/edit-pdf",
  "/pdf-to-jpg": "/pdf-tools/pdf-to-jpg",
  "/image-to-pdf": "/pdf-tools/jpg-to-pdf",
  "/compress-image": "/image-tools/image-compressor",
  "/emi-calculator": "/calculators/finance/emi-calculator",
  "/sip-calculator": "/calculators/finance/sip-calculator",
  "/calculators/roi-calculator": "/calculators/finance/roi-calculator",
  "/calculators/profit-margin-calculator": "/calculators/finance/profit-margin-calculator",
  "/word-counter": "/text-tools/word-counter",
  "/case-converter": "/text-tools/case-converter",
  "/qr-code-generator": "/developer-tools/qr-code-generator",
};

const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(movedPaths).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
