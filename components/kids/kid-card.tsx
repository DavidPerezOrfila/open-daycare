import Link from "next/link";
import type { ChildSummary } from "@/app/_data";
import { Avatar } from "@/components/ui/avatar";
import { ChevronRightIcon } from "@/components/ui/icons";

const BADGE_TONES = {
  diet: "bg-[#FBD8CC] text-[#D9684A]",
  "pending-link": "bg-[#F9D2DE] text-[#C56486]",
} as const;

interface KidCardProps {
  readonly child: ChildSummary;
}

export function KidCard({ child }: KidCardProps) {
  return (
    <Link
      href={`/kids/${child.slug}`}
      className="flex min-w-0 items-center gap-3.5 rounded-[18px] border border-[#ECE0D0] bg-[#FFFDF9] p-4 shadow-[0_4px_14px_-12px_rgba(120,90,60,0.5)] transition-[border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#F2A78E]"
    >
      <Avatar
        style={{ backgroundColor: child.avatarBg, color: child.avatarText }}
        className="size-12 text-[19px]"
      >
        {child.initial}
      </Avatar>

      <div className="min-w-0 flex-1">
        <div className="truncate font-display text-base font-semibold text-[#3F362E]">
          {child.fullName}
        </div>
        <div className="truncate text-[13px] text-[#A89A8B]">
          {child.ageLabel} · {child.parentsLabel}
        </div>
      </div>

      {child.badge ? (
        <span
          className={`shrink-0 rounded-full px-[9px] py-[5px] text-[11px] font-extrabold ${BADGE_TONES[child.badge.tone]}`}
        >
          {child.badge.label}
        </span>
      ) : (
        <ChevronRightIcon className="size-[18px] shrink-0 text-[#CBB89F]" />
      )}
    </Link>
  );
}
