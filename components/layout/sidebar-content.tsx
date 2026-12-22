import Link from "next/link";
import type { ClassroomSummary, NavItem, TeacherProfile } from "@/app/_data";
import { Avatar } from "@/components/ui/avatar";
import { LogOutIcon, PlusIcon } from "@/components/ui/icons";
import { Brand } from "./brand";
import { NavItemLink } from "./nav-item";

export interface SidebarContentProps {
  readonly teacher: TeacherProfile;
  readonly classroom: ClassroomSummary;
  readonly navItems: readonly NavItem[];
}

export function SidebarContent({ teacher, classroom, navItems }: SidebarContentProps) {
  return (
    <>
      <div className="flex items-start justify-between gap-2 px-2 pt-1 pb-[22px]">
        <Brand classroomName={classroom.name} />
      </div>

      <Link
        href="#"
        className="mb-[18px] flex w-full items-center justify-center gap-2 rounded-[14px] bg-[linear-gradient(180deg,#F4977E,#EE8164)] p-3 text-[14.5px] font-extrabold text-white shadow-[0_8px_18px_-8px_rgba(238,129,100,0.75)]"
      >
        <PlusIcon className="size-[17px]" />
        Nueva publicación
      </Link>

      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map((item) => (
          <NavItemLink key={item.id} item={item} />
        ))}
      </nav>

      <div className="mt-2.5 border-t border-[#ECE0D0] pt-3.5">
        <div className="flex items-center gap-3 px-2 py-1.5">
          <Avatar
            style={{ backgroundColor: teacher.avatarBg, color: teacher.avatarText }}
            className="size-[38px] text-base"
          >
            {teacher.initial}
          </Avatar>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-extrabold">{teacher.fullName}</div>
            <div className="truncate text-xs text-[#A89A8B]">{teacher.roleLabel}</div>
          </div>
          <Link
            href="#"
            aria-label="Cerrar sesión"
            className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-[#F6ECDF] text-[#94887B]"
          >
            <LogOutIcon className="size-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
