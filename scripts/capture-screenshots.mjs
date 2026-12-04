import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";

const baseURL = process.env.SCREENSHOT_URL ?? "https://relay-yard-phi.vercel.app";
const docs = "docs/screenshots";
const artifacts = "artifacts/relay-yard/docs/screenshots";
await mkdir(docs, { recursive: true });
await mkdir(artifacts, { recursive: true });

const browser = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });
const page = await browser.newPage();
await page.emulateMedia({ reducedMotion: "reduce" });
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(baseURL, { waitUntil: "domcontentloaded" });
await page.locator("canvas").first().waitFor({ timeout: 60000 });
await page.waitForTimeout(1000);

async function shot(name) {
  const data = await page.screenshot({ type: "png", fullPage: false, animations: "disabled" });
  const { writeFile } = await import("node:fs/promises");
  await writeFile(`${docs}/${name}.png`, data);
  await writeFile(`${artifacts}/${name}.png`, data);
}

await shot("01-overview");
await page.getByRole("button", { name: "Throw hump-in" }).click();
await page.getByRole("button", { name: "Next camera" }).click();
await shot("02-primary-flow");
await page.locator("label").filter({ hasText: "Camera" }).locator("select").selectOption("crane");
await page.getByRole("button", { name: "Crane left" }).click();
await shot("03-detail");
await page.setViewportSize({ width: 390, height: 844 });
await shot("04-mobile");

const social = await browser.newPage();
await social.emulateMedia({ reducedMotion: "reduce" });
await social.setViewportSize({ width: 1280, height: 640 });
await social.goto(baseURL, { waitUntil: "domcontentloaded" });
await social.locator("canvas").first().waitFor({ timeout: 60000 });
await social.waitForTimeout(1000);
const socialData = await social.screenshot({ type: "png", fullPage: false, animations: "disabled" });
const { writeFile } = await import("node:fs/promises");
await writeFile(`${docs}/social-preview.png`, socialData);
await writeFile(`${artifacts}/social-preview.png`, socialData);
await social.close();
await browser.close();
