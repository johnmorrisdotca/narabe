import { existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";

const site = new URL("../site/", import.meta.url);

/** Serve the built files through browser routes, with no listener or network request. */
export async function serveSite(page, baseURL) {
  if (!existsSync(new URL("index.html", site))) {
    throw new Error("site/ is not built. Run pnpm site && pnpm docs:site first.");
  }
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.route(`${baseURL}/**`, (route) => {
    const { pathname } = new URL(route.request().url());
    const relativePath = pathname.endsWith("/") ? `${pathname}index.html` : pathname;
    const file = fileURLToPath(new URL(`.${relativePath}`, site));
    if (!statSync(file, { throwIfNoEntry: false })?.isFile()) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({ path: file });
  });
  return errors;
}
