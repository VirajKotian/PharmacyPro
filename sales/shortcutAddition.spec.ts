import { test, expect } from "@playwright/test";
import { login } from "../utils/helpers";

let page;
test.beforeAll("login", async ({ browser }) => {
  page = await browser.newPage();
  login({ page });
});

test("Testing Shortcut (Ctrl + O) on Sales Page", async ({ browser }) => {
  await page.getByPlaceholder("Search products you want to").click();
  await page.getByPlaceholder("Search products you want to").fill("dolo");
  await page.waitForTimeout(500);

  await page.getByPlaceholder("Search products you want to").press("ArrowDown");
  await page.waitForTimeout(500);
  await page.getByPlaceholder("Search products you want to").press("ArrowDown");
  await page.waitForTimeout(500);

  await page.getByPlaceholder("Search products you want to").press("Enter");

  await page.getByText("DOLO 650MG TAB 15'S").click();
  await page
    .getByRole("gridcell", { name: "DOLO 650MG TAB 15'S" })
    .press("ControlOrMeta+o");

  await page.keyboard.down("Control");
  await page.keyboard.press("Space");
  await page.getByPlaceholder("Search here...").fill("Short book");
  await page
    .locator("div")
    .filter({ hasText: /^SHORT BOOK$/ })
    .first()
    .click();
  await page.locator("body").press("Enter");

  await expect(
    page.getByRole("gridcell", { name: "DOLO 650MG TAB 15'S" })
  ).toBeVisible();
});
