import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.locator('[data-test="Cappuccino"]').click();
  await page.getByRole("button", { name: "Add one Cappuccino" }).click();
  await page.getByRole("link", { name: "Cart page" }).click();
  await expect(
    page.locator("div").filter({ hasText: /^Cappuccino$/ })
  ).toBeVisible();
});
