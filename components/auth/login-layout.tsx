import type { ReactNode } from "react";
import { SunIcon } from "@/components/ui/icons";

interface LoginLayoutProps {
  readonly children: ReactNode;
}

export function LoginLayout({ children }: LoginLayoutProps) {
  return (
    <div className="grid min-h-screen grid-cols-1 bg-[#FBF4EC] md:grid-cols-[1.05fr_1fr]">
      <aside className="relative flex flex-col justify-between gap-10 overflow-hidden bg-[linear-gradient(155deg,#F6A98E_0%,#F2937A_45%,#EC7E62_100%)] px-6 py-8 text-white md:px-[60px] md:py-[56px]">
        <div className="pointer-events-none absolute -top-24 -right-20 size-[300px] rounded-full bg-[rgba(255,255,255,0.12)] md:-top-[140px] md:-right-[120px] md:size-[420px]" />
        <div className="pointer-events-none absolute -bottom-20 -left-14 size-[220px] rounded-full bg-[rgba(255,255,255,0.1)] md:-bottom-[110px] md:-left-[80px] md:size-[300px]" />

        <div className="relative flex items-center gap-[13px]">
          <div className="flex size-[46px] shrink-0 items-center justify-center rounded-[14px] bg-[rgba(255,255,255,0.22)]">
            <SunIcon className="size-[26px]" />
          </div>
          <span className="font-display text-[21px] font-semibold tracking-[0.5px]">
            OpenDayCare
          </span>
        </div>

        <div className="relative">
          <h1 className="mb-[18px] font-display text-[32px] leading-[1.12] font-semibold md:text-[42px]">
            El día de cada niño,
            <br />
            compartido con su familia.
          </h1>
          <p className="m-0 max-w-[430px] text-[15px] leading-[1.6] text-[rgba(255,255,255,0.92)] md:text-[17px]">
            Publicá momentos, gestioná las salas y mantené a las familias cerca,
            desde un solo lugar.
          </p>
        </div>

        <div className="relative text-[14px] text-[rgba(255,255,255,0.9)]">
          🌿 Guardería Sala Soles
        </div>
      </aside>

      <main className="flex items-center justify-center px-6 py-10 md:p-10">
        <div className="w-full max-w-[392px]">{children}</div>
      </main>
    </div>
  );
}
