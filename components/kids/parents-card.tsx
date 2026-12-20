import Link from "next/link";
import type { ParentLink } from "@/app/_data";
import { Avatar } from "@/components/ui/avatar";
import { PlusIcon } from "@/components/ui/icons";

const STATUS_TONES = {
  activa: "bg-[#CFEBD8] text-[#3E9B6C]",
  pendiente: "bg-[#F7E7A6] text-[#9A7B1E]",
} as const;

interface ParentsCardProps {
  readonly parents: readonly ParentLink[];
}

export function ParentsCard({ parents }: ParentsCardProps) {
  return (
    <div className="rounded-2xl border border-[#ECE0D0] bg-[#FFFDF9] px-[18px] py-4">
      <div className="mb-[14px] text-[12.5px] font-extrabold tracking-[0.8px] text-[#8A7C6D]">
        PADRES VINCULADOS
      </div>

      <div className="flex flex-col gap-[14px]">
        {parents.length === 0 ? (
          <p className="text-[13px] text-[#A89A8B]">
            Sin padres vinculados todavía
          </p>
        ) : (
          parents.map((parent) => (
            <div key={parent.id} className="flex items-center gap-3">
              <Avatar
                style={{
                  backgroundColor: parent.avatarBg,
                  color: parent.avatarText,
                }}
                className="size-10 text-base"
              >
                {parent.initial}
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="text-[14.5px] font-extrabold text-[#3F362E]">
                  {parent.name}
                </div>
                <div className="text-[12.5px] text-[#A89A8B]">
                  {parent.relationLabel}
                </div>
              </div>
              <span
                className={`shrink-0 rounded-full px-[9px] py-1 text-[10.5px] font-extrabold ${STATUS_TONES[parent.status]}`}
              >
                {parent.statusLabel}
              </span>
            </div>
          ))
        )}

        <Link href="#" className="flex items-center gap-3 pt-2">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-dashed border-[#D8CBBA] text-[#B0A290]">
            <PlusIcon className="size-[18px]" />
          </span>
          <span className="text-[14.5px] font-extrabold text-[#C5503A]">
            Vincular otro padre
          </span>
        </Link>
      </div>
    </div>
  );
}
