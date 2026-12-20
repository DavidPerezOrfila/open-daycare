import { getKidsPageData } from "@/app/_data";
import { KidsHeader } from "@/components/kids/kids-header";
import { KidsSearch } from "@/components/kids/kids-search";
import { Sidebar } from "@/components/layout/sidebar";

export default function KidsPage() {
  const { teacher, classroom, navItems, children } = getKidsPageData();

  return (
    <div className="flex min-h-screen flex-col bg-[#F6ECDF] md:flex-row">
      <Sidebar teacher={teacher} classroom={classroom} navItems={navItems} />

      <main className="min-w-0 flex-1 md:h-screen md:overflow-y-auto">
        <div className="mx-auto w-full max-w-[880px] px-4 pt-6 pb-14 md:px-10 md:pt-[34px] md:pb-20">
          <KidsHeader />
          <KidsSearch {...{ children, classroomName: classroom.name }} />
        </div>
      </main>
    </div>
  );
}
