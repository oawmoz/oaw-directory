// Captures the live Open Agentic Web Directory for the explainer video.
// Usage: node scripts/capture-site.mjs
import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "shots");
mkdirSync(out, { recursive: true });

const url = process.env.SITE_URL ?? "https://oawmoz.github.io/oaw-directory/";
const chrome =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: true,
  args: ["--disable-gpu", "--hide-scrollbars", "--no-sandbox"],
});

const waitForDirectory = async (page) => {
  await page.waitForFunction(
    () =>
      document.querySelector("#stat-sites")?.textContent.trim() !== "—" &&
      document.querySelectorAll("#directory-sections .category-section").length > 0,
    { timeout: 30000 },
  );
  await new Promise((r) => setTimeout(r, 800));
};

try {
  // Desktop screenshots at 2x for crisp zooms.
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 1000, deviceScaleFactor: 2 });
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await waitForDirectory(page);

  await page.screenshot({ path: join(out, "site-home.png") });
  console.log("captured site-home.png");

  // Full page at 1.5x, to crop sections if needed.
  await page.setViewport({ width: 1600, height: 1000, deviceScaleFactor: 1.5 });
  await waitForDirectory(page);
  await page.screenshot({ path: join(out, "site-home-full.png"), fullPage: true });
  console.log("captured site-home-full.png");

  // Search state.
  await page.setViewport({ width: 1600, height: 1000, deviceScaleFactor: 2 });
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await waitForDirectory(page);
  await page.click("#directory-search");
  await page.type("#directory-search", "hotel", { delay: 60 });
  await new Promise((r) => setTimeout(r, 500));
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: join(out, "site-search-hotel.png") });
  console.log("captured site-search-hotel.png");

  // Concierge open, with a sample question typed but not sent.
  await page.evaluate(() => {
    const input = document.querySelector("#directory-search");
    input.value = "";
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await page.click("#concierge-toggle");
  await page.waitForFunction(
    () => document.querySelector("#assistant-status")?.textContent.includes("Connected"),
    { timeout: 20000 },
  );
  await new Promise((r) => setTimeout(r, 900));
  await page.type("#ns-input", "Find a houseplant expert", { delay: 35 });
  await new Promise((r) => setTimeout(r, 500));
  await page.screenshot({ path: join(out, "site-concierge.png") });
  console.log("captured site-concierge.png");

  const panel = await page.$("#concierge");
  await panel.screenshot({ path: join(out, "concierge-panel.png") });
  console.log("captured concierge-panel.png");

  // Expanded model settings state inside the panel.
  const opened = await page.evaluate(() => {
    const details = document.querySelector("#concierge details.ns-settings");
    if (!details) return false;
    details.open = true;
    return true;
  });
  if (opened) {
    await new Promise((r) => setTimeout(r, 400));
    await page.screenshot({ path: join(out, "site-concierge-settings.png") });
    await panel.screenshot({ path: join(out, "concierge-panel-settings.png") });
    console.log("captured concierge settings state");
  }

  console.log("---- panel text ----");
  console.log(await page.evaluate(() => document.querySelector("#concierge")?.innerText));
} finally {
  await browser.close();
}
