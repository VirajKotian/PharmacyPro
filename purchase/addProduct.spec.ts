import { expect, test } from "@playwright/test";
import { login } from "../utils/helpers";
let page;
test.beforeAll("TC: Login, Open CANVAS", async ({ browser }) => {
  page = await browser.newPage();
  await login({ page });
});
test("test", async ({}) => {
  await page.getByPlaceholder("Search products you want to").press("F2");
  await page.getByPlaceholder("Search products you want to").fill("dolo");
  await page.getByRole("gridcell", { name: "+Add dolo" }).click();
  await page.getByRole("gridcell", { name: "+Add dolo" }).press("ArrowDown");
  await page
    .getByRole("gridcell", { name: "DOLO 120MG SUSPENSION 60ML" })
    .press("ArrowDown");
  await page
    .getByRole("gridcell", { name: "DOLO 500MG TABLET 15'S" })
    .press("ArrowDown");
  await page
    .getByRole("gridcell", { name: "DOLO 650MG STRIP OF 15 TABLETS" })
    .press("Enter");
  await page.getByRole("button", { name: "+ ADD" }).click();
  await page.getByPlaceholder("Search products you want to").fill("crocin");
  await page.getByRole("gridcell", { name: "+Add crocin" }).click();
  await page.getByRole("gridcell", { name: "+Add crocin" }).press("ArrowDown");
  await page
    .getByRole("gridcell", { name: "CROCIN 1GM TABLET STRIP 10'S" })
    .press("ArrowDown");
  await page
    .getByRole("gridcell", { name: "CROCIN BABY PEPPERMINT" })
    .press("ArrowDown");
  await page
    .getByRole("gridcell", { name: "CROCIN COLD FLU TAB 12'S" })
    .press("ArrowDown");
  await page
    .getByRole("gridcell", { name: "CROCIN COLD N FLU MAX 500/32/" })
    .press("ArrowDown");
  await page
    .getByRole("gridcell", { name: "CROCIN 100MG DROPS 15ML" })
    .press("Enter");
  await page.getByRole("button", { name: "+ ADD" }).click();
  await page.getByPlaceholder("Search products you want to").fill("###");
  await page.getByRole("gridcell", { name: "+Add ###" }).click();
  await page.getByRole("gridcell", { name: "+Add ###" }).press("ArrowDown");
  await page
    .getByRole("gridcell", { name: "01 BLACK DIAMOND DEO COMBO" })
    .press("ArrowDown");
  await page
    .getByRole("gridcell", { name: "AL AX CAPSULE 10'S" })
    .press("ArrowDown");
  await page
    .getByRole("gridcell", { name: "2BACONIL 2MG NICOTINE GUMS" })
    .press("Enter");
  await page.getByRole("img", { name: "exit" }).click();

  await expect(
    page.getByRole("button", { name: "Save & Generate Barcode Ctrl S" })
  ).toBeVisible();
});
