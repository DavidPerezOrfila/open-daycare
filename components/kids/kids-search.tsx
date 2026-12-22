"use client";

import { useState } from "react";
import type { ChildSummary } from "@/app/_data";
import { SearchIcon } from "@/components/ui/icons";
import { KidCard } from "./kid-card";

interface KidsSearchProps {
  readonly children: readonly ChildSummary[];
  readonly classroomName: string;
}

function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

export function KidsSearch({ children, classroomName }: KidsSearchProps) {
  const [query, setQuery] = useState("");
  const normalizedQuery = normalizeText(query);
  const filtered = children.filter((child) =>
    normalizeText(child.fullName).includes(normalizedQuery),
  );
  const countLabel = `${filtered.length} ${filtered.length === 1 ? "niño" : "niños"}`;
  const statusLabel =
    filtered.length === 0
      ? `Sin resultados para «${query.trim()}»`
      : countLabel;

  return (
    <>
      <p role="status" aria-live="polite" className="sr-only">
        {statusLabel}
      </p>
      <div className="mb-[22px] flex items-center gap-[11px] rounded-[14px] border border-[#ECE0D0] bg-[#FFFDF9] px-4 py-3">
        <SearchIcon className="size-[18px] shrink-0 text-[#B0A290]" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Buscar niño"
          placeholder="Buscar niño…"
          className="min-w-0 flex-1 border-none bg-transparent text-[15px] text-[#3F362E] outline-none placeholder:text-[#B6A99B]"
        />
      </div>

      <div className="mb-3.5 flex items-center gap-3">
        <span className="text-[12.5px] font-extrabold tracking-[0.8px] text-[#3F362E]">
          {classroomName.toUpperCase()}
        </span>
        <span className="text-[13px] text-[#A89A8B]">{countLabel}</span>
        <span className="h-px flex-1 bg-[#E7DAC8]" />
      </div>

      <span role="status" aria-live="polite" className="sr-only">
        {filtered.length > 0
          ? countLabel
          : `Sin resultados para «${query.trim()}»`}
      </span>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {filtered.map((child) => (
            <KidCard key={child.id} child={child} />
          ))}
        </div>
      ) : (
        <p className="text-[14px] text-[#A89A8B]">
          Sin resultados para «{query.trim()}»
        </p>
      )}
    </>
  );
}
