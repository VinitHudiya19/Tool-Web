import Image from "next/image";
import Link from "next/link";
import logo from "../../../public/logo.png";

export default function Brand() {
  return (
    <Link href="/" aria-label="QuickToolz" className="inline-flex shrink-0 items-center gap-2.5 rounded-md text-xl font-extrabold tracking-[-0.055em] text-[#14172e]">
      <Image src={logo} alt="" width={36} height={36} loading="eager" className="shrink-0" />
      <span>Quick<span className="text-primary">Toolz</span></span>
    </Link>
  );
}
