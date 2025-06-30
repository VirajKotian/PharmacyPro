import { expect, Page, test } from '@playwright/test'
import dotenv from 'dotenv'
dotenv.config()
import { PurchaseBill } from '../pages/purchase/purchase-bill/purchase-bill-page'
import { faker } from '@faker-js/faker'
import {
  cleanValue,
  distributorDetails,
  generateFakeCSTVAT,
  generateFakeDL,
  generateFakeGST,
  getCurrentDate,
  getFormattedDate,
  getUserData,
  NetCostPrice,
  scrollHorizontally,
  setUserSessionData
} from '../utils/user-data'
import { fakerUtils } from '../utils/faker'
import { PurchaseBillDistributorPage } from '../pages/purchase/purchase-bill/purchase-distributor-page'
import { addBankAccount, getDistributorDetailsById, getDistributorId, getRandomAvailableMedicine } from '../utils/medicine-api'
import { CommonFieldPage } from '../pages/common/common-page'
import { DEFAULTVALUE, DISTRIBUTOR_NAME, MODULE_NAME } from '../constants/enums'
import { DistributorPaymentPage } from '../pages/payments/distributor-payment/distributor-payment-page'
import { PurchaseReturnPage } from '../pages/purchase/purchase-return/purchase-return-page'
import { errorMessageList, expiryAlertImage, purchaseBillSummary, successMessageList, testUtils } from '../constants/test-constant'

