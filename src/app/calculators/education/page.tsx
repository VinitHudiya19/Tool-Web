import CalculatorDirectoryLinks from "@/components/calc/CalculatorDirectoryLinks";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { CATEGORIES_CONFIG } from "@/lib/categories.config";
import CategoryPage from "@/components/category/CategoryPage";
import { EDUCATION_INDEX_FAQS } from "@/lib/calc/subcategory.faqs";

const title = "GPA & CGPA Calculators";
const description = "Calculate semester GPA from credit hours and grades, or combine semesters into a CGPA. Pick the scale and conversion rule your institution uses.";

export const metadata = buildPageMetadata(title, description, "/calculators/education");

export default function EducationCalculatorsPage() {
  return (
    <CategoryPage
      config={{
        ...CATEGORIES_CONFIG["calculators"],
        faqs: EDUCATION_INDEX_FAQS,
        h1: "Education Calculators",
        title,
        description,
        shortDesc: "Calculate GPA for one semester or combine semester results into a credit-weighted CGPA.",
        aboutHtml: `
          <p>Use the <a href="/calculators/education/gpa-calculator">GPA calculator</a> if you have individual course grades and credit hours. A four-credit course has twice the weight of a two-credit course.</p>
          <p>Use the <a href="/calculators/education/cgpa-calculator">CGPA calculator</a> if you have term-level results. Enter the credits behind each semester so shorter and longer terms receive the correct weight. For percentage conversion use your institution’s published rule.</p>
        `,
      }}
      path="/calculators/education"
      shortcuts={<CalculatorDirectoryLinks group="education" />}
      initialSubcategory="education"
      breadcrumbLabel="Education"
    />
  );
}
