// Usage: node scripts/shot.mjs [path]
// Captures desktop + mobile screenshots of the running dev server so the
// design can be reviewed visually. Output: scripts/shots/*.png
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const path = process.argv[2] ?? "/";
const base = "http://localhost:3000";
const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, "shots");
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();

const views = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

for (const v of views) {
  const page = await browser.newPage({
    viewport: { width: v.width, height: v.height },
    deviceScaleFactor: 2,
  });
  await page.goto(base + path, { waitUntil: "networkidle" });
  // Scroll through the page so IntersectionObserver-based reveal animations
  // fire (they use once:true, so they stay visible after triggering).
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.8;
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 250));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
  });
  await page.waitForTimeout(500);
  await page.screenshot({ path: join(outDir, `${v.name}.png`), fullPage: true });
  console.log("saved", v.name);
  await page.close();
}

await browser.close();
