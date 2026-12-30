import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";

const site = join(dirname(fileURLToPath(import.meta.url)), "..", "site");
const moves = [
  { row: 7, col: 7 },
  { row: 7, col: 8 },
  { row: 8, col: 7 },
];
async function serve(page) {
  await page.route(`${test.info().project.use.baseURL}/**`, (route) => {
    const { pathname } = new URL(route.request().url());
    const file = join(site, pathname.endsWith("/") ? `${pathname}index.html` : pathname);
    if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({
      body: readFileSync(file),
      contentType: file.endsWith(".js") ? "text/javascript" : file.endsWith(".css") ? "text/css" : "text/html",
    });
  });
}
test("the builder keeps its board, 15 choices, nine tabs and three buttons", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await serve(page);
  await page.goto("/builder.html?lang=en");
  const panel = page.getByTestId("bld-embed");
  const code = panel.locator('[part="code"]');
  await expect(page.locator("#bld-stage svg")).toHaveCount(1);
  await expect(page.locator('#bld-makers [data-maker="board"]')).toHaveCount(1);
  await expect(page.locator("#bld-groups [data-option]")).toHaveCount(15);
  await expect(page.locator("#opt-size button")).toHaveText(["small", "medium", "large"]);
  await expect(panel.locator('[part="preview"]')).toBeHidden();
  await expect(panel.locator('[part="size"]')).toBeHidden();
  await expect(panel.getByRole("tab")).toHaveText([
    "Custom element",
    "iframe",
    "ES module",
    "React 19",
    "Vue",
    "Svelte",
    "Angular",
    "Plain HTML",
    "iframe URL",
  ]);
  await expect(panel.locator('[part="copy"]')).toHaveText("Copy code");
  await expect(panel.locator('button[slot="actions"]')).toHaveText(["Copy a link to this position", "Start again"]);
  await expect(panel.locator('[part="note"]')).toHaveText(
    "The code includes the game, size and choices that differ from the defaults.",
  );
  await expect(panel.locator('[part="open"]')).toHaveAttribute("href", /^embed\/\?game=freestyle&moves=/);
  await expect(panel.locator('[part="docs"]')).toHaveAttribute("href", "docs/index.html");
  await expect(panel.locator('[part="credits"]')).toContainText("Narabe package (MIT)");
  for (const format of ["element", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"]) {
    const tab = panel.locator(`button[data-kind="${format}"]`);
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    await expect(code).toContainText(format === "url" || format === "iframe" ? "embed/?" : "narabe-board");
    await expect(page).toHaveURL(new RegExp(`&show=${format}$`));
  }
  expect(errors).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= globalThis.innerWidth)).toBe(true);
});
test("Open uses the same board language as the iframe", async ({ page }) => {
  await serve(page);
  await page.goto("/builder.html?lang=ja");
  const panel = page.getByTestId("bld-embed");
  const open = panel.locator('[part="open"]');
  const code = panel.locator('[part="code"]');
  await panel.locator('button[data-kind="iframe"]').click();
  await page.locator('#opt-lang [data-value=""]').click();
  await expect(open).toHaveAttribute("href", /&lang=ja$/);
  const address = (await open.getAttribute("href")).replaceAll("&", "&amp;");
  await expect(code).toContainText(`src="https://johnmorrisdotca.github.io/narabe/${address}"`);
  await page.locator('#opt-lang [data-value="fr"]').click();
  await expect(open).toHaveAttribute("href", /&lang=fr$/);
  await expect(code).toContainText('&amp;lang=fr"');
});
test("a pending invalid record leaves the clipboard alone", async ({ page }) => {
  await serve(page);
  await page.goto("/builder.html?lang=en");
  const copy = page.getByTestId("bld-embed").locator('[part="copy"]');
  await expect(copy).toBeEnabled();
  await copy.evaluate((button) => {
    globalThis.copied = "keep this";
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text) => {
          globalThis.copied = text;
        },
      },
    });
    const field = document.getElementById("opt-moves");
    field.value = "bad";
    field.dispatchEvent(new Event("input", { bubbles: true }));
    button.click();
  });
  await expect(copy).toBeDisabled();
  expect(await page.evaluate(() => globalThis.copied)).toBe("keep this");
  await expect(page.getByTestId("bld-embed").getByRole("status")).toHaveText("");
});
test("the builder copies the current code and link, restores the tab and starts again", async ({ page, context }) => {
  await serve(page);
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text) => {
          globalThis.copied = text;
        },
      },
    });
  });
  await page.goto("/builder.html?lang=ja");
  const panel = page.getByTestId("bld-embed");
  const code = panel.locator('[part="code"]');
  const copy = panel.locator('[part="copy"]');
  await expect(page.locator("#bld-preview-title")).toHaveText("プレビュー");
  await expect(copy).toHaveText("コードをコピー");
  await expect(panel.locator('[part="note"]')).toHaveText(
    "コードには、ゲーム、表示の大きさと、初期値と異なる設定が入ります。",
  );
  await expect(panel.locator('[part="docs"]')).toHaveAttribute("href", "docs/ja/index.html");
  await expect(panel.locator('[part="credits"]')).toContainText("Narabe パッケージ");
  await panel.locator('button[data-kind="url"]').click();
  await page.locator('#opt-size [data-value="large"]').click();
  await expect(code).toContainText("size=large");
  await expect(panel.locator('[part="open"]')).toHaveAttribute("href", /size=large/);
  await copy.click();
  await expect.poll(() => page.evaluate(() => globalThis.copied)).toBe(await code.textContent());
  await page.evaluate(() => globalThis.history.replaceState(null, "", "#make=board"));
  await panel.getByTestId("bld-link").click();
  await expect.poll(() => page.evaluate(() => globalThis.copied)).toBe(page.url());
  const link = await page.evaluate(() => globalThis.copied);
  const fresh = await context.newPage();
  await serve(fresh);
  await fresh.goto(link);
  const restored = fresh.getByTestId("bld-embed");
  await expect(restored.locator('button[data-kind="url"]')).toHaveAttribute("aria-selected", "true");
  await expect(fresh.locator('#opt-size [data-value="large"]')).toHaveAttribute("aria-pressed", "true");
  await expect(restored.locator('[part="code"]')).toContainText("size=large");
  await fresh.close();
  await panel.getByTestId("bld-reset").click();
  await expect(code).toContainText("size=medium");
  await page.locator("#opt-moves").fill("bad");
  await expect(copy).toBeDisabled();
  await expect(code).toHaveText("");
  await expect(panel.locator('[part="open"]')).toBeHidden();
  await page.locator("#opt-moves").fill("[]");
  await expect(copy).toBeEnabled();
  await expect(panel.locator('[part="open"]')).toBeVisible();
});
test("the viewer's positions match the engine and every native game draws", async ({ page }) => {
  await serve(page);
  await page.goto(`/embed/?moves=${encodeURIComponent(JSON.stringify(moves))}&step=2&size=small`);
  await expect(page.locator("svg")).toBeVisible();
  const result = await page.locator("narabe-board").evaluate(async (element) => {
    const { createGame, replayMoves, RULE_VARIANT_LIST } = await import("../dist/index.js");
    const moves = JSON.parse(element.moves);
    const wanted = replayMoves(createGame({ variant: "freestyle", seed: 0 }), moves)[2];
    const match = JSON.stringify(element.state) === JSON.stringify(wanted);
    element.moves = null;
    let count = 0;
    for (const game of RULE_VARIANT_LIST) {
      element.game = game;
      if (element.state !== null && element.querySelector("svg") !== null) count++;
    }
    return { match, count, expected: RULE_VARIANT_LIST.length };
  });
  expect(result.match).toBe(true);
  expect(result.count).toBe(result.expected);
});
test("buttons, focused arrows and slider keyboard stay on the same replay timeline", async ({ page }) => {
  await serve(page);
  await page.goto(`/embed/?moves=${encodeURIComponent(JSON.stringify(moves))}&size=small`);
  const board = page.locator("narabe-board");
  await expect(board.locator(".nb-step")).toHaveText("Step 3 of 3");
  await board.focus();
  await page.keyboard.press("ArrowLeft");
  await expect(board.locator(".nb-step")).toHaveText("Step 2 of 3");
  await page.keyboard.press("Home");
  await expect(board.locator(".nb-step")).toHaveText("Step 0 of 3");
  await board.getByRole("button", { name: "Next position" }).click();
  await expect(board.locator(".nb-step")).toHaveText("Step 1 of 3");
  await board.getByRole("slider").focus();
  await page.keyboard.press("ArrowRight");
  await expect(board.locator(".nb-step")).toHaveText("Step 2 of 3");
  await page.keyboard.press("ArrowRight");
  await expect(board.locator(".nb-step")).toHaveText("Step 3 of 3");
});
test("custom tags, properties, host state and composed events work in a shadow root", async ({ page }) => {
  await serve(page);
  await page.goto("/embed/");
  await expect(page.locator("svg")).toBeVisible();
  const result = await page.evaluate(async () => {
    const { defineBoard } = await import("../dist/element.js");
    const { createGame } = await import("../dist/index.js");
    defineBoard("article-position");
    defineBoard("article-position");
    const host = document.createElement("div");
    const shadow = host.attachShadow({ mode: "open" });
    document.body.append(host);
    const board = document.createElement("article-position");
    shadow.append(board);
    board.options = { state: createGame({ variant: "checkers", seed: 3 }), draw: { legal: true } };
    const heard = new Promise((resolve) =>
      document.addEventListener(
        "narabe-change",
        (event) =>
          resolve({
            composed: event.composed,
            bubbles: event.bubbles,
            detail: JSON.parse(JSON.stringify(event.detail)),
          }),
        { once: true },
      ),
    );
    board.theme = "dark";
    const detail = await heard;
    board.lastMove = false;
    board.label = "<img src=x>";
    return {
      detail,
      variant: board.state.settings.variant,
      alias: board.getAttribute("last-move"),
      label: board.getAttribute("aria-label"),
      images: board.querySelectorAll("img").length,
      style: shadow.querySelector("style") !== null,
    };
  });
  expect(result).toMatchObject({
    detail: { composed: true, bubbles: true, detail: { state: { settings: { variant: "checkers" } } } },
    variant: "checkers",
    alias: "false",
    label: "<img src=x>",
    images: 0,
    style: true,
  });
});
test("copied iframe forwards JSON detail and malformed parameters are ignored", async ({ page, baseURL }) => {
  await serve(page);
  await page.goto("/builder.html?lang=en");
  await expect(page.locator("#bld-stage svg")).toBeVisible();
  const panel = page.getByTestId("bld-embed");
  await panel.locator('button[data-kind="iframe"]').click();
  const code = (await panel.locator('[part="code"]').textContent())
    .replaceAll("https://johnmorrisdotca.github.io/narabe/", `${baseURL}/`)
    .replace('loading="lazy"', "");
  const article = `http://article.test:${new URL(baseURL).port}/`;
  await page.route(article, (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<style>body{margin:0;width:320px}</style><script>window.messages=[];addEventListener('message',e=>messages.push(e.data));</script>${code}`,
    }),
  );
  await page.goto(article);
  await expect(page.frameLocator("iframe").locator("svg")).toBeVisible();
  await expect.poll(() => page.evaluate(() => globalThis.messages.some((m) => m.type === "narabe-load"))).toBe(true);
  const frame = page.frames().find((f) => f.url().startsWith(`${baseURL}/embed/`));
  expect(
    await frame.evaluate(
      () =>
        document.documentElement.scrollHeight <= globalThis.innerHeight &&
        document.documentElement.scrollWidth <= globalThis.innerWidth &&
        globalThis.localStorage.length === 0,
    ),
  ).toBe(true);
  await page.goto("/embed/?game=__proto__&grid=999&moves=%5Bnull%5D&step=-1&width=Infinity");
  await expect(page.locator("svg")).toBeVisible();
  for (const name of ["game", "grid", "moves", "step", "width"])
    await expect(page.locator("narabe-board")).not.toHaveAttribute(name, /.*/);
});
