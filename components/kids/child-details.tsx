import type { ChildProfile } from "@/app/_data";

interface ChildDetailsProps {
  readonly child: ChildProfile;
}

export function ChildDetails({ child }: ChildDetailsProps) {
  const rows = [
    { label: "Fecha de nacimiento", value: child.birthDateLabel },
    { label: "Sala", value: child.classroomLabel },
    { label: "Ingreso", value: child.joinedAtLabel },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-[#ECE0D0] bg-[#FFFDF9]">
      {rows.map((row, index) => (
        <div
          key={row.label}
          className={`flex justify-between gap-3 px-[18px] py-[15px] ${
            index < rows.length - 1 ? "border-b border-[#F0E6D8]" : ""
          }`}
        >
          <span className="text-[14.5px] text-[#94887B]">{row.label}</span>
          <span className="text-right text-[14.5px] font-extrabold text-[#3F362E]">
            {row.value}
          </span>
        </div>
      ))}
    </div>
  );
}
