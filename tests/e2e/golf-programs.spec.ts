import { expect, test } from "@playwright/test";

const winterRegistration = "https://app.courtreserve.com/Online/Events/List/6689/H3OJ6JFGLA6689";
const publicGolfDirectory = "https://app.courtreserve.com/Online/PublicBookings/6689?tab=explore&category=17904%2C86806%2C99661%2C99662";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("wsc-cookie-consent", JSON.stringify({
      necessary: true,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString(),
    }));
  });
});

test("the golf page leads visitors to junior and adult class times and Winter 1 registration", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2027-01-15T20:00:00Z"));
  await page.goto("/golf");
  await page.getByRole("link", { name: /class times and prices/i }).click();
  await expect(page).toHaveURL(/\/golf#junior-golf$/);

  const guide = page.locator("#junior-golf");
  await expect(guide.getByRole("heading", { name: /golf classes and prices/i })).toBeInViewport();
  const juniors = guide.getByRole("list", { name: "Junior golf programs" });
  const youngerClub = juniors.getByRole("listitem").filter({ hasText: "Ages 7 to 9" });
  await expect(youngerClub).toContainText("Mon through Fri, 4:30 to 6 pm");
  await expect(youngerClub).toContainText("$225 for five classes");
  await expect(youngerClub).toContainText("$255 for Mondays");
  await expect(youngerClub).toContainText("$53 per class");
  await expect(guide.getByRole("link", { name: /winter 1 registration/i })).toHaveAttribute("href", winterRegistration);

  const clinics = guide.getByRole("list", { name: "Adult and senior golf clinics" });
  await expect(clinics).toBeHidden();
  await guide.getByText("Adult and senior clinics", { exact: true }).click();
  await expect(clinics.getByRole("heading", { name: "Senior Golf Clinic", exact: true })).toBeVisible();
});

test("expired Winter 1 registration is replaced by the public WSC golf directory", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2027-02-08T20:00:00Z"));
  await page.goto("/golf");
  const guide = page.locator("#junior-golf");
  await expect(guide.getByRole("link", { name: /view current golf classes/i })).toHaveAttribute("href", publicGolfDirectory);
  await expect(guide.locator(`a[href="${winterRegistration}"]`)).toHaveCount(0);
});
