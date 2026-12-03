import type { ReactNode } from "react";
import UtilityToolPage from "@/components/tool-page/UtilityToolPage";
import { getDevTool, getRelatedDevTools } from "@/lib/dev/tools.config";

export default function DevToolPage({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <UtilityToolPage categorySlug="developer-tools" tool={getDevTool(slug)} related={getRelatedDevTools(slug)}>
      {children}
    </UtilityToolPage>
  );
}
