import { expect, test } from "@playwright/test";

const ROUTES = [
  { path: "/", heading: "Muhammad Ali Jinnah" },
  { path: "/biography", heading: "Biography" },
  { path: "/timeline", heading: "Historical Timeline" },
  { path: "/pakistan-movement", heading: "The Pakistan Movement" },
  { path: "/speeches", heading: "Speeches" },
  { path: "/vision", heading: "Vision & Quotations" },
  { path: "/museum", heading: "Digital Museum" },
  { path: "/interactive-map", heading: "Interactive Map" },
  { path: "/legacy", heading: "Legacy" },
  { path: "/sources", heading: "Sources & Research Notes" },
];

test.describe("site routes", () => {
  for (const route of ROUTES) {
    test(`${route.path} responds with 200 and the expected h1`, async ({ page }) => {
      const response = await page.goto(route.path, { waitUntil: "domcontentloaded" });

      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toContainText(route.heading);
    });
  }
});

test("homepage primary call to action navigates to the biography", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("link", { name: /explore his journey/i }).click();

  await expect(page).toHaveURL(/\/biography$/, { timeout: 20_000 });
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Biography");
});

test("footer exposes all primary routes", async ({ page }) => {
  await page.goto("/");

  const footer = page.getByRole("contentinfo");
  const expectedLabels = [
    "Biography",
    "Timeline",
    "Pakistan Movement",
    "Legacy",
    "Speeches",
    "Vision",
    "Museum",
    "Interactive Map",
    "Sources & Research Notes",
  ];

  for (const label of expectedLabels) {
    await expect(footer.getByRole("link", { name: label, exact: true })).toBeVisible();
  }
});

test.describe("mobile navigation", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("opens the dialog and closes from the close button", async ({ page }) => {
    await page.goto("/");

    const openButton = page.getByRole("button", { name: "Open navigation menu" });
    await expect(openButton).toBeVisible();
    await openButton.click();

    const dialog = page.getByRole("dialog", { name: "Site navigation" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("link", { name: /timeline/i })).toBeVisible();

    await dialog.getByRole("button", { name: "Close navigation menu" }).click();
    await expect(dialog).toBeHidden();
  });

  test("closes with Escape and navigates from a menu link", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "Open navigation menu" }).click();
    const dialog = page.getByRole("dialog", { name: "Site navigation" });
    await expect(dialog).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await dialog.getByRole("link", { name: /vision/i }).click();

    await expect(page).toHaveURL(/\/vision$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Vision & Quotations");
  });
});

test("unknown routes render the custom 404 page", async ({ page }) => {
  const response = await page.goto("/this-route-does-not-exist");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "This page has passed out of the archive.",
  );
});
