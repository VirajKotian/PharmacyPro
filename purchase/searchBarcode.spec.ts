import { test, expect } from "@playwright/test";
import { login } from "../utils/helpers";

let page;
test.beforeAll("login", async ({ browser }) => {
  page = await browser.newPage();
  login({ page });
});

test("Barcode search in purchase tab", async () => {
  await page.locator("#grid_sales_medicine").press("F2");
  await page.getByPlaceholder("Search products you want to").fill("00000101");
  await page.getByPlaceholder("Search products you want to").press("Enter");
  await expect(
    page
      .getByRole("gridcell", { name: "JOLLY TULSI 51 DROPS 21 ML" })
      .locator("div")
      .first()
  ).toBeVisible();
});
