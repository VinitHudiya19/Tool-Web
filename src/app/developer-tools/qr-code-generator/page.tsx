import Link from "next/link";
import QrCodeTool from "./QrCodeTool";
import DevToolPage from "@/components/dev/DevToolPage";
import { buildDevToolMetadata } from "@/lib/dev/metadata";

export const metadata = buildDevToolMetadata("qr-code-generator");

export default function QrCodeGeneratorPage() {
  return (
    <DevToolPage slug="qr-code-generator">
      <QrCodeTool />
      <p className="mt-4 text-sm">
        <Link href="/blog/qr-code-generator-guide" className="font-semibold text-primary underline underline-offset-4">Read the QR code printing and scanning guide</Link>
      </p>
    </DevToolPage>
  );
}
