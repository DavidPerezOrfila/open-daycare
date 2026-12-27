"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const inputClasses =
  "w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-white px-4 py-[14px] text-[15px] text-[#3F362E] outline-none placeholder:text-[#B6A99B] focus:border-[#F2937A] focus:ring-2 focus:ring-[#F2937A]/20";

export function LoginForm() {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/");
  }

  return (
    <>
      <h2 className="mb-[6px] font-display text-[30px] font-semibold text-[#3F362E]">
        Iniciar sesión
      </h2>
      <p className="mb-7 text-[15px] text-[#94887B]">
        Ingresá para ver el día de hoy.
      </p>

      <form onSubmit={handleSubmit}>
        <label
          htmlFor="email"
          className="mb-[8px] block text-[12px] font-bold tracking-[0.7px] text-[#94887B]"
        >
          EMAIL
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={`${inputClasses} mb-[18px]`}
        />

        <label
          htmlFor="password"
          className="mb-[8px] block text-[12px] font-bold tracking-[0.7px] text-[#94887B]"
        >
          CONTRASEÑA
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          placeholder="••••••••"
          className={`${inputClasses} mb-[10px]`}
        />

        <div className="mb-5 text-right">
          <a
            href="#"
            onClick={(event) => event.preventDefault()}
            className="text-[13.5px] font-bold text-[#C5503A]"
          >
            ¿Olvidaste tu contraseña?
          </a>
        </div>

        <button
          type="submit"
          className="block w-full cursor-pointer rounded-[15px] bg-[linear-gradient(180deg,#F4977E,#EE8164)] p-[15px] text-[16px] font-extrabold text-white shadow-[0_10px_22px_-8px_rgba(238,129,100,0.7)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5503A]"
        >
          Iniciar sesión
        </button>
      </form>

      <p className="mt-6 text-center text-[14.5px] text-[#94887B]">
        ¿Te invitó la guardería?{" "}
        <Link
          href="/activar-cuenta"
          prefetch={false}
          className="font-extrabold text-[#C5503A]"
        >
          Activá tu cuenta
        </Link>
      </p>
    </>
  );
}
