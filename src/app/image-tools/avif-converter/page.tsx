import BatchImageTool from "@/components/image/BatchImageTool";
import ImageToolPage from "@/components/image/ImageToolPage";
import { buildImageToolMetadata } from "@/lib/image/metadata";

export const metadata = buildImageToolMetadata("avif-converter");

export default function AvifConverterPage() {
  return (
    <ImageToolPage slug="avif-converter">
      <p className="mb-3 text-sm text-text-2">Add an AVIF to save it as JPG. Choose PNG after adding the file to keep transparent areas.</p>
      <BatchImageTool
        mode="convert"
        defaultFormat="jpeg"
        formats={["jpeg", "png", "webp", "avif"]}
      />
    </ImageToolPage>
  );
}
