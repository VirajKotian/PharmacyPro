import { test, expect } from "@playwright/test";
let page;
test("Testing Shortcut (Ctrl + O) on Sales Page", async ({ browser }) => {
  page = await browser.newPage();
  await page.goto("http://localhost:3000/terminal/mahesh");

  await page.getByLabel("Username").click();
  await page.getByRole("combobox", { name: "Username" }).fill("admin");
  await page.getByRole("combobox", { name: "Username" }).press("Enter");
  await page.getByPlaceholder("Password").click();
  await page.getByPlaceholder("Password").fill("pharmapro");
  await page.getByPlaceholder("Retailer Code").click();
  await page.getByPlaceholder("Retailer Code").fill("MAHESH");

  await page.getByPlaceholder("Retailer Code").press("Enter");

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
