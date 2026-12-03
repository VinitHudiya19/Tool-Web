import StandaloneToolPage from "@/components/tool-page/StandaloneToolPage";
import { buildPageMetadata } from "@/lib/seo/metadata";
import DataStorageTool from "./DataStorageTool";

const details = {
  name: "Data Storage Converter",
  title: "Data Storage Converter — Bytes, MB, GB & GiB",
  description: "Convert bytes, KB, MB, GB, TB and binary units like MiB and GiB. Compare decimal and binary storage sizes using exact unit factors.",
  path: "/data-converter",
  category: { name: "Developer Tools", path: "/developer-tools" },
  faqs: [
    { id: "gb-mb", question: "How many MB are in 1 GB?", answer: "One gigabyte is 1,000 megabytes. One gibibyte is 1,024 mebibytes." },
    { id: "tb-gib", question: "How much is 1 TB in GiB?", answer: "One decimal terabyte is approximately 931.32 GiB because it contains 1,000,000,000,000 bytes and one GiB contains 1,073,741,824 bytes." },
    { id: "bits", question: "What is the difference between a bit and a byte?", answer: "A byte contains eight bits. Storage sizes typically use bytes, while network speeds are often expressed in bits per second." },
    { id: "rounding", question: "Does the converter round the result?", answer: "The output is displayed with up to 12 significant digits, using scientific notation for very large or very small results." },
    { id: "which-unit", question: "Which units should I use for a file-size limit?", answer: "Use the units specified by the receiving app. If it gives an exact byte count, compare your file against that number." },
  ],
};

export const metadata = buildPageMetadata(details.title, details.description, details.path);

export default function DataConverterPage() {
  return (
    <StandaloneToolPage details={details} tool={<DataStorageTool />}>
      <h2>Decimal and binary storage</h2>
      <p>To convert a storage size, multiply the input by the number of bytes in its unit, then divide by the number of bytes in the output unit.</p>
      <p>For example, 1 TB equals 1,000 GB. To express the same amount in GiB, divide 1,000,000,000,000 by 1,073,741,824. The result is about 931.32 GiB.</p>
      <p><a href="https://www.bipm.org/en/si-brochure-9">BIPM’s SI Brochure</a> lists decimal and binary prefixes.</p>
    </StandaloneToolPage>
  );
}
