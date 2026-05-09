import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  ({ chromium } = require("C:/Users/Administrator/.codex/tools/playwright/node_modules/playwright"));
}

const baseURL = process.env.PREVIEW_URL || "http://127.0.0.1:5220/";
const basePath = new URL(baseURL).pathname.replace(/\/$/, "");
const failures = [];

function appPath(path) {
  return `${basePath}${path}` || path;
}

function assert(condition, message) {
  if (!condition) failures.push(message);
}

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const consoleErrors = [];
page.on("console", (msg) => {
  if (msg.type() === "error") consoleErrors.push(msg.text());
});
page.on("pageerror", (error) => consoleErrors.push(error.message));

await page.goto(baseURL, { waitUntil: "networkidle" });
assert((await page.title()) === "apple灌木", "首页 title 不正确");
assert(await page.locator(".hero-section").isVisible(), "首页 hero 不可见");

const fakeLinks = await page.locator('a[href="#"], a[href=""]').count();
assert(fakeLinks === 0, "存在 href=\"#\" 或空 href");

await page.click(`a[href="${appPath("/gallery")}"]`);
await page.waitForURL(`**${appPath("/gallery")}`);
assert(await page.locator(".page-gallery").isVisible(), "作品库页面不可见");

await page.fill("[data-search-input]", "茶");
await page.waitForTimeout(120);
assert(new URL(page.url()).searchParams.get("q") === "茶", "搜索没有写入 URL query");
assert((await page.locator(".work-card").count()) >= 1, "搜索后没有结果");

await page.click('[data-category="汉服"]');
await page.waitForTimeout(120);
assert(new URL(page.url()).searchParams.get("category") === "汉服", "分类筛选没有写入 URL query");

await page.click("[data-clear-filters]");
await page.waitForTimeout(120);
assert(!new URL(page.url()).searchParams.get("q"), "清空筛选后 q 未清空");

const nextButton = page.locator(".pagination button").nth(1);
await nextButton.click();
await page.waitForTimeout(120);
assert(new URL(page.url()).searchParams.get("page") === "2", "分页没有写入 URL query");

await page.locator(".work-card").first().click();
await page.waitForURL("**/work/**");
assert(await page.locator(".detail-page").isVisible(), "详情页不可见");
await page.goBack();
await page.waitForURL(`**${appPath("/gallery")}**`);
assert(new URL(page.url()).pathname === appPath("/gallery"), "浏览器返回没有回到作品库");

await page.setViewportSize({ width: 390, height: 844 });
await page.goto(baseURL, { waitUntil: "networkidle" });
await page.click(".menu-toggle");
assert(await page.locator(".mobile-panel.is-open").isVisible(), "移动端菜单未打开");
await page.click(`.mobile-panel a[href="${appPath("/culture")}"]`);
await page.waitForURL(`**${appPath("/culture")}`);
assert(await page.locator(".method-grid").isVisible(), "移动端菜单导航失败");

await page.emulateMedia({ reducedMotion: "reduce" });
await page.goto(baseURL, { waitUntil: "networkidle" });
assert(await page.locator(".hero-section").isVisible(), "reduced-motion 下核心内容不可见");

const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2);
assert(!overflow, "移动端存在横向溢出");
assert(consoleErrors.length === 0, `存在 console error: ${consoleErrors.join(" | ")}`);

await browser.close();

if (failures.length) {
  console.error(failures.map((item) => `- ${item}`).join("\n"));
  process.exit(1);
}

console.log("Smoke tests passed");
