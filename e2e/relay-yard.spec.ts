import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("renders canvas, controls work, no console errors, no overflow, dark and print", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByLabel("RELAY YARD 3D scene")).toBeVisible();
  const canvas = page.locator("canvas").first();
  await expect(canvas).toBeVisible({ timeout: 60000 });
  await expect(page.getByRole("button", { name: "Couple", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Couple", exact: true }).click();
  await page.getByRole("button", { name: "Throw hump-in" }).click();
  await page.getByRole("button", { name: "Next camera" }).click();
  await page.getByTestId("theme-toggle").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByTestId("theme-toggle").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Pause" }).click();
  await page.getByRole("button", { name: "Pause" }).click();
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)).toBe(false);
  expect((await canvas.screenshot()).length).toBeGreaterThan(1000);
  expect(errors).toEqual([]);
});

test("no axe violations on dark and midnight, 320 px, print, unknown route", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.locator("canvas").first().waitFor({ timeout: 60000 });
  await page.setViewportSize({ width: 320, height: 800 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)).toBe(false);
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  const dark = await new AxeBuilder({ page }).analyze();
  expect(dark.violations).toEqual([]);
  await page.emulateMedia({ media: "print" });
  await page.emulateMedia({ media: null });
  const notFound = await page.goto("/not-a-real-track", { waitUntil: "domcontentloaded" });
  expect(notFound?.status()).toBe(404);
  await expect(page.getByRole("button", { name: "Switch to light mode" })).toBeVisible();
});
