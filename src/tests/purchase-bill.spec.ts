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
import { APiEndpoints } from '../constants/api-endpoints'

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
  let fakerData = fakerUtils()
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
    await page.getByAltText('search').click();
    await page.getByAltText('search').press('F2') //to switch to purchase tab
    getMedicineResponse = await getRandomAvailableMedicine(request, token)
    getRandomMedicineName = getMedicineResponse.medicineNameDetailed
    fakerData = fakerUtils()
  })

  test.afterEach(async () => {
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE) //to close the purchase tab
  })

  test.afterAll(async () => {
    await page.close() //to close browser
  });

  ///The changed code////

    test("Add Default Distributor if not exist", async () => {
   await purchaseDistributor.verifyAddAndGetDistributor(purchaseBill, DISTRIBUTOR_NAME.DISTRIBUTOR);
      await page.keyboard.press('Escape');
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
        parseFloat(Total.formattedTotal_1),
        parseFloat(Total.formattedTotal_2),
        parseFloat(Total.formattedTotal_3),
      ];
      
      const roundedTotalvalues = [
        Total.total_1,
        Total.total_2,
        Total.total_3,
      ];
      const netCp = parseFloat(result.netCp!);
      expect(netTotalvalues.some(val => Math.abs(val - netCp) < 0.05)).toBe(true);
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
      await purchaseBill.mapping_medicine(getRandomMedicineName, fakerData.batch);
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

    //there is a bug in this test case
    test('Verify user is able to get all the details of distributor in distributor tab', async () => {
      await purchaseDistributor.verifyAddedDistributorDetails(
        purchaseBill,
        distributorDetails()
      )
    })

    test('Verify Credit is selected By default for Billing Mode', async () => {
      await purchaseBill.verify_Billing_Mode('CREDIT')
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
      await commonFieldPage.closeByTabName(MODULE_NAME.SALES)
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
      await purchaseBill.getSearchAndAddMedicineLocator().search_field(1).click()
      await purchaseBill.search_and_getmedicine(getRandomMedicineName)
      const nextYear = (new Date().getFullYear() + 1).toString().slice(-2)
      await purchaseBill.verify_batch_expiry_rate_mrp_quantity(
        fakerData.batch,
        nextYear,
        fakerData.rate,
        fakerData.mrp,
        fakerData.quantity
      );
      await purchaseBill.verify_save_medicine(
        purchaseBill,
        purchaseDistributor,
        "DistributorOne",
        fakerData.invoiceNo,
        fakerData.billingMode,
        successMessageList().getPurchasedMessage,
        successMessageList().getFileDownloadedMessage,
        true
      );
      await purchaseBill.getFooterLocators().exit_button.click();
      const updatedQuantity = await purchaseBill.product_quantity(
        getRandomMedicineName
      )
      const expectedQuantity = Number(initialQuantity) + Number(fakerData.quantity);
      expect(updatedQuantity).toBe(expectedQuantity.toString());

    });

    test("Verify user is able to add distributor with general details", async () => {
      await purchaseDistributor.addDistributorWithGeneralDetails(
        purchaseBill,
        distributorDetails()
      );
    });

    test("Verify user is able to verify added distributor details", async () => {
      await purchaseDistributor.verifyAddedDistributorDetails(
        purchaseBill,
        distributorDetails()
      );
    });

    test("Verify user is able to delete distributor", async () => {
      const distributor = await purchaseDistributor.verifyAddedDistributorDetails(
        purchaseBill,
        distributorDetails()
      )
      await purchaseDistributor.verifyDeleteDistributor(
        purchaseBill,
        distributor! as string,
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
        true
      );
      await purchaseBill.getFooterLocators().exit_button.click();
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
     const formattedNetAmt = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(itemLevelTotalNumber);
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
      await page.locator('body').press("Alt+d");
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

});