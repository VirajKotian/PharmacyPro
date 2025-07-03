import { expect, Page, request, test } from "@playwright/test";
import dotenv from "dotenv";
dotenv.config();
import { PurchaseBill } from "../pages/purchase/purchase-bill/purchase-bill-page";
import { getUserData, setUserSessionData } from "../utils/user-data";
import { fakerUtils } from "../utils/faker";
import { PurchaseBillDistributorPage } from "../pages/purchase/purchase-bill/purchase-distributor-page";
import { getRandomAvailableMedicine } from "../utils/medicine-api";
import { successMessageList } from "../constants/test-constant";
import { CommonFieldPage } from "../pages/common/common-page";
import {
  challanBillLocators,
  challanBillMessages
} from "../pages/purchase/purchase-bill/locator";

test.describe("Verify purchase bill", () => {
  let page: Page;
  let purchaseBill: PurchaseBill;
  let commonFieldPage: CommonFieldPage;
  let purchaseDistributor: PurchaseBillDistributorPage;
  let getRandomMedicineName: any;
  const fakerData = fakerUtils();
  const { token, _u, _z } = getUserData(["token", "_u", "_z"]);
  const nextYear = (new Date().getFullYear() + 1).toString().slice(-2);

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto(`${process.env.PORTAL_URL!}/terminal/pharmacyPro`);
    await setUserSessionData(page, { token, _u, _z });
    purchaseBill = new PurchaseBill(page);
    commonFieldPage = new CommonFieldPage(page);
    purchaseDistributor = new PurchaseBillDistributorPage(page);
    await purchaseBill.enableChallanBill();
  });

  test.beforeEach(async ({ request }) => {
    await page.locator("body").press("Escape");
    //await expect(page.locator('[alt="search"]')).toBeVisible();
    await page.locator('[alt="search"]').click();
    await page.locator("body").press("F2");
    await page.waitForLoadState("load");
    const getMedicineResponse = await getRandomAvailableMedicine(
      request,
      token
    );
    getRandomMedicineName = getMedicineResponse.medicineNameDetailed;
  });

  test.afterEach(async () => {
    await purchaseBill.closeTab(1);
  });

  test.afterAll(async () => {
    await page.close();
  });

  test("Verify distributor is not selected then show error message to used challan bill", async () => {
    await page.keyboard.press("Control+j");
    await expect(
      purchaseBill.getChallanBillLocators().distributorNotSelectedError
    ).toBeVisible();
    await expect(
      purchaseBill.getChallanBillLocators().distributorNotSelectedError
    ).toHaveText(challanBillMessages.DISTRIBUTOR_NOT_SELECTED_ERROR_MESSAGE);
  });

  test("Verify create challan and used challan shortcut will be visible", async () => {
    await page.waitForLoadState("networkidle");
    await expect(
      purchaseBill.getChallanBillLocators().createChallanShortcut
    ).toBeVisible();
    await expect(
      purchaseBill.getChallanBillLocators().createChallanShortcut
    ).toHaveText(challanBillMessages.CREATE_CHALLAN_SHORTCUT_MESSAGE);
    await page.waitForLoadState("networkidle");
    await expect(
      purchaseBill.getChallanBillLocators().useChallanShortcut
    ).toBeVisible();
    await expect(
      purchaseBill.getChallanBillLocators().useChallanShortcut
    ).toHaveText(challanBillMessages.USE_CHALLAN_SHORTCUT_MESSAGE);
  });

  test("Verify challan bill mode is enabled then show toast message", async () => {
    await page.locator("body").press("Control+h");
    await expect(
      purchaseBill.getChallanBillLocators().challanBillModeToast
    ).toHaveText(challanBillMessages.CHALLAN_ENABLE_MODE_TOAST);
  });

  test("Verify when use challan (Ctrl+J) that time challan autocomplete will be visible", async () => {
    await purchaseBill.verify_add_Distributor(
      fakerData.distributor,
      successMessageList().getdistributorUpdatedMessage
    );
    await page.waitForLoadState("networkidle");
    await page.keyboard.press("Control+j");
    await expect(
      purchaseBill.getChallanBillLocators().useChallanAutocomplete
    ).toBeVisible();
    await expect(
      purchaseBill.getChallanBillLocators().challanAutocompleteTitle
    ).toHaveText(challanBillMessages.CHALLAN_AUTOCOMPLETE_TITLE_MESSAGE);
    await page.waitForLoadState("networkidle");
    await page.keyboard.press("Escape");
  });

  test("Verify when create challan (Ctrl+H) that time Purchase invoice label will be changed", async () => {
    await purchaseBill.verifyInvoiceNoLabelChange();
  });

  test("Verify when create challan (Ctrl+H) that time Purchase invoice placeholder will be changed", async () => {
    await purchaseBill.verifyInvoiceNoPlaceholderChange();
  });

  test("Verify when create challan (Ctrl+H) that time all purchase actor fields payment mode, extra discount, CD discount, credit note and purchase orderId are disabled", async () => {
    await purchaseBill.verifyAllFieldsDisabledInChallanMode();
  });

  test("Verify medicine search in purchase when challan bill mode is enabled", async () => {
    await purchaseBill.addMedicineToChallanBill(getRandomMedicineName);
  });

  test("Verify create challan bill created and success toast message will be visible", async ({
    request,
  }) => {
    await purchaseBill.createChallanBill(request, token);
  });

  test("Verify create challan mode on change purchase actor background color", async () => {
    await purchaseBill.verifyChangePurchaseActorBackgroundColor();
  });

  test("Verify when challan bill mode is enabled then restrict user to use challan (Ctrl+J)", async () => {
    await purchaseBill.enableChallanBillMode();
    await page.keyboard.press("Control+j");
    await expect(
      purchaseBill.getChallanBillLocators().useChallanErrorToast
    ).toHaveText(challanBillMessages.USE_CHALLAN_ERROR_TOAST_MESSAGE);
  });

  test("Verify use challan that time challan medicine are selected.if Not then show error message", async ({
    request,
  }) => {
    await purchaseBill.verifyChallanBillMedicineNotSelected(request, token);
  });

  test("Verify same challan number show in challan Autocomplete and challan Medicine header", async ({
    request,
  }) => {
    await purchaseBill.verifyChallanNumberInChallanAutocomplete(request, token);
  });

  test("Verify when challan bill medicine apply on purchase tab that time distributor field will be disabled", async ({
    request,
  }) => {
    await purchaseBill.useChallanBill(request, token, true);
    await expect(
      purchaseBill
        .getPurchaseLocators()
        .purchaseDistributorInput.locator("input")
    ).toBeDisabled();
  });

  test("Verify create challan bill and use challan medicine apply that time distributor field contain same distributor name", async ({
    request,
  }) => {
    const response = await purchaseBill.useChallanBill(request, token, true);
    const distributorInputValue = await purchaseBill
      .getPurchaseLocators()
      .purchaseDistributorInput.locator("input")
      .inputValue();
     expect(distributorInputValue).toBe(response.distributorName);
  });

  test("Verify if challan bill medicine already in purchase tab that time restrict user to create new challan bill", async ({
    request,
  }) => {
    await purchaseBill.useChallanBill(request, token, true);
    await page.locator("body").press("Control+h");
    await expect(
      purchaseBill.getChallanBillLocators().challanModeOnErrorToast
    ).toHaveText(challanBillMessages.CHALLAN_MODE_ON_ERROR_TOAST_MESSAGE);
  });

  test("Verify if challan bill medicine already in purchase tab that time all purchase actor fields payment mode, extra discount, CD discount, credit note and purchase orderId are enabled", async ({
    request,
  }) => {
    await purchaseBill.verifyAllFieldsEnabledInChallanMode(request, token);
  });

});
