import DevToolPage from "@/components/dev/DevToolPage";
import { buildDevToolMetadata } from "@/lib/dev/metadata";
import DataStorageTool from "./DataStorageTool";

const slug = "data-converter";
export const metadata = buildDevToolMetadata(slug);

export default function DataConverterPage() {
  return (
    <DevToolPage slug={slug}>
      <DataStorageTool />
      <p className="mt-3 text-sm text-text-2">
        See the <a href="https://www.bipm.org/en/si-brochure-9" className="font-semibold text-primary underline underline-offset-4">BIPM SI Brochure</a> for decimal and binary prefixes.
      </p>
    </DevToolPage>
  );
}
