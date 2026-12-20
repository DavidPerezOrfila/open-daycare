import Link from "next/link";
import type { ChildProfile } from "@/app/_data";
import { Avatar } from "@/components/ui/avatar";

interface ChildHeaderProps {
  readonly child: ChildProfile;
}

export function ChildHeader({ child }: ChildHeaderProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 sm:flex-nowrap sm:gap-[18px]">
      <Avatar
        style={{ backgroundColor: child.avatarBg, color: child.avatarText }}
        className="size-[84px] text-[34px]"
      >
        {child.initial}
      </Avatar>

      <div className="min-w-[160px] flex-1">
        <h1 className="font-display text-[28px] font-semibold text-[#3F362E]">
          {child.fullName}
        </h1>
        <p className="mt-[3px] text-[15px] text-[#94887B]">
          {child.ageLabel} · Sala {child.classroomLabel}
        </p>
      </div>

      <Link
        href="#"
        className="shrink-0 rounded-[12px] border-[1.5px] border-[#ECE0D0] bg-[#FFFDF9] px-4 py-[9px] text-[14px] font-bold text-[#6E6359]"
      >
        Editar
      </Link>
    </div>
  );
}
