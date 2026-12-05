import type { ReactNode } from "react";
import UtilityToolPage from "@/components/tool-page/UtilityToolPage";
import { getImageTool, getRelatedImageTools } from "@/lib/image/tools.config";

export default function ImageToolPage({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <UtilityToolPage
      categorySlug="image-tools"
      tool={getImageTool(slug)}
      related={getRelatedImageTools(slug)}
    >
      {children}
    </UtilityToolPage>
  );
}
