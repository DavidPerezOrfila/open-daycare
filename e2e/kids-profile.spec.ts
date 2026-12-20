import { expect, test } from "@playwright/test";
import { CHILDREN } from "./fixtures";

test.describe("Perfiles /kids/[slug]", () => {
  for (const child of CHILDREN) {
    test(`${child.fullName} muestra sus datos completos`, async ({ page }) => {
      await page.goto(`/kids/${child.slug}`);

      await expect(
        page.getByRole("heading", { level: 1, name: child.fullName }),
      ).toBeVisible();
      await expect(
        page.getByText(`${child.ageLabel} · Sala Soles`, { exact: true }),
      ).toBeVisible();
      await expect(
        page.getByRole("link", { name: "Volver a Niños" }),
      ).toHaveAttribute("href", "/kids");
      await expect(
        page.getByRole("link", { name: "Editar", exact: true }),
      ).toHaveAttribute("href", "#");
      await expect(
        page.getByRole("link", { name: "Resumen del día" }),
      ).toHaveAttribute("href", "#");

      await expect(
        page.getByText("Fecha de nacimiento", { exact: true }),
      ).toBeVisible();
      await expect(
        page.getByText(child.birthDateLabel, { exact: true }),
      ).toBeVisible();
      await expect(page.getByText("Sala", { exact: true })).toBeVisible();
      await expect(page.getByText("Soles", { exact: true })).toBeVisible();
      await expect(page.getByText("Ingreso", { exact: true })).toBeVisible();
      await expect(
        page.getByText(child.joinedAtLabel, { exact: true }),
      ).toBeVisible();

      await expect(
        page.getByText("PADRES VINCULADOS", { exact: true }),
      ).toBeVisible();
      await expect(
        page.getByRole("link", { name: "Vincular otro padre" }),
      ).toHaveAttribute("href", "#");

      for (const parent of child.parents) {
        await expect(
          page.getByText(parent.name, { exact: true }),
        ).toBeVisible();
        await expect(
          page.getByText(parent.relationLabel, { exact: true }),
        ).toBeVisible();
      }

      const activeCount = child.parents.filter(
        (parent) => parent.statusLabel === "ACTIVA",
      ).length;
      const pendingCount = child.parents.filter(
        (parent) => parent.statusLabel === "PENDIENTE",
      ).length;
      await expect(page.getByText("ACTIVA", { exact: true })).toHaveCount(
        activeCount,
      );
      await expect(page.getByText("PENDIENTE", { exact: true })).toHaveCount(
        pendingCount,
      );

      if (child.parents.length === 0) {
        await expect(
          page.getByText("Sin padres vinculados todavía", { exact: true }),
        ).toBeVisible();
      } else {
        await expect(
          page.getByText("Sin padres vinculados todavía"),
        ).toHaveCount(0);
      }

      if (child.allergiesNotes) {
        await expect(
          page.getByText("Alergias y notas", { exact: true }),
        ).toBeVisible();
        await expect(
          page.getByText(child.allergiesNotes, { exact: true }),
        ).toBeVisible();
      } else {
        await expect(page.getByText("Alergias y notas")).toHaveCount(0);
      }

      const ninos = page.getByRole("link", { name: "Niños", exact: true });
      await expect(ninos).toHaveCSS("background-color", "rgb(251, 227, 216)");
      await expect(ninos).toHaveCSS("color", "rgb(217, 88, 60)");
      await expect(
        page.getByRole("link", { name: "Feed", exact: true }),
      ).not.toHaveCSS("background-color", "rgb(251, 227, 216)");
    });
  }
});

test.describe("Contrato visual del perfil", () => {
  test("cabecera, aviso de alergias y pills de padres de Mateo", async ({
    page,
  }) => {
    await page.goto("/kids/mateo-fernandez");

    const avatar = page.getByText("M", { exact: true });
    await expect(avatar).toHaveCSS("width", "84px");
    await expect(avatar).toHaveCSS("height", "84px");
    await expect(avatar).toHaveCSS("font-family", /Fredoka/);
    await expect(avatar).toHaveCSS("font-size", "34px");

    const allergyTitle = page.getByText("Alergias y notas", { exact: true });
    await expect(allergyTitle).toHaveCSS("color", "rgb(197, 65, 58)");
    await expect(allergyTitle).toHaveCSS("font-size", "15px");
    await expect(allergyTitle).toHaveCSS("font-weight", "800");
    await expect(allergyTitle.locator("xpath=../..")).toHaveCSS(
      "background-color",
      "rgb(251, 218, 214)",
    );

    const activePill = page.getByText("ACTIVA", { exact: true });
    await expect(activePill).toHaveCSS("background-color", "rgb(207, 235, 216)");
    await expect(activePill).toHaveCSS("color", "rgb(62, 155, 108)");

    const pendingPill = page.getByText("PENDIENTE", { exact: true });
    await expect(pendingPill).toHaveCSS(
      "background-color",
      "rgb(247, 231, 166)",
    );
    await expect(pendingPill).toHaveCSS("color", "rgb(154, 123, 30)");
  });

  test("los enlaces estáticos del perfil no cambian de pantalla", async ({
    page,
  }) => {
    await page.goto("/kids/mateo-fernandez");

    for (const name of ["Editar", "Resumen del día", "Vincular otro padre"]) {
      const link = page.getByRole("link", { name, exact: true });
      await expect(link).toHaveAttribute("href", "#");
    }

    await page.getByRole("link", { name: "Editar", exact: true }).click();
    await expect(page).toHaveURL(/\/kids\/mateo-fernandez#?$/);
  });
});
