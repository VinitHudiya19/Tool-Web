"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { searchTools } from "@/lib/categories/search";

interface SearchTool {
  name: string;
  href: string;
  description: string;
  category: string;
}

export default function HomeSearch({ tools }: { tools: SearchTool[] }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const results = open && query.trim() ? searchTools(tools, query).slice(0, 5) : [];
  const showResults = open && query.trim().length > 0;

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        input.current?.focus();
      }
    }
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  return (
    <form
      role="search"
      action="/all-tools"
      className="relative mt-7 max-w-[590px]"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          input.current?.focus();
          setOpen(false);
        }
      }}
    >
      <label htmlFor="home-tool-search" className="sr-only">Find a tool</label>
      <div className="flex items-center gap-2 rounded-xl border border-[#dce1ef] bg-white p-1.5 pl-3.5 shadow-[0_8px_25px_#2529850d] focus-within:border-primary sm:pl-4">
        <Search size={20} aria-hidden="true" className="shrink-0 text-[#655bd1]" />
        <input
          ref={input}
          id="home-tool-search"
          name="q"
          maxLength={120}
          type="search"
          value={query}
          autoComplete="off"
          placeholder="Try “merge PDF” or “word counter”"
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          className="h-10 min-w-0 flex-1 rounded-md px-1 text-base text-[#14172e] placeholder:text-[#626b80]"
        />
        <button className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-semibold text-white transition-colors hover:bg-primary-h sm:px-4">
          Search <ArrowRight size={15} className="hidden sm:block" aria-hidden="true" />
        </button>
      </div>
      <span className="sr-only" aria-live="polite">
        {showResults && (results.length ? `${results.length} suggested ${results.length === 1 ? "tool" : "tools"}` : "No matching tools")}
      </span>
      {showResults && (
        <div className="absolute inset-x-0 top-full z-20 mt-2 rounded-xl border border-[#dce1ef] bg-white p-2 shadow-custom-lg">
          {results.length ? (
            <ul aria-label="Suggested tools">
              {results.map((tool) => (
                <li key={tool.href}>
                  <Link href={tool.href} prefetch={false} className="flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 hover:bg-[#f4f3ff]">
                    <span>
                      <span className="block text-sm font-semibold text-text-custom">{tool.name}</span>
                      <span className="block text-xs text-text-2">{tool.category}</span>
                    </span>
                    <ArrowRight size={16} className="shrink-0 text-primary" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : <p className="px-3 py-2 text-sm text-text-2">No matching tools. Try a shorter search.</p>}
        </div>
      )}
    </form>
  );
}
