import { test, expect } from "@playwright/test";
import { login } from "../../utils/helpers";

let page;
test.beforeAll("TC: Login, Open CANVAS", async ({ browser }) => {
  page = await browser.newPage();
  login({ page });
  // await expect(page.getByText("Continue Shift")).toBeVisible();
  await page.getByRole("button", { name: "Continue Shift" }).click();
  await page.waitForTimeout(2000);
});

test("check for column show options popup", async ({}) => {
  await page.getByRole("button", { name: "Alt O Columns" }).click();
  await expect(
    page
      .locator("#sale_medicine_container div")
      .filter({ hasText: "Select AllAltBSr." })
      .nth(3)
  ).toBeVisible();
});

test("test logout", async ({}) => {
  await page.getByLabel("Logout").click();
  await page.waitForTimeout(1000);
  await page.getByText("Logout").click();
  await page.waitForTimeout(1000);
  await page.getByText("Logout").click();
  await expect(
    page
      .locator("div")
      .filter({ hasText: /^UsernameUsername$/ })
      .first()
  ).toBeVisible();
  await page.getByRole("img", { name: "PharmacyPro" }).click();
  await page
    .locator("span")
    .filter({ hasText: "LoginEnter" })
    .locator("div")
    .nth(4)
    .click();
});
