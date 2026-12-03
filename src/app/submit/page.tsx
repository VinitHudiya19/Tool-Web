import { buildPageMetadata } from "@/lib/seo/metadata";
import SubmitPageTemplate from "@/components/SubmitPageTemplate";

export const metadata = buildPageMetadata("Suggest a Tool for QuickToolz", "Propose a new browser-local calculator, text formatter, or file editor. Help us decide what to build next.", "/submit");

export default function SubmitPage() {
  return <SubmitPageTemplate />;
}
