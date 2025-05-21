import { expect, Page, test } from "@playwright/test";
import {
  getBatchDetails,
  getDistributorDetails,
  getRandomAvailableMedicine,
  purchaseMedicine,
} from "../utils/medicine-api";
import { SalesBillPage } from "../pages/sales/sales-bill/sales-bill-page";
import { CommonFieldPage } from "../pages/common/common-page";
import { MODULE_NAME } from "../constants/enums";
import { searchConstants } from "../constants/test-constant";
import { getUserData, setUserSessionData } from "../utils/user-data";
import { searchAndAddMedicine } from "../pages/sales/sales-bill/locator";
import { faker } from "@faker-js/faker";
import {
  salesBillToastLocator,
  salesGridLocator,
  getMedicineStockSelector,
} from "../pages/sales/sales-bill/locator";

test.describe("Verify sales order data", () => {
  let page: Page;
  let salesBillPage: SalesBillPage;
  let commonFieldPage: CommonFieldPage;
  let getMedicineResponse: any;
  let distributorDetailsResponse: any;
  let purchaseMedicineResponse: any;
  let batchDetailsResponse: any;
  const { token, _u, _z } = getUserData(["token", "_u", "_z"]);

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto(`${process.env.PORTAL_URL!}/terminal/pharmacyPro`);
    await setUserSessionData(page, { token, _u, _z });
    salesBillPage = new SalesBillPage(page);
    commonFieldPage = new CommonFieldPage(page);
  });

  test.beforeEach(async ({ request }) => {
    getMedicineResponse = await getRandomAvailableMedicine(request, token);
    distributorDetailsResponse = await getDistributorDetails(request, token);
    purchaseMedicineResponse = await purchaseMedicine(
      request,
      token,
      getMedicineResponse.medicineId,
      distributorDetailsResponse.distributorId
    );
    batchDetailsResponse = await getBatchDetails(
      request,
      token,
      getMedicineResponse.bestBatch
    );
    await page.keyboard.press("F1");
    await page.waitForLoadState("load");
  });

  test.afterEach(async () => {
    await commonFieldPage.closePurchaseTab(MODULE_NAME.SALES);
  });

  test.afterAll(async () => {
    await page.close();
  });

  test("User should be able to search purchased medicine by typing 3 valid letters and then medicine name should appear in the list on modal ", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    );
    await page.keyboard.press("Escape");
  });

  test("Error message to be displayed when user search medicine by typing 3 invalid characters", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      faker.string.alpha(3)
    );
    await page.keyboard.press("Escape");
  });

  test("Verify add new batch option should be displayed in the modal if medicine is not in purchased through F2", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.verifyAddNewBatchOption(
      getMedicineResponse.medicineNameDetailed
    );
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
  });

  test("When user click on add button observe search field should get focused", async () => {
    await salesBillPage.verifyAddButton();
  });

  test("Verify batch data in modal if entered medicine is already purchased through F2", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameDetailed
    );
    const autoComplete =
      salesBillPage.getSearchAndAddMedicineLocator()
        .sales_medicine_autocomplete;
    await autoComplete.waitFor({ state: "visible" });
    await salesBillPage.batchSearchField(
      "Batch",
      "Expiry",
      "Margin %",
      "Stock",
      "Loose",
      "Rack",
      "MRP ₹",
      "Landing Price ₹"
    );
  });

  test("Verify user can add new batch using CTRL+B and medicine name is auto-populated if available", async () => {
    const medicineName = getMedicineResponse.medicineNameDetailed;
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      medicineName
    );
    await page.waitForLoadState("networkidle");
    await page.keyboard.press("Enter");
    await salesBillPage.verifyAddBatchAutoCompleteMedicineAutoPopulated(
      medicineName
    );
    await page.keyboard.press("Escape");
  });

  test("Verify user can add new batch using CTRL+B and medicine name should not be auto-populated when no medicine is available", async () => {
    await salesBillPage.verifyAddBatchAutoCompleteMedicineAutoPopulated();
    await page.keyboard.press("Escape");
  });

  test("Verify error toast message appears when saving new batch with blank details", async () => {
    await salesBillPage.verifyAddBatchAutoCompleteErrorToastMessage();
  });

  test("Verify when user presses enter buttton while focus is on product item then modal should appear to select the batch", async () => {
    const medicineName = getMedicineResponse.medicineNameDetailed;
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      medicineName
    );
    await page.getByTestId(searchAndAddMedicine.FIRST_MEDICINE_DETAIL).click();
    await page.keyboard.press("Enter");
    await salesBillPage.verifyBatchSelectModalAppearsOnEnter(medicineName);
    await page.waitForLoadState("networkidle");
    await page.keyboard.press("Escape");
  });

  test("Verify user should be able to click cross icon on modal which appears while selecting batch", async () => {
    const medicineName = getMedicineResponse.medicineNameDetailed;
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      medicineName
    );
    await page.waitForLoadState("networkidle");
    await page.keyboard.press("Enter");
    await page.waitForLoadState("networkidle");
    await salesBillPage.verifyBatchSelectModalCloseOnCrossIconClick(
      medicineName
    );
  });

  test("Verify user is able to search batch by batch number", async () => {
    const medicineName = getMedicineResponse.medicineNameDetailed;
    const batchNumber = batchDetailsResponse.batchNumber;
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      medicineName
    );
    await page.waitForLoadState("networkidle");
    await page.keyboard.press("Enter");
    await page.waitForLoadState("networkidle");
    await salesBillPage.verifyBatchSelectModalAppearsOnEnter(medicineName);
    await page.waitForLoadState("networkidle");
    await salesBillPage.verifyBatchDetailsByBatchNumber(batchNumber);
  });

  // Sagar needs to refactor this test case
  test.skip("Verify when user click on checkbox Selcted Item Quantity/Total and Margin needs to be displaayed ", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameDetailed
    );
    await page.waitForTimeout(1000);
    await page.keyboard.press("Enter");
    await salesBillPage.verify_selected_items_checkbox();
  });

  test("Verify stock count on product section should be present", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameDetailed
    );
    const autoComplete =
      salesBillPage.getSearchAndAddMedicineLocator()
        .sales_medicine_autocomplete;
    await autoComplete.waitFor({ state: "visible" });
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicine_details.click();
    await page.keyboard.press("Enter");

    const qtyElem = page.getByTestId(salesGridLocator.MEDICINE_QUANTITY);
    await qtyElem.waitFor({ state: "visible" });

    const raw = (await qtyElem.textContent())!.trim();
    const [countStr] = raw.split("::");

    expect(countStr).toMatch(/^\d+$/);
    const count = parseInt(countStr, 10);
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test("shows batch number and expiry after search", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameDetailed
    );
    const autoComplete =
      salesBillPage.getSearchAndAddMedicineLocator()
        .sales_medicine_autocomplete;
    await autoComplete.waitFor({ state: "visible" });
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicine_details.click();
    await page.keyboard.press("Enter");

    // ----- Batch Number -----
    const batchLocator = page.locator(salesGridLocator.BATCH_NUMBER);
    await batchLocator.first().waitFor({ state: "attached" });
    await expect(batchLocator).toHaveCount(1);
    const batchValue = (await batchLocator.first().textContent())!.trim();
    expect(batchValue).toMatch(/^[A-Z0-9]+$/);

    // ----- Expiry Date -----
    const expiryLocator = page.locator(salesGridLocator.BATCH_EXPIRY);
    await expiryLocator.first().waitFor({ state: "attached" });

    await expect(expiryLocator).toHaveCount(1);

    const expiryValue = (await expiryLocator.first().textContent())!.trim();

    expect(expiryValue).toMatch(/^(0[1-9]|1[0-2])\/\d{2}$/);
  });

  test("Verify user is able to get 'Return mode is on' toast message the product by keyboard pressing Ctrl + R ", async () => {
    await salesBillPage.verifyReturnModeOn();
  });

  test("Verify the search field and the added medicine should be highlighted blue when return mode is on with return arrow symbol", async () => {
    await salesBillPage.verifyReturnModeOn();
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameDetailed
    );
    const autoComplete =
      salesBillPage.getSearchAndAddMedicineLocator()
        .sales_medicine_autocomplete;
    await autoComplete.waitFor({ state: "visible" });
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicine_details.click();
    await page.keyboard.press("Enter");
    await salesBillPage.verifyColurAndReturnArrowSymbol();
  });

  test("Verify user can only return medicine which is focus if separately added ", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameDetailed
    );
    await salesBillPage.addMedicineReturnMode();
  });

  test("verify toast message please select a product to delete needs to be displayed when user click on Delete button without selecting any product", async () => {
    await salesBillPage.testDeleteToast("Please select a product to delete");
  });

  test("Verify when user click on checkbox on listing page observe Delete button should get replaced with Delete selected ", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    );
    await salesBillPage.testDeleteLabel();
  });

  test("verify user is able to delete the added product by clicking on the delete button on ui", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    );
    await salesBillPage.testDeleteProductButton();
  });

  test("verify user is able to delete the added product by pressing delete button from keyboard", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    );
    await salesBillPage.testDeleteProductKeyboard();
  });

  test("Verify user should be able to delete only specific meidince for list of product on sales screen", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    );
    await salesBillPage.testSpecificProductDelete();
  });

  // Yatish needs to remove tiemout
  test.skip("Verify bill summary becomes visible when More details button is clicked", async () => {
    await salesBillPage.testBillSummaryVisible();
  });

  test("Verify stock count should get decremented if user adds new medicine on listing page", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameDetailed
    );
    await page.waitForLoadState("networkidle");

    const autoComplete =
      salesBillPage.getSearchAndAddMedicineLocator()
        .sales_medicine_autocomplete;
    await autoComplete.waitFor({ state: "visible" });

    await salesBillPage.verifyStockCountDecrement();
  });

  test("Verify promise order Alt+M shortcut shows patient required toast message.when patient is not selected", async () => {
    await page.locator("body").press("Alt+m");
    const toastSelector = page.getByTestId(
      salesBillToastLocator.PATIENT_REQUIRED_TOAST
    );
    await toastSelector.waitFor({ state: "visible" });
    await expect(toastSelector).toBeVisible();
    await expect(toastSelector).toContainText("Please enter a patient first.");
  });

  test("Verify the default field data for medicine with data added during new batch addition", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameDetailed
    );
    const autoComplete =
      salesBillPage.getSearchAndAddMedicineLocator()
        .sales_medicine_autocomplete;
    await autoComplete.waitFor({ state: "visible" });
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicine_details.click();
    await page.keyboard.press("Enter");
    await salesBillPage.verifyBatchDetailsOnMedicineGrid();
  });

  test("Verify delivery agent field appears when delivery method is selected as Home Delivery", async () => {
    await salesBillPage.verifyDeliveryAgentField();
  });

  test("Verify toast message is displayed when user click on save button without selecting any patient and fulfillment method is home delivery", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    );
    await page.getByTestId(searchAndAddMedicine.FIRST_MEDICINE_DETAIL).click();
    await page.keyboard.press("Enter");
    await salesBillPage.verifyToastMessageWithoutPatientAndHomeDelivery();
  });

  test("Verify toast message is displayed when user click on save button with patient whose contact number is not present in the system and fulfillment method is home delivery", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    );
    await page.getByTestId(searchAndAddMedicine.FIRST_MEDICINE_DETAIL).click();
    await page.keyboard.press("Enter");
    await salesBillPage.verifyToastMessageWithPatientWhoseContactNumberIsNotPresentAndHomeDelivery();
  });

  test("Verify toast message is displayed when user click on save button with patient whose address is not present in the system and fulfillment method is home delivery", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    );
    await page.getByTestId(searchAndAddMedicine.FIRST_MEDICINE_DETAIL).click();
    await page.keyboard.press("Enter");
    await salesBillPage.verifyToastMessageWithPatientWhoseAddressIsNotPresentAndHomeDelivery();
  });

  test("Verify patient name auto populated when user click on enter button to add patient", async () => {
    await salesBillPage.verifyPatientNameAutoPopulated();
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
  });

  test("Verify patient autocomplete opens when typed 3 letters in patient field", async () => {
    await salesBillPage.verifyPatientAutocompleteOpens();
    await page.keyboard.press("Escape");
  });

  test("Verify +Add patient option available on first row of patient search table suffixed with patient name", async () => {
    await salesBillPage.verifyAddPatientOptionAvailableOnPatientSearchTable();
    await page.keyboard.press("Escape");
  });
});
