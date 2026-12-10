import Link from "next/link";
import { Terminal } from "lucide-react";

export default function Brand() {
  return (
    <Link href="/" aria-label="QuickToolz" className="inline-flex shrink-0 items-center gap-2.5 rounded-md text-xl font-extrabold tracking-[-0.055em] text-[#14172e]">
      <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-primary text-white" aria-hidden="true">
        <Terminal size={20} strokeWidth={2.3} />
      </span>
      <span>Quick<span className="text-primary">Toolz</span></span>
    </Link>
  );
}
