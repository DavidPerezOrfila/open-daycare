"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { ChevronDownIcon, PlusIcon } from "@/components/ui/icons";

const ROOM_OPTIONS = ["Soles", "Lunas", "Estrellas"] as const;

const labelClasses =
  "mb-2 block text-[12px] font-extrabold tracking-[0.7px] text-[#94887B]";

const fieldClasses =
  "w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-white px-4 py-[13px] text-[15px] text-[#3F362E] outline-none placeholder:text-[#B6A99B] focus:border-[#F2937A] focus:ring-2 focus:ring-[#F2937A]/20";

// Solo dígitos (máx. 8) con "/" tras día y mes: "15032022" -> "15/03/2022"
function formatBirthDateInput(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  return digits
    .replace(/^(\d{2})(\d)/, "$1/$2")
    .replace(/^(\d{2}\/\d{2})(\d)/, "$1/$2");
}

function parseBirthDate(value: string): Date | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!match) {
    return null;
  }
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

function getBirthDateError(value: string): string {
  if (!value) {
    return "";
  }
  const birthDate = parseBirthDate(value);
  if (!birthDate) {
    return "Ingresa una fecha válida con formato dd/mm/aaaa.";
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (birthDate > today) {
    return "La fecha de nacimiento no puede ser futura.";
  }
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age -= 1;
  }
  if (age < 0 || age > 6) {
    return "La edad debe estar entre 0 y 6 años.";
  }
  return "";
}

export function AddKidDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [open, setOpen] = useState(false);
  const [birthDate, setBirthDate] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [open]);

  function handleClose() {
    setOpen(false);
    const form = formRef.current;
    const dateInput = form?.elements.namedItem("birthDate");
    if (dateInput instanceof HTMLInputElement) {
      dateInput.setCustomValidity("");
    }
    form?.reset();
    setBirthDate("");
  }

  function handleCancel() {
    dialogRef.current?.close();
  }

  function handleBirthDateChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const formatted = formatBirthDateInput(input.value);
    setBirthDate(formatted);
    input.setCustomValidity(getBirthDateError(formatted));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const dateInput = form.elements.namedItem("birthDate");
    if (dateInput instanceof HTMLInputElement) {
      dateInput.setCustomValidity(getBirthDateError(birthDate));
    }
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex shrink-0 cursor-pointer items-center gap-2 rounded-[14px] bg-[linear-gradient(180deg,#F4977E,#EE8164)] px-[18px] py-[11px] text-[14.5px] font-extrabold text-white shadow-[0_8px_18px_-8px_rgba(238,129,100,0.7)]"
      >
        <PlusIcon className="size-[17px]" />
        Agregar niño
      </button>

      <dialog
        ref={dialogRef}
        onClose={handleClose}
        aria-labelledby="add-kid-title"
        className="m-auto w-[calc(100%-2rem)] max-w-[520px] overflow-hidden rounded-[24px] border border-[#ECE0D0] bg-[#FBF4EC] p-0 text-[#3F362E] shadow-[0_20px_50px_-24px_rgba(63,54,46,0.35)] backdrop:bg-black/40"
      >
        <form ref={formRef} onSubmit={handleSubmit}>
          <div className="flex items-center justify-between border-b border-[#ECE0D0] px-[26px] py-5">
            <button
              type="button"
              onClick={handleCancel}
              className="cursor-pointer text-[15px] font-bold text-[#94887B]"
            >
              Cancelar
            </button>
            <h2
              id="add-kid-title"
              className="font-display text-[18px] font-semibold text-[#3F362E]"
            >
              Agregar niño
            </h2>
            <button
              type="submit"
              className="cursor-pointer text-[15px] font-extrabold text-[#D9583C]"
            >
              Guardar
            </button>
          </div>

          <div className="px-[26px] py-6">
            <div className="flex flex-col gap-[18px] sm:flex-row">
              <div className="flex-1">
                <label htmlFor="kid-full-name" className={labelClasses}>
                  NOMBRE COMPLETO
                </label>
                <input
                  id="kid-full-name"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Ej. Martina López"
                  className={fieldClasses}
                />
              </div>

              <div className="flex-1">
                <label htmlFor="kid-birth-date" className={labelClasses}>
                  FECHA DE NACIMIENTO
                </label>
                <input
                  id="kid-birth-date"
                  name="birthDate"
                  type="text"
                  required
                  inputMode="numeric"
                  autoComplete="bday"
                  placeholder="dd/mm/aaaa"
                  value={birthDate}
                  onChange={handleBirthDateChange}
                  maxLength={10}
                  className={fieldClasses}
                />
              </div>
            </div>

            <div className="mt-[18px]">
              <label htmlFor="kid-room" className={labelClasses}>
                SALA
              </label>
              <div className="relative">
                <select
                  id="kid-room"
                  name="room"
                  required
                  defaultValue="Soles"
                  className={`${fieldClasses} cursor-pointer appearance-none pr-10 font-bold`}
                >
                  {ROOM_OPTIONS.map((room) => (
                    <option key={room} value={room}>
                      {room}
                    </option>
                  ))}
                </select>
                <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-[#B0A290]" />
              </div>
            </div>

            <div className="mt-[18px]">
              <label htmlFor="kid-allergies" className={labelClasses}>
                ALERGIAS (ETIQUETAS)
              </label>
              <input
                id="kid-allergies"
                name="allergies"
                type="text"
                placeholder="Ej. Maní, Lactosa"
                className={fieldClasses}
              />
            </div>

            <div className="mt-[18px]">
              <label htmlFor="kid-medical-notes" className={labelClasses}>
                NOTAS MÉDICAS
              </label>
              <textarea
                id="kid-medical-notes"
                name="medicalNotes"
                placeholder="Indicaciones, medicación, contactos…"
                className={`${fieldClasses} min-h-[90px] resize-y`}
              />
            </div>
          </div>
        </form>
      </dialog>
    </>
  );
}
