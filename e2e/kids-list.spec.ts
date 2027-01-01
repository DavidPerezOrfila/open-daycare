import { expect, test } from "@playwright/test";
import { CHILDREN } from "./fixtures";

test.describe("Listado /kids", () => {
  test("muestra cabecera, buscador, sala y las 8 tarjetas", async ({ page }) => {
    await page.goto("/kids");

    await expect(page.getByText("GESTIÓN", { exact: true })).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 1, name: "Niños" }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Agregar niño" }),
    ).toBeVisible();
    await expect(
      page.getByRole("searchbox", { name: "Buscar niño" }),
    ).toHaveAttribute("placeholder", "Buscar niño…");
    await expect(page.getByText("SALA SOLES", { exact: true })).toBeVisible();
    await expect(
      page
        .getByText("8 niños", { exact: true })
        .and(page.locator('span:not([role="status"])')),
    ).toBeVisible();

    const cards = page.locator('main a[href^="/kids/"]');
    await expect(cards).toHaveCount(CHILDREN.length);

    for (const [index, child] of CHILDREN.entries()) {
      const card = cards.nth(index);
      await expect(card).toHaveAttribute("href", `/kids/${child.slug}`);
      await expect(card).toContainText(child.fullName);
      await expect(card).toContainText(child.ageLabel);
      await expect(card).toContainText(child.parentsLabel);

      if (child.badge) {
        await expect(card.getByText(child.badge, { exact: true })).toBeVisible();
      } else {
        await expect(card.locator("svg")).toHaveCount(1);
      }
    }
  });

  test("aplica colores, bordes y tipografía del contrato visual", async ({
    page,
  }) => {
    await page.goto("/kids");

    const heading = page.getByRole("heading", { level: 1, name: "Niños" });
    await expect(heading).toHaveCSS("font-family", /Fredoka/);
    await expect(heading).toHaveCSS("font-size", "30px");
    await expect(heading).toHaveCSS("font-weight", "600");
    await expect(heading).toHaveCSS("color", "rgb(63, 54, 46)");

    const card = page
      .locator('main a[href^="/kids/"]')
      .filter({ hasText: "Mateo Fernández" });
    await expect(card).toHaveCSS("background-color", "rgb(255, 253, 249)");
    await expect(card).toHaveCSS("border-color", "rgb(236, 224, 208)");
    await expect(card).toHaveCSS("border-radius", "18px");

    await expect(page.locator("body")).toHaveCSS(
      "background-color",
      "rgb(246, 236, 223)",
    );
  });

  test("el buscador filtra por nombre sin acentos ni mayúsculas", async ({
    page,
  }) => {
    await page.goto("/kids");
    const search = page.getByRole("searchbox", { name: "Buscar niño" });
    const cards = page.locator('main a[href^="/kids/"]');

    await search.fill("sofia");
    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toContainText("Sofía Méndez");

    await search.fill("SOFÍA");
    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toContainText("Sofía Méndez");

    await search.fill("benjamin");
    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toContainText("Benjamín Ruiz");

    await search.fill("");
    await expect(cards).toHaveCount(CHILDREN.length);
  });

  test("anuncia los resultados en una región viva", async ({ page }) => {
    await page.goto("/kids");
    const search = page.getByRole("searchbox", { name: "Buscar niño" });
    const status = page.getByRole("status");

    await expect(status).toHaveText("8 niños");

    await search.fill("xyz");
    await expect(status).toHaveText("Sin resultados para «xyz»");

    await search.fill("");
    await expect(status).toHaveText("8 niños");
  });

  test("muestra el mensaje vacío sin ocultar el buscador", async ({ page }) => {
    await page.goto("/kids");
    const search = page.getByRole("searchbox", { name: "Buscar niño" });

    await search.fill("xyz");

    await expect(page.locator('main a[href^="/kids/"]')).toHaveCount(0);
    await expect(
      page
        .getByText("Sin resultados para «xyz»", { exact: true })
        .and(page.locator("p")),
    ).toBeVisible();
    await expect(search).toBeVisible();
    await expect(search).toHaveValue("xyz");
  });

  test("Agregar niño abre el modal sin cambiar de página", async ({ page }) => {
    await page.goto("/kids");
    const button = page.getByRole("button", { name: "Agregar niño" });

    await expect(button).toBeVisible();
    await button.click();
    await expect(
      page.getByRole("dialog", { name: "Agregar niño" }),
    ).toBeVisible();
    await expect(page).toHaveURL(/\/kids$/);
  });
});

test.describe("Navegación activa", () => {
  test("marca Niños activo y Feed inactivo en /kids y en un perfil", async ({
    page,
  }) => {
    for (const path of ["/kids", "/kids/mateo-fernandez"]) {
      await page.goto(path);

      const ninos = page.getByRole("link", { name: "Niños", exact: true });
      await expect(ninos).toHaveCSS("background-color", "rgb(251, 227, 216)");
      await expect(ninos).toHaveCSS("color", "rgb(217, 88, 60)");

      const feed = page.getByRole("link", { name: "Feed", exact: true });
      await expect(feed).not.toHaveCSS(
        "background-color",
        "rgb(251, 227, 216)",
      );
      await expect(feed).toHaveCSS("color", "rgb(110, 99, 89)");
    }
  });
});

test.describe("Navegación entre listado y perfiles", () => {
  test("cada tarjeta abre su perfil y Volver a Niños regresa al listado", async ({
    page,
  }) => {
    await page.goto("/kids");

    for (const child of CHILDREN) {
      await page
        .locator('main a[href^="/kids/"]')
        .filter({ hasText: child.fullName })
        .click();
      await expect(page).toHaveURL(new RegExp(`/kids/${child.slug}$`));
      await expect(
        page.getByRole("heading", { level: 1, name: child.fullName }),
      ).toBeVisible();

      await page.getByRole("link", { name: "Volver a Niños" }).click();
      await expect(page).toHaveURL(/\/kids$/);
      await expect(
        page.getByRole("heading", { level: 1, name: "Niños" }),
      ).toBeVisible();
    }
  });
});