test.describe('Verify purchase bill', () => {
  let page: Page
  let purchaseBill: PurchaseBill
  let commonFieldPage: CommonFieldPage
  let getMedicineResponse: any;
  let purchaseDistributor: PurchaseBillDistributorPage
  let distributorPaymentPage: DistributorPaymentPage
  let purchaseReturn: PurchaseReturnPage
  let getRandomMedicineName: any
  let distributorDetailsResponse: any
  let distributorDetailsByIdResponse: any
  let getAddBankAccountResponse: any
  const fakerData = fakerUtils()
  const { token, _u, _z } = getUserData(['token', '_u', '_z'])
  const nextYear = (new Date().getFullYear() + 1).toString().slice(-2)

  test.beforeAll(async ({ browser, request }) => {
    page = await browser.newPage()
    await page.goto(`${process.env.PORTAL_URL!}/terminal/pharmacyPro`)
    await setUserSessionData(page, { token, _u, _z })
    await page.waitForLoadState('networkidle');
    purchaseBill = new PurchaseBill(page)
    commonFieldPage = new CommonFieldPage(page)
    purchaseDistributor = new PurchaseBillDistributorPage(page)
    distributorPaymentPage = new DistributorPaymentPage(page)
    purchaseReturn = new PurchaseReturnPage(page)
    getAddBankAccountResponse = await addBankAccount(request, token);
  })

  test.beforeEach(async ({ request }) => {
    await page.locator('body').press('F2') //to switch to purchase tab
    const getMedicineResponse = await getRandomAvailableMedicine(request, token)
    getRandomMedicineName = getMedicineResponse.medicineNameDetailed
  })

  test.afterEach(async () => {
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE) //to close the purchase tab
  })

  test.afterAll(async () => {
    await page.close() //to close browser
  })

  test("Add dafault distributor", async () => {
    await purchaseDistributor.verifyDefaultValuesOnDistributorDetails(DISTRIBUTOR_NAME.DISTRIBUTOR);

  })

  test("Check whether user is able to search medicine by typing 3 letters in search field", async () => {
    await purchaseBill.search_for_medicine("Dol", true);
    await expect(purchaseBill.getSearchAndAddMedicineLocator().medicine_list).toBeVisible();
    await purchaseBill.getSearchAndAddMedicineLocator().medicine_list.press("Escape");
  });

  test("Check whether user is able to search medicine by using special characters like ''', '-', '.'", async () => {
    await purchaseBill.getSearchAndAddMedicineLocator().search_field(1).click();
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
    await purchaseDistributor.verifyDistributorAndInvoiceNo(
      purchaseBill,
      "DistributorOne",
      errorMessageList().getDistributorErrorMessage,
      errorMessageList().getInvoiceErrorMessage
    );
  });

  test("Verify error msg is displayed for entering batch number", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseDistributor.verifyAddAndGetDistributor(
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
    await purchaseDistributor.verifyAddAndGetDistributor(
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
    await purchaseDistributor.verifyAddAndGetDistributor(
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
    await purchaseDistributor.verifyAddAndGetDistributor(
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
    await purchaseDistributor.verifyAddAndGetDistributor(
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

  test("verify user is able to upload csv to fetch medicine for purchase", async () => {
    await purchaseBill.verify_upload_csv("src/test-data/Basic Test CSV.csv");
    await purchaseBill.verify_uploaded_csv("File: Basic Test CSV.csv");

  });

  test("verify user should not be able to upload invalid csv file", async () => {

    await purchaseBill.verify_invalid_file("src/test-data/test.doc.doc", errorMessageList().getinvalidFileFormatMessage);
    await purchaseBill.verify_invalid_file("src/test-data/test.pdf.pdf", errorMessageList().getinvalidFileFormatMessage);
    await purchaseBill.verify_invalid_file("src/test-data/test.ppt.pptx", errorMessageList().getinvalidFileFormatMessage);
    await purchaseBill.verify_invalid_file("src/test-data/test.txt.txt", errorMessageList().getinvalidFileFormatMessage);
  });


  test("verify user is able to upload csv to save and generate barcode", async () => {
    await purchaseBill.verify_upload_csv("src/test-data/Test csv.xlsx");
    await purchaseBill.mapping_medicine(getRandomMedicineName);
    await purchaseBill.save_medicine(
      purchaseBill,
      purchaseDistributor,
      fakerData.distributor,
      fakerData.invoiceNo,
      fakerData.billingMode,
      successMessageList().getPurchasedMessage,
      true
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
    await purchaseBill.getSearchAndAddMedicineLocator().search_field(1).click();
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
    await purchaseDistributor.verifyDeleteDistributor(
      purchaseBill,
      fakerData.distributor,
      successMessageList().getDeleteSuccessMessage
    );
  });

  test("Verify user is able to add medicine with keyboard By pressing shift & +", async () => {
    await page.locator("body").click(); //to remove focus from search
    await page.keyboard.press("Shift+Equal");
    await expect(
      purchaseBill.getSearchAndAddMedicineLocator().search_product
    ).toBeFocused();
  });

  test("Verify user is able to add medicine with clicking the add button", async () => {
    await purchaseBill.verify_add_Medicine();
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

  test("Verify user should be able to get Cash, Credit and Cheque option Billing mode", async () => {
    await purchaseBill.verify_payment_mode(
      // "Select Bill Mode",
      "CASH",
      'CHEQUE',
      'CREDIT'

    );
  });

  test("Verify user should be able to edit Remarks and Purchase order", async () => {
    await purchaseBill.verify_remarks_and_PurchaseOrder(
      fakerData.remark,
      fakerData.purchaseorderid
    );
  });

  test('Verify user is able to add distributor with general details', async () => {
    await purchaseDistributor.addDistributorWithGeneralDetails(
      purchaseBill,
      distributorDetails
    )
  })

  //there is a bug in this test case
  test.skip('Verify user is able to get all the details of distributor in distributor tab', async () => {
    await purchaseDistributor.verifyAddedDistributorDetails(
      purchaseBill,
      distributorDetails
    )
    await purchaseDistributor.verifyDeleteDistributor(
      purchaseBill,
      distributorDetails.distributor,
      successMessageList().getDeleteSuccessMessage
    )
  })

  test('Verify Credit is selected By default for Billing Mode', async () => {
    await purchaseBill.verify_Billing_Mode('Credit')
  })

  test('Verify Credit Note is disabled by default', async () => {
    await expect(purchaseBill.getFooterLocators().credit_note).toBeDisabled()
  })

  test('Verify when Sch% or Sch Rs is added its value should be subtracted from the net Total Rs', async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    await purchaseBill.verify_rate_mrp_quantity(
      fakerData.rate,
      fakerData.mrp,
      fakerData.quantity
    )
    await purchaseBill.verify_schemeRs_schemePercent(
      fakerData.schemeRs,
      fakerData.schemePercent
    )
  })

  test('Verify when Discount% or Discount Rs is added its value should be subtracted from the net Total Rs', async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    await purchaseBill.verify_rate_mrp_quantity(
      fakerData.rate,
      fakerData.mrp,
      fakerData.quantity
    )
    await purchaseBill.verify_discountRs_discountPercent(
      fakerData.discount,
      fakerData.discountPercent
    )
  })

  test('Verify when CD % is entered on bill level,it should reflect on row level as well', async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    await purchaseBill.verify_rate_mrp_quantity(
      fakerData.rate,
      fakerData.mrp,
      fakerData.quantity
    )
    await purchaseBill.verify_billLevel_CdPercent(
      fakerData.discountPercent,
      fakerData.rate,
      fakerData.quantity
    )
  })

  test('Verify after entering 3 letter/characters in distributor field,Add distributor modal is open', async () => {
    await purchaseDistributor.verifyGetDistributor('###')
    await page.keyboard.press('Escape')
  })

  test('Verify text "Seems like a new distributor" is displayed when new distributor is added.', async () => {
    await purchaseDistributor.verifyGetDistributor(
      fakerData.distributor,
      true
    )
    await expect(
      purchaseDistributor.getDistributorLocators().add_distributor_text
    ).toContainText('Seems like a new distributor')
    await page.keyboard.press('Escape')
  })

  test('verify user is able select all the added medicine using the checkbox', async ({
    request
  }) => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    await purchaseBill.verify_selectall_checkbox(request, token)
  })

  test('verify user adds any medicine it should be checked by default', async ({
    request
  }) => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    await purchaseBill.verify_product_checkbox(request, token)
  })

  test('verify user is able to see all the Elements in footer', async () => {
    const todayDate = await getFormattedDate().today
    await purchaseBill.verify_footer_elements(
      'Distributor',
      'Invoice No',
      todayDate,
      'Extra Disc',
      'CD%',
      'Remarks',
      'Purchase Order ID',
      'Upload CSV CtrlU',
      'Save & Generate BarcodeCtrlS'
    )
  })

  test('verify user is able to see the PlaceHolder of all the input field in footer when clicked', async () => {
    await purchaseBill.verify_placeholder_of_footer_elements(
      'Enter Distributor',
      'Enter Invoice No',
      'DD/MM/YYYY',
      'Enter Extra Disc',
      'Enter Remarks',
      'Enter Order ID'
    )
  })

  test('Verify when CD % is entered on item level,it should reflect on row level of sales tab Selling price', async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    const saveMedicine = await purchaseBill.verify_save_and_generateBarcode(
      purchaseBill,
      purchaseDistributor,
      successMessageList().getPurchasedMessage,
      successMessageList().getFileDownloadedMessage,
      true
    )
    const batch = saveMedicine.batch
    await purchaseBill.verify_item_level_discount(fakerData.discountPercent)
  })

  test('Verify the functionality of Force SP on item level discount', async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    const saveMedicine = await purchaseBill.verify_save_and_generateBarcode(
      purchaseBill,
      purchaseDistributor,
      successMessageList().getPurchasedMessage,
      successMessageList().getFileDownloadedMessage,
      true
    )
    const batch = saveMedicine.batch
    const sellingPrice = await purchaseBill.verify_item_level_discount(
      fakerData.discountPercent,
      true
    )
    await purchaseBill.verify_force_SP(
      getMedicineResponse.medicineNameNospace,
      batch,
      sellingPrice,
      fakerData
    )
  })

  test('Verify Margin computation Based on Rate, Mrp, qty and Gst', async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    await purchaseBill.verify_margin_computation(
      'Margin',
      'Gross Total ₹',
      fakerData,
      true
    )
  })

  test('Verify Margin computation Based on CD%', async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    await purchaseBill.verify_CD_percent_margin_computation(
      'Margin',
      'Gross Total ₹',
      fakerData
    )
  })

  test('Verify Margin computation Based on CD Rupees', async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    await purchaseBill.verify_CD_rupees_margin_computation(
      'Margin',
      'Gross Total ₹',
      fakerData
    )
  })

  test('Verify Margin computation Based on Free value', async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    await purchaseBill.verify_free_margin_computation(
      'Margin',
      'Gross Total ₹',
      fakerData
    )
  })

  test('Verify Margin computation Based on Scheme percentage', async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    await purchaseBill.verify_scheme_percent_margin_computation(
      'Margin',
      'Gross Total ₹',
      fakerData
    )
  })

  test('Verify Margin computation Based on Scheme Rupees', async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    await purchaseBill.verify_scheme_rupees_margin_computation(
      'Margin',
      'Gross Total ₹',
      fakerData
    )
  })

  test('Verify Margin computation Based on CD% and free value', async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    await purchaseBill.verify_CDPer_free_margin_computation(
      'Margin',
      'Gross Total ₹',
      fakerData
    )
  })

  test('Verify Margin computation Based on CD Rupees and free value', async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    await purchaseBill.verify_CDRs_free_margin_computation(
      'Margin',
      'Gross Total ₹',
      fakerData
    )
  });

  test('Verify Margin computation Based on Scheme Percent and free', async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    await purchaseBill.verify_schemePer_free_margin_computation(
      'Margin',
      'Gross Total ₹',
      fakerData
    )
  });

  test('Verify Margin computation Based on Scheme Rupees and free', async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    await purchaseBill.verify_schemeRs_free_margin_computation(
      'Margin',
      'Gross Total ₹',
      fakerData
    )
  });

  test('Verify Margin computation Based on CD% and scheme percent', async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    await purchaseBill.verify_CDper_schemePer_margin_computation(
      'Margin',
      'Gross Total ₹',
      fakerData
    )
  });

  test('Verify Margin computation Based on CD Rupees and scheme Rupees', async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    await purchaseBill.verify_CDRs_schemeRupees_margin_computation(
      'Margin',
      'Gross Total ₹',
      fakerData
    )
  });

  test('Verify Margin computation Based on CD percent, scheme percent, and free value', async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    await purchaseBill.verify_CDper_schemePer_free_margin_computation(
      'Margin',
      'Gross Total ₹',
      fakerData
    )
  });

  test('Verify Margin computation Based on CD%, scheme rupees, and free value', async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    await purchaseBill.verify_CDper_schemeRs_free_margin_computation(
      'Margin',
      'Gross Total ₹',
      fakerData
    )
  });

  test('Verify Margin computation Based on CD Rupees, scheme rupees and free value', async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    await purchaseBill.verify_CDRs_schemeRs_free_margin_computation(
      'Margin',
      'Gross Total ₹',
      fakerData
    )
  });

  test('Verify Margin computation Based on CD Rupees, free value, and scheme percent', async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    await purchaseBill.verify_CDRs_schemePercent_free_margin_computation(
      'Margin',
      'Gross Total ₹',
      fakerData
    )
  });

  test("Verify user should view the text of  'Seems like a new product' for the product that's not in the database", async () => {
    await purchaseBill.search_new_product(
      fakerData.newProduct,
      'Seems like a new product'
    )
    await purchaseBill.getFooterLocators().exit_button.click()
  });

  test("Verify user should be able to save the product that's not in the database", async () => {
    await purchaseBill.search_new_product(
      fakerData.newProduct,
      'Seems like a new product'
    )
    await expect(
      page.getByRole('button', { name: 'Save Product Ctrl S' })
    ).toBeVisible()
    await purchaseBill.getFooterLocators().exit_button.click()
  });

  test('Verify the quantity is updated everytime a medicine is purchased', async () => {
    const initialQuantity = await purchaseBill.product_quantity(
      getRandomMedicineName
    )
    await purchaseBill.getSearchAndAddMedicineLocator().search_field(0).click()
    await purchaseBill.search_and_getmedicine(getRandomMedicineName)
    const nextYear = (new Date().getFullYear() + 1).toString().slice(-2)
  test("Verify user is able to add distributor with general details", async () => {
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
    await purchaseDistributor.addDistributorWithGeneralDetails(
      purchaseBill,
      distributorDetails
    );
  });

  test("Verify user is able to verify added distributor details", async () => {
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
    await purchaseDistributor.verifyAddedDistributorDetails(
      purchaseBill,
      distributorDetails
    );
  });

  test("Verify user is able to delete distributor", async () => {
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
    await purchaseDistributor.verifyDeleteDistributor(
      purchaseBill,
      fakerData.distributor,
      successMessageList().getDeleteSuccessMessage
    );
  });

  test("Verify user is getting 'Please enter a distributor name' when user tries to save a blank distributor", async () => {
    await purchaseDistributor.verifyGetDistributor(fakerData.distributor);
    await purchaseDistributor.getDistributorLocators().addDistributorLogo.waitFor({ state: 'visible' });
    await purchaseDistributor.page.keyboard.press("Enter");
    await purchaseDistributor.getDistributorLocators().generalShortName.click();
    await purchaseDistributor.getDistributorLocators().generalDistributorName.click();
    await purchaseDistributor.getDistributorLocators().generalDistributorName.press('Backspace');
    await purchaseDistributor.getDistributorLocators().saveDistributorButton.click();
    await expect(purchaseBill.getToastMessageLocators().toast_error_message).toHaveText(errorMessageList().getDistributorNameErrorMessage);
    await purchaseBill.getFooterLocators().exit_button.click();
  });


  test("Verify user is getting a list of medicine with different rate based on past purchase ", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.getSearchAndAddMedicineLocator().rate_field(1).click();
    await expect(purchaseBill.getSearchAndAddMedicineLocator().medicine_list).toBeVisible();
    await expect(purchaseBill.getSearchAndAddMedicineLocator().medicine_list).toContainText('Past Purchase');
    await purchaseBill.getSearchAndAddMedicineLocator().medicine_list.press('Escape');

  });

  test("Verify user cannot fill more than 2 digit ie '99' in discount percent(both item and row level.", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await scrollHorizontally(page, 2000);
    await purchaseBill.getFooterLocators().bill_level_cdpercent.click();
    await purchaseBill.getFooterLocators().bill_level_cdpercent.pressSequentially('9999');
    await purchaseBill.getFooterLocators().bill_level_cdpercent.press('Enter');
    await expect(purchaseBill.getFooterLocators().bill_level_cdpercent).toHaveValue('99')
    await expect(purchaseBill.getSearchAndAddMedicineLocator().cd_percent_field(1)).toHaveText('99')
  });


  test("Verify Credit is selected By default for Billing Mode", async () => {
    await purchaseBill.verify_Billing_Mode("CREDIT");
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
    await purchaseDistributor.verifyGetDistributor("###");
    await page.keyboard.press("Escape");
  });

  test('Verify text "Seems like a new distributor" is displayed when new distributor is added.', async () => {
    await purchaseDistributor.verifyGetDistributor(fakerData.distributor, true);
    await expect(purchaseDistributor.getDistributorLocators().addDistributorText).toContainText
      ('Seems like a new distributor');
    await page.keyboard.press('Escape');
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
      "Distributor", "Invoice No", todayDate, "Extra Disc", "CD%",
      "Remarks", "Purchase Order ID", "Upload CSV CtrlU", "Save & Generate BarcodeCtrlS");
  });

  test("verify user is able to see the PlaceHolder of all the input field in footer when clicked", async () => {
    await purchaseBill.verify_placeholder_of_footer_elements("Enter Distributor", "Enter Invoice No", "DD/MM/YYYY",
      // "Select Bill Mode", 
      "Enter Extra Disc", "Enter Remarks", "Enter Order ID");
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
      getMedicineResponse.medicineNameNospace,
      batch,
      sellingPrice,
      fakerData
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
    await purchaseBill.search_new_product(fakerData.newProduct, 'Seems like a new product');
    await purchaseBill.getFooterLocators().exit_button.click()
  });

  test("Verify user should be able to save the product that's not in the database", async () => {
    await purchaseBill.search_new_product(fakerData.newProduct, 'Seems like a new product');
    await expect(page.getByRole('button', { name: 'Save Product Ctrl S' })).toBeVisible();
    await purchaseBill.getFooterLocators().exit_button.click();
  });

  test("Verify the quantity is updated everytime a medicine is purchased", async () => {
    const initialQuantity = await purchaseBill.product_quantity(getRandomMedicineName);
    await purchaseBill.getSearchAndAddMedicineLocator().search_field(1).click();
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
      Number(initialQuantity) + Number(fakerData.quantity)
    expect(actualQuantity).toBe(expectedQuantity.toString())
  });

  test("Verify when user press Alt+2 ,licenses section is displayed", async () => {
    await purchaseDistributor.validateAltPlusTwoOpensLicenseSection(fakerData.distributor);
  });

  test("Verify when user press Alt+3 ,account section is displayed", async () => {
    await purchaseDistributor.validateAltPlusThreeOpensAccountSection(fakerData.distributor);
  });

  test("Verify when user press Alt+4 ,visits section is displayed", async () => {
    await purchaseDistributor.validateAltPlusFourOpensVisitsSection(fakerData.distributor);
  });

  //currently this test case is failing
  test("Verify columns and labels on new Distributor", async () => {
    await purchaseDistributor.verifyLabelsAndColumnsOnNewDistributor(fakerData.distributor, testUtils.newDistributorLabels, testUtils.newDistributorColumns);
  });

  //currently this test case is failing
  test("Verify when user press Alt+D ,focused on add text", async () => {
    await purchaseDistributor.verifyFocusOnAddTextOnAltD(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await page.keyboard.press('Escape');
  });

  test("Verify when user press Enter on new Distributor ,distributor details drawer is open", async () => {
    await purchaseDistributor.validateDistributorDetailsDrawerOpenOnEnter(fakerData.distributor);
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
  });

  test("Verify when user add data on general section on add distributor,data is displayed on edit distributor", async () => {
    const distributorName = fakerData.distributor;
    const shortName = fakerData.shortName;
    const contact = fakerData.contact;
    const address = fakerData.address;
    const salesEmail = fakerData.purchaseEmail;
    const purchaseEmail = fakerData.purchaseEmail;
    await purchaseDistributor.verifyGeneralSectionDataIsRetainedOnEditDistributor(distributorName, shortName, contact, address, salesEmail, purchaseEmail);
    await page.keyboard.press('Escape');
  });

  test("Verify when user add data on licenses section on add distributor,data is displayed on edit distributor", async () => {
    const distributorName = fakerData.distributor;
    const gstNumber = generateFakeGST();
    const dlNumber = generateFakeDL();
    const vatNumber = generateFakeCSTVAT();
    await purchaseDistributor.verifyLicensesSectionDataIsRetainedOnEditDistributor(distributorName, gstNumber, dlNumber, vatNumber);
    await page.keyboard.press('Escape');
  });

  test("Verify calculation type dropdown options and check they are selected", async () => {
    await purchaseDistributor.validateCalculationTypeOptionsAndSelectedValue(fakerData.distributor);
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
  });

  test("Verify gst type dropdown options and check they are selected", async () => {
    await purchaseDistributor.validateGSTTypeOptionsAndSelectedValue(fakerData.distributor);
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
  });

  test("Verify payment type dropdown options and check they are selected", async () => {
    await purchaseDistributor.validatePaymentTypeOptionsAndSelectedValue(fakerData.distributor);
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
  });

  test("Verify state code dropdown options on Licenses section", async () => {
    await purchaseDistributor.validateStateCodeOptions(fakerData.distributor);
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
  });

  test("Verify when user add data on account section on add distributor,data is displayed on edit distributor", async () => {
    const distributorName = fakerData.distributor;
    const payeeName = fakerData.payeeName;
    const bankName = fakerData.bankName;
    const accountNumber = fakerData.accountNumber;
    const ifscCode = fakerData.ifscCode;
    const micrCode = fakerData.micrCode;
    const openingBalance = fakerData.openingBalance.toString();
    const creditPeriod = fakerData.creditPeriod.toString();
    await purchaseDistributor.verifyAccountSectionDataIsRetainedOnEditDistributor(distributorName, payeeName, bankName, accountNumber, ifscCode, micrCode, openingBalance, creditPeriod);
    await page.keyboard.press('Escape');
  });

  test("Verify when user add data on visit section on add distributor,data is displayed on edit distributor", async () => {
    const distributorName = fakerData.distributor;
    const salesmanName = fakerData.payeeName;
    const contact = fakerData.contact;
    await purchaseDistributor.verifyVisitSectionDataIsRetainedOnEditDistributor(distributorName, salesmanName, contact);
    await page.keyboard.press('Escape');
  });

  test("Verify when user select visit days on visit section,checkbox is selected on edit distributor", async () => {
    await purchaseDistributor.selectAllVisitDaysAndValidate(fakerData.distributor);
    await page.keyboard.press('Escape');
  });

  test("Verify distributor address is displayed on new distributor drawer", async () => {
    await purchaseDistributor.verifyAddedAddressIsDisplayedOnNewDistributor(fakerData.distributor, fakerData.address);
    await page.keyboard.press('Escape');
  });

  test("Verify when user press control plus s on edit distributor,distributor details is updated", async () => {
    await purchaseDistributor.verifyDistributorUpdateOnCtrlS(fakerData.distributor, fakerData.address);
    await page.keyboard.press('Escape');
  });

  test("Verify when user press escape key on edit distributor,distributor drawer is closed", async () => {
    await purchaseDistributor.verifyEditDistributorDrawerClosesOnEscape(fakerData.distributor);
    await page.keyboard.press('Escape');
  });

  test("Verify when user press save distributor button on edit distributor,distributor details is updated", async () => {
    await purchaseDistributor.verifyDistributorUpdateOnSaveClick(fakerData.distributor, fakerData.address);
    await page.keyboard.press('Escape');
  });

  test("Verify when user update data on general section on edit distributor,data is saved and updated on edit distributor", async () => {
    const distributorName = fakerData.distributor;
    const shortName = fakerData.shortName;
    const contact = fakerData.contact;
    const address = fakerData.address;
    const salesEmail = fakerData.purchaseEmail;
    const purchaseEmail = fakerData.purchaseEmail;
    await purchaseDistributor.validateGeneralInfoSavedInEditDistributor(distributorName, shortName, contact, address, salesEmail, purchaseEmail);
    await page.keyboard.press('Escape');
  });

  test("Verify when user update data on licenses section on edit distributor,data is saved and updated on edit distributor", async () => {
    const distributorName = fakerData.distributor;
    const gstNumber = generateFakeGST();
    const dlNumber = generateFakeDL();
    const vatNumber = generateFakeCSTVAT();
    await purchaseDistributor.validateLicensesInfoSavedInEditDistributor(distributorName, gstNumber, dlNumber, vatNumber);
    await page.keyboard.press('Escape');
  });

  //This test case is failing, as payee name is not displayed on edit distributor
  test("Verify when user update data on account section on edit distributor,data is saved and updated on edit distributor", async () => {
    const distributorName = fakerData.distributor;
    const payeeName = fakerData.payeeName;
    const bankName = fakerData.bankName;
    const accountNumber = fakerData.accountNumber;
    const ifscCode = fakerData.ifscCode;
    const micrCode = fakerData.micrCode;
    const openingBalance = fakerData.openingBalance.toString();
    const creditPeriod = fakerData.creditPeriod.toString();
    await purchaseDistributor.validateAccountInfoSavedInEditDistributor(distributorName, payeeName, bankName, accountNumber, ifscCode, micrCode, openingBalance, creditPeriod);
    await page.keyboard.press('Escape');
  });

  test("Verify when user update data on visit section on edit distributor,data is saved and updated on edit distributor", async () => {
    const distributorName = fakerData.distributor;
    const salesmanName = fakerData.payeeName;
    const contact = fakerData.contact;
    await purchaseDistributor.validateVisitInfoSavedInEditDistributor(distributorName, salesmanName, contact,);
    await page.keyboard.press('Escape');
  });

  test("Verify when user press escape key on new distributor,distributor drawer is closed", async () => {
    await purchaseDistributor.verifyNewDistributorDrawerClosesOnEscape(fakerData.distributor);
  });

  test("Verify when user press escape key multiple times ,new distributor and distributor details drawer is closed", async () => {
    await purchaseDistributor.verifyNewDistributorDrawerClosesOnMultipleEscape(fakerData.distributor);
  });

  test("Verify fields on Distributor details for existing distributor", async () => {
    await purchaseDistributor.verifyDistributorDetailsFieldsForExistingDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR, testUtils.distributorDetailsLabels);
    await page.keyboard.press('Escape');
  })

  test("Verify when user remove third letter from distributor name, distributor details drawer is closed", async () => {
    await purchaseDistributor.verifyDrawerClosesOnThirdLetterRemovalFromName();
  })

  test("Verify fields on bill outstanding for existing distributor", async () => {
    await purchaseDistributor.verifyBillOutstandingFieldsForExistingDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await page.keyboard.press('Escape');
  })

  test("Verify fields on payment details for existing distributor", async () => {
    await purchaseDistributor.verifyPaymentDetailsFieldsForExistingDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await page.keyboard.press('Escape');
  })

  test("Verify fields on credit note for existing distributor", async () => {
    await purchaseDistributor.verifyCreditNoteFieldsForExistingDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await page.keyboard.press('Escape');
  })

  test("Verify default values on distributor deatils on new distributor drawer", async () => {
    await purchaseDistributor.verifyDefaultValuesOnDistributorDetails(fakerData.distributor);
    await page.keyboard.press('Escape');
  })

  test("Verify edit button is visible on input field after distributor is added", async () => {
    await purchaseDistributor.verifyEditIconIsDisplayedAfterDistributorAdd(fakerData.distributor);
  })

  //this test case is failing as of now
  test("Verify when user click on edit icon on distributor name, edit distributor drawer is opened", async () => {
    await purchaseDistributor.verifyEditDistributorDrawerOpensOnEditIconClick(fakerData.distributor);
    await page.keyboard.press('Escape');
  })

  test("Verify Payment Details on New Distributor Drawer", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    await page.keyboard.press('F6');
    const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyUserCanMakeDistributorPayment();
    await commonFieldPage.closeByTabName(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await purchaseDistributor.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
    await page.keyboard.press('Escape');
  })

  test("Verify Bill Outstanding on New Distributor Drawer", async () => {
    const invoiceNo = fakerData.invoiceNo;
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    const roundedTotal = await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    const cleanedValue = roundedTotal?.replace(/[₹,]/g, '') || '0.00';
    await purchaseDistributor.verifyBillOutstandingOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, invoiceNo, cleanedValue!);
    await page.keyboard.press('Escape');
  })

  test("Verify last payment date on distributor details on New Distributor Drawer", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    await page.keyboard.press('F6');
    const { paymentDate } = await distributorPaymentPage.verifyUserCanMakeDistributorPayment();
    await commonFieldPage.closeByTabName(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await purchaseDistributor.verifyLastPaymentDateOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentDate);
    await page.keyboard.press('Escape');
  })

  test("Verify last invoice amount on distributor details on New Distributor Drawer", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    const roundedTotal = await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    await purchaseDistributor.verifyLastInvoiceAmountOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, roundedTotal!);
    await page.keyboard.press('Escape');
  })

  test("Verify last Payment Amount on distributor details on New Distributor Drawer", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    const { cleanedValue } = await distributorPaymentPage.verifyUserCanMakeDistributorPayment();
    await commonFieldPage.closeByTabName(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await purchaseDistributor.verifyLastPaymentAmountOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, cleanedValue);
    await page.keyboard.press('Escape');
  })

  test("Verify credit period on distributor details on New Distributor Drawer", async () => {
    const distributorName = fakerData.distributor;
    const creditPeriod = fakerData.creditPeriod.toString();
    await purchaseDistributor.setCreditPeriodForNewDistributor(distributorName, creditPeriod);
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    await purchaseDistributor.verifyCreditPeriodOnNewDistributorDrawer(distributorName, creditPeriod);
    await page.keyboard.press('Escape');
  })

  test("Verify total pending amount,total pending anvoice and average invoice amount on distributor details on New Distributor Drawer", async ({ request }) => {

    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);

    distributorDetailsResponse = await getDistributorId(request, token, DISTRIBUTOR_NAME.DISTRIBUTOR);
    const distributorId = distributorDetailsResponse.rows[0].distributorId;
    distributorDetailsByIdResponse = await getDistributorDetailsById(request, token, distributorId);

    const averageInvoiceAmount = distributorDetailsByIdResponse.detail?.avgInvoiceAmt;
    const totalBalanceInvoice = distributorDetailsByIdResponse.detail?.balanceInvoice;
    const totalBalanceAmount = distributorDetailsByIdResponse.detail?.balanceAmt;

    await purchaseDistributor.verifyDistributorPendingAndAverageInvoiceDetailsOnDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, totalBalanceAmount, averageInvoiceAmount, totalBalanceInvoice);
    await page.keyboard.press('Escape');
  })

  test("Verify credit note field is enabled after purchase return by distributor", async () => {
    const distributorName = fakerData.distributor;
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    await page.keyboard.press('F4');
    await purchaseReturn.purchaseReturn(distributorName, getRandomMedicineName);
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await expect(purchaseBill.getFooterLocators().credit_note).toBeEnabled();
  })
  //this test case is failing as of now
  test("verify after new distributor is created and user click on credit note plus icon,credit note drawer or modal is not open", async () => {
    const distributorName = fakerData.distributor;
    await purchaseDistributor.addDefaultDistributor(distributorName);
    await purchaseBill.verifyCreditNoteDrawerNotOpenedForNewDistributor();
  })

  test("Verify that the payment type is displayed as UPI in the Payment Details section on the New Distributor drawer.", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    await page.keyboard.press('F6');
    const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyDistributorPaymentTypeAsUPI(1);
    await commonFieldPage.closeByTabName(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await purchaseDistributor.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
    await page.keyboard.press('Escape');
  })

  test("Verify that the payment type is displayed as cheque in the Payment Details section on the New Distributor drawer.", async ({ request }) => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    const bankName = getAddBankAccountResponse.bankName;
    await page.keyboard.press('F6');
    const { paymentMode, paymentDate, cleanedValue, chequeNumber } = await distributorPaymentPage.verifyDistributorPaymentTypeAsCheque(bankName);
    await commonFieldPage.closeByTabName(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await purchaseDistributor.verifyCheckNumberOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue, chequeNumber);
    await page.keyboard.press('Escape');
  })

  test("Verify that the payment type is displayed as neft in the Payment Details section on the New Distributor drawer.", async ({ request }) => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    const bankName = getAddBankAccountResponse.bankName;
    await page.keyboard.press('F6');
    const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyDistributorPaymentTypeAsNEFT(bankName, 3);
    await commonFieldPage.closeByTabName(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await purchaseDistributor.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
    await page.keyboard.press('Escape');
  })

  test("Verify that the payment type is displayed as rtgs in the Payment Details section on the New Distributor drawer.", async ({ request }) => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    const bankName = getAddBankAccountResponse.bankName;
    await page.keyboard.press('F6');
    const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyDistributorPaymentTypeAsNEFT(bankName, 4);
    await commonFieldPage.closeByTabName(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await purchaseDistributor.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
    await page.keyboard.press('Escape');
  })

  test("Verify that the payment type is displayed as imps in the Payment Details section on the New Distributor drawer.", async ({ request }) => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    const bankName = getAddBankAccountResponse.bankName;
    await page.keyboard.press('F6');
    const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyDistributorPaymentTypeAsNEFT(bankName, 5);
    await commonFieldPage.closeByTabName(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await purchaseDistributor.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
    await page.keyboard.press('Escape');
  })

  test("Verify that the payment type is displayed as paytm in the Payment Details section on the New Distributor drawer.", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    await page.keyboard.press('F6');
    const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyDistributorPaymentTypeAsUPI(6);
    await commonFieldPage.closeByTabName(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await purchaseDistributor.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
    await page.keyboard.press('Escape');
  })

  test("Verify that the payment type is displayed as phonepay in the Payment Details section on the New Distributor drawer.", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    await page.keyboard.press('F6');
    const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyDistributorPaymentTypeAsUPI(7);
    await commonFieldPage.closeByTabName(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await purchaseDistributor.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
    await page.keyboard.press('Escape');
  })

  test("Verify that the payment type is displayed as gpay in the Payment Details section on the New Distributor drawer.", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    await page.keyboard.press('F6');
    const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyDistributorPaymentTypeAsUPI(8);
    await commonFieldPage.closeByTabName(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await purchaseDistributor.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
    await page.keyboard.press('Escape');
  })

  test("Verify that the payment type is displayed as MOBIKWIK in the Payment Details section on the New Distributor drawer.", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    await page.keyboard.press('F6');
    const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyDistributorPaymentTypeAsUPI(9);
    await commonFieldPage.closeByTabName(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await purchaseDistributor.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
    await page.keyboard.press('Escape');
  })


  test('Verify when user press escape key on credit note modal,modal should be closed', async () => {
    const distributorName = fakerData.distributor;
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    await page.keyboard.press('F4');
    await purchaseReturn.purchaseReturn(distributorName, getRandomMedicineName);
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseDistributor.AddExistingDistributor(distributorName);
    await purchaseBill.verifyCreditNoteModalClosesOnEscapeKeyPress();
  })

  test('Verify credit note details on distributor drawer', async () => {
    const distributorName = fakerData.distributor;
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    await page.keyboard.press('F4');
    const { resultData } = await purchaseReturn.purchaseReturn(distributorName, getRandomMedicineName);
    const invoiceId = resultData.invoiceId;
    const pendingAmount = resultData.pending;
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseDistributor.verifyCreditNoteDetailsOnNewDistributorDrawer(distributorName, invoiceId, pendingAmount);
    await page.keyboard.press('Escape');
  })

  test('Verify when user click on close icon on credit note modal,modal is closed', async () => {
    await purchaseDistributor.AddExistingDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await purchaseBill.verifyCreditNoteModalClosesOnCloseIconClick();
  })

  test('Verify columns and other fields on credit note modal', async () => {
    await purchaseDistributor.AddExistingDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await purchaseBill.getFooterLocators().creditNotePlusIcon.click();
    expect(purchaseBill.getCreditNoteLocators().invoiceColumn).toBeVisible();
    expect(purchaseBill.getCreditNoteLocators().dateColumn).toBeVisible();
    expect(purchaseBill.getCreditNoteLocators().amountColumn).toBeVisible();
    expect(purchaseBill.getCreditNoteLocators().pendingAmountColumn).toBeVisible();
    expect(purchaseBill.getCreditNoteLocators().amountCapturedColumn).toBeVisible();
    expect(purchaseBill.getCreditNoteLocators().resolvedColumn).toBeVisible();
    expect(purchaseBill.getCreditNoteLocators().totalAmountText.nth(1)).toBeVisible();
    expect(purchaseBill.getCreditNoteLocators().totalAmountValue).toBeVisible();
    expect(purchaseBill.getCreditNoteLocators().applySelectedButton).toBeVisible();
    expect(purchaseBill.getCreditNoteLocators().creditNoteRemark).toBeVisible();

    expect(purchaseBill.getCreditNoteLocators().invoiceColumn).toHaveText(testUtils.purchaseCreditNoteColumns[0]);
    expect(purchaseBill.getCreditNoteLocators().dateColumn).toHaveText(testUtils.purchaseCreditNoteColumns[1]);
    expect(purchaseBill.getCreditNoteLocators().amountColumn).toHaveText(testUtils.purchaseCreditNoteColumns[2]);
    expect(purchaseBill.getCreditNoteLocators().pendingAmountColumn).toHaveText(testUtils.purchaseCreditNoteColumns[3]);
    expect(purchaseBill.getCreditNoteLocators().amountCapturedColumn).toHaveText(testUtils.purchaseCreditNoteColumns[4]);
    expect(purchaseBill.getCreditNoteLocators().resolvedColumn).toHaveText(testUtils.purchaseCreditNoteColumns[5]);
    page.keyboard.press('Escape');


  })

  test('Verify by default resolved switch is unchecked', async () => {
    const distributorName = fakerData.distributor;
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    await page.keyboard.press('F4');
    await purchaseReturn.purchaseReturn(distributorName, getRandomMedicineName);
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseDistributor.AddExistingDistributor(distributorName);
    await purchaseBill.getFooterLocators().creditNotePlusIcon.click();
    expect(purchaseBill.getCreditNoteLocators().resolvedSwitch).toBeDisabled();
    page.keyboard.press('Escape');

  })


  test('Verify columns values on credit note modal', async () => {
    const distributorName = fakerData.distributor;
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    await page.keyboard.press('F4');

    const { resultData } = await purchaseReturn.purchaseReturn('00GH4ZURBI', getRandomMedicineName);
    const invoiceId = resultData.invoiceId;
    const pendingAmount = resultData.pending;
    const expectedDate = getCurrentDate();

    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseDistributor.AddExistingDistributor('00GH4ZURBI');
    await purchaseBill.getFooterLocators().creditNotePlusIcon.click();
    expect(purchaseBill.getCreditNoteLocators().invoiceRows.first()).toHaveText(`#${invoiceId}`.toString());
    expect(purchaseBill.getCreditNoteLocators().dateRows.first()).toHaveText(expectedDate.toString());
    await purchaseBill.getCreditNoteLocators().amountRows.first().waitFor({ state: 'visible' });
    expect(purchaseBill.getCreditNoteLocators().amountRows.first()).toHaveText(pendingAmount.toString());
    expect(purchaseBill.getCreditNoteLocators().pendingAmountRows.first()).toHaveText(pendingAmount.toString());
    const amountCapturedValue = await purchaseBill.getCreditNoteLocators().amountCapturedRows.first().getAttribute('value');
    expect(amountCapturedValue).toBe(null);
    await page.keyboard.press('Escape');
  })

  test('Verify by default Total amount is 0', async () => {
    const distributorName = fakerData.distributor;
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    await page.keyboard.press('F4');
    await purchaseReturn.purchaseReturn(distributorName, getRandomMedicineName);
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseDistributor.AddExistingDistributor(distributorName);
    await purchaseBill.getFooterLocators().creditNotePlusIcon.click();
    expect(purchaseBill.getCreditNoteLocators().totalAmountValue).toHaveText(`₹${DEFAULTVALUE.DEFAULT_VALUE}`);
  })

  test('Verify when user press control plus s on credit note modal,modal is closed', async () => {
    await purchaseDistributor.AddExistingDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await purchaseBill.getFooterLocators().creditNotePlusIcon.click();
    await commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await page.keyboard.press('Control+S');
    expect(purchaseBill.getCreditNoteLocators().applySelectedButton).not.toBeVisible();


  })

  test('Verify when user click apply selected button on credit note modal,modal is closed', async () => {
    await purchaseDistributor.AddExistingDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await purchaseBill.getFooterLocators().creditNotePlusIcon.click();
    await commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await purchaseBill.getCreditNoteLocators().applySelectedButton.click();
    expect(purchaseBill.getCreditNoteLocators().applySelectedButton).not.toBeVisible();
  })

  test('Verify when user press control plus i on credit note drawer ,invoice info drawer is opened', async () => {
    await page.keyboard.press('F4');
    await purchaseReturn.purchaseReturn(DISTRIBUTOR_NAME.DISTRIBUTOR, getRandomMedicineName);
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseDistributor.AddExistingDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await purchaseBill.getFooterLocators().creditNotePlusIcon.click();
    await commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await page.keyboard.press('Control+I');
    await purchaseBill.getInvoiceInfoDrawerLocators().distributorNameText.waitFor({ state: 'visible' });
    expect(purchaseBill.getInvoiceInfoDrawerLocators().distributorNameText).toBeVisible();
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
  })

  test('Verify when user press escape on invoice info drawer ,invoice info drawer is closed', async () => {
    await page.keyboard.press('F4');
    await purchaseReturn.purchaseReturn(DISTRIBUTOR_NAME.DISTRIBUTOR, getRandomMedicineName);
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseDistributor.AddExistingDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await purchaseBill.getFooterLocators().creditNotePlusIcon.click();
    await commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await page.keyboard.press('Control+I');
    await purchaseBill.getInvoiceInfoDrawerLocators().distributorNameText.waitFor({ state: 'visible' });
    expect(purchaseBill.getInvoiceInfoDrawerLocators().distributorNameText).toBeVisible();
    await page.keyboard.press('Escape');
    expect(purchaseBill.getInvoiceInfoDrawerLocators().distributorNameText).not.toBeVisible();
    await page.keyboard.press('Escape');
  })

  test('Verify invoice values on invoice info drawer', async () => {
    await page.keyboard.press('F4');
    const { resultData, remark } = await purchaseReturn.purchaseReturn(DISTRIBUTOR_NAME.DISTRIBUTOR, getRandomMedicineName);
    const distributorName = resultData.distributor.distributorName;
    const returnType = resultData.returnOrderType;

    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseDistributor.AddExistingDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await purchaseBill.getFooterLocators().creditNotePlusIcon.click();
    await commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await page.keyboard.press('Control+I');
    await purchaseBill.getInvoiceInfoDrawerLocators().invoiceDetailsValue.first().waitFor({ state: 'visible' });
    expect(purchaseBill.getInvoiceInfoDrawerLocators().invoiceDetailsValue.first()).toHaveText(distributorName);
    await purchaseBill.getInvoiceInfoDrawerLocators().invoiceDetailsValue.nth(1).waitFor({ state: 'visible' });
    expect(purchaseBill.getInvoiceInfoDrawerLocators().invoiceDetailsValue.nth(1)).toHaveText(returnType);
    await purchaseBill.getInvoiceInfoDrawerLocators().invoiceDetailsValue.last().waitFor({ state: 'visible' });
    expect(purchaseBill.getInvoiceInfoDrawerLocators().invoiceDetailsValue.last()).toHaveText(remark);
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
  })

  //This test case is failing as of now
  test('Verify columns values on invoice info drawer', async () => {
    await page.keyboard.press('F4');
    const { resultData } = await purchaseReturn.purchaseReturn(DISTRIBUTOR_NAME.DISTRIBUTOR, getRandomMedicineName);
    const firstItem = resultData.returnOrderItems[0];
    const medicineName = firstItem.medicine.medicineName;
    const manufacturerName = firstItem.medicine.manufacturerName;
    const batchNumber = firstItem.batch.batchNumber;
    const quantity = firstItem.quantity.toString();
    const perSKU = firstItem.perSKU.toString();
    const costPrice = firstItem.batch.costPrice.toString();
    const batchExpiry = firstItem.batch.batchExpiry;
    const expiryDate = new Date(batchExpiry);
    const day = String(expiryDate.getDate()).padStart(2, '0');
    const month = String(expiryDate.getMonth() + 1).padStart(2, '0');

    const formattedExpiry = `${day}/${month}`;
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseDistributor.AddExistingDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await purchaseBill.getFooterLocators().creditNotePlusIcon.click();
    await commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await page.keyboard.press('Control+I');
    await purchaseBill.getInvoiceInfoDrawerLocators().invoiceInfoContainer.waitFor({ state: 'visible' });
    expect(purchaseBill.getInvoiceInfoDrawerLocators().productRow.first()).toHaveText(medicineName);
    await purchaseBill.getInvoiceInfoDrawerLocators().manufacturerRow.first().waitFor({ state: 'visible' });
    expect(purchaseBill.getInvoiceInfoDrawerLocators().manufacturerRow.first()).toHaveText(manufacturerName);
    await purchaseBill.getInvoiceInfoDrawerLocators().batchNumberRow.first().waitFor({ state: 'visible' });
    expect(purchaseBill.getInvoiceInfoDrawerLocators().batchNumberRow.first()).toHaveText(batchNumber);
    await purchaseBill.getInvoiceInfoDrawerLocators().quantityRow.first().waitFor({ state: 'visible' });
    expect(purchaseBill.getInvoiceInfoDrawerLocators().quantityRow.first()).toHaveText(quantity);
    await purchaseBill.getInvoiceInfoDrawerLocators().expiryRow.first().waitFor({ state: 'visible' });
    expect(purchaseBill.getInvoiceInfoDrawerLocators().expiryRow.first()).toHaveText(formattedExpiry);
    expect(purchaseBill.getInvoiceInfoDrawerLocators().costPriceRow.first()).toHaveText(costPrice);
    expect(purchaseBill.getInvoiceInfoDrawerLocators().mrpRow.first()).toHaveText(perSKU);
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
  })

  test('verify when user enter value in amount captured field it should be updated in total amount', async () => {

    const distributorName = fakerData.distributor;
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
    await page.keyboard.press('F4');
    await purchaseReturn.purchaseReturn(distributorName, getRandomMedicineName);
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseDistributor.AddExistingDistributor(distributorName);
    await purchaseBill.verifyAmountCapturedUpdatesTotalAmount();
    await page.keyboard.press('Escape');

  })

  test('verify credit note amount is subtracted from total amount', async () => {
    await page.keyboard.press('F4');
    await purchaseReturn.purchaseReturn(DISTRIBUTOR_NAME.DISTRIBUTOR, getRandomMedicineName);
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    const roundedtotal = await purchaseBill.getFooterLocators().rounded_total.textContent();
    const actualRoundedTotal = Number(cleanValue(roundedtotal!));
    await purchaseDistributor.AddExistingDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    const { totalAmount } = await purchaseBill.verifyAmountCapturedUpdatesTotalAmount();
    const actaulCreditAmount = Number(cleanValue(totalAmount!));
    page.keyboard.press('Control+S');
    await commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'hidden' });
    const actualTotalAmount = actualRoundedTotal - actaulCreditAmount;
    console.log('actualTotalAmount', actualTotalAmount);
    const totalAfterCreditAmount = await purchaseBill.getFooterLocators().rounded_total.textContent();
    const actualTotalAfterCreditAmount = Number(cleanValue(totalAfterCreditAmount!));
    console.log('totalAfterCreditAmount', actualTotalAfterCreditAmount);
    expect(actualTotalAfterCreditAmount).toBe(actualTotalAmount);
  })

  test('verify when user mark the credit invoice as resolved and save bill, resolved invoice is not displayed on invoice info', async () => {
    await page.keyboard.press('F4');
    await purchaseReturn.purchaseReturn(DISTRIBUTOR_NAME.DISTRIBUTOR, getRandomMedicineName);
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    const roundedtotal = await purchaseBill.getFooterLocators().rounded_total.textContent();
    const actualRoundedTotal = Number(cleanValue(roundedtotal!));
    await purchaseDistributor.AddExistingDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    const { creditInvoice, totalAmount } = await purchaseBill.verifyAmountCapturedUpdatesTotalAmount();
    const actaulCreditAmount = Number(cleanValue(totalAmount!));
    page.keyboard.press('Control+S');
    await commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'hidden' });
    const actualTotalAmount = actualRoundedTotal - actaulCreditAmount;
    console.log('actualTotalAmount', actualTotalAmount);
    const totalAfterCreditAmount = await purchaseBill.getFooterLocators().rounded_total.textContent();
    const actualTotalAfterCreditAmount = Number(cleanValue(totalAfterCreditAmount!));
    console.log('totalAfterCreditAmount', actualTotalAfterCreditAmount);
    expect(actualTotalAfterCreditAmount).toBe(actualTotalAmount);
    await purchaseBill.getFooterLocators().invoice_no.fill(fakerData.invoiceNo);
    await page.keyboard.press('Control+S');
    expect(commonFieldPage.getCommonLocators().toastMsg).toHaveText(successMessageList().getPurchasedMessage);
    await purchaseBill.getFooterLocators().no_button.click()
    await purchaseDistributor.AddExistingDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await purchaseBill.getFooterLocators().creditNotePlusIcon.click();
    await commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await purchaseBill.getCreditNoteLocators().invoiceRows.nth(0).waitFor({ state: 'visible' });
    const invoice = await purchaseBill.getCreditNoteLocators().invoiceRows.nth(0).textContent();
    console.log('invoice', invoice);
    console.log('creditInvoice', creditInvoice);
    expect(invoice).not.toBe(creditInvoice);
    page.keyboard.press('Escape');
  })

  // This test case is failing as of now
  test('verify when user entered total pending amount in captured field ,resolved switch gets enabled automatically', async () => {
    await page.keyboard.press('F4');
    await purchaseReturn.purchaseReturn(DISTRIBUTOR_NAME.DISTRIBUTOR, getRandomMedicineName);
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseDistributor.AddExistingDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await purchaseBill.verifyAmountCapturedUpdatesTotalAmount();
    expect(purchaseBill.getCreditNoteLocators().resolvedSwitch.first()).toBeEnabled();
    page.keyboard.press('Escape');
  })

  test('verify when resolved switch is enabled ,row color is changed ', async () => {
    await page.keyboard.press('F4');
    await purchaseReturn.purchaseReturn(DISTRIBUTOR_NAME.DISTRIBUTOR, getRandomMedicineName);
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseDistributor.AddExistingDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await purchaseBill.verifyAmountCapturedUpdatesTotalAmount();
    await purchaseBill.getCreditNoteLocators().creditNoteRemark.first().click();
    await expect(page.locator('//div[@row-id="0"]').nth(1)).toHaveCSS('background-color', 'rgb(89, 216, 216)');
    page.keyboard.press('Escape');
  })

  test("Verify multiple multiple medicine purchase and check the values in bill summary", async ({ request }) => {

    const nextYear = (new Date().getFullYear() + 1).toString().slice(-2);
    const allNetCpValues: string[] = [];
    for (let i = 1; i < 5; i++) {
      await purchaseBill.getSearchAndAddMedicineLocator().search_field(1).click();
      const getMedicines = await getRandomAvailableMedicine(request, token);
      await purchaseBill.search_and_getmedicine(getMedicines.medicineNameDetailed);
      const netcp = await purchaseBill.verify_multiple_product_bill(i, fakerData, nextYear)
      allNetCpValues.push(...netcp);
    }
    const net_total_sum = allNetCpValues
      .map(text => Number(text.replace(/[^\d.-]+/g, '')))  // remove ₹, commas, etc.
      .reduce((sum, num) => sum + num, 0);
    const Roundedtotal = await purchaseBill.getFooterLocators().rounded_total.textContent();
    const formattedTotal = Number(Roundedtotal?.replace(/[^\d.-]+/g, ''));
    expect(formattedTotal).toBe(Math.round(net_total_sum));

  });

  test("Verify user is getting 'Invoice already exists.' if user enters same invoice with distributor for same/different product.", async ({ request }) => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    const saveMedicine = await purchaseBill.verify_save_and_generateBarcode(
      purchaseBill,
      purchaseDistributor,
      successMessageList().getPurchasedMessage,
      successMessageList().getFileDownloadedMessage,
    );
    await purchaseBill.addAnotherMedicine(request, token, fakerData, purchaseDistributor, nextYear);
    await purchaseBill.getFooterLocators().invoice_no.fill(saveMedicine.invoiceNo);
    await purchaseBill.getFooterLocators().save_and_generate_barcode.click();
    await expect(purchaseBill.getToastMessageLocators().toast_error_message).toHaveText("Invoice already exists.");
    await purchaseBill.getToastMessageLocators().toast_error_message.waitFor({ state: "hidden" });
  });

  test("Verify user is able to see all the default columns and rows in bill Summary of Purchase", async () => {

    await purchaseBill.getBillSummaryLocators().moreDetailsButton.click();
    const billsummay = await purchaseBill.getBillSummaryLocators().billSummaryContainer.innerText();
    const billsummayfields = billsummay.split('\n').map(line => line.trim()).filter(Boolean);
    console.log(billsummayfields);
    expect(new Set(billsummayfields)).toEqual(new Set(purchaseBillSummary));
  });

  test("Verify user is able to see the Expiry alert image in bill summary", async () => {
    await purchaseBill.getBillSummaryLocators().moreDetailsButton.click();
    await expect(purchaseBill.getBillSummaryLocators().expiryAlertImage).toHaveAttribute
      ('src', expiryAlertImage);
  });

  test("Verify user is able to see 0 in bill total if the added medicine is deleted", async ({ request }) => {
    await purchaseBill.getBillSummaryLocators().moreDetailsButton.click();
    await purchaseBill.addAnotherMedicine(request, token, fakerData, purchaseDistributor, nextYear);
    await purchaseBill.verifyDeletedMedicineInBillSummary();

  });

  test("Verify user is able to get bill summary for multiple medicine as a sum of total of individual medicine added", async ({ request }) => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.getBillSummaryLocators().moreDetailsButton.click();
    await purchaseBill.verifySumOfTwoMedicinesTotal(request, token, fakerData, purchaseDistributor, nextYear);
  });

  test("Verify exact Net Total Amount is reflected in bill summary after the medicine is added ", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_rate_mrp_quantity(fakerData.rate, fakerData.mrp, fakerData.quantity);
    await scrollHorizontally(purchaseBill.page, 2000);
    const netTotal = await purchaseBill.getSearchAndAddMedicineLocator().net_cp.innerText();
    const netAmountValue = await purchaseBill.verifyRowsOnBillSummary("Net Total");
    const itemLevelTotalNumber = Number(netTotal.replace(/[₹,]/g, ''));
    const formattedNetAmt = new Intl.NumberFormat().format(itemLevelTotalNumber);
    expect(netAmountValue).toBe(`₹${formattedNetAmt}`);
    await purchaseBill.getBillSummaryLocators().moreDetailsButton.click();
  });

  test("Verify Exact Quantity is reflected in Bill Summary after the medicine is added ", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.getSearchAndAddMedicineLocator().qty_field(1).click();
    await purchaseBill.getSearchAndAddMedicineLocator().qty_Input(1).fill(fakerData.quantity.toString());
    await purchaseBill.getBillSummaryLocators().moreDetailsButton.click();
    const billQtyValue = await purchaseBill.verifyRowsOnBillSummary("Items/qty");
    expect(billQtyValue).toContain(`1/${fakerData.quantity}`);
  });


  test("Verify user is able to see bill summary by clicking Alt + F", async () => {
    await page.locator('body').press('Alt+f');
    await expect(purchaseBill.getBillSummaryLocators().lessDetailsButton).toHaveText("AltFLess Details");
  });

  test("Verify user is not able to see bill summary by clicking Alt + F again", async () => {
    await page.locator('body').press('Alt+f');
    await page.locator('body').press('Alt+f');
    await expect(purchaseBill.getBillSummaryLocators().moreDetailsButton).toHaveText("AltFMore Details");
  });


  test("Verify user should be able to see Bill summary when user click More details button", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.getBillSummaryLocators().moreDetailsButton.click();
    await expect(
      purchaseBill.getBillSummaryLocators().lessDetailsButton
    ).toHaveText("AltFLess Details");
  });

  test("Verify user should not be able to see Bill summary when user click less details button", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.getBillSummaryLocators().moreDetailsButton.click();
    await purchaseBill.getBillSummaryLocators().lessDetailsButton.click();
    await expect(
      purchaseBill.getBillSummaryLocators().moreDetailsButton
    ).toHaveText("AltFMore Details");
  });

  test("Verify when user press Alt+C the Bill level discount percent is getting focused.", async () => {
    await page.locator('body').press('Alt+c');
    await expect(purchaseBill.getFooterLocators().bill_level_cdpercent).toBeFocused();
  });

  test("Verify when user press Alt+ I, Invoice field is getting focused", async () => {
    await page.locator('body').press('Alt+i');
    await expect(purchaseBill.getFooterLocators().invoice_no).toBeFocused();
  });

  test("Verify when user press Alt + R, remark field is getting focused", async () => {
    await page.locator('body').press('Alt+r');
    await expect(purchaseBill.getFooterLocators().remarks).toBeFocused();
  });

  test("Verify when user press Alt + D,  distributor field is getting focused", async () => {
    await page.locator('body').press('Alt+D');
    await expect(purchaseBill.getFooterLocators().distributor).toBeFocused();
  });


  test("Verify user is able to set manual barcode for any medicine and save it", async ({ request }) => {
    await purchaseBill.addAnotherMedicine(request, token, fakerData, purchaseDistributor, nextYear);
    await purchaseBill.verify_selectAll_add_columns();
    await purchaseBill.getSearchAndAddMedicineLocator().barcode_field(1).click();
    await purchaseBill.getSearchAndAddMedicineLocator().barcode_Input(1).fill(fakerData.barcode);
    await purchaseBill.save_medicine(
      purchaseBill,
      purchaseDistributor,
      fakerData.distributor,
      fakerData.invoiceNo,
      fakerData.billingMode,
      successMessageList().getPurchasedMessage,
      true
    );
  });
})
})