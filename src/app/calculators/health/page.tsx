import CalculatorDirectoryLinks from "@/components/calc/CalculatorDirectoryLinks";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { CATEGORIES_CONFIG } from "@/lib/categories.config";
import CategoryPage from "@/components/category/CategoryPage";
import { HEALTH_INDEX_FAQS } from "@/lib/calc/subcategory.faqs";

const title = "Health Calculators — BMI & Daily Calories";
const description = "Calculate adult BMI from weight and height, or estimate daily calorie needs from your activity level. See each tool’s inputs and limitations.";

export const metadata = buildPageMetadata(title, description, "/calculators/health");

export default function HealthCalculatorsPage() {
  return (
    <CategoryPage
      config={{
        ...CATEGORIES_CONFIG["calculators"],
        faqs: HEALTH_INDEX_FAQS,
        h1: "Health Calculators",
        title,
        description,
        shortDesc: "Estimate adult body mass index or daily energy needs and review the assumptions used in the result.",
        aboutHtml: `
          <p>The <a href="/calculators/health/bmi-calculator">BMI calculator</a> uses weight and height. Its result is a screening measure and does not distinguish muscle from fat.</p>
          <p>The <a href="/calculators/health/calorie-calculator">calorie calculator</a> also asks for age and activity level. The result is an estimate of daily energy needs, which can vary from person to person.</p>
        `,
      }}
      path="/calculators/health"
      shortcuts={<CalculatorDirectoryLinks group="health" />}
      initialSubcategory="health"
      breadcrumbLabel="Health"
    />
  );
}
