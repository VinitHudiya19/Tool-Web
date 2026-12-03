import Link from "next/link";
import { ArrowUpRight, LayoutGrid } from "lucide-react";
import { ToolIcon } from "@/components/ui/ToolCard";

export interface TaskLink {
  href: string;
  title: string;
  description: string;
  icon: string;
}

export default function TaskLinks({ items }: { items: TaskLink[] }) {
  return (
    <nav aria-label="Quick start" className="overflow-hidden rounded-2xl border border-[#e1e3f4] bg-white shadow-[0_18px_56px_-29px_#25298555]">
      <h2 className="flex items-center gap-2.5 border-b border-[#eceef7] px-5 py-3 text-sm font-bold text-[#222642]">
        <LayoutGrid size={17} className="text-primary" aria-hidden="true" /> Quick start
      </h2>
      <ul className="divide-y divide-[#edf0f6] px-2.5 py-1">
        {items.map(({ href, title, description, icon }) => (
          <li key={href}>
            <Link href={href} prefetch={false} className="group flex items-center gap-3 rounded-xl px-2.5 py-3 hover:bg-[#f5f5ff]">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[var(--cat-surface)] text-[var(--cat-accent)]" aria-hidden="true"><ToolIcon name={icon} size={17} /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-[#222642] group-hover:text-primary">{title}</span>
                <span className="mt-0.5 block text-[13px] leading-5 text-[#5e667d]">{description}</span>
              </span>
              <ArrowUpRight size={15} className="shrink-0 text-[#626c87] group-hover:text-primary" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
