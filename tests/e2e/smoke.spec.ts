import { expect, test } from "@playwright/test";

test("home page renders the flyer theme, kids, and pricing sections without tutor photos", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("inglés");
  await expect(
    page.getByRole("heading", { name: "Adolescentes" })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Niños y Padres de Familia" })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Universitarios y Profesionistas" })
  ).toBeVisible();
  await expect(page.locator('img[src*="tutor-avatar"]')).toHaveCount(0);
  await expect(page.locator("#ninos")).toBeVisible();
  await expect(page.locator("#precios")).toBeVisible();
});

test("contact page points to WhatsApp", async ({ page }) => {
  await page.goto("/join");
  await expect(
    page.getByRole("link", { name: /Abrir WhatsApp/ })
  ).toHaveAttribute("href", /wa\.me/);
});

test("cookie consent banner appears, accepts, and persists", async ({
  page,
}) => {
  await page.goto("/");
  const accept = page.getByRole("button", { name: "Aceptar" });
  await expect(accept).toBeVisible();
  await accept.click();
  await expect(accept).toBeHidden();

  await page.reload();
  await expect(page.getByRole("button", { name: "Aceptar" })).toBeHidden();
});

test("header section links resolve back to home from subpages", async ({
  page,
}) => {
  await page.goto("/join");
  const pricingLink = page
    .locator("header")
    .getByRole("link", { name: "Precios" });
  await expect(pricingLink).toHaveAttribute("href", "/#precios");
  await pricingLink.click();
  await expect(page).toHaveURL(/\/#precios$/);
  await expect(page.locator("#precios")).toBeVisible();
});

test("retired routes redirect to home", async ({ request }) => {
  for (const path of [
    "/teacher",
    "/teacher/login",
    "/q/sample",
    "/clases-de-ingles-en-tehuacan",
    "/club-de-conversacion-en-ingles-tehuacan",
    "/perder-el-miedo-a-hablar-ingles",
    "/clases-de-ingles-experiencias",
  ]) {
    const res = await request.get(path, { maxRedirects: 0 });
    expect([301, 308]).toContain(res.status());
    expect(res.headers()["location"]).toMatch(
      /^\/$|tututordeingles\.online\/$/
    );
  }
});
