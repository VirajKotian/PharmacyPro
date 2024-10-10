import { test, expect } from "@playwright/test";
import { login } from "../utils/helpers";

let page;
test.beforeEach("login", async ({ browser }) => {
  page = await browser.newPage();
  login({ page });
});

test("using Home Page's Header", async () => {
  await page.getByLabel("Configuration").click();
  await page.getByPlaceholder("Password").click();
  await expect(page.locator("id=modal_password")).toHaveScreenshot(
    "passwordMaskIcon.png"
  );
  await expect(
    page.locator("data-test-id=password-visibility-icon")
  ).toBeHidden();
});

test("using spotlight Search with only keyboard", async () => {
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
    page.locator("data-test-id=password-visibility-icon")
  ).toBeHidden();
});

test('using spotlight Search selecting "Configruation" with the help of cursor', async () => {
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
    page.locator("data-test-id=password-visibility-icon")
  ).toBeHidden();
});
