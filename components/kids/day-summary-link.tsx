import Link from "next/link";
import { SunIcon } from "@/components/ui/icons";

export function DaySummaryLink() {
  return (
    <Link
      href="#"
      className="flex w-full items-center justify-center gap-[9px] rounded-[14px] bg-[#3F362E] p-[13px] text-[15px] font-extrabold text-white"
    >
      <SunIcon className="size-[18px]" strokeWidth={2} />
      Resumen del día
    </Link>
  );
}
