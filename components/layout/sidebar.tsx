import type { ClassroomSummary, NavItem, TeacherProfile } from "@/app/_data";
import { MobileNav } from "./mobile-nav";
import { SidebarContent } from "./sidebar-content";

interface SidebarProps {
  readonly teacher: TeacherProfile;
  readonly classroom: ClassroomSummary;
  readonly navItems: readonly NavItem[];
}

export function Sidebar({ teacher, classroom, navItems }: SidebarProps) {
  return (
    <>
      <aside className="hidden w-[248px] shrink-0 flex-col border-r border-[#ECE0D0] bg-[#FFFDF9] px-4 py-6 md:sticky md:top-0 md:flex md:h-screen">
        <SidebarContent teacher={teacher} classroom={classroom} navItems={navItems} />
      </aside>

      <MobileNav classroom={classroom}>
        <SidebarContent teacher={teacher} classroom={classroom} navItems={navItems} />
      </MobileNav>
    </>
  );
}
