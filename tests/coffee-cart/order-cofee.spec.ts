import { test, expect } from "@playwright/test";

test("OL-001 positive test order Espresso_Macchiato ", async ({ page }) => {
  await page.goto("/");
  await page.locator('[data-test="Espresso_Macchiato"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[name="name"]').click();
  await page.locator('[name="name"]').fill("olk");
  await page.locator('[name="email"]').click();
  await page.locator('[name="email"]').fill("olk@gm.com");
  await page.locator('[name="promotion"]').check();
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.locator('[data-test="checkout"]')).toBeVisible();
});

test("OL-002 positive test delete cup", async ({ page }) => {
  await page.goto("/");
  await page.locator('[data-test="Espresso"]').click();
  await page.locator('[data-test="Mocha"]').click();
  await page.locator('[aria-label="Cart page"]').click();
  await expect(page.locator("#app")).toContainText("Espresso x 1");
  await expect(page.locator("#app")).toContainText("Mocha x 1");
  await page.getByRole("button", { name: "Remove one Espresso" }).click();
  await expect(page.locator("#app")).toContainText("Mocha x 1");
  await expect(page.locator('[data-test="checkout"]')).toContainText(
    "Total: $8.00"
  );
});

test("OL-003 positive test Get an extra cup of Mocha", async ({ page }) => {
  await page.goto("/");
  await page.locator('[data-test="Espresso"]').click();
  await page.locator('[data-test="Mocha"]').click();
  await page.locator('[data-test="Cafe_Latte"]').click();
  await expect(page.locator("#app")).toContainText(
    "It's your lucky day! Get an extra cup of Mocha for $4."
  );
  await expect(page.locator("#app")).toContainText("Yes, of course!");
  await expect(
    page.getByRole("button", { name: "Nah, I'll skip." })
  ).toBeVisible();
  await page.getByRole("button", { name: "Yes, of course!" }).click();
  await expect(page.locator("#app")).toContainText("Mocha x 1");
  await expect(page.locator("#app")).toContainText("Espresso x 1");
  await expect(page.locator("#app")).toContainText("Cafe Latte x 1");
  await expect(page.locator("#app")).toContainText("(Discounted) Mocha x 1");
  await page.getByRole("link", { name: "Cart page" }).click();
  await expect(page.locator('[data-test="checkout"]')).toContainText(
    "Total: $38.00"
  );
});

test("OL-004 positive test successful purchase", async ({ page }) => {
  await page.goto("/");
  await page.locator('[data-test="Flat_White"]').click();
  await page.locator('[data-test="Cafe_Latte"]').click();
  await page.locator('[data-test="checkout"]').click();
  await expect(page.getByText("Payment details×We will send")).toBeVisible();
  await page.getByRole("textbox", { name: "Name" }).click();
  await page.getByRole("textbox", { name: "Name" }).fill("olk");
  await page.getByRole("textbox", { name: "Email" }).click();
  await page.getByRole("textbox", { name: "Email" }).fill("olk@gm.com");
  await page.getByRole("checkbox", { name: "Promotion checkbox" }).check();
  await expect(page.getByRole("textbox", { name: "Name" })).toHaveValue("olk");
  await expect(page.getByRole("textbox", { name: "Email" })).toHaveValue(
    "olk@gm.com"
  );
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.locator('[data-test="checkout"]')).toContainText(
    "Total: $0.00"
  );
});

test("OL-005 positive test change count cup Cappuccino ", async ({ page }) => {
  await page.goto("/");
  await page.locator('[data-test="Cappuccino"]').click();
  await expect(page.locator('[data-test="checkout"]')).toContainText(
    "Total: $19.00"
  );
  await page.locator('[data-test="checkout"]').hover();
  await page.locator('[aria-label="Add one Cappuccino"]').click();
  await expect(page.locator("#app")).toContainText("Cappuccino x 2");
  await page.getByRole("link", { name: "Cart page" }).click();
  await page.goto("https://coffee-cart.app/cart");
  await expect(
    page.locator("div").filter({ hasText: "Cappuccino" })
  ).toBeVisible();
});
/* await expect(page.getByText("$19.00 x")).toBeVisible();
  await expect(page.locator("#app")).toContainText("$38.00");
});
*/
