import { expect, test } from "@playwright/test";

const ready = async (page: import("@playwright/test").Page) => {
  await expect(page.locator("[data-preloader]")).toHaveCount(0);
};

test("landscape menu scrolls to its last action without scrolling the page", async ({ page }) => {
  await page.setViewportSize({ width: 609, height: 343 });
  await page.goto("/");
  await ready(page);
  const pageTop = await page.evaluate(() => window.scrollY);
  // Move focus as soon as the menu exists. A delayed opening callback must
  // not move it back to the first link on the following frame.
  await page.evaluate(() => {
    const observer = new MutationObserver(() => {
      const contact = document.querySelector<HTMLAnchorElement>('#mobile-navigation a[href^="mailto:"]');
      if (contact) {
        observer.disconnect();
        contact.focus();
      }
    });
    observer.observe(document.querySelector("nav")!, { childList: true, subtree: true });
  });
  await page.getByRole("button", { name: "Toggle navigation" }).click();
  const menu = page.locator("#mobile-navigation");
  const contact = menu.getByRole("link", { name: "Contact", exact: true });
  await expect(contact).toBeFocused();
  await expect(contact).toBeInViewport({ ratio: 1 });
  await expect.poll(() => menu.evaluate((el) => el.scrollHeight > el.clientHeight && el.scrollTop > 0)).toBe(true);
  expect(await page.evaluate(() => window.scrollY)).toBe(pageTop);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Toggle navigation" })).toBeFocused();
});

test("section links update the share URL and move keyboard focus without a loader", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await ready(page);
  await page.getByRole("navigation").getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL(/\/#projects$/);
  await expect(page.locator("#projects")).toBeFocused();
  await ready(page);
  await page.reload();
  await ready(page);
  await expect(page.locator("#projects")).toBeInViewport();
});

test("route focus follows note navigation and returns to the original link", async ({ page }) => {
  await page.goto("/");
  await ready(page);
  const link = page.locator('a[href="/notes/vpn-off-by-default"]');
  await link.click();
  await ready(page);
  await expect(page.locator("main h1")).toBeFocused();
  await page.getByRole("button", { name: "Close note and return to home" }).click();
  await ready(page);
  await expect(link).toBeFocused();
});

test("note reading progress tracks its own scrolling container", async ({ page }) => {
  await page.goto("/notes/vpn-off-by-default");
  await ready(page);
  await page.locator("main").evaluate((el) => { el.scrollTop = (el.scrollHeight - el.clientHeight) / 2; });
  await expect.poll(() => page.locator("[data-reading-progress]").evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a)).toBeCloseTo(0.5, 2);
  expect(await page.locator("[data-reading-progress]").evaluate((bar) => Number(getComputedStyle(bar).zIndex) > Number(getComputedStyle(document.querySelector("main")!).zIndex))).toBe(true);
});

test("manual carousel selection stays paused and rotation can be resumed", async ({ page }) => {
  await page.goto("/");
  await ready(page);
  const carousel = page.getByRole("region", { name: "Selected projects" });
  await carousel.getByRole("button", { name: "Show next project" }).click();
  await expect(carousel.getByRole("button", { name: "Resume automatic rotation" })).toBeVisible();
  await page.mouse.move(0, 0);
  await page.locator("main").evaluate((el) => { el.tabIndex = -1; el.focus({ preventScroll: true }); });
  const card = carousel.locator('[data-carousel-card][data-active="true"]');
  await expect(card).toHaveAttribute("aria-label", /polinetwork\.org Rebuild/);
  // Wait for the selected card to finish settling; WebKit can deliver animation
  // frames late under load, and rotateY rounds to 0deg slightly before the
  // horizontal translate reaches 0px.
  await expect.poll(() =>
    card.evaluate((el) =>
      el.style.transform.includes("rotateY(0deg)") &&
      !/calc\(-50% [+-] -?(?:0\.\d*[1-9]|[1-9])/.test(el.style.transform),
    ),
  ).toBe(true);
  const transform = await card.evaluate((el) => el.style.transform);
  await page.waitForTimeout(3400);
  expect(await card.evaluate((el) => el.style.transform)).toBe(transform);
  await carousel.getByRole("button", { name: "Resume automatic rotation" }).focus();
  await page.keyboard.press("Enter");
  await expect(carousel.getByRole("button", { name: "Pause automatic rotation" })).toBeFocused();
  await expect(carousel).toBeInViewport();
  await expect.poll(() => card.evaluate((el) => el.style.transform)).not.toBe(transform);
});

test("home is usable while portrait and fonts are still pending", async ({ page }) => {
  let release!: () => void;
  const blocked = new Promise<void>((resolve) => { release = resolve; });
  await page.route(/\.(webp|woff2)(\?|$)/, async (route) => { await blocked; await route.continue(); });
  try {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.locator("[data-preloader]")).toHaveCount(0, { timeout: 2500 });
    await expect(page.locator("#top").getByRole("link", { name: "View CV" })).toBeVisible();
  } finally { release(); }
});

test("clipboard denial shows a visible address that can be copied manually", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText: () => Promise.reject(new Error("denied")) }, configurable: true });
  });
  await page.goto("/");
  await ready(page);
  await page.getByRole("button", { name: "Copy address", exact: true }).click();
  const message = page.getByRole("status").filter({ hasText: "Copy unavailable" });
  await expect(message).toBeVisible();
  await expect(message).toContainText("info@viganogabriele.com");
  expect(await message.evaluate((el) => el.getBoundingClientRect().width)).toBeGreaterThan(100);
});

