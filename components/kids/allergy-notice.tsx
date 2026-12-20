import { AlertTriangleIcon } from "@/components/ui/icons";

interface AllergyNoticeProps {
  readonly notes: string;
}

export function AllergyNotice({ notes }: AllergyNoticeProps) {
  return (
    <div className="flex gap-3.5 rounded-2xl bg-[#FBDAD6] px-[18px] py-4">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-[11px] bg-[#F4A8A0] text-white">
        <AlertTriangleIcon className="size-[22px]" />
      </div>
      <div className="min-w-0">
        <div className="mb-0.5 text-[15px] font-extrabold text-[#C5413A]">
          Alergias y notas
        </div>
        <div className="text-[14.5px] leading-normal text-[#B25249]">
          {notes}
        </div>
      </div>
    </div>
  );
}
