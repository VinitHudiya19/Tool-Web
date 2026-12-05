import type { ReactNode } from "react";
import UtilityToolPage from "@/components/tool-page/UtilityToolPage";
import { getPdfTool, getRelatedPdfTools } from "@/lib/pdf/tools.config";

export default function PdfToolPage({ slug, children }: { slug: string; children: ReactNode }) {
  const tool = getPdfTool(slug);

  return (
    <UtilityToolPage
      categorySlug="pdf-tools"
      tool={tool}
      related={getRelatedPdfTools(slug)}
      processing={{ note: tool.processingNote, onServer: tool.processing === "server" }}
    >
      {children}
    </UtilityToolPage>
  );
}
