import { test as setup, expect } from "@playwright/test";

const authFile = "playwright/.auth/user.json";

setup("authenticate", async ({ page }) => {
  await page.goto("http://localhost:3000/terminal/asd");
  await page.goto("http://localhost:3000/login");
  await page
    .locator("div")
    .filter({ hasText: /^Username$/ })
    .locator("div")
    .click();
  await page.getByRole("option", { name: "admin" }).click();
  await page.getByPlaceholder("Password").click();
  await page.getByPlaceholder("Password").fill("pharmapro");
  await page.getByPlaceholder("Retailer Code").click();
  await page.getByPlaceholder("Retailer Code").fill("MAHESH");
  await page.getByRole("button", { name: "Login Enter" }).click();
  await page.context().storageState({ path: authFile });
});
