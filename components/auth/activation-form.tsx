"use client";

import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { CheckIcon } from "@/components/ui/icons";

const inputClasses =
  "w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-white px-4 py-[14px] text-[15px] text-[#3F362E] outline-none focus:border-[#F2937A] focus:ring-2 focus:ring-[#F2937A]/20";

export function ActivationForm() {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/");
  }

  return (
    <form onSubmit={handleSubmit}>
      <label
        htmlFor="invitation-code"
        className="mb-[8px] block text-[12px] font-bold tracking-[0.7px] text-[#94887B]"
      >
        CÓDIGO DE INVITACIÓN
      </label>
      <input
        id="invitation-code"
        name="invitationCode"
        type="text"
        required
        defaultValue="7K4P9"
        autoComplete="off"
        className={`${inputClasses} mb-[18px] font-display text-[18px] font-bold tracking-[3px]`}
      />

      <label
        htmlFor="activation-email"
        className="mb-[8px] block text-[12px] font-bold tracking-[0.7px] text-[#94887B]"
      >
        EMAIL
      </label>
      <input
        id="activation-email"
        name="email"
        type="email"
        required
        defaultValue="lucia.fernandez@gmail.com"
        autoComplete="email"
        className={`${inputClasses} mb-[18px]`}
      />

      <label
        htmlFor="activation-password"
        className="mb-[8px] block text-[12px] font-bold tracking-[0.7px] text-[#94887B]"
      >
        CREAR CONTRASEÑA
      </label>
      <input
        id="activation-password"
        name="password"
        type="password"
        required
        autoComplete="new-password"
        className={`${inputClasses} mb-[18px]`}
      />

      <label className="relative mb-6 flex cursor-pointer items-start gap-3 rounded-[14px] bg-[#FBF1D6] px-4 py-[14px]">
        <input
          type="checkbox"
          name="photoConsent"
          required
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className="mt-px size-6 shrink-0 rounded-[8px] border-[1.5px] border-[#D8C9A5] bg-white peer-checked:border-[#5FB97E] peer-checked:bg-[#5FB97E] peer-focus-visible:ring-2 peer-focus-visible:ring-[#5FB97E] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[#FBF1D6]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[15px] left-4 flex size-6 items-center justify-center text-white opacity-0 peer-checked:opacity-100"
        >
          <CheckIcon className="size-[15px]" />
        </span>
        <span className="text-[14px] leading-[1.45] text-[#8A7234]">
          Autorizo a la guardería a tomar y compartir fotos de mi hijo dentro de
          la app.
        </span>
      </label>

      <button
        type="submit"
        className="block w-full cursor-pointer rounded-[15px] bg-[linear-gradient(180deg,#F4977E,#EE8164)] p-[15px] text-[16px] font-extrabold text-white shadow-[0_10px_22px_-8px_rgba(238,129,100,0.7)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5503A]"
      >
        Activar mi cuenta
      </button>
    </form>
  );
}
