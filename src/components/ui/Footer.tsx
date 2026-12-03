import Link from "next/link";
import Brand from "./Brand";
import { TOOL_NAV } from "./tool-nav";

const information = [
  { href: "/about", label: "About QuickToolz" },
  { href: "/blog", label: "Tool guides" },
  { href: "/contact", label: "Contact" },
  { href: "/submit", label: "Suggest a tool" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms of service" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#e7e9f4] bg-white px-5 pt-10 text-sm sm:px-8 sm:pt-12">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-2 gap-x-5 gap-y-7 pb-9 md:grid-cols-[1.25fr_1.5fr_1fr] md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <Brand />
            <p className="mt-3 max-w-[34ch] leading-6 text-[#535c73]">Free online tools for files, text, code, and calculations. Open a tool and get straight to work.</p>
          </div>
          <nav aria-label="Footer tool categories">
            <h2 className="font-bold text-[#222642]">Tool categories</h2>
            <ul className="mt-3 grid gap-x-4 gap-y-2 lg:grid-cols-2">
              {TOOL_NAV.map(({ href, label }) => (
                <li key={href}><Link href={href} prefetch={false} className="text-[#535c73] hover:text-primary hover:underline">{label}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="About and support">
            <h2 className="font-bold text-[#222642]">About and support</h2>
            <ul className="mt-3 grid gap-y-2">
              {information.map(({ href, label }) => (
                <li key={href}><Link href={href} prefetch={false} className="text-[#535c73] hover:text-primary hover:underline">{label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="border-t border-[#eceef7] py-5 text-xs text-[#535c73]">© {new Date().getFullYear()} QuickToolz</p>
      </div>
    </footer>
  );
}
