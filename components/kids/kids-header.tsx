import Link from "next/link";
import { PlusIcon } from "@/components/ui/icons";

export function KidsHeader() {
  return (
    <div className="mb-[22px] flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="mb-1 text-[12.5px] font-extrabold tracking-[0.8px] text-[#D9583C]">
          GESTIÓN
        </div>
        <h1 className="font-display text-[30px] font-semibold text-[#3F362E]">
          Niños
        </h1>
      </div>
      <Link
        href="#"
        className="flex shrink-0 items-center gap-2 rounded-[14px] bg-[linear-gradient(180deg,#F4977E,#EE8164)] px-[18px] py-[11px] text-[14.5px] font-extrabold text-white shadow-[0_8px_18px_-8px_rgba(238,129,100,0.7)]"
      >
        <PlusIcon className="size-[17px]" />
        Agregar niño
      </Link>
    </div>
  );
}
