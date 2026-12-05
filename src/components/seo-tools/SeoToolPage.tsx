import type { ReactNode } from "react";
import UtilityToolPage from "@/components/tool-page/UtilityToolPage";
import { getRelatedSeoTools, getSeoTool } from "@/lib/seo-tools/tools.config";

const canonicalProcessing = {
  note: "QuickToolz fetches the public URL you enter to check its canonical tag.",
  onServer: true,
};

export default function SeoToolPage({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <UtilityToolPage
      categorySlug="seo-tools"
      tool={getSeoTool(slug)}
      related={getRelatedSeoTools(slug)}
      processing={slug === "canonical-tag-checker" ? canonicalProcessing : undefined}
    >
      {children}
    </UtilityToolPage>
  );
}
