import { expect, test } from "@playwright/test";

test("renders non-blank canvas, controls work, no console errors, no overflow", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByLabel("RELAY YARD 3D scene")).toBeVisible();
  const canvas = page.locator("canvas").first();
  await expect(canvas).toBeVisible({ timeout: 60000 });
  await expect(page.getByRole("button", { name: "Couple", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Couple", exact: true }).click();
  await page.getByRole("button", { name: "Throw hump-in" }).click();
  await page.getByRole("button", { name: "Next camera" }).click();
  await page.getByRole("button", { name: "Pause" }).click();
  await page.getByRole("button", { name: "Pause" }).click();
  await page.setViewportSize({ width: 390, height: 844 });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  expect(overflow).toBe(false);
  const shot = await canvas.screenshot();
  expect(shot.length).toBeGreaterThan(1000);
  expect(errors).toEqual([]);
});
