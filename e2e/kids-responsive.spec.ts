import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  { width: 1280, height: 800 },
  { width: 375, height: 812 },
  { width: 320, height: 568 },
];

const DRAWER_VIEWPORTS = [
  { width: 375, height: 812 },
  { width: 320, height: 568 },
];

const PAGES = ["/kids", "/kids/mateo-fernandez"];

for (const viewport of VIEWPORTS) {
  test.describe(`Viewport ${viewport.width}x${viewport.height}`, () => {
    test.use({ viewport });

    for (const path of PAGES) {
      test(`${path} no tiene desborde horizontal`, async ({ page }) => {
        await page.goto(path);
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

        const dimensions = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));

        expect(dimensions.scrollWidth).toBeLessThanOrEqual(
          dimensions.clientWidth,
        );
      });
    }
  });
}

for (const viewport of DRAWER_VIEWPORTS) {
  test.describe(`Drawer ${viewport.width}x${viewport.height}`, () => {
    test.use({ viewport });

    for (const path of PAGES) {
      test(`abre y cierra con Escape en ${path}`, async ({ page }) => {
        await page.goto(path);

        const panel = page.locator('aside[role="dialog"]');
        const openButton = page.getByRole("button", { name: "Abrir menú" });

        await expect(panel).toHaveAttribute("aria-hidden", "true");
        await openButton.click();
        await expect(openButton).toHaveAttribute("aria-expanded", "true");
        await expect(panel).toHaveAttribute("aria-hidden", "false");
        await expect(
          panel.getByRole("link", { name: "Niños", exact: true }),
        ).toBeVisible();

        await page.keyboard.press("Escape");

        await expect(openButton).toHaveAttribute("aria-expanded", "false");
        await expect(panel).toHaveAttribute("aria-hidden", "true");
        await expect(openButton).toBeFocused();
      });

      test(`atrapa el foco con Tab y Shift+Tab en ${path}`, async ({
        page,
      }) => {
        await page.goto(path);

        const panel = page.locator('aside[role="dialog"]');
        const openButton = page.getByRole("button", { name: "Abrir menú" });

        await openButton.click();
        await expect(panel).toHaveAttribute("aria-hidden", "false");

        const first = panel.getByRole("button", { name: "Cerrar menú" });
        const last = panel.getByRole("link", { name: "Cerrar sesión" });

        await last.focus();
        await page.keyboard.press("Tab");
        await expect(first).toBeFocused();

        await page.keyboard.press("Shift+Tab");
        await expect(last).toBeFocused();
      });

      test(`cierra el Drawer al pasar a escritorio en ${path}`, async ({
        page,
      }) => {
        await page.goto(path);

        const openButton = page.locator('button[aria-label="Abrir menú"]');

        await openButton.click();
        await expect(openButton).toHaveAttribute("aria-expanded", "true");
        await expect
          .poll(() => page.evaluate(() => document.body.style.overflow))
          .toBe("hidden");

        await page.setViewportSize({ width: 1280, height: 800 });

        await expect(openButton).toHaveAttribute("aria-expanded", "false");
        await expect
          .poll(() => page.evaluate(() => document.body.style.overflow))
          .not.toBe("hidden");
      });
    }
  });
}

test("el Drawer navega a Niños desde un perfil", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/kids/sofia-mendez");

  await page.getByRole("button", { name: "Abrir menú" }).click();
  await page
    .locator('aside[role="dialog"]')
    .getByRole("link", { name: "Niños", exact: true })
    .click();

  await expect(page).toHaveURL(/\/kids$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Niños" }),
  ).toBeVisible();
  await expect(page.getByRole("dialog", { name: "Menú" })).toHaveCount(0);
});

test.describe("Errores de consola", () => {
  test("no hay errores en /kids ni en los perfiles", async ({ page }) => {
    const errors: string[] = [];

    page.on("console", (message) => {
      if (message.type() === "error") {
        errors.push(`console: ${message.text()}`);
      }
    });
    page.on("pageerror", (error) => {
      errors.push(`pageerror: ${error.message}`);
    });

    for (const path of [
      "/",
      "/kids",
      "/kids/mateo-fernandez",
      "/kids/valentina-soto",
    ]) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    }

    expect(errors).toEqual([]);
  });
});
