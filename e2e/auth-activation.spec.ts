import { expect, test } from "@playwright/test";

test.describe("Activación de cuenta", () => {
  test("muestra la invitación, los valores iniciales y el consentimiento desmarcado", async ({
    page,
  }) => {
    await page.goto("/activar-cuenta");

    await expect(
      page.getByRole("heading", { level: 1, name: "Bienvenida a OpenDayCare" }),
    ).toBeVisible();
    await expect(
      page.getByText(
        "Te invitaron a seguir el día de tu hijo. Creá tu contraseña para activar la cuenta.",
      ),
    ).toBeVisible();
    await expect(page.getByText("Te invitaron a seguir a")).toBeVisible();
    await expect(page.getByText("Mateo · Sala Soles")).toBeVisible();
    await expect(page.getByText("M", { exact: true })).toBeVisible();

    const code = page.getByLabel("CÓDIGO DE INVITACIÓN");
    const email = page.getByLabel("EMAIL");
    const password = page.getByLabel("CREAR CONTRASEÑA");
    const consent = page.getByRole("checkbox", {
      name: /Autorizo a la guardería a tomar y compartir fotos de mi hijo dentro de la app\./,
    });

    await expect(code).toHaveValue("7K4P9");
    await expect(email).toHaveValue("lucia.fernandez@gmail.com");
    await expect(password).toHaveValue("");
    await expect(code).toHaveAttribute("required", "");
    await expect(email).toHaveAttribute("required", "");
    await expect(password).toHaveAttribute("required", "");
    await expect(consent).not.toBeChecked();
    await expect(consent).toHaveAttribute("required", "");
  });

  test("exige contraseña y consentimiento, y activa navegando a /", async ({
    page,
  }) => {
    await page.goto("/activar-cuenta");

    const password = page.getByLabel("CREAR CONTRASEÑA");
    const consent = page.getByRole("checkbox", {
      name: /Autorizo a la guardería/,
    });
    const submit = page.getByRole("button", { name: "Activar mi cuenta" });

    await submit.click();
    await expect(page).toHaveURL(/\/activar-cuenta$/);
    await expect(password).toBeFocused();

    await password.fill("secreto");
    await submit.click();
    await expect(page).toHaveURL(/\/activar-cuenta$/);
    await expect(consent).toBeFocused();

    await page.keyboard.press("Space");
    await expect(consent).toBeChecked();
    await submit.click();
    await expect(page).toHaveURL(/\/$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Buenas, Caro" }),
    ).toBeVisible();
  });

  test("enlaza a iniciar sesión", async ({ page }) => {
    await page.goto("/activar-cuenta");

    await expect(
      page.getByRole("link", { name: "Iniciar sesión" }),
    ).toHaveAttribute("href", "/login");
  });
});

for (const viewport of [
  { width: 1280, height: 800 },
  { width: 375, height: 812 },
  { width: 320, height: 568 },
]) {
  test.describe(`Viewport ${viewport.width}x${viewport.height}`, () => {
    test.use({ viewport });

    test("/activar-cuenta no tiene desborde horizontal y muestra el formulario", async ({
      page,
    }) => {
      await page.goto("/activar-cuenta");

      await expect(
        page.getByRole("heading", { level: 1, name: "Bienvenida a OpenDayCare" }),
      ).toBeVisible();
      await expect(page.getByLabel("CÓDIGO DE INVITACIÓN")).toBeVisible();
      await expect(page.getByLabel("CREAR CONTRASEÑA")).toBeVisible();

      const dimensions = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));

      expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
    });
  });
}

test("no hay errores de consola en /activar-cuenta", async ({ page }) => {
  const errors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(`console: ${message.text()}`);
    }
  });
  page.on("pageerror", (error) => {
    errors.push(`pageerror: ${error.message}`);
  });

  await page.goto("/activar-cuenta");
  await expect(page.getByLabel("EMAIL")).toBeVisible();

  expect(errors).toEqual([]);
});
