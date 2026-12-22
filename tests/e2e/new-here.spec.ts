import { expect, test } from "@playwright/test";

test("a newcomer goes from the home page to a first step", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "New here? Start here" }).click();
  await expect(page).toHaveURL(/\/new-here$/);
  await page.getByRole("radio", { name: "An adult" }).check();
  await page.getByRole("radio", { name: "Tennis" }).check();
  await expect(
    page.getByRole("heading", { name: "Start with Intro to Tennis" })
  ).toBeVisible();
  await expect(page).toHaveURL(/who=adult&sport=tennis/);
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Start with Intro to Tennis" })
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1
    )
  ).toBe(true);
});
