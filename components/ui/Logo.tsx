import Image from "next/image";
import { SITE } from "@/lib/constants";

export function Logo({ light }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Image src="/images/logo.png" alt="" width={46} height={51} />
      <span>
        <span className={`block font-serif text-lg leading-[1.05] sm:text-xl ${light ? "text-ivory" : "text-forest"}`}>{SITE.name}</span>
        <span className={`mt-1 hidden text-xs font-semibold leading-none min-[380px]:block ${light ? "text-wheat" : "text-olive"}`}>Agricultural Commodity Trading · Nepal</span>
      </span>
    </span>
  );
}
