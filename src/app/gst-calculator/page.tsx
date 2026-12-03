import Link from "next/link";
import StandaloneToolPage from "@/components/tool-page/StandaloneToolPage";
import { buildPageMetadata } from "@/lib/seo/metadata";
import GstTool from "./GstTool";

const details = {
  name: "GST Calculator",
  title: "GST Calculator India — Inclusive & Exclusive GST",
  description: "Add GST to a base price or extract GST from an inclusive price in rupees. Enter your rate and see CGST and SGST or UTGST, or IGST.",
  path: "/gst-calculator",
  category: { name: "Financial Calculators", path: "/calculators/finance" },
  faqs: [
    { id: "add-gst", question: "How do I add 18% GST to ₹1,000?", answer: "Multiply ₹1,000 by 0.18 to get ₹180 GST. Add that to the base price for a total of ₹1,180." },
    { id: "reverse-gst", question: "How do I remove GST from a price that includes it?", answer: "Divide the final price by 1 plus the GST rate divided by 100. Subtract the result from the final price to get the GST amount." },
    { id: "split", question: "When do I choose CGST and SGST or UTGST?", answer: "For a typical intra-state or intra-union-territory supply, the calculator splits GST into central and state or union-territory components. Choose IGST for a typical inter-state supply. Check applicable place-of-supply rules for your transaction." },
    { id: "rate", question: "Can this calculator tell me the applicable GST rate?", answer: "Enter the rate that applies to your supply. Check official GST schedules for the rate, exemptions, and any applicable cess." },
    { id: "rounding", question: "Why can the two halves differ by one paisa?", answer: "Amounts are rounded to whole paise. When the total tax has an odd number of paise, the state or territory component receives the remaining paisa so that both values add to the displayed tax." },
  ],
};

export const metadata = buildPageMetadata(details.title, details.description, details.path);

export default function GstCalculatorPage() {
  return (
    <StandaloneToolPage details={details} tool={<GstTool />}>
      <h2>How to calculate GST from a price</h2>
      <p>On a pre-tax price of ₹1,000 at an entered rate of 18%, GST is ₹180 and the total is ₹1,180. If ₹1,180 is the starting price with GST included, divide by 1.18 to recover ₹1,000.</p>
      <p>Use the calculator for the arithmetic. Consult <a href="https://cbic-gst.gov.in/about-gst.html">CBIC’s GST guidance</a> for the tax structure and applicable rules. To create a PDF bill from your own figures, open the <Link href="/business-tools/invoice-generator">invoice generator</Link>.</p>
    </StandaloneToolPage>
  );
}
