import { expect, test } from "@playwright/test";

const POSTS = [
  {
    label: "LOGRO",
    content: "¡Usó el orinal solito por primera vez!",
  },
  {
    label: "ACTIVIDAD",
    content: "Pintamos con témperas esta mañana.",
  },
  {
    label: "ANUNCIO",
    content: "El viernes salimos al parque por la mañana.",
  },
] as const;

test.describe("Home feed", () => {
  test("muestra el saludo y las tres publicaciones con sus categorías", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { level: 1, name: "Buenas, Caro" }),
    ).toBeVisible();

    const posts = page.locator("article");
    await expect(posts).toHaveCount(POSTS.length);

    for (const [index, post] of POSTS.entries()) {
      const card = posts.nth(index);
      await expect(card.getByText(post.label, { exact: true })).toBeVisible();
      await expect(card).toContainText(post.content);
    }
  });

  test("muestra el composer y marca Feed como enlace activo", async ({
    page,
  }) => {
    await page.goto("/");

    const composer = page.getByRole("link", {
      name: /Compartí un momento…/,
    });
    await expect(composer).toBeVisible();
    await expect(composer).toHaveAttribute("href", "#");

    const feed = page.getByRole("link", { name: "Feed", exact: true });
    await expect(feed).toBeVisible();
    await expect(feed).toHaveCSS("background-color", "rgb(251, 227, 216)");
    await expect(feed).toHaveCSS("color", "rgb(217, 88, 60)");
  });
});
