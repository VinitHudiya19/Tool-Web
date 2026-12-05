import type { ReactNode } from "react";

/** The bordered card every tool's interface sits inside. */
export default function ToolShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-w-0 space-y-6 rounded-2xl border border-[#e4e7f3] bg-white p-4 shadow-custom-sm sm:p-6">
      {children}
    </div>
  );
}