test("CV exposes selectable text and handles unavailable fullscreen", async ({ page }) => {
  await page.goto("/cv");
  await ready(page);
  await expect(page.locator(".react-pdf__Page__textContent")).toContainText("Gabriele");
  await page.evaluate(() => { Object.defineProperty(Element.prototype, "requestFullscreen", { value: () => Promise.reject(new Error("denied")), configurable: true }); });
  await page.getByRole("button", { name: "View CV full screen" }).click();
  await expect(page.getByRole("status").filter({ hasText: "Full screen is unavailable" })).toBeVisible();
});

test("selected CV text keeps its layer transparent and highlights visibly", async ({ page }) => {
  await page.goto("/cv");
  const span = page.locator(".react-pdf__Page__textContent span").first();
  await expect(span).toBeAttached();
  // A light selection colour would paint the transparent text layer on top of the canvas glyphs.
  const style = await span.evaluate((el) => { const s = getComputedStyle(el, "::selection"); return { color: s.color, background: s.backgroundColor }; });
  expect(style.color).toBe("rgba(0, 0, 0, 0)");
  expect(style.background).toMatch(/^rgba\(\d+, \d+, \d+, 0\.\d+\)$/);
});

test("route focus does not draw a ring around the focused page region", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await ready(page);
  const link = page.getByRole("navigation").getByRole("link", { name: "Projects", exact: true });
  await link.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#projects")).toBeFocused();
  await expect(page.locator("#projects")).toHaveCSS("outline-style", "none");
});

test("printing the home page before scrolling shows the final statistics", async ({ page }) => {
  await page.goto("/");
  await ready(page);
  await page.emulateMedia({ media: "print" });
  const values = page.locator(".proof-stat > p:first-child");
  await expect(values).toHaveText(["500+", "100+", "1,800+", "Education"], { useInnerText: true });
  // innerText also counts clipped sr-only text, so check the printed copy is laid out for real.
  const printed = values.locator(":scope > span > span:not([aria-hidden])");
  await expect(printed).toHaveCount(3);
  for (const span of await printed.all()) {
    await expect(span).toHaveCSS("position", "static");
    expect((await span.boundingBox())?.width ?? 0).toBeGreaterThan(8);
  }
});

test("printed notes expose their full reading flow", async ({ page }) => {
  await page.goto("/notes/vpn-off-by-default");
  await ready(page);
  await page.emulateMedia({ media: "print" });
  await expect(page.locator("main")).toHaveCSS("position", "static");
  await expect(page.locator("main")).toHaveCSS("overflow", "visible");
  await expect(page.locator("main")).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(page.locator("[data-reading-progress]")).toBeHidden();
});


test("fullscreen CV keeps the page inside the available viewport", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Native fullscreen geometry is verified in Chromium.");
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/cv");
  await ready(page);
  await page.getByRole("button", { name: "View CV full screen" }).click();
  await expect.poll(() => page.evaluate(() => Boolean(document.fullscreenElement))).toBe(true);
  await expect(page.locator(".react-pdf__Page__textContent")).toContainText("Gabriele");
  await expect.poll(() => page.locator("[data-cv-viewport]").evaluate((el) => el.getBoundingClientRect().bottom - window.innerHeight)).toBeLessThanOrEqual(1);
  await page.evaluate(() => document.exitFullscreen());
});

test("late fonts preserve the initial section alignment", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  let release!: () => void;
  const gate = new Promise<void>((resolve) => { release = resolve; });
  await page.route("**/*.woff2", async (route) => { await gate; await route.continue(); });
  try {
    await page.goto("/#notes", { waitUntil: "domcontentloaded" });
    await ready(page);
    await expect.poll(() => page.evaluate(() => document.fonts.status)).toBe("loading");
    await expect(page.locator("#notes")).toBeInViewport();
    const before = await page.locator("#notes").evaluate((el) => el.getBoundingClientRect().top);
    release();
    await page.evaluate(() => document.fonts.ready);
    await expect.poll(async () => Math.abs(await page.locator("#notes").evaluate((el) => el.getBoundingClientRect().top) - before)).toBeLessThan(24);
  } finally { release(); }
});

test("reader input cancels the application's pending font correction", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  let release!: () => void;
  const gate = new Promise<void>((resolve) => { release = resolve; });
  await page.route("**/*.woff2", async (route) => { await gate; await route.continue(); });
  try {
    await page.goto("/#notes", { waitUntil: "domcontentloaded" });
    await ready(page);
    await expect.poll(() => page.evaluate(() => document.fonts.status)).toBe("loading");
    await expect(page.locator("#notes")).toBeInViewport();
    // Firefox can also reapply its native URL fragment when fonts finish.
    // Observe application calls independently of that browser-owned scroll.
    await page.evaluate(() => {
      const original = Element.prototype.scrollIntoView;
      Element.prototype.scrollIntoView = function (...args) {
        this.setAttribute("data-font-correction", "true");
        original.apply(this, args);
      };
    });
    await page.mouse.move(195, 422);
    await page.mouse.wheel(0, -600);
    release();
    await page.evaluate(() => document.fonts.ready);
    // A negative assertion needs time for the scheduled correction to run.
    await page.waitForTimeout(500);
    await expect(page.locator("#notes")).not.toHaveAttribute("data-font-correction", "true");
  } finally { release(); }
});

test("CV downloads the original PDF directly when file sharing is unavailable", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "canShare", { value: undefined }));
  await page.goto("/cv");
  await expect(page.locator("[data-cv-viewport] canvas")).toBeVisible();
  const downloadEvent = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download CV" }).click();
  const download = await downloadEvent;
  expect(new URL(download.url()).pathname).toBe("/cv/Vigano_Gabriele_CV.pdf");
  expect(download.suggestedFilename()).toBe("Vigano_Gabriele_CV.pdf");
  expect(await download.failure()).toBeNull();
  await expect(page).toHaveURL(/\/cv$/);
});
