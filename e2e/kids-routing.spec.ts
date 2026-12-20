import { expect, test } from "@playwright/test";

const INVALID_PATHS = [
  "/kids/slug-inexistente",
  "/kids/no-existe",
  "/kids/100%25",
  "/kids/%E0%A4%A",
  "/kids/100%",
  "/kids/%",
];

const VALID_PATHS = [
  "/",
  "/kids",
  "/kids/mateo-fernandez",
  "/kids/valentina-soto",
];

test.describe("Rutas de /kids", () => {
  for (const path of INVALID_PATHS) {
    test(`${path} responde 404 en el build de producción`, async ({
      request,
    }) => {
      const response = await request.get(path);
      expect(response.status()).toBe(404);
    });
  }

  test("un slug inexistente muestra el 404 en el navegador", async ({ page }) => {
    const response = await page.goto("/kids/slug-inexistente");
    expect(response?.status()).toBe(404);
  });

  test("las rutas válidas responden 200", async ({ request }) => {
    for (const path of VALID_PATHS) {
      const response = await request.get(path);
      expect(response.status(), path).toBe(200);
    }
  });
});
