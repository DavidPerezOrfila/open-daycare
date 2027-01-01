import { expect, test, type Page } from "@playwright/test";
import { CHILDREN } from "./fixtures";

function toInputDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}/${month}/${date.getFullYear()}`;
}

function validBirthDate(): string {
  const today = new Date();
  return toInputDate(
    new Date(today.getFullYear() - 2, today.getMonth(), today.getDate()),
  );
}

function futureBirthDate(): string {
  const today = new Date();
  return toInputDate(
    new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1),
  );
}

function oldBirthDate(): string {
  const today = new Date();
  return toInputDate(
    new Date(today.getFullYear() - 10, today.getMonth(), today.getDate()),
  );
}

async function openDialog(page: Page) {
  await page.goto("/kids");
  await page.getByRole("button", { name: "Agregar niño" }).click();
  const dialog = page.getByRole("dialog", { name: "Agregar niño" });
  await expect(dialog).toBeVisible();
  return dialog;
}

test.describe("Modal Agregar niño", () => {
  test("abre el diálogo sin cambiar la URL y mantiene Niños activo", async ({
    page,
  }) => {
    const dialog = await openDialog(page);

    await expect(
      dialog.getByRole("heading", { name: "Agregar niño" }),
    ).toBeVisible();
    await expect(page).toHaveURL(/\/kids$/);

    const ninos = page.getByRole("link", { name: "Niños", exact: true });
    await expect(ninos).toHaveCSS("background-color", "rgb(251, 227, 216)");
    await expect(ninos).toHaveCSS("color", "rgb(217, 88, 60)");
  });

  test("campos obligatorios, opcionales y salas disponibles", async ({
    page,
  }) => {
    const dialog = await openDialog(page);
    const name = dialog.getByLabel("NOMBRE COMPLETO");
    const birthDate = dialog.getByLabel("FECHA DE NACIMIENTO");
    const room = dialog.getByLabel("SALA");
    const allergies = dialog.getByLabel("ALERGIAS (ETIQUETAS)");
    const notes = dialog.getByLabel("NOTAS MÉDICAS");

    await expect(name).toHaveAttribute("required", "");
    await expect(birthDate).toHaveAttribute("required", "");
    await expect(room).toHaveAttribute("required", "");
    await expect(allergies).not.toHaveAttribute("required", "");
    await expect(notes).not.toHaveAttribute("required", "");

    await expect(room).toHaveValue("Soles");
    await expect(room.locator("option")).toHaveText([
      "Soles",
      "Lunas",
      "Estrellas",
    ]);

    await expect(name).toHaveAttribute("placeholder", "Ej. Martina López");
    await expect(birthDate).toHaveAttribute("placeholder", "dd/mm/aaaa");
    await expect(allergies).toHaveAttribute(
      "placeholder",
      "Ej. Maní, Lactosa",
    );
    await expect(notes).toHaveAttribute(
      "placeholder",
      "Indicaciones, medicación, contactos…",
    );
  });

  test("aplica el contrato visual del modal", async ({ page }) => {
    const dialog = await openDialog(page);

    await expect(dialog).toHaveCSS("background-color", "rgb(251, 244, 236)");
    await expect(dialog).toHaveCSS("border-radius", "24px");

    const name = dialog.getByLabel("NOMBRE COMPLETO");
    await expect(name).toHaveCSS("background-color", "rgb(255, 255, 255)");
    await expect(name).toHaveCSS("border-radius", "14px");
    await expect(name).toHaveCSS("border-color", "rgb(234, 223, 208)");
    await expect(name).toHaveCSS("font-size", "15px");

    const title = dialog.getByRole("heading", { name: "Agregar niño" });
    await expect(title).toHaveCSS("font-family", /Fredoka/);
    await expect(title).toHaveCSS("font-size", "18px");
    await expect(title).toHaveCSS("font-weight", "600");
    await expect(title).toHaveCSS("color", "rgb(63, 54, 46)");

    const save = dialog.getByRole("button", { name: "Guardar" });
    await expect(save).toHaveCSS("color", "rgb(217, 88, 60)");
    await expect(save).toHaveCSS("font-size", "15px");
    await expect(save).toHaveCSS("font-weight", "800");

    const cancel = dialog.getByRole("button", { name: "Cancelar" });
    await expect(cancel).toHaveCSS("color", "rgb(148, 136, 123)");
    await expect(cancel).toHaveCSS("font-size", "15px");
    await expect(cancel).toHaveCSS("font-weight", "700");
  });

  test("máscara automática dd/mm/aaaa y límite de 10 caracteres", async ({
    page,
  }) => {
    const dialog = await openDialog(page);
    const birthDate = dialog.getByLabel("FECHA DE NACIMIENTO");

    await expect(birthDate).toHaveAttribute("inputmode", "numeric");

    await birthDate.pressSequentially("15032022");
    await expect(birthDate).toHaveValue("15/03/2022");

    await birthDate.fill("");
    await birthDate.pressSequentially("1503202299");
    await expect(birthDate).toHaveValue("15/03/2022");
    expect((await birthDate.inputValue()).length).toBe(10);
  });

  test("valida obligatorios y fechas inválidas sin cerrar el diálogo", async ({
    page,
  }) => {
    const dialog = await openDialog(page);
    const name = dialog.getByLabel("NOMBRE COMPLETO");
    const birthDate = dialog.getByLabel("FECHA DE NACIMIENTO");
    const submit = dialog.getByRole("button", { name: "Guardar" });

    await submit.click();
    await expect(dialog).toBeVisible();
    await expect(name).toBeFocused();

    await name.fill("Martina López");
    await submit.click();
    await expect(dialog).toBeVisible();
    await expect(birthDate).toBeFocused();

    await birthDate.fill("31022022");
    await expect(birthDate).toHaveValue("31/02/2022");
    await submit.click();
    await expect(dialog).toBeVisible();
    expect(
      await birthDate.evaluate(
        (input: HTMLInputElement) => input.validationMessage,
      ),
    ).toContain("fecha válida");

    await birthDate.fill(futureBirthDate());
    await expect(birthDate).toHaveValue(futureBirthDate());
    await submit.click();
    await expect(dialog).toBeVisible();
    expect(
      await birthDate.evaluate(
        (input: HTMLInputElement) => input.validationMessage,
      ),
    ).toContain("futura");

    await birthDate.fill(oldBirthDate());
    await expect(birthDate).toHaveValue(oldBirthDate());
    await submit.click();
    await expect(dialog).toBeVisible();
    expect(
      await birthDate.evaluate(
        (input: HTMLInputElement) => input.validationMessage,
      ),
    ).toContain("0 y 6 años");
  });

  test("Guardar con nombre y fecha válidos cierra sin persistir y mantiene los 8 niños", async ({
    page,
  }) => {
    const dialog = await openDialog(page);
    const name = dialog.getByLabel("NOMBRE COMPLETO");
    const birthDate = dialog.getByLabel("FECHA DE NACIMIENTO");

    await name.fill("Martina López");
    await birthDate.fill(validBirthDate());
    await dialog.getByRole("button", { name: "Guardar" }).click();

    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/\/kids$/);
    await expect(page.locator('main a[href^="/kids/"]')).toHaveCount(
      CHILDREN.length,
    );
    await expect(page.getByText("Martina López")).toHaveCount(0);

    await page.getByRole("button", { name: "Agregar niño" }).click();
    await expect(dialog).toBeVisible();
    await expect(name).toHaveValue("");
    await expect(birthDate).toHaveValue("");
    await expect(dialog.getByLabel("SALA")).toHaveValue("Soles");
    await expect(dialog.getByLabel("ALERGIAS (ETIQUETAS)")).toHaveValue("");
    await expect(dialog.getByLabel("NOTAS MÉDICAS")).toHaveValue("");
  });

  test("Cancelar y Escape cierran sin guardar y reinician el formulario", async ({
    page,
  }) => {
    const dialog = await openDialog(page);
    const name = dialog.getByLabel("NOMBRE COMPLETO");
    const birthDate = dialog.getByLabel("FECHA DE NACIMIENTO");
    const room = dialog.getByLabel("SALA");
    const allergies = dialog.getByLabel("ALERGIAS (ETIQUETAS)");
    const notes = dialog.getByLabel("NOTAS MÉDICAS");

    await name.fill("Martina López");
    await birthDate.fill(validBirthDate());
    await room.selectOption("Lunas");
    await allergies.fill("Maní");
    await notes.fill("Usa inhalador");
    await dialog.getByRole("button", { name: "Cancelar" }).click();

    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/\/kids$/);
    await expect(page.locator('main a[href^="/kids/"]')).toHaveCount(
      CHILDREN.length,
    );

    await page.getByRole("button", { name: "Agregar niño" }).click();
    await expect(dialog).toBeVisible();
    await expect(name).toHaveValue("");
    await expect(birthDate).toHaveValue("");
    await expect(room).toHaveValue("Soles");
    await expect(allergies).toHaveValue("");
    await expect(notes).toHaveValue("");

    await name.fill("Otro nombre");
    await birthDate.fill("31022022");
    await page.keyboard.press("Escape");

    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/\/kids$/);

    await page.getByRole("button", { name: "Agregar niño" }).click();
    await expect(dialog).toBeVisible();
    await expect(name).toHaveValue("");
    await expect(birthDate).toHaveValue("");
    expect(
      await birthDate.evaluate(
        (input: HTMLInputElement) => input.validity.customError,
      ),
    ).toBe(false);
  });
});

test.describe("Modal Agregar niño en mobile", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("se muestra sin desborde horizontal", async ({ page }) => {
    const dialog = await openDialog(page);

    await expect(dialog.getByLabel("NOMBRE COMPLETO")).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Guardar" })).toBeVisible();

    const dimensions = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));

    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
  });
});
