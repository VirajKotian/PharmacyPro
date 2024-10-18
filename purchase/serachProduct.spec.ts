import { expect, test } from "@playwright/test";

test("search product", async ({ page }) => {
  await page.goto("http://localhost:3000/terminal/devp");
  await page.goto("http://localhost:3000/login");
  await page.getByLabel("Username").fill("a");
  await page.getByRole("combobox", { name: "Username" }).press("Enter");
  await page.getByLabel("Username").press("Tab");
  await page.getByPlaceholder("Password").fill("pharmapro");
  await page.getByPlaceholder("Password").press("Enter");
  await page.getByPlaceholder("Retailer Code").fill("RET01");
  await page.getByPlaceholder("Retailer Code").press("Enter");
  await page.getByPlaceholder("Search products you want to").press("F2");
  await page.getByPlaceholder("Search products you want to").fill("dolo");
  await page.getByRole("gridcell", { name: "+Add dolo" }).click();
  await page.getByRole("gridcell", { name: "+Add dolo" }).press("ArrowDown");
  await page
    .getByRole("gridcell", { name: "DOLO 120MG SUSPENSION 60ML" })
    .press("ArrowDown");
  await page
    .getByRole("gridcell", { name: "DOLO 250MG SUSPENSION 60ML" })
    .press("ArrowUp");
  await page
    .getByRole("gridcell", { name: "DOLO 120MG SUSPENSION 60ML" })
    .press("ArrowRight");
  await page.getByPlaceholder("Search Here...").press("ArrowDown");
  await page.getByPlaceholder("Search Here...").press("ArrowDown");
  await page.getByPlaceholder("Search Here...").press("ArrowUp");
  await page.getByPlaceholder("Search Here...").press("Escape");
  await page.getByPlaceholder("Search products you want to").press("ArrowDown");
  await page.getByPlaceholder("Search products you want to").press("ArrowDown");
  await page
    .getByPlaceholder("Search products you want to")
    .press("ArrowRight");
  await page.getByPlaceholder("Search Here...").press("Escape");
  await page.getByPlaceholder("Search products you want to").press("ArrowDown");
  await page.getByPlaceholder("Search products you want to").press("ArrowDown");
  await page.getByPlaceholder("Search products you want to").press("ArrowDown");
  await page.getByPlaceholder("Search products you want to").press("ArrowDown");
  await page.getByPlaceholder("Search products you want to").press("ArrowDown");
  await page.getByPlaceholder("Search products you want to").press("ArrowDown");
  await page.getByPlaceholder("Search products you want to").press("ArrowDown");
  await page.getByPlaceholder("Search products you want to").press("ArrowDown");
  await page.getByPlaceholder("Search products you want to").press("ArrowDown");
  await page.getByPlaceholder("Search products you want to").press("ArrowDown");
  await page.getByPlaceholder("Search products you want to").press("ArrowDown");
  await page.getByPlaceholder("Search products you want to").press("ArrowDown");
  await page
    .getByPlaceholder("Search products you want to")
    .press("ArrowRight");
  await page.getByRole("img", { name: "exit" }).click();

  await expect(
    page.getByRole("button", { name: "Save & Generate Barcode Ctrl S" })
  ).toBeVisible();
});
