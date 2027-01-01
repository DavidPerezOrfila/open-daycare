import { AddKidDialog } from "@/components/kids/add-kid-dialog";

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
      <AddKidDialog />
    </div>
  );
}
