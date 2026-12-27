import { expect, test } from "@playwright/test";

test.describe("Login", () => {
  test("muestra el panel ilustrado, el formulario vacío y ningún selector de rol", async ({
    page,
  }) => {
    await page.goto("/login");

    await expect(page.getByText("OpenDayCare", { exact: true })).toBeVisible();
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /El día de cada niño, compartido con su familia\./,
      }),
    ).toBeVisible();
    await expect(page.getByText("🌿 Guardería Sala Soles")).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 2, name: "Iniciar sesión" }),
    ).toBeVisible();
    await expect(page.getByText("Ingresá para ver el día de hoy.")).toBeVisible();

    const email = page.getByLabel("EMAIL");
    const password = page.getByLabel("CONTRASEÑA");
    await expect(email).toHaveValue("");
    await expect(password).toHaveValue("");
    await expect(email).toHaveAttribute("required", "");
    await expect(password).toHaveAttribute("required", "");

    await expect(page.getByText("INGRESO COMO")).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Personal" })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Familia" })).toHaveCount(0);
    await expect(page.getByText("Personal", { exact: true })).toHaveCount(0);
    await expect(page.getByText("Familia", { exact: true })).toHaveCount(0);
  });

  test("valida los campos y navega a / al enviar", async ({ page }) => {
    await page.goto("/login");

    const email = page.getByLabel("EMAIL");
    const password = page.getByLabel("CONTRASEÑA");
    const submit = page.getByRole("button", { name: "Iniciar sesión" });

    await submit.click();
    await expect(page).toHaveURL(/\/login$/);
    await expect(email).toBeFocused();

    await email.fill("no-es-un-email");
    await password.fill("secreto");
    await submit.click();
    await expect(page).toHaveURL(/\/login$/);
    expect(await email.evaluate((input: HTMLInputElement) => input.validity.typeMismatch)).toBe(
      true,
    );

    await email.fill("lucia.fernandez@gmail.com");
    await submit.click();
    await expect(page).toHaveURL(/\/$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Buenas, Caro" }),
    ).toBeVisible();
  });

  test("enlaza a activar cuenta y mantiene estático el recuperar contraseña", async ({
    page,
  }) => {
    await page.goto("/login");

    const activate = page.getByRole("link", { name: "Activá tu cuenta" });
    await expect(activate).toHaveAttribute("href", "/activar-cuenta");

    const forgot = page.getByRole("link", {
      name: "¿Olvidaste tu contraseña?",
    });
    await expect(forgot).toHaveAttribute("href", "#");
    await forgot.click();
    await expect(page).toHaveURL(/\/login$/);
  });
});

for (const viewport of [
  { width: 1280, height: 800 },
  { width: 375, height: 812 },
  { width: 320, height: 568 },
]) {
  test.describe(`Viewport ${viewport.width}x${viewport.height}`, () => {
    test.use({ viewport });

    test("/login no tiene desborde horizontal y muestra el formulario", async ({
      page,
    }) => {
      await page.goto("/login");

      await expect(
        page.getByRole("heading", { level: 2, name: "Iniciar sesión" }),
      ).toBeVisible();
      await expect(page.getByLabel("EMAIL")).toBeVisible();
      await expect(page.getByLabel("CONTRASEÑA")).toBeVisible();

      const dimensions = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));

      expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
    });
  });
}

test("no hay errores de consola en /login", async ({ page }) => {
  const errors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(`console: ${message.text()}`);
    }
  });
  page.on("pageerror", (error) => {
    errors.push(`pageerror: ${error.message}`);
  });

  await page.goto("/login");
  await expect(page.getByLabel("EMAIL")).toBeVisible();

  expect(errors).toEqual([]);
});
