import { expect, test } from "@playwright/test";

const SECTION_HEADINGS = [
  { id: "#introduction", heading: "A lawyer who redrew the map of a subcontinent." },
  { id: "#journey", heading: "From Karachi to a new nation." },
  { id: "#timeline-preview", heading: "A life measured in moments." },
  { id: "#speeches-preview", heading: "The voice of a new nation." },
  { id: "#vision-wall", heading: "A vision for a modern nation." },
  { id: "#museum-preview", heading: "Fragments of a nation's memory." },
  { id: "#final-tribute", heading: "A legacy that lives on." },
];

const CHAPTER_TITLES = [
  "The Beginning",
  "The Making of a Leader",
  "The Pakistan Movement",
  "The Birth of Pakistan",
  "The Eternal Legacy",
];

test.describe("homepage sections", () => {
  test("renders every cinematic section and journey chapter", async ({ page }) => {
    await page.goto("/");

    for (const section of SECTION_HEADINGS) {
      await expect(page.locator(section.id)).toBeVisible();
      await expect(page.locator(section.id)).toContainText(section.heading);
    }

    for (const chapter of CHAPTER_TITLES) {
      await expect(
        page.getByRole("heading", { level: 3, name: chapter, exact: true }),
      ).toBeAttached();
    }
  });

  test("images expose alternative text and external links are hardened", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const imagesMissingAlt = await page
      .locator("img")
      .evaluateAll((images) => images.filter((image) => !image.getAttribute("alt")?.trim()).length);
    expect(imagesMissingAlt).toBe(0);

    const externalLinks = page.locator('a[target="_blank"]');
    expect(await externalLinks.count()).toBeGreaterThan(0);

    const unsafeLinks = await externalLinks.evaluateAll((links) =>
      links
        .filter((link) => !(link.getAttribute("rel") ?? "").includes("noopener"))
        .map((link) => link.getAttribute("href")),
    );
    expect(unsafeLinks).toEqual([]);

    const finalTribute = page.locator("#final-tribute");
    await expect(finalTribute).toContainText("CC BY-SA 4.0");
    await expect(finalTribute).toContainText("Besal1966");
    await expect(finalTribute.getByRole("link", { name: /CC BY-SA 4\.0/ })).toHaveAttribute(
      "href",
      /creativecommons\.org/,
    );
  });

  test("homepage does not overflow horizontally", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});

test.describe("timeline preview", () => {
  test("switches milestones by click, keyboard, and related links", async ({ page }) => {
    await page.goto("/");
    await page.locator("#timeline-preview").scrollIntoViewIfNeeded();

    const tab1876 = page.getByRole("tab", { name: "1876", exact: true });
    const tab1940 = page.getByRole("tab", { name: "1940", exact: true });
    const tab1947 = page.getByRole("tab", { name: "1947", exact: true });
    const tab1948 = page.getByRole("tab", { name: "1948", exact: true });

    await expect(tab1876).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#timeline-panel-1876-birth")).toBeVisible();
    await expect(page.locator("#timeline-panel-1947-independence")).toBeHidden();

    await tab1947.click();
    await expect(tab1947).toHaveAttribute("aria-selected", "true");
    await expect(tab1876).toHaveAttribute("aria-selected", "false");

    const independencePanel = page.locator("#timeline-panel-1947-independence");
    await expect(independencePanel).toBeVisible();
    await expect(
      independencePanel.getByRole("heading", {
        name: "Independence and First Governor-General",
        exact: true,
      }),
    ).toBeVisible();
    await expect(page.locator("#timeline-panel-1876-birth")).toBeHidden();

    await tab1947.focus();
    await page.keyboard.press("ArrowRight");
    await expect(tab1948).toHaveAttribute("aria-selected", "true");
    await expect(tab1948).toBeFocused();
    await expect(page.locator("#timeline-panel-1948-passing")).toBeVisible();

    await page.keyboard.press("Home");
    await expect(tab1876).toHaveAttribute("aria-selected", "true");
    await expect(tab1876).toBeFocused();

    await tab1940.click();
    const lahorePanel = page.locator("#timeline-panel-1940-lahore-resolution");
    await expect(lahorePanel).toBeVisible();

    await lahorePanel
      .getByRole("button", { name: /Independence and First Governor-General/ })
      .click();
    await expect(tab1947).toHaveAttribute("aria-selected", "true");
    await expect(independencePanel).toBeVisible();
  });
});

test.describe("hero interactions", () => {
  test("scroll cue reaches the introduction and navigation tracks the active section", async ({
    page,
  }) => {
    const isMobile = test.info().project.name.includes("mobile");
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Jinnah");

    const cue = page.locator("[data-hero-scroll-cue]");
    await cue.scrollIntoViewIfNeeded();
    await cue.click();

    await expect
      .poll(() =>
        page.locator("#introduction").evaluate((el) => Math.round(el.getBoundingClientRect().top)),
      )
      .toBeLessThan(160);

    await page.locator("#vision-wall").scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        page.locator("#vision-wall").evaluate((el) => Math.round(el.getBoundingClientRect().top)),
      )
      .toBeLessThan(160);

    if (isMobile) {
      await page.getByRole("button", { name: "Open navigation menu" }).click();
      const dialog = page.getByRole("dialog", { name: "Site navigation" });
      await expect(dialog.locator('a[href="/vision"]')).toHaveAttribute("aria-current", "location");
    } else {
      await expect(page.locator('header nav a[href="/vision"]')).toHaveAttribute(
        "aria-current",
        "location",
      );
    }
  });
});

test.describe("rendering budgets", () => {
  test("mounts WebGL canvases only within the device budget", async ({ page }) => {
    const isMobile = test.info().project.name.includes("mobile");

    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const heroMedia = page.locator("#top [data-hero-media]");
    await expect(heroMedia).toHaveAttribute("data-hero-media", isMobile ? "static" : "webgl", {
      timeout: 20_000,
    });

    const cssRing = heroMedia.locator(".hero-ring-spin");
    await expect
      .poll(() => cssRing.evaluate((element) => getComputedStyle(element).animationPlayState))
      .toBe(isMobile ? "running" : "paused");

    if (isMobile) {
      await expect(heroMedia.locator('[data-hero-backdrop="static"]')).toBeVisible();
      await expect.poll(() => page.locator("canvas").count()).toBe(0);

      await page.locator("#journey").scrollIntoViewIfNeeded();
      await page.waitForTimeout(800);
      expect(await page.locator("canvas").count()).toBe(0);
    } else {
      await expect.poll(() => page.locator("canvas").count(), { timeout: 20_000 }).toBe(1);

      const canvasBeforeJourney = await page.locator("canvas").count();
      expect(canvasBeforeJourney).toBe(1);

      await page.locator("#journey").scrollIntoViewIfNeeded();
      await expect.poll(() => page.locator("canvas").count(), { timeout: 20_000 }).toBe(2);
    }
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("renders static fallbacks without WebGL canvases", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Jinnah");
    await expect(page.locator("#top")).toBeVisible();

    await page.waitForTimeout(1_000);
    expect(await page.locator("canvas").count()).toBe(0);
    await expect(page.locator("#introduction")).toContainText(
      "A lawyer who redrew the map of a subcontinent.",
    );
  });
});
