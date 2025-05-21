import { expect, Page, test } from "@playwright/test";
import dotenv from "dotenv";
dotenv.config();
import { PurchaseBill } from "../pages/purchase/purchase-bill/purchase-bill-page";
import { faker } from "@faker-js/faker";
import {
  distributorDetails,
  getFormattedDate,
  getUserData,
  NetCostPrice,
  setUserSessionData,
} from "../utils/user-data";
import { fakerUtils } from "../utils/faker";
import { PurchaseBillDistributorPage } from "../pages/purchase/purchase-bill/purchase-distributor-page";
import { getRandomAvailableMedicine } from "../utils/medicine-api";
import {
  errorMessageList,
  successMessageList,
} from "../constants/test-constant";
import { CommonFieldPage } from "../pages/common/common-page";
import { MODULE_NAME } from "../constants/enums";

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
  });

  test.beforeEach(async ({ request }) => {
    await page.keyboard.press("F2"); //to switch to purchase tab
    const getMedicineResponse = await getRandomAvailableMedicine(
      request,
      token
    );
    getRandomMedicineName = getMedicineResponse.medicineNameDetailed;
  });

  test.afterEach(async () => {
    await commonFieldPage.closePurchaseTab(MODULE_NAME.PURCHASE); //to close the purchase tab
  });

  test.afterAll(async () => {
    await page.close(); //to close browser
  });

  test("Check whether user is able to search medicine by typing 3 letters in search field", async () => {
    await purchaseBill.search_for_medicine("Dol", true);
    await purchaseBill.get_medicine(`DOLO 120MG SUSPENSION 60ML`);
  });

  test("Check whether user is able to search medicine by using special characters like ''', '-', '.'", async () => {
    await purchaseBill.search_for_medicine(getRandomMedicineName);
    await purchaseBill.get_medicine(getRandomMedicineName);
  });

  test("Check Batches should be displayed on down arrow Search Batch number ", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.batch_details(
      "Batch",
      "Expiry",
      "Stock",
      "Loose",
      "Rack",
      "MRP ₹",
      "Landing Price ₹"
    );
  });

  test("Verify all the columns are by default present when user opens Purchase tab", async () => {
    await purchaseBill.verify_default_column();
  });

  test("Verify the functionality of Expiry date", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_expiry_date(
      errorMessageList().getExpiryErrorMessage
    );
  });

  test("Verify user cannot fill rate value more than MRP", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_rate_and_mrp(
      fakerData.mrp,
      fakerData.rate,
      fakerData.quantity,
      errorMessageList().getMarginErrorMessage(getRandomMedicineName)
    );
  });

  test("Verify user cannot fill invalid GST number", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    const Valid_GstValues = fakerData.gst;
    const InValid_GstValues = faker.number.int({ min: 15, max: 30 });
    await purchaseBill.verify_GST_values(
      Valid_GstValues,
      InValid_GstValues,
      errorMessageList().getGSTErrorMessage(getRandomMedicineName)
    );
  });

  test("Verify If CD% is entered ,it should be converted into CD Rupees Automatically", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_discount_CD(
      fakerData.batch,
      nextYear,
      fakerData.rate,
      fakerData.mrp,
      fakerData.quantity,
      fakerData.gst,
      fakerData.discountPercent
    );
  });

  test("verify effective Net CP is working accurately", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    // Generate a rate between 50 and 200
    const Total = NetCostPrice(fakerData);
    const result = await purchaseBill.verify_effective_NetCp(
      fakerData.rate,
      fakerData.quantity,
      fakerData.gst,
      fakerData.discountPercent,
      fakerData.schemeRs
    );

    const netTotalvalues = [
      Total.formattedTotal_1,
      Total.formattedTotal_2,
      Total.formattedTotal_3,
    ];
    const roundedTotalvalues = [Total.total_1, Total.total_2, Total.total_3];

    expect(netTotalvalues).toContain(result.netCp);
    expect(roundedTotalvalues).toContain(result.roundedTotal);
  });

  test("Verify user is not able to save product bill without setting distributor and invoice No", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_product_bill(
      fakerData.batch,
      nextYear,
      fakerData.rate,
      fakerData.mrp,
      fakerData.quantity,
      fakerData.gst,
      fakerData.discountPercent
    );
    await purchaseDistributor.verify_distributor_and_invoiceNo(
      purchaseBill,
      "DistributorOne",
      errorMessageList().getDistributorErrorMessage,
      errorMessageList().getInvoiceErrorMessage
    );
  });

  test("Verify error msg is displayed for entering batch number", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseDistributor.verify_add_and_get_Distributor(
      purchaseBill,
      "DistributorOne"
    );
    await purchaseBill.verify_batch_error_message(
      errorMessageList().getBatchErrorMessage(getRandomMedicineName),
      fakerData.batch
    );
  });

  test("Verify error msg is displayed for entering expiry date", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseDistributor.verify_add_and_get_Distributor(
      purchaseBill,
      "DistributorOne"
    );
    await purchaseBill.verify_expiry_date_error_message(
      errorMessageList().getBatchExpiryMessage(getRandomMedicineName),
      fakerData.batch,
      nextYear
    );
  });

  test("Verify error msg is displayed for entering rate value", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseDistributor.verify_add_and_get_Distributor(
      purchaseBill,
      "DistributorOne"
    );
    await purchaseBill.verify_rate_error_message(
      errorMessageList().getRateErrorMessage(getRandomMedicineName),
      fakerData.batch,
      nextYear,
      fakerData.rate
    );
  });

  test("Verify error msg is displayed for entering mrp value", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseDistributor.verify_add_and_get_Distributor(
      purchaseBill,
      "DistributorOne"
    );
    await purchaseBill.verify_mrp_error_message(
      errorMessageList().getMRPErrorMessage(getRandomMedicineName),
      fakerData.batch,
      nextYear,
      fakerData.rate,
      fakerData.mrp
    );
  });

  test("Verify error msg is displayed for entering quantity value", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseDistributor.verify_add_and_get_Distributor(
      purchaseBill,
      "DistributorOne"
    );
    await purchaseBill.verify_quantity_error_message(
      errorMessageList().getQuantityErrorMessage(getRandomMedicineName),
      fakerData.batch,
      nextYear,
      fakerData.rate,
      fakerData.mrp,
      fakerData.quantity
    );
  });

  test("Verify warning msg is displayed after removing the CGST", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_null_gst_error_message(
      errorMessageList().getGstErrorMessage(getRandomMedicineName)
    );
  });

  test("verify user is able to upload csv to fetch medicine for purchase", async () => {
    await purchaseBill.verify_upload_csv("src/test-data/Test csv.xlsx");
    await purchaseBill.verify_uploaded_csv("File: Test csv.xlsx");
  });

  //its a bug so its not working
  test.skip("verify user is able to upload csv to save and generate barcode", async () => {
    await purchaseBill.verify_upload_csv("src/test-data/Basic Test CSV.csv");
    await purchaseBill.verify_save_medicine(
      purchaseBill,
      purchaseDistributor,
      "DistributorOne",
      fakerData.invoiceNo,
      fakerData.billingMode,
      successMessageList().getPurchasedMessage,
      successMessageList().getFileDownloadedMessage
    );
  });

  test("verify user should not be able to select future date in purchase tab", async () => {
    await purchaseBill.verify_date(
      errorMessageList().getFutureDateErrorMessage
    );
  });

  test("verify user is able to delete the added product", async ({
    request,
  }) => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await page.keyboard.press("Control++");
    const getSecondMedicine = await getRandomAvailableMedicine(request, token);
    await purchaseBill.search_and_getmedicine(
      getSecondMedicine.medicineNameDetailed
    );
    await purchaseBill.verify_delete(
      errorMessageList().getDeleteProductMessage,
      getRandomMedicineName,
      getSecondMedicine.medicineNameDetailed
    );
  });

  test("verify the functionality of More Details Bill summary", async () => {
    await purchaseBill.verify_Bill_summary_details(
      "Bill Summary",
      "Items/qty",
      "Gross Total",
      "Scheme Rs",
      "CD Rs",
      "Tax Total",
      "TCS Rs",
      "Net Total",
      "Round Off",
      "Cess"
    );
  });

  test("verify user is able to add Extra discount to the product", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_extra_discount(fakerData);
  });

  test("verify user is able to save and generate barcode", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_save_and_generateBarcode(
      purchaseBill,
      purchaseDistributor,
      successMessageList().getPurchasedMessage,
      successMessageList().getFileDownloadedMessage
    );
  });

  test("verify user is able to save and generate barcode will all the input fields", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(
      fakerData.batch,
      nextYear,
      fakerData.rate,
      fakerData.mrp,
      fakerData.quantity
    );
    await purchaseBill.verify_free_gst_cdPer_schemePer(
      fakerData.free,
      fakerData.gst,
      fakerData.discountPercent,
      fakerData.schemeRs,
      fakerData.schemePercent
    );
    await purchaseBill.verify_save_medicine(
      purchaseBill,
      purchaseDistributor,
      "DistributorOne",
      fakerData.invoiceNo,
      fakerData.billingMode,
      successMessageList().getPurchasedMessage,
      successMessageList().getFileDownloadedMessage
    );
  });

  test("verify the functionality of add columns", async () => {
    await purchaseBill.verify_add_Columns();
  });

  //its a bug so its not working
  test("verify the functionality of selectall in add columns", async () => {
    await purchaseBill.verify_selectAll_add_columns();
  });

  test("verify user is able to Add a new Distributor", async () => {
    await purchaseBill.verify_add_Distributor(
      fakerData.distributor,
      successMessageList().getdistributorUpdatedMessage
    );
    await purchaseDistributor.verify_delete_Distributor(
      purchaseBill,
      "distributor",
      fakerData.distributor
    );
  });

  test("Verify user is able to add medicine with keyboard or add button", async () => {
    await purchaseBill.verify_add_Medicine();
  });

  test("Verify the functionality of Apply Tcs", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_Tcs(fakerData);
  });

  test("Verify if Free Quantity added in Fraction,it should get Added in Scheme", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    const free = parseFloat(
      faker.helpers.arrayElement([0.5, 2.5, 6.5, 0.75, 0.25]).toFixed(2)
    );
    await purchaseBill.verify_free_scheme(
      fakerData.rate,
      fakerData.mrp,
      fakerData.quantity,
      free
    );
  });

  test("Verify user should be able to get Cash and Credit option Billing mode", async () => {
    await purchaseBill.verify_billing_mode(
      "Select Bill Mode",
      "Credit",
      "Cash"
    );
  });

  test("Verify user should be able to edit Remarks and Purchase order", async () => {
    await purchaseBill.verify_remarks_and_PurchaseOrder(
      fakerData.remark,
      fakerData.purchaseorderid
    );
  });

  test("Verify user is able to add distributor with general details", async () => {
    await purchaseDistributor.add_distributor_with_general_details(
      purchaseBill,
      distributorDetails
    );
  });

  //there is a bug in this test case
  test.skip("Verify user is able to get all the details of distributor in distributor tab", async () => {
    await purchaseDistributor.verify_added_distributor_details(
      purchaseBill,
      distributorDetails
    );
    await purchaseDistributor.verify_delete_Distributor(
      purchaseBill,
      distributorDetails.distributor,
      successMessageList().getDeleteSuccessMessage
    );
  });

  test("Verify Credit is selected By default for Billing Mode", async () => {
    await purchaseBill.verify_Billing_Mode("Credit");
  });

  test("Verify Credit Note is disabled by default", async () => {
    await expect(purchaseBill.getFooterLocators().credit_note).toBeDisabled();
  });

  test("Verify when Sch% or Sch Rs is added its value should be subtracted from the net Total Rs", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_rate_mrp_quantity(
      fakerData.rate,
      fakerData.mrp,
      fakerData.quantity
    );
    await purchaseBill.verify_schemeRs_schemePercent(
      fakerData.schemeRs,
      fakerData.schemePercent
    );
  });

  test("Verify when Discount% or Discount Rs is added its value should be subtracted from the net Total Rs", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_rate_mrp_quantity(
      fakerData.rate,
      fakerData.mrp,
      fakerData.quantity
    );
    await purchaseBill.verify_discountRs_discountPercent(
      fakerData.discount,
      fakerData.discountPercent
    );
  });

  test("Verify when CD % is entered on bill level,it should reflect on row level as well", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_rate_mrp_quantity(
      fakerData.rate,
      fakerData.mrp,
      fakerData.quantity
    );
    await purchaseBill.verify_billLevel_CdPercent(
      fakerData.discountPercent,
      fakerData.rate,
      fakerData.quantity
    );
  });

  test("Verify after entering 3 letter/characters in distributor field,Add distributor modal is open", async () => {
    await purchaseDistributor.verify_get_Distributor("###");
    await page.keyboard.press("Escape");
  });

  test('Verify text "Seems like a new distributor" is displayed when new distributor is added.', async () => {
    await purchaseDistributor.verify_get_Distributor(
      fakerData.distributor,
      true
    );
    await expect(
      purchaseDistributor.getDistributorLocators().add_distributor_text
    ).toContainText("Seems like a new distributor");
    await page.keyboard.press("Escape");
  });

  test("verify user is able select all the added medicine using the checkbox", async ({
    request,
  }) => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_selectall_checkbox(request, token);
  });

  test("verify user adds any medicine it should be checked by default", async ({
    request,
  }) => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_product_checkbox(request, token);
  });

  test("verify user is able to see all the Elements in footer", async () => {
    const todayDate = await getFormattedDate().today;
    await purchaseBill.verify_footer_elements(
      "Distributor",
      "Invoice No",
      todayDate,
      "Extra Disc",
      "CD%",
      "Remarks",
      "Purchase Order ID",
      "Upload CSV CtrlU",
      "Save & Generate BarcodeCtrlS"
    );
  });

  test("verify user is able to see the PlaceHolder of all the input field in footer when clicked", async () => {
    await purchaseBill.verify_placeholder_of_footer_elements(
      "Enter Distributor",
      "Enter Invoice No",
      "DD/MM/YYYY",
      "Select Bill Mode",
      "Enter Extra Disc",
      "Enter Remarks",
      "Enter Order ID"
    );
  });

  test("Verify when CD % is entered on item level,it should reflect on row level of sales tab Selling price", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    const saveMedicine = await purchaseBill.verify_save_and_generateBarcode(
      purchaseBill,
      purchaseDistributor,
      successMessageList().getPurchasedMessage,
      successMessageList().getFileDownloadedMessage,
      true
    );
    const batch = saveMedicine.batch;
    await purchaseBill.verify_item_level_discount(fakerData.discountPercent);
  });

  test("Verify the functionality of Force SP on item level discount", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    const saveMedicine = await purchaseBill.verify_save_and_generateBarcode(
      purchaseBill,
      purchaseDistributor,
      successMessageList().getPurchasedMessage,
      successMessageList().getFileDownloadedMessage,
      true
    );
    const batch = saveMedicine.batch;
    const sellingPrice = await purchaseBill.verify_item_level_discount(
      fakerData.discountPercent,
      true
    );
    await purchaseBill.verify_force_SP(
      getRandomMedicineName,
      batch,
      sellingPrice
    );
  });

  test("Verify Margin computation Based on Rate, Mrp, qty and Gst", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_margin_computation(
      "Margin",
      "Gross Total ₹",
      fakerData,
      true
    );
  });

  test("Verify Margin computation Based on CD%", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_CD_percent_margin_computation(
      "Margin",
      "Gross Total ₹",
      fakerData
    );
  });

  test("Verify Margin computation Based on CD Rupees", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_CD_rupees_margin_computation(
      "Margin",
      "Gross Total ₹",
      fakerData
    );
  });

  test("Verify Margin computation Based on Free value", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_free_margin_computation(
      "Margin",
      "Gross Total ₹",
      fakerData
    );
  });

  test("Verify Margin computation Based on Scheme percentage", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_scheme_percent_margin_computation(
      "Margin",
      "Gross Total ₹",
      fakerData
    );
  });

  test("Verify Margin computation Based on Scheme Rupees", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_scheme_rupees_margin_computation(
      "Margin",
      "Gross Total ₹",
      fakerData
    );
  });

  test("Verify Margin computation Based on CD% and free value", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_CDPer_free_margin_computation(
      "Margin",
      "Gross Total ₹",
      fakerData
    );
  });

  test("Verify Margin computation Based on CD Rupees and free value", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_CDRs_free_margin_computation(
      "Margin",
      "Gross Total ₹",
      fakerData
    );
  });

  test("Verify Margin computation Based on Scheme Percent and free", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_schemePer_free_margin_computation(
      "Margin",
      "Gross Total ₹",
      fakerData
    );
  });

  test("Verify Margin computation Based on Scheme Rupees and free", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_schemeRs_free_margin_computation(
      "Margin",
      "Gross Total ₹",
      fakerData
    );
  });

  test("Verify Margin computation Based on CD% and scheme percent", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_CDper_schemePer_margin_computation(
      "Margin",
      "Gross Total ₹",
      fakerData
    );
  });

  test("Verify Margin computation Based on CD Rupees and scheme Rupees", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_CDRs_schemeRupees_margin_computation(
      "Margin",
      "Gross Total ₹",
      fakerData
    );
  });

  test("Verify Margin computation Based on CD percent, scheme percent, and free value", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_CDper_schemePer_free_margin_computation(
      "Margin",
      "Gross Total ₹",
      fakerData
    );
  });

  test("Verify Margin computation Based on CD%, scheme rupees, and free value", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_CDper_schemeRs_free_margin_computation(
      "Margin",
      "Gross Total ₹",
      fakerData
    );
  });

  test("Verify Margin computation Based on CD Rupees, scheme rupees and free value", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_CDRs_schemeRs_free_margin_computation(
      "Margin",
      "Gross Total ₹",
      fakerData
    );
  });

  test("Verify Margin computation Based on CD Rupees, free value, and scheme percent", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_CDRs_schemePercent_free_margin_computation(
      "Margin",
      "Gross Total ₹",
      fakerData
    );
  });

  test("Verify user should view the text of  'Seems like a new product' for the product that's not in the database", async () => {
    await purchaseBill.search_new_product(
      fakerData.newProduct,
      "Seems like a new product"
    );
    await purchaseBill.getFooterLocators().exit_button.click();
  });

  test("Verify user should be able to save the product that's not in the database", async () => {
    await purchaseBill.search_new_product(
      fakerData.newProduct,
      "Seems like a new product"
    );
    await expect(
      page.getByRole("button", { name: "Save Product Ctrl S" })
    ).toBeVisible();
    await purchaseBill.getFooterLocators().exit_button.click();
  });

  test("Verify the quantity is updated everytime a medicine is purchased", async () => {
    const initialQuantity = await purchaseBill.product_quantity(
      getRandomMedicineName
    );
    await purchaseBill.getSearchAndAddMedicineLocator().search_field.click();
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    const nextYear = (new Date().getFullYear() + 1).toString().slice(-2);
    await purchaseBill.verify_product_bill(
      fakerData.batch,
      nextYear,
      fakerData.rate,
      fakerData.mrp,
      fakerData.quantity,
      fakerData.gst,
      fakerData.discountPercent
    );
    await purchaseBill.save_medicine(
      purchaseBill,
      purchaseDistributor,
      "DistributorOne",
      fakerData.invoiceNo,
      fakerData.billingMode,
      successMessageList().getPurchasedMessage,
      true
    );
    const actualQuantity = await purchaseBill.product_quantity(
      getRandomMedicineName
    );
    const expectedQuantity =
      Number(initialQuantity) + Number(fakerData.quantity);
    expect(actualQuantity).toBe(expectedQuantity.toString());
  });
});
