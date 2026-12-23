// The page header and credits, the embed page's credit line and "Put it in your page", as a person meets them.
import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { serveSite } from "./site.mjs";

async function open(page, address) {
  const errors = await serveSite(page, test.info().project.use.baseURL);
  await page.goto(address);
  return errors;
}

const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test("the page says what it is, has a way home and a credit line", async ({ page }) => {
  const errors = await open(page, "/?lang=en");
  await expect(page.locator("kazoku-page-header")).toContainText("Board games on one screen");
  await expect(page.locator("kazoku-page-credits")).toContainText("drawn by the package itself");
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
  const panel = page.getByTestId("embed-panel");
  await panel.scrollIntoViewIfNeeded();
  const code = panel.locator('[part="code"]');
  await expect(code).toContainText('game="freestyle"');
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
