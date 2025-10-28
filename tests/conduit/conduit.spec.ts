import { test, expect } from "@playwright/test";

test("OL-006 successful registration", async ({ page }) => {
  await page.goto("https://demo.learnwebdriverio.com/register");
  await page.getByRole("textbox", { name: "Username" }).click();
  await page.getByRole("textbox", { name: "Username" }).fill("cobrauser");
  await page.getByRole("textbox", { name: "Email" }).click();
  await page.getByRole("textbox", { name: "Email" }).fill("email@user.ua");
  await page.getByRole("textbox", { name: "Password" }).click();
  await page.getByRole("textbox", { name: "Password" }).fill("1234");
  await page.getByRole("button", { name: "Sign up" }).click();
  await page.getByRole("textbox", { name: "Username" }).click();
  await page.getByRole("button", { name: "Sign up" }).click();
  await expect(page.getByRole("link", { name: "Home" })).toBeVisible();
});

test("OL-007 error registration when email field is empty", async ({
  page,
}) => {
  await page.goto("https://demo.learnwebdriverio.com/register");
  await expect(page.getByRole("heading", { name: "Sign up" })).toBeVisible();

  await page.getByRole("textbox", { name: "Email" }).click();
  await page.getByRole("textbox", { name: "Email" }).fill("mail2@mail.ua");
  await page.getByRole("textbox", { name: "Password" }).click();
  await page.getByRole("textbox", { name: "Password" }).fill("12345");
  await page.getByRole("button", { name: "Sign up" }).click();
  await expect(page.getByText("username can't be blank")).toBeVisible();
});

test("OL-008 error registration when username field is empty", async ({
  page,
}) => {
  await page.goto("https://demo.learnwebdriverio.com/register");
  await expect(page.getByRole("heading", { name: "Sign up" })).toBeVisible();
  await page.getByRole("textbox", { name: "Email" }).click();
  await page.getByRole("textbox", { name: "Email" }).fill("mail@ema.ua");
  await page.getByRole("textbox", { name: "Password" }).click();
  await page.getByRole("textbox", { name: "Password" }).fill("12345");
  await page.getByRole("button", { name: "Sign up" }).click();
  await expect(page.getByText("username can't be blank")).toBeVisible();
});

test("OL-009 successful login", async ({ page }) => {
  await page.goto("https://demo.learnwebdriverio.com/login");
  await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
  await page.getByRole("textbox", { name: "Email" }).click();
  await page.getByRole("textbox", { name: "Email" }).fill("mail@ema.ua");
  await page.getByRole("button", { name: "Sign in" }).click();
  await page.getByRole("textbox", { name: "Password" }).click();
  await page.getByRole("textbox", { name: "Password" }).fill("12345");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("link", { name: "usus" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Your Feed" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Global Feed" })).toBeVisible();
});

test("OL-010 error login using empty password field", async ({ page }) => {
  await page.goto("https://demo.learnwebdriverio.com/login");
  await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
  await page.getByRole("textbox", { name: "Email" }).click();
  await page.getByRole("textbox", { name: "Email" }).fill("mail@ema.ua");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByText("password can't be blank")).toBeVisible();
});

test("OL-011 error login using empty email field", async ({ page }) => {
  await page.goto("https://demo.learnwebdriverio.com/login");
  await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
  await page.getByRole("textbox", { name: "Password" }).click();
  await page.getByRole("textbox", { name: "Password" }).fill("12345");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByText("email can't be blank")).toBeVisible();
});
