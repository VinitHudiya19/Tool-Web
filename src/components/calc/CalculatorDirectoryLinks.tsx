import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const directoryLinks = {
  all: [
    { path: "/calculators/finance", title: "Financial calculators", description: "Loan payments, investments, GST, and business costs" },
    { path: "/calculators/health", title: "Health calculators", description: "Adult BMI and daily calorie estimates" },
    { path: "/calculators/education", title: "Education calculators", description: "Semester GPA, cumulative GPA, and percentage conversion" },
    { path: "/calculators/age-calculator", title: "Age calculator", description: "Years, months, and days from a date of birth" },
  ],
  finance: [
    { path: "/calculators/finance/emi-calculator", title: "Estimate monthly EMI", description: "Fixed-rate home, car, or personal loans" },
    { path: "/calculators/finance/sip-calculator", title: "Project a monthly SIP", description: "Investment growth and yearly step-ups" },
    { path: "/gst-calculator", title: "Calculate GST", description: "Add or remove GST from a price in rupees" },
  ],
  education: [
    { path: "/calculators/education/gpa-calculator", title: "Calculate semester GPA", description: "Enter individual course grades and credits" },
    { path: "/calculators/education/cgpa-calculator", title: "Calculate cumulative GPA", description: "Combine semester GPAs by credit weight" },
  ],
  health: [
    { path: "/calculators/health/bmi-calculator", title: "Calculate adult BMI", description: "Enter height and weight in metric or imperial units" },
    { path: "/calculators/health/calorie-calculator", title: "Estimate maintenance calories", description: "Estimate daily energy needs using your activity level" },
  ],
};

export default function CalculatorDirectoryLinks({ group }: { group: keyof typeof directoryLinks }) {
  return (
    <nav aria-label={group === "all" ? "Calculator categories" : "Calculator shortcuts"} className="mb-10">
      <ul className="grid gap-3 sm:grid-cols-2">
        {directoryLinks[group].map(({ path, title, description }) => (
          <li key={path}>
            <Link href={path} prefetch={false} className="group flex h-full items-start justify-between gap-3 rounded-xl border border-border-custom bg-[#f8faff] p-4 transition-colors hover:border-primary/40 hover:bg-white">
              <span>
                <span className="block font-semibold text-text-custom group-hover:text-primary">{title}</span>
                <span className="mt-1 block text-sm leading-5 text-text-2">{description}</span>
              </span>
              <ArrowUpRight size={16} className="shrink-0 text-primary" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
