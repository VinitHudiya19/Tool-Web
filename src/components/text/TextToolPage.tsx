import type { ReactNode } from "react";
import UtilityToolPage from "@/components/tool-page/UtilityToolPage";
import { getRelatedTextTools, getTextTool } from "@/lib/text/tools.config";

export default function TextToolPage({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <UtilityToolPage
      categorySlug="text-tools"
      tool={getTextTool(slug)}
      related={getRelatedTextTools(slug)}
    >
      {children}
    </UtilityToolPage>
  );
}
