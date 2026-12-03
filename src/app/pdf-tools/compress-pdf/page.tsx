import Link from "next/link";
import PdfToolPage from "@/components/pdf/PdfToolPage";
import { buildPdfToolMetadata } from "@/lib/pdf/metadata";
import CompressTool from "./CompressTool";

export const metadata = buildPdfToolMetadata("compress-pdf");

export default function CompressPdfPage() {
  return (
    <PdfToolPage slug="compress-pdf">
      <CompressTool />
      <p className="mt-4 text-sm">
        <Link href="/blog/pdf-compress-free" className="font-semibold text-primary underline underline-offset-4">Read the PDF upload-size guide</Link>
      </p>
    </PdfToolPage>
  );
}
