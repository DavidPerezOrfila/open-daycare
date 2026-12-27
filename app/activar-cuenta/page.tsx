import Link from "next/link";
import { ActivationForm } from "@/components/auth/activation-form";
import { SunIcon } from "@/components/ui/icons";

export default function ActivateAccountPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FBF4EC] p-6 md:p-10">
      <div className="w-full max-w-[440px]">
        <div className="mb-[22px] flex size-[58px] items-center justify-center rounded-[18px] bg-[linear-gradient(155deg,#F8C3A8,#F2937A)] text-white shadow-[0_12px_26px_-10px_rgba(238,129,100,0.65)]">
          <SunIcon className="size-[30px]" />
        </div>

        <h1 className="mb-2 font-display text-[32px] leading-[1.15] font-semibold text-[#3F362E]">
          Bienvenida a OpenDayCare
        </h1>
        <p className="mb-[26px] text-[15.5px] leading-[1.55] text-[#94887B]">
          Te invitaron a seguir el día de tu hijo. Creá tu contraseña para
          activar la cuenta.
        </p>

        <div className="mb-[22px] flex items-center gap-[14px] rounded-[16px] border-[1.5px] border-[#EADFD0] bg-white px-4 py-[14px]">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#A9D9E8] font-display text-[19px] font-semibold text-[#1F7A93]">
            M
          </div>
          <div>
            <div className="text-[13px] text-[#94887B]">
              Te invitaron a seguir a
            </div>
            <div className="font-display text-[17px] font-semibold text-[#3F362E]">
              Mateo · Sala Soles
            </div>
          </div>
        </div>

        <ActivationForm />

        <p className="mt-[22px] text-center text-[14.5px] text-[#94887B]">
          ¿Ya tenés cuenta?{" "}
          <Link href="/login" className="font-extrabold text-[#C5503A]">
            Iniciar sesión
          </Link>
        </p>
      </div>
    </main>
  );
}
