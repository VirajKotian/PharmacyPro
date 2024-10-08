import { test, expect } from "@playwright/test";

test("using Home Page's Header", async ({ page }) => {
  await page.goto("http://localhost:3000/terminal/mahesh");
  await page.getByLabel("Username").click();
  await page.getByRole("combobox", { name: "Username" }).fill("admin");
  await page.getByRole("combobox", { name: "Username" }).press("Enter");
  await page.getByPlaceholder("Password").click();
  await page.getByPlaceholder("Password").fill("pharmapro");
  await page.getByPlaceholder("Retailer Code").click();
  await page.getByPlaceholder("Retailer Code").fill("MAHESH");
  await page.getByPlaceholder("Retailer Code").press("Enter");
  await page.getByLabel("Configuration").click();
  await page.getByPlaceholder("Password").click();
  await expect(page.locator("id=modal_password")).toHaveScreenshot(
    "passwordMaskIcon.png"
  );
  await expect(
    page.locator("data-test-id=toggle-password-visibility")
  ).toBeHidden();
});

test("using spotlight Search with only keyboard", async ({ page }) => {
  await page.goto("http://localhost:3000/terminal/mahesh");
  await page.getByLabel("Username").click();
  await page.getByRole("combobox", { name: "Username" }).fill("admin");
  await page.getByRole("combobox", { name: "Username" }).press("Enter");
  await page.getByPlaceholder("Password").click();
  await page.getByPlaceholder("Password").fill("pharmapro");
  await page.getByPlaceholder("Retailer Code").click();
  await page.getByPlaceholder("Retailer Code").fill("MAHESH");
  await page.getByPlaceholder("Retailer Code").press("Enter");
  await page.getByRole("img", { name: "spotlight" }).click();
  await page.getByPlaceholder("Search here...").fill("configuration");

  await page
    .locator("div")
    .filter({ hasText: /^Configuration$/ })
    .first()
    .click();

  await page.locator("body").press("Enter");

  await expect(page.locator("id=modal_password")).toHaveScreenshot(
    "passwordMaskIcon.png"
  );
  await expect(
    page.locator("data-test-id=toggle-password-visibility")
  ).toBeHidden();
});

test('using spotlight Search selecting "Configruation" with the help of cursor', async ({
  page,
}) => {
  await page.goto("http://localhost:3000/terminal/mahesh");
  await page.getByLabel("Username").click();
  await page.getByRole("combobox", { name: "Username" }).fill("admin");
  await page.getByRole("combobox", { name: "Username" }).press("Enter");
  await page.getByPlaceholder("Password").click();
  await page.getByPlaceholder("Password").fill("pharmapro");
  await page.getByPlaceholder("Retailer Code").click();
  await page.getByPlaceholder("Retailer Code").fill("MAHESH");
  await page.getByPlaceholder("Retailer Code").press("Enter");
  await page.getByRole("img", { name: "spotlight" }).click();
  await page.getByPlaceholder("Search here...").fill("configuration");

  await page
    .locator("div")
    .filter({ hasText: /^Configuration$/ })
    .nth(1)
    .click();

  await expect(page.locator("id=modal_password")).toHaveScreenshot(
    "passwordMaskIcon.png"
  );
  await expect(
    page.locator("data-test-id=toggle-password-visibility")
  ).toBeHidden();
});
