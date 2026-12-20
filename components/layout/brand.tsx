import Link from "next/link";
import { SunIcon } from "@/components/ui/icons";

interface BrandProps {
  readonly classroomName: string;
}

export function Brand({ classroomName }: BrandProps) {
  return (
    <Link href="/" className="flex items-center gap-3">
      <div className="flex size-[38px] shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(155deg,#F8C3A8,#F2937A)]">
        <SunIcon className="size-[21px] text-white" />
      </div>
      <div>
        <div className="font-display text-[17px] font-semibold leading-none">OpenDayCare</div>
        <div className="mt-0.5 text-[11.5px] text-[#A89A8B]">{classroomName}</div>
      </div>
    </Link>
  );
}
