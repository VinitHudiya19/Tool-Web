import CalculatorDirectoryLinks from "@/components/calc/CalculatorDirectoryLinks";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { CATEGORIES_CONFIG } from "@/lib/categories.config";
import CategoryPage from "@/components/category/CategoryPage";
import { FINANCE_INDEX_FAQS } from "@/lib/calc/subcategory.faqs";

const title = "Financial Calculators — EMI, SIP & Loan Payments";
const description = "Estimate monthly loan payments, SIP growth, returns and break-even points. Compare scenarios and see the assumptions behind each result.";

export const metadata = buildPageMetadata(title, description, "/calculators/finance");

export default function FinanceCalculatorsPage() {
  return (
    <CategoryPage
      config={{
        ...CATEGORIES_CONFIG["calculators"],
        faqs: FINANCE_INDEX_FAQS,
        h1: "Financial Calculators",
        title,
        description,
        shortDesc: "Estimate loan payments, investment growth, and business costs using the figures you enter.",
        aboutHtml: `
          <p>Use the <a href="/calculators/finance/emi-calculator">EMI calculator</a> for a fixed monthly payment, including home or car loans. Open the <a href="/calculators/finance/loan-calculator">loan calculator</a> to compare how extra repayments change total interest and term.</p>
          <p>Choose the <a href="/calculators/finance/sip-calculator">SIP calculator</a> for monthly investments or the <a href="/calculators/finance/compound-interest-calculator">compound interest calculator</a> for a balance that earns interest over time. Check the rate, time period, and contribution assumptions before comparing results.</p>
          <p>For business arithmetic, use the <a href="/calculators/finance/break-even-calculator">break-even calculator</a> for sales targets, or the <a href="/gst-calculator">GST calculator</a> to add or remove tax from a price using your own rate.</p>
        `,
      }}
      path="/calculators/finance"
      shortcuts={<CalculatorDirectoryLinks group="finance" />}
      initialSubcategory="finance"
      breadcrumbLabel="Finance"
    />
  );
}
