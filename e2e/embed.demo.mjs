// The page header and credits, the embed page's credit line and "Put it in your page", as a person meets them.
import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { serveSite } from "./site.mjs";

async function open(page, address) {
  const errors = await serveSite(page, test.info().project.use.baseURL);
  await page.route("https://johnmorrisdotca.github.io/kazoku-ui/cards/**", (route) =>
    route.fulfill({ body: '<svg xmlns="http://www.w3.org/2000/svg" />', contentType: "image/svg+xml" }),
  );
  await page.goto(address);
  return errors;
}

const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test("the page says what it is, has a way home and a credit line", async ({ page }) => {
  const errors = await open(page, "/?lang=en");
  await expect(page.locator('header .intro [data-say="pitch"]')).toContainText("Board games on one screen");
  await expect(page.locator("footer .fam-notes")).toContainText("drawn by the package itself");
  await expect(page.locator("footer .fam-kinds a[aria-current='page']")).toHaveText("Narabe");
  expect(errors).toEqual([]);
});

test("an embed link opens Use and keeps the game in the address", async ({ page }) => {
  const errors = await open(page, "/?game=go&lang=en#embed-panel");
  await expect(page.locator('[data-family-tabs] [aria-controls="use"]')).toHaveAttribute("aria-selected", "true");
  await expect(page.getByTestId("embed-panel")).toBeVisible();
  await page.locator('[data-family-tabs] [aria-controls="play"]').click();
  await expect(page.getByTestId("game")).toHaveValue("go");
  expect(errors).toEqual([]);
});

test("the embed page draws what its address says, with the credit line, and fits its frame", async ({ page }) => {
  const moves = encodeURIComponent('[{"row":4,"col":4},{"row":4,"col":5}]');
  const errors = await open(page, `/embed/?game=freestyle&grid=9&width=320&lang=ja&moves=${moves}`);
  await expect(page.locator("narabe-board .nb-step")).toHaveText("2手中2手目");
  await expect(page.locator("kazoku-page-credits")).toContainText("Narabe パッケージ");
  expect(await overflow(page)).toBeLessThanOrEqual(0);
  await page.evaluate(() =>
    Promise.all(document.getAnimations().map((animation) => animation.finished.then(() => undefined))),
  );
  expect((await new AxeBuilder({ page }).analyze()).violations.map(({ id }) => id)).toEqual([]);
  expect(errors).toEqual([]);
});

test("Put it in your page: the choices reach the code, the picture and the embed page", async ({ page }) => {
  const errors = await open(page, "/?lang=en");
  await page.locator('[data-family-tabs] [aria-controls="use"]').click();
  const panel = page.getByTestId("embed-panel");
  await panel.scrollIntoViewIfNeeded();
  await expect(panel.getByRole("tab")).toHaveText(["HTML", "ES module", "React", "Vue", "Angular", "Svelte", "iframe"]);
  await expect(panel.locator('[part="size-button"]')).toHaveText(["320", "480", "640"]);
  await expect(panel.locator('[part="size-button"][aria-pressed="true"]')).toHaveText("480");
  await expect(panel.locator("#embed-game option")).toHaveCount(52);
  await expect(panel.locator("#embed-grid button")).toHaveText(["9", "13", "15", "19"]);
  await expect(panel.locator("[data-choice] button")).toHaveText(["A few moves", "Start"]);
  await expect(panel.locator("[data-toggle]")).toHaveText(["Last move", "Legal moves", "Replay buttons"]);
  await expect(panel.locator('[part="preview"] narabe-board')).toHaveCount(1);
  await expect(panel.locator('[part="copy"]')).toHaveText("Copy code");
  await expect(panel.locator('[part="open"]')).toHaveAttribute("href", /^embed\/\?game=freestyle/);
  await expect(panel.locator('[part="docs"]')).toHaveAttribute("href", "docs/");
  await expect(panel.locator('[part="credits"]')).toContainText("Narabe");
  const code = panel.locator('[part="code"]');
  await expect(code).toContainText('game="freestyle"');
  await panel.locator('[part="size-button"][data-size="640"]').click();
  await expect(code).toContainText('width="640"');
  await expect(panel.locator('[part="open"]')).toHaveAttribute("href", /&width=640&/);
  await expect(panel.locator("narabe-board .nb-step")).toHaveText("Step 3 of 3");
  await page.getByTestId("embed-game").selectOption("reversi");
  await expect(code).toContainText('game="reversi"');
  await expect(panel.locator("narabe-board .nb-step")).toHaveText("Step 3 of 3");
  await panel.getByRole("button", { name: "Legal moves" }).click();
  await expect(code).toContainText('legal="true"');
  await panel.getByRole("button", { name: "Start" }).click();
  await expect(code).not.toContainText("moves=");
  await panel.getByRole("tab", { name: "iframe" }).click();
  await expect(code).toContainText("embed/?game=reversi&amp;grid=8&amp;legal=true");
  await expect(panel.frameLocator("iframe").locator("narabe-board svg")).toBeVisible();
  expect(await overflow(page)).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

test("Put it in your page: every game has a few moves to show", async ({ page }) => {
  const errors = await open(page, "/?lang=en");
  await page.locator('[data-family-tabs] [aria-controls="use"]').click();
  await page.getByTestId("embed-panel").scrollIntoViewIfNeeded();
  const games = await page
    .getByTestId("embed-game")
    .locator("option")
    .evaluateAll((list) => list.map((o) => o.value));
  const failed = [];
  for (const game of games) {
    await page.getByTestId("embed-game").selectOption(game);
    const step = page.getByTestId("embed-panel").locator("narabe-board .nb-step");
    const text = (await step.count()) > 0 ? await step.textContent() : "";
    if (!/^Step [1-9]\d* of [1-9]/.test(text ?? "")) failed.push(`${game}: ${text}`);
  }
  expect(failed).toEqual([]);
  expect(errors).toEqual([]);
});
