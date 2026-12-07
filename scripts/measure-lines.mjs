// Prints the printed height of /resume and how many lines each bullet takes.
import puppeteer from "puppeteer";
const URL = process.env.RESUME_URL || "http://localhost:3210/resume";
const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.setViewport({ width: 720, height: 1056, deviceScaleFactor: 1 });
await page.emulateMediaType("print");
await page.goto(URL, { waitUntil: "domcontentloaded", timeout: 90000 });
await page.evaluateHandle("document.fonts.ready");
await new Promise((r) => setTimeout(r, 800));
const out = await page.evaluate(() => {
  const el = document.querySelector(".resume");
  const lis = [...document.querySelectorAll(".r-bullets li")].map((li) => {
    const lh = parseFloat(getComputedStyle(li).lineHeight);
    const range = document.createRange();
    range.selectNodeContents(li);
    const rects = [...range.getClientRects()];
    const right = Math.max(...rects.map((r) => r.right));
    const box = li.getBoundingClientRect();
    return { lines: Math.round(box.height / lh), spare: Math.round(box.right - right), text: li.textContent.slice(0, 64) };
  });
  return { h: Math.ceil(el.getBoundingClientRect().height), lis };
});
console.log(`height ${out.h} / 960`);
for (const l of out.lis) console.log(`${l.lines} line(s), ${String(l.spare).padStart(3)}px spare | ${l.text}`);
await browser.close();
