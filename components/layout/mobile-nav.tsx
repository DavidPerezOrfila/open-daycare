"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { ClassroomSummary } from "@/app/_data";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { Brand } from "./brand";

interface MobileNavProps {
  readonly classroom: ClassroomSummary;
  readonly children: ReactNode;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileNav({ classroom, children }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  const close = useCallback(() => {
    setIsOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    panelRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }

      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;

      const focusables = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey) {
        if (document.activeElement === first || document.activeElement === panel) {
          event.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, close]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (mediaQuery.matches) setIsOpen(false);
    };

    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-[#ECE0D0] bg-[#FFFDF9] px-4 py-3 md:hidden">
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Abrir menú"
          aria-expanded={isOpen}
          className="flex size-9 items-center justify-center rounded-[10px] bg-[#F6ECDF] text-[#94887B]"
        >
          <MenuIcon className="size-[18px]" />
        </button>
        <Brand classroomName={classroom.name} />
      </header>

      <div
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-40 transition-opacity duration-200 md:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <button
          type="button"
          aria-label="Cerrar menú"
          onClick={close}
          tabIndex={isOpen ? 0 : -1}
          className="absolute inset-0 bg-[#3F362E]/40 backdrop-blur-[1px]"
        />
      </div>

      <aside
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Menú"
        aria-hidden={!isOpen}
        inert={!isOpen}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) close();
        }}
        className={`fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col border-r border-[#ECE0D0] bg-[#FFFDF9] px-4 py-6 transition-transform duration-200 md:hidden ${
          isOpen ? "translate-x-0" : "pointer-events-none -translate-x-full"
        }`}
      >
        <button
          type="button"
          onClick={close}
          aria-label="Cerrar menú"
          tabIndex={isOpen ? 0 : -1}
          className="absolute top-7 right-4 flex size-8 items-center justify-center rounded-[10px] bg-[#F6ECDF] text-[#94887B]"
        >
          <CloseIcon className="size-4" />
        </button>
        {children}
      </aside>
    </>
  );
}
