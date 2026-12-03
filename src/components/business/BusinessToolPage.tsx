import type { ReactNode } from "react";
import UtilityToolPage from "@/components/tool-page/UtilityToolPage";
import { getBusinessTool, getRelatedBusinessTools } from "@/lib/business/tools.config";

export default function BusinessToolPage({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <UtilityToolPage categorySlug="business-tools" tool={getBusinessTool(slug)} related={getRelatedBusinessTools(slug)}>
      {children}
    </UtilityToolPage>
  );
}
