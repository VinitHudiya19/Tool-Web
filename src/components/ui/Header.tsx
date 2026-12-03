"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import Brand from "./Brand";

import { TOOL_NAV } from "./tool-nav";

function NavigationLinks({ pathname }: { pathname: string }) {
  return TOOL_NAV.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      prefetch={false}
      aria-current={pathname === href ? "page" : undefined}
      className={`rounded-md px-3 py-2 text-sm font-semibold transition-colors hover:bg-[#f2f1ff] hover:text-primary min-[1100px]:px-2 ${pathname === href || pathname.startsWith(`${href}/`) ? "text-primary" : "text-[#50596e]"}`}
    >
      {label}
    </Link>
  ));
}

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-[#e7e9f4] bg-white">
      <div className="relative mx-auto flex h-[68px] max-w-[1264px] items-center justify-between gap-3 px-5 sm:px-8">
        <Brand />
        <nav aria-label="Tool categories" className="hidden items-center gap-0.5 min-[1100px]:flex">
          <NavigationLinks pathname={pathname} />
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/all-tools" aria-current={pathname === "/all-tools" ? "page" : undefined} className="inline-flex min-h-9 shrink-0 items-center rounded-lg bg-primary px-3.5 text-sm font-semibold text-white transition-colors hover:bg-primary-h">
            All tools
          </Link>
          <details key={pathname} className="min-[1100px]:hidden" onKeyDown={(event) => {
            if (event.key === "Escape" && event.currentTarget.open) {
              event.currentTarget.open = false;
              event.currentTarget.querySelector("summary")?.focus();
            }
          }}>
            <summary aria-label="Browse tool categories" className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-[#e1e4f1] text-[#343855] hover:bg-[#f2f1ff] [&::-webkit-details-marker]:hidden">
              <Menu size={19} aria-hidden="true" />
            </summary>
            <nav aria-label="Tool categories" className="absolute inset-x-5 top-full mt-2 grid rounded-xl border border-[#e1e4f1] bg-white p-2 shadow-custom-lg sm:inset-x-auto sm:right-8 sm:min-w-56">
              <NavigationLinks pathname={pathname} />
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
