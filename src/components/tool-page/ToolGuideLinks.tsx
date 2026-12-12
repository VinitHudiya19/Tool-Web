import Link from "next/link";
import { GUIDES, guidePath } from "@/lib/seo/guides";

export default function ToolGuideLinks({ path }: { path: string }) {
  const guides = GUIDES.filter((guide) => guide.tool.href === path);
  if (!guides.length) return null;
  return (
    <aside aria-label="Related guides" className="mb-8 space-y-2">
      {guides.map((guide) => (
        <Link key={guide.slug} href={guidePath(guide.slug)} className="block text-sm font-semibold text-primary underline underline-offset-4">{guide.title}</Link>
      ))}
    </aside>
  );
}
