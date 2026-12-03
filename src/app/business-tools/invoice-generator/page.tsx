import Link from "next/link";
import BusinessToolPage from "@/components/business/BusinessToolPage";
import DocumentBuilder from "@/components/business/DocumentBuilder";
import { buildBusinessToolMetadata } from "@/lib/business/metadata";

export const metadata = buildBusinessToolMetadata("invoice-generator");

export default function InvoiceGeneratorPage() {
  return (
    <BusinessToolPage slug="invoice-generator">
      <DocumentBuilder kind="invoice" />
      <p className="mt-4 text-sm print:hidden">
        <Link href="/gst-calculator" className="font-semibold text-primary underline underline-offset-4">Calculate Indian GST for your invoice</Link>
      </p>
    </BusinessToolPage>
  );
}
