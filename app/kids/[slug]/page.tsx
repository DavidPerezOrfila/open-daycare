import Link from "next/link";
import { notFound } from "next/navigation";
import { getChildProfilePageData, getChildSlugs } from "@/app/_data";
import { AllergyNotice } from "@/components/kids/allergy-notice";
import { ChildDetails } from "@/components/kids/child-details";
import { ChildHeader } from "@/components/kids/child-header";
import { DaySummaryLink } from "@/components/kids/day-summary-link";
import { ParentsCard } from "@/components/kids/parents-card";
import { Sidebar } from "@/components/layout/sidebar";
import { ChevronLeftIcon } from "@/components/ui/icons";

export function generateStaticParams() {
  return getChildSlugs().map((slug) => ({ slug }));
}

interface ChildProfilePageProps {
  readonly params: Promise<{ slug: string }>;
}

export default async function ChildProfilePage({ params }: ChildProfilePageProps) {
  const { slug } = await params;
  const data = getChildProfilePageData(slug);
  if (!data) notFound();

  const { teacher, classroom, navItems, child } = data;

  return (
    <div className="flex min-h-screen flex-col bg-[#F6ECDF] md:flex-row">
      <Sidebar teacher={teacher} classroom={classroom} navItems={navItems} />

      <main className="min-w-0 flex-1 md:h-screen md:overflow-y-auto">
        <div className="mx-auto w-full max-w-[820px] px-4 pt-6 pb-14 md:px-10 md:pt-[34px] md:pb-20">
          <Link
            href="/kids"
            className="mb-5 flex items-center gap-[7px] text-[14px] font-bold text-[#94887B]"
          >
            <ChevronLeftIcon className="size-[18px]" />
            Volver a Niños
          </Link>

          <div className="flex flex-wrap items-start gap-[26px]">
            <div className="flex w-full min-w-0 flex-col gap-[18px] lg:w-auto lg:flex-1 lg:min-w-[300px]">
              <ChildHeader child={child} />
              {child.allergiesNotes ? (
                <AllergyNotice notes={child.allergiesNotes} />
              ) : null}
              <ChildDetails child={child} />
            </div>

            <div className="flex w-full flex-col gap-[14px] lg:w-[300px] lg:shrink-0">
              <DaySummaryLink />
              <ParentsCard parents={child.parents} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
