import BatchImageTool from "@/components/image/BatchImageTool";
import ImageToolPage from "@/components/image/ImageToolPage";
import { buildImageToolMetadata } from "@/lib/image/metadata";

const slug = "compress-image-to-100kb";
export const metadata = buildImageToolMetadata(slug);

export default function CompressTo100KbPage() {
  return (
    <ImageToolPage slug={slug}>
      <BatchImageTool mode="compress" defaultFormat="jpeg" allowKeepFormat defaultTargetKb={100} />
    </ImageToolPage>
  );
}
