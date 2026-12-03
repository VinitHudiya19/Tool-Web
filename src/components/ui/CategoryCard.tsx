import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ToolIcon } from "./ToolCard";

interface CategoryCardProps {
  slug: string;
  name: string;
  toolCount: number;
  iconName: string;
  previewTools: string[];
}

const iconColors: Record<string, string> = {
  calculators: "bg-teal-50 text-teal-800",
  "developer-tools": "bg-violet-50 text-violet-700",
  "seo-tools": "bg-orange-50 text-orange-800",
  "text-tools": "bg-sky-50 text-sky-800",
  "pdf-tools": "bg-rose-50 text-rose-700",
  "image-tools": "bg-amber-50 text-amber-800",
  "business-tools": "bg-emerald-50 text-emerald-800",
};

export default function CategoryCard({ slug, name, toolCount, iconName, previewTools }: CategoryCardProps) {
  return (
    <Link href={`/${slug}`} prefetch={false} className="group flex h-full flex-col rounded-xl border border-[#e4e7f3] bg-white p-4 transition-colors hover:border-[#a8a3f1] hover:bg-[#fafaff] sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <span aria-hidden="true" className={`flex h-10 w-10 items-center justify-center rounded-lg ${iconColors[slug] ?? "bg-slate-50 text-slate-700"}`}>
          <ToolIcon name={iconName} size={20} />
        </span>
        <ArrowUpRight size={16} className="text-[#626c87] group-hover:text-primary" aria-hidden="true" />
      </div>
      <h3 className="mt-3 text-[17px] font-bold text-[#222642] group-hover:text-primary">{name}</h3>
      {previewTools.length > 0 && (
        <p className="mt-1 flex-1 text-[13px] leading-5 text-[#535c73]">{previewTools.join(" · ")}</p>
      )}
      <p className="mt-3 text-xs font-semibold text-primary">{toolCount} {toolCount === 1 ? "tool" : "tools"}</p>
    </Link>
  );
}
