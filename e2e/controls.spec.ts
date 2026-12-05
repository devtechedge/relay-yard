import { expect, test, type Page } from "@playwright/test";

const hud = (page: Page) => page.locator(".hud-grid");
const speed = async (page: Page) => Number(await hud(page).getAttribute("data-speed-kmh"));
const position = async (page: Page) => Number(await hud(page).getAttribute("data-shunter-position"));

test("controls command real movement, stop, switches, crane, pause, reset, keyboard", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.locator("canvas").first().waitFor({ timeout: 60000 });
  await expect(hud(page)).toHaveAttribute("data-track", "inbound");
  await expect(hud(page)).toHaveAttribute("data-shunter-position", "-172");

  const start = await position(page);
  await page.getByRole("button", { name: "Forward", exact: true }).click();
  await expect(page.getByRole("button", { name: "Forward", exact: true })).toHaveAttribute("aria-pressed", "true", { timeout: 15000 });
  await expect.poll(() => speed(page), { timeout: 15000 }).toBeGreaterThan(0.4);
  await expect.poll(() => position(page), { timeout: 15000 }).toBeGreaterThan(start + 0.2);

  await page.getByRole("button", { name: "Stop", exact: true }).click();
  await expect.poll(() => speed(page), { timeout: 15000 }).toBe(0);
  const stoppedAt = await position(page);

  await page.getByRole("button", { name: "Reverse", exact: true }).click();
  await expect(page.getByRole("button", { name: "Reverse", exact: true })).toHaveAttribute("aria-pressed", "true", { timeout: 15000 });
  await expect.poll(() => speed(page), { timeout: 15000 }).toBeGreaterThan(0.4);
  await expect.poll(() => position(page), { timeout: 15000 }).toBeLessThan(stoppedAt - 0.2);
  await page.getByRole("button", { name: "Stop", exact: true }).click();
  await expect.poll(() => speed(page), { timeout: 15000 }).toBe(0);

  const routeBefore = await hud(page).getAttribute("data-hump-route");
  await page.getByRole("button", { name: "Throw hump-in", exact: true }).click();
  await expect.poll(() => hud(page).getAttribute("data-hump-route"), { timeout: 15000 }).not.toBe(routeBefore);
  await expect(page.locator(".hud-status")).toContainText("hump-in");

  await page.getByRole("button", { name: "Crane right", exact: true }).click();
  await expect.poll(async () => Number(await hud(page).getAttribute("data-crane-x")), { timeout: 15000 }).toBeGreaterThan(0);

  await page.getByRole("button", { name: "Pause", exact: true }).click();
  await expect(page.getByRole("button", { name: "Pause", exact: true })).toHaveText("Resume");
  const pausedAt = await position(page);
  await page.waitForTimeout(1200);
  expect(await position(page)).toBe(pausedAt);
  await page.getByRole("button", { name: "Pause", exact: true }).click();

  await page.keyboard.press("w");
  await expect.poll(() => speed(page), { timeout: 15000 }).toBeGreaterThan(0.4);
  await page.keyboard.press("x");
  await expect.poll(() => speed(page), { timeout: 15000 }).toBe(0);

  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await expect.poll(() => position(page), { timeout: 15000 }).toBe(-172);
  await expect(hud(page)).toHaveAttribute("data-track", "inbound");
  await expect(hud(page)).toHaveAttribute("data-hump-route", "hump");
  await expect.poll(() => speed(page), { timeout: 15000 }).toBe(0);
});
