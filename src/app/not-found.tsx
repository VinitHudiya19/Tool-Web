import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";

export const metadata: Metadata = {
  title: "Page not found",
  description: "Find the current QuickToolz page using the tool directory.",
  alternates: null,
  openGraph: null,
  twitter: null,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="home-hero flex flex-1 items-center px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto w-full max-w-[760px] rounded-2xl border border-border-custom bg-white p-6 shadow-custom-md sm:p-10">
          <h1 className="text-3xl font-extrabold tracking-tight text-text-custom sm:text-4xl">Page not found</h1>
          <p className="mt-3 max-w-[58ch] leading-7 text-text-2">This page may have moved or been removed. Search the directory for the tool you were looking for.</p>
          <form action="/all-tools" role="search" className="mt-6 flex flex-wrap items-end gap-2">
            <div className="min-w-[12rem] flex-1">
              <label htmlFor="missing-tool-search" className="mb-1.5 block text-sm font-semibold text-text-custom">Find a tool</label>
              <div className="relative">
                <Search size={17} className="absolute left-3 top-3.5 text-primary" aria-hidden="true" />
                <input id="missing-tool-search" type="search" name="q" maxLength={120} className="h-11 w-full rounded-lg border border-border-custom pl-9 pr-3 text-base" />
              </div>
            </div>
            <button className="h-11 cursor-pointer rounded-lg bg-primary px-4 text-sm font-semibold text-white hover:bg-primary-h">Search</button>
          </form>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-primary">
            <Link href="/all-tools" className="inline-flex items-center gap-1.5 hover:underline">Browse all tools <ArrowRight size={15} aria-hidden="true" /></Link>
            <Link href="/contact" className="hover:underline">Report a broken link</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
