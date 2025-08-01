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

  test("Verify when user press Alt+2 ,licenses section is displayed", async () => {
    await purchaseDistributor.validateAltPlusTwoOpensLicenseSection(fakerData.distributor);
  });

  test("Verify when user press Alt+3 ,account section is displayed", async () => {
    await purchaseDistributor.validateAltPlusThreeOpensAccountSection(fakerData.distributor);
  });

  test("Verify when user press Alt+4 ,visits section is displayed", async () => {
    await purchaseDistributor.validateAltPlusFourOpensVisitsSection(fakerData.distributor);
  });

  test("Verify columns and labels on new Distributor", async () => {
    await purchaseDistributor.verifyLabelsAndColumnsOnNewDistributor(fakerData.distributor, testUtils.newDistributorLabels, testUtils.newDistributorColumns);
  });

  test("Verify when user press Alt+D ,focused on add text", async () => {
    await purchaseDistributor.verifyFocusOnAddTextOnAltD(DISTRIBUTOR_NAME.DISTRIBUTOR, purchaseBill);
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
    await purchaseDistributor.verifyDrawerClosesOnThirdLetterRemovalFromName(purchaseBill);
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
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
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
    const roundedTotal = await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.getFooterLocators().exit_button.click();
    const cleanedValue = roundedTotal?.replace(/[₹,]/g, '') || '0.00';
    await purchaseDistributor.verifyBillOutstandingOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, invoiceNo, cleanedValue!);
    await page.keyboard.press('Escape');
  })

  test("Verify last payment date on distributor details on New Distributor Drawer", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.getFooterLocators().exit_button.click();
    await page.locator('body').press('F6');
    const { paymentDate } = await distributorPaymentPage.verifyUserCanMakeDistributorPayment();
    await commonFieldPage.closeByTabName(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await purchaseDistributor.verifyLastPaymentDateOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentDate);
    await page.keyboard.press('Escape');
  })

  test("Verify last invoice amount on distributor details on New Distributor Drawer", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    const roundedTotal = await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.getFooterLocators().exit_button.click();
    await purchaseDistributor.verifyLastInvoiceAmountOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, roundedTotal!);
    await page.keyboard.press('Escape');
  })

  test("Verify last Payment Amount on distributor details on New Distributor Drawer", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
    await page.locator('body').press('F6');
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
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.getFooterLocators().exit_button.click();
    await purchaseDistributor.verifyCreditPeriodOnNewDistributorDrawer(distributorName, creditPeriod);
    await page.keyboard.press('Escape');
  })

  test("Verify total pending amount,total pending anvoice and average invoice amount on distributor details on New Distributor Drawer", async ({ request }) => {

    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.getFooterLocators().exit_button.click();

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
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
    await page.keyboard.press('F4');
    await purchaseReturn.purchaseReturn(distributorName, getRandomMedicineName);
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseDistributor.AddExistingDistributor(distributorName);
    await expect(purchaseBill.getFooterLocators().credit_note).toBeEnabled();
  })

  test("Verify that the payment type is displayed as UPI in the Payment Details section on the New Distributor drawer.", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
    await page.keyboard.press('F6');
    const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyDistributorPaymentTypeAsUPI(1);
    await commonFieldPage.closeByTabName(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await purchaseDistributor.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
    await page.keyboard.press('Escape');
  })

  test("Verify that the payment type is displayed as cheque in the Payment Details section on the New Distributor drawer.", async ({ request }) => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
    const bankName = getAddBankAccountResponse.bankName;
    await page.locator('body').press('F6');
    const { paymentMode, paymentDate, cleanedValue, chequeNumber } = await distributorPaymentPage.verifyDistributorPaymentTypeAsCheque(bankName);
    await commonFieldPage.closeByTabName(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await purchaseDistributor.verifyCheckNumberOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue, chequeNumber);
    await page.keyboard.press('Escape');
  })

  test("Verify that the payment type is displayed as neft in the Payment Details section on the New Distributor drawer.", async ({ request }) => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
   await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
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
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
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
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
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
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
    await page.keyboard.press('F6');
    const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyDistributorPaymentTypeAsUPI(6);
    await commonFieldPage.closeByTabName(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await purchaseDistributor.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
    await page.keyboard.press('Escape');
  })

  test("Verify that the payment type is displayed as phonepay in the Payment Details section on the New Distributor drawer.", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
    await page.keyboard.press('F6');
    const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyDistributorPaymentTypeAsUPI(7);
    await commonFieldPage.closeByTabName(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await purchaseDistributor.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
    await page.keyboard.press('Escape');
  })

  test("Verify that the payment type is displayed as gpay in the Payment Details section on the New Distributor drawer.", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
    await page.keyboard.press('F6');
    const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyDistributorPaymentTypeAsUPI(8);
    await commonFieldPage.closeByTabName(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await purchaseDistributor.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
    await page.keyboard.press('Escape');
  })

  test("Verify that the payment type is displayed as MOBIKWIK in the Payment Details section on the New Distributor drawer.", async () => {
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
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
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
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
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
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
    const locators = purchaseBill.getCreditNoteLocators();
    const expectedHeaders = testUtils.purchaseCreditNoteColumns;
    const headerFields = [
      { locator: locators.invoiceColumn, text: expectedHeaders[0] },
      { locator: locators.dateColumn, text: expectedHeaders[1] },
      { locator: locators.amountColumn, text: expectedHeaders[2] },
      { locator: locators.pendingAmountColumn, text: expectedHeaders[3] },
      { locator: locators.amountCapturedColumn, text: expectedHeaders[4] },
      { locator: locators.resolvedColumn, text: expectedHeaders[5] },
    ];
    for (const { locator, text } of headerFields) {
      await expect(locator).toBeVisible();
      await expect(locator).toHaveText(text);
    }
    await expect(locators.totalAmountText.nth(1)).toBeVisible();
    await expect(locators.totalAmountValue).toBeVisible();
    await expect(locators.applySelectedButton).toBeVisible();
    await expect(locators.creditNoteRemark).toBeVisible();

    await page.keyboard.press('Escape');
  });

  test('Verify by default resolved switch is unchecked', async () => {
    const distributorName = fakerData.distributor;
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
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
      distributorName,
      fakerData.invoiceNo,
      testUtils.paymentType[1],
      successMessageList().getPurchasedMessage,
      successMessageList().getFileDownloadedMessage,
      true
    );
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
    await page.keyboard.press('F4');
    const { resultData } = await purchaseReturn.purchaseReturn(distributorName, getRandomMedicineName);
    const invoiceId = resultData.invoiceId;
    const pendingAmount = resultData.pending;
    const expectedDate = getCurrentDate();
    const formattedPendingAmount = Number(pendingAmount).toFixed(2);
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseDistributor.AddExistingDistributor(distributorName);
    await purchaseBill.getFooterLocators().creditNotePlusIcon.click();
    await expect(purchaseBill.getCreditNoteLocators().invoiceRows.first()).toHaveText(`#${invoiceId}`);
    await expect(purchaseBill.getCreditNoteLocators().dateRows.first()).toHaveText(expectedDate);
    await purchaseBill.getCreditNoteLocators().amountRows.first().waitFor({ state: 'visible' });
    await expect(purchaseBill.getCreditNoteLocators().amountRows.first()).toHaveText(formattedPendingAmount);
    await purchaseBill.getCreditNoteLocators().pendingAmountRows.first().waitFor({ state: 'visible' });
    await expect(purchaseBill.getCreditNoteLocators().pendingAmountRows.first()).toHaveText(formattedPendingAmount);
    const amountCapturedValue = await purchaseBill.getCreditNoteLocators().amountCapturedRows.first().getAttribute('value');
    expect(amountCapturedValue).toBe(null);
    await page.keyboard.press('Escape');
  });

  test('Verify by default Total amount is 0', async () => {
    const distributorName = fakerData.distributor;
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
    await page.keyboard.press('F4');
    await purchaseReturn.purchaseReturn(distributorName, getRandomMedicineName);
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseDistributor.AddExistingDistributor(distributorName);
    await purchaseBill.getFooterLocators().creditNotePlusIcon.click();
    expect(purchaseBill.getCreditNoteLocators().totalAmountValue).toHaveText(`₹${DEFAULTVALUE.DEFAULT_VALUE}`);
    await page.keyboard.press('Escape');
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
    const distributorName = fakerData.distributor;
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
    await page.keyboard.press('F4');
    await purchaseReturn.purchaseReturn(distributorName, getRandomMedicineName);
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseDistributor.AddExistingDistributor(distributorName);
    await purchaseBill.getFooterLocators().creditNotePlusIcon.click();
    await commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await commonFieldPage.getCommonLocators().autocompleteOpen.press('Control+i');
    await purchaseBill.getInvoiceInfoDrawerLocators().invoiceDetailsValue.nth(0).waitFor({ state: 'visible' });
    expect(purchaseBill.getInvoiceInfoDrawerLocators().invoiceDetailsValue.nth(0)).toHaveText(distributorName);
    await commonFieldPage.getCommonLocators().autocompleteOpen.press('Escape');
    await commonFieldPage.getCommonLocators().autocompleteOpen.press('Escape');
  })

  test('Verify when user press escape on invoice info drawer ,invoice info drawer is closed', async () => {
    const distributorName = fakerData.distributor;
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
    await page.keyboard.press('F4');
    await purchaseReturn.purchaseReturn(distributorName, getRandomMedicineName);
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseDistributor.AddExistingDistributor(distributorName);
    await purchaseBill.getFooterLocators().creditNotePlusIcon.click();
    await commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await commonFieldPage.getCommonLocators().autocompleteOpen.press('Control+I');
    await purchaseBill.getInvoiceInfoDrawerLocators().invoiceDetailsValue.nth(0).waitFor({ state: 'visible' });
    expect(purchaseBill.getInvoiceInfoDrawerLocators().invoiceDetailsValue.nth(0)).toHaveText(distributorName);
    await commonFieldPage.getCommonLocators().autocompleteOpen.press('Escape');
    expect(purchaseBill.getInvoiceInfoDrawerLocators().invoiceDetailsValue.nth(0)).not.toBeVisible();
    await commonFieldPage.getCommonLocators().autocompleteOpen.press('Escape');
  })

  test('Verify invoice values on invoice info drawer', async () => {
    const distributor = fakerData.distributor;
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributor, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
    await page.keyboard.press('F4');
    const { resultData, remark } = await purchaseReturn.purchaseReturn(distributor, getRandomMedicineName);
    const distributorName = resultData.distributor.distributorName;
    const returnType = resultData.returnOrderType;
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseDistributor.AddExistingDistributor(distributor);
    await purchaseBill.getFooterLocators().creditNotePlusIcon.click();
    await commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await page.keyboard.press('Control+I');
    await purchaseBill.getInvoiceInfoDrawerLocators().invoiceDetailsValue.first().waitFor({ state: 'visible' });
    await expect(purchaseBill.getInvoiceInfoDrawerLocators().invoiceDetailsValue.first()).toHaveText(distributorName);
    await expect(purchaseBill.getInvoiceInfoDrawerLocators().invoiceDetailsValue.nth(1)).toHaveText(returnType);
    await expect(purchaseBill.getInvoiceInfoDrawerLocators().invoiceDetailsValue.last()).toHaveText(remark);
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
  });

  //This test case is failing as of now because mrp is not displayed on invoice info drawer.
  test('Verify columns values on invoice info drawer', async () => {
    const distributor = fakerData.distributor;
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributor, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
    await page.keyboard.press('F4');
    const { resultData } = await purchaseReturn.purchaseReturn(distributor, getRandomMedicineName);
    const firstItem = resultData.returnOrderItems[0];
    const medicineName = firstItem.medicine.medicineNameDetailed;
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
    await purchaseDistributor.AddExistingDistributor(distributor);
    await purchaseBill.getFooterLocators().creditNotePlusIcon.click();
    await commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await page.keyboard.press('Control+I');
    await purchaseBill.getInvoiceInfoDrawerLocators().invoiceInfoContainer.waitFor({ state: 'visible' });
    await purchaseBill.getInvoiceInfoDrawerLocators().productRow.first().click();
    await expect(page.getByRole('gridcell', { name: `${medicineName}` })).toHaveText(medicineName);
   // expect(purchaseBill.getInvoiceInfoDrawerLocators().productRow.first()).toHaveText(medicineName);
    await purchaseBill.getInvoiceInfoDrawerLocators().manufacturerRow.first().waitFor({ state: 'visible' });
    expect(purchaseBill.getInvoiceInfoDrawerLocators().manufacturerRow.first()).toHaveText(manufacturerName);
    await purchaseBill.getInvoiceInfoDrawerLocators().batchNumberRow.first().waitFor({ state: 'visible' });
    expect(purchaseBill.getInvoiceInfoDrawerLocators().batchNumberRow.first()).toHaveText(batchNumber);
    await purchaseBill.getInvoiceInfoDrawerLocators().quantityRow.first().waitFor({ state: 'visible' });
    expect(purchaseBill.getInvoiceInfoDrawerLocators().quantityRow.first()).toHaveText(quantity);
    console.log('formattedExpiry', formattedExpiry);
    //await expect(page.getByRole('gridcell', { name: `${formattedExpiry}` })).toHaveText(formattedExpiry)
    await purchaseBill.getInvoiceInfoDrawerLocators().expiryRow.first().waitFor({ state: 'visible' });
    expect(purchaseBill.getInvoiceInfoDrawerLocators().expiryRow.first()).toHaveText(formattedExpiry);
    expect(purchaseBill.getInvoiceInfoDrawerLocators().costPriceRow.first()).toHaveText(costPrice);
    expect(purchaseBill.getInvoiceInfoDrawerLocators().mrpRow.first()).toHaveText(perSKU); //there is a bug
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
  })

  test('verify when user enter value in amount captured field it should be updated in total amount', async () => {

    const distributorName = fakerData.distributor;
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
    await page.keyboard.press('F4');
    await purchaseReturn.purchaseReturn(distributorName, getRandomMedicineName);
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseDistributor.AddExistingDistributor(distributorName);
    await purchaseBill.verifyAmountCapturedUpdatesTotalAmount();
    await page.keyboard.press('Escape');

  })

  test('verify credit note amount is subtracted from total amount', async ({request}) => {
    const distributorName = fakerData.distributor;
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
    await page.keyboard.press('F4');
    await purchaseReturn.purchaseReturn(distributorName, getRandomMedicineName);
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    const getMedicineResponse = await getRandomAvailableMedicine(request, token)
    await purchaseBill.search_and_getmedicine(getMedicineResponse.medicineNameDetailed);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    const roundedtotal = await purchaseBill.getFooterLocators().rounded_total.textContent();
    const actualRoundedTotal = Number(cleanValue(roundedtotal!));
    await purchaseDistributor.AddExistingDistributor(distributorName);
    const { totalAmount } = await purchaseBill.verifyAmountCapturedUpdatesTotalAmount();
    const actaulCreditAmount = Number(cleanValue(totalAmount!));
    page.keyboard.press('Control+S');
    await commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'hidden' });
    const actualTotalAmount = actualRoundedTotal - actaulCreditAmount;
    const totalAfterCreditAmount = await purchaseBill.getFooterLocators().rounded_total.textContent();
    const actualTotalAfterCreditAmount = Number(cleanValue(totalAfterCreditAmount!));
    expect(actualTotalAfterCreditAmount).toBe(actualTotalAmount);
  })

  test('verify when user mark the credit invoice as resolved and save bill, resolved invoice is not displayed on invoice info', async ({request}) => {
    const distributorName = fakerData.distributor;
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
    await page.keyboard.press('F4');
    await purchaseReturn.purchaseReturn(distributorName, getRandomMedicineName);
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    const getMedicineResponse = await getRandomAvailableMedicine(request, token)
    await purchaseBill.search_and_getmedicine(getMedicineResponse.medicineNameDetailed);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    const roundedtotal = await purchaseBill.getFooterLocators().rounded_total.textContent();
    const actualRoundedTotal = Number(cleanValue(roundedtotal!));
    await purchaseDistributor.AddExistingDistributor(distributorName);
    const { creditInvoice, totalAmount } = await purchaseBill.verifyAmountCapturedUpdatesTotalAmount();
    const actaulCreditAmount = Number(cleanValue(totalAmount!));
    page.keyboard.press('Control+S');
    await commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'hidden' });
    const actualTotalAmount = actualRoundedTotal - actaulCreditAmount;
    const totalAfterCreditAmount = await purchaseBill.getFooterLocators().rounded_total.textContent();
    const actualTotalAfterCreditAmount = Number(cleanValue(totalAfterCreditAmount!));
    expect(actualTotalAfterCreditAmount).toBe(actualTotalAmount);
    fakerData.invoiceNo = fakerData.invoiceNo + 1;
    await purchaseBill.getFooterLocators().invoice_no.click();
    await purchaseBill.getFooterLocators().invoice_no.fill(fakerData.invoiceNo);
    await page.keyboard.press('Control+S');
    expect(commonFieldPage.getCommonLocators().toastMsg).toHaveText(successMessageList().getPurchasedMessage);
    await purchaseBill.getFooterLocators().no_button.click()
    await purchaseDistributor.AddExistingDistributor(distributorName);
    await purchaseBill.getFooterLocators().creditNotePlusIcon.click();
    await commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await expect(purchaseBill.getCreditNoteLocators().invoiceRows.nth(0)).not.toBeVisible();
    await expect(commonFieldPage.getCommonLocators().autocompleteOpen.getByText('₹0.00')).toBeVisible();
    page.keyboard.press('Escape');
  })

  test('verify when user entered total pending amount in captured field ,resolved switch gets enabled automatically', async () => {
    const distributorName = fakerData.distributor;
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
    await page.keyboard.press('F4');
    await purchaseReturn.purchaseReturn(distributorName, getRandomMedicineName);
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    await purchaseDistributor.AddExistingDistributor(distributorName);
    await purchaseBill.verifyAmountCapturedUpdatesTotalAmount();
    await expect(purchaseBill.getCreditNoteLocators().resolvedSwitch).toBeChecked();
    await page.keyboard.press('Escape');
  })

  test('verify when resolved switch is enabled ,row color is changed ', async ({request}) => {
    const distributorName = fakerData.distributor;
    await purchaseBill.search_and_getmedicine(getRandomMedicineName);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage, true);
    await purchaseBill.waitForNetworkResponse(purchaseBill.getFooterLocators().exit_button, page, APiEndpoints.GET_INVENTORY_ID);
    await page.keyboard.press('F4');
    await purchaseReturn.purchaseReturn(distributorName, getRandomMedicineName);
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
    const getMedicineResponse = await getRandomAvailableMedicine(request, token)
    await purchaseBill.search_and_getmedicine(getMedicineResponse.medicineNameDetailed);
    await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
    await purchaseDistributor.AddExistingDistributor(distributorName);
    await purchaseBill.verifyAmountCapturedUpdatesTotalAmount();
    await purchaseBill.getCreditNoteLocators().creditNoteRemark.first().click();
    await expect(page.locator('//div[@row-id="0"]').nth(1)).toHaveCSS('background-color', 'rgb(89, 216, 216)');
    page.keyboard.press('Escape');
  })
});