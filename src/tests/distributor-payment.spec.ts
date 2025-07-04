import test, { expect, Page, request } from "@playwright/test"
import { cleanValue, getCurrentDate, getUserData, setUserSessionData } from "../utils/user-data"
import { CommonFieldPage } from "../pages/common/common-page"
import { DEFAULTVALUE, DISTRIBUTOR_NAME, MODULE_NAME } from "../constants/enums"
import { DistributorPaymentPage } from "../pages/payments/distributor-payment/distributor-payment-page"
import { PurchaseBill } from "../pages/purchase/purchase-bill/purchase-bill-page"
import { addBankAccount, getDistributorDetailsById, getDistributorId, getRandomAvailableMedicine } from "../utils/medicine-api"
import { fakerUtils } from "../utils/faker"
import { PurchaseBillDistributorPage } from "../pages/purchase/purchase-bill/purchase-distributor-page"
import { constantData, successMessageList, testUtils } from "../constants/test-constant"
import { PurchaseReturnPage } from "../pages/purchase/purchase-return/purchase-return-page"

test.describe('Verify purchase bill', () => {
    let page: Page
    let commonFieldPage: CommonFieldPage
    let distributorPaymentPage: DistributorPaymentPage
    let purchaseBill: PurchaseBill
    let purchaseDistributor: PurchaseBillDistributorPage
    let randomMedicineName: any
    let purchaseReturn: PurchaseReturnPage
    let getAddBankAccountResponse: any
    let distributorDetailsResponse: any
    let distributorDetailsByIdResponse: any
    const fakerData = fakerUtils()
    const { token, _u, _z } = getUserData(['token', '_u', '_z'])
    const nextYear = (new Date().getFullYear() + 1).toString().slice(-2)

    test.beforeAll(async ({ browser, request }) => {
        page = await browser.newPage()
        await page.addInitScript(() => {
            window.print = () => {
                console.log('Print dialog suppressed in test.')
            }
        })
        await page.goto(`${process.env.PORTAL_URL!}/terminal/pharmacyPro`)
        await setUserSessionData(page, { token, _u, _z })
        await page.waitForLoadState('networkidle');
        commonFieldPage = new CommonFieldPage(page)
        distributorPaymentPage = new DistributorPaymentPage(page)
        purchaseBill = new PurchaseBill(page)
        purchaseDistributor = new PurchaseBillDistributorPage(page)
        purchaseReturn = new PurchaseReturnPage(page)
        const getMedicineResponse = await getRandomAvailableMedicine(request, token)
        randomMedicineName = getMedicineResponse.medicineNameDetailed
        getAddBankAccountResponse = await addBankAccount(request, token);
    })

    test.beforeEach(async () => {
        await page.keyboard.press('F6')
        await page.waitForLoadState('networkidle');

    })

    test.afterEach(async () => {
        await commonFieldPage.closeByTabName(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    })

    test.afterAll(async () => {
        await page.close() //to close browser
    })

    test('verify when user press Alt plus o ,columns drawer is open', async () => {
        await distributorPaymentPage.verifyColumnsDrawerOpensOnAltO();
        await page.keyboard.press('Escape');
    })

    test('verify when user click on columns button ,columns drawer is open', async () => {
        await distributorPaymentPage.verifyColumnsDrawerOpensOnClick();
        await page.keyboard.press('Escape');
    })

    test('verify when user press delete button without selecting any invoice,warning msg is displayed', async () => {
        await distributorPaymentPage.verifyInvoiceWarningMsgOnDelete();
        await page.keyboard.press('Escape');
    })

    test('verify by default all footer fields are disable expect distributor fields', async () => {
        await distributorPaymentPage.verifyOnlyDistributorFieldsEnabledInFooterByDefault();
    })

    test('verify all footer fields gets enabled after selecting a distributor ', async () => {
        await distributorPaymentPage.verifyFooterFieldsEnabledAfterDistributorSelection();
    })

    test('verify distributor auto complete is open when user enter 3 character ', async () => {
        await distributorPaymentPage.verifyDistributorAutocompleteOpensOnThreeCharacters();
        await page.keyboard.press('Escape');
    })

    test('verify distributor auto complete is closed when user remove 3rd character ', async () => {
        await distributorPaymentPage.verifyDrawerClosesOnThirdLetterRemovalFromName();
    })

    test('verify user is able to make distributor payment in Cash', async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);

        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyUserCanMakeDistributorPayment();
    })

    test('verify footers fields get disabled after removing the distributor  ', async () => {
        await distributorPaymentPage.verifyFooterFieldsDisabledAfterDistributorIsRemoved();
    })

    test('verify toast msg when user press control+P without selecting the distributor  ', async () => {
        await distributorPaymentPage.verifyToastMessageOnCtrlPWithoutDistributorSelection();
    })

    test('verify toast msg when user press control+S without selecting the distributor  ', async () => {
        await distributorPaymentPage.verifyToastMessageOnCtrlSWithoutDistributorSelection();
    })

    test('verify when user press Alt+F,bill summary drawer is open  ', async () => {
        await distributorPaymentPage.verifyBillSummaryDrawerOpensOnAltFPress();
    })

    //this test case is failing
    test('verify when user press Alt+F multiple time,bill sumary drawer is closed  ', async () => {
        await distributorPaymentPage.verifyBillSummaryDrawerClosesOnSecondAltFPress();
    })

    test('verify when user click on more details button,bill summary drawer is open  ', async () => {
        await distributorPaymentPage.verifyBillSummaryDrawerOpensOnMoreDetailsClick();
    })

    //this test case is failing
    test('verify when user click on less details button,bill summary drawer is open  ', async () => {
        await distributorPaymentPage.verifyBillSummaryDrawerClosesOnLessDetailsClick();
    })

    test('verify when user select distributor from auto complete drawer,distributor name is displayed in distributor fields ', async () => {
        await distributorPaymentPage.verifyDistributorNameDisplayedAfterSelectingFromAutocomplete();
    })

    test('verify by default end date is todays date ', async () => {
        const expectedDate = getCurrentDate();
        await distributorPaymentPage.verifyEndDateDefaultsToToday(expectedDate);
    })

    test('verify user is able to make distributor payment in UPI', async () => {
        await page.waitForLoadState('networkidle');
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyDistributorPaymentTypeAsUPI(1);
    })

    test('verify user is able to make distributor payment from PAYTM', async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyDistributorPaymentTypeAsUPI(6);
    })

    test('verify user is able to make distributor payment from PHONEPAY', async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyDistributorPaymentTypeAsUPI(7);
    })

    test('verify user is able to make distributor payment from GPAY', async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyDistributorPaymentTypeAsUPI(8);
    })

    test('verify user is able to make distributor payment from MOBIKWIK', async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyDistributorPaymentTypeAsUPI(9);
    })

    test('verify user is able to make distributor payment from NEFT', async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        const bankName = getAddBankAccountResponse.bankName;
        console.log(bankName);
        await distributorPaymentPage.verifyDistributorPaymentTypeAsNEFT(bankName, 3);
    })

    test('verify user is able to make distributor payment from RTGS', async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        const bankName = getAddBankAccountResponse.bankName;
        await distributorPaymentPage.verifyDistributorPaymentTypeAsNEFT(bankName, 4);
    })

    test('verify user is able to make distributor payment from IMPS', async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        const bankName = getAddBankAccountResponse.bankName;
        await distributorPaymentPage.verifyDistributorPaymentTypeAsNEFT(bankName, 5);
    })

    test('verify user is able to make distributor payment from Cheque', async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        const bankName = getAddBankAccountResponse.bankName;
        console.log(bankName);
        await distributorPaymentPage.verifyDistributorPaymentTypeAsCheque(bankName);
    })

    test('verify when user click on invoice field, invoice drawer is open', async () => {
        await distributorPaymentPage.verifyInvoiceDrawerOpensOnInvoiceFieldClick();
    })

    test('verify when user press escape keys ,invoice drawer is closed', async () => {
        await distributorPaymentPage.verifyInvoiceDrawerClosesOnEscapeKeyPress();
    })

    test('verify when user press escape keys ,distributor drawer is closed', async () => {
        await distributorPaymentPage.verifyDistributorDrawerClosesOnEscapeKeyPress();
    })

    test('Verify when user removes distributor from distributor fields, confirmation popup is displayed.', async () => {
        await distributorPaymentPage.verifyConfirmationPopupAppearsOnDistributorRemoval();
    })

    test('verify when user confirm that its want to change distributor, distributor name should not be displayed in fields', async () => {
        await distributorPaymentPage.verifyDistributorFieldClearedAfterConfirmation();
    })

    test('verify when user cancel the confirmation msg, distributor name should not be deleted from fields', async () => {
        await distributorPaymentPage.verifyDistributorFieldUnchangedOnCancelConfirmation();
    })

    test('verify by default current date is displayed in payment date', async () => {
        const expectedDate = getCurrentDate();
        await distributorPaymentPage.verifyPaymentDateDefaultsToToday(expectedDate);
    })

    test('verify user is able to make a payment by clicking on save bill', async () => {
        await distributorPaymentPage.verifyPaymentSuccessOnSaveBillClick();
    })

    test('verify user is able to make a payment by clicking on print and save', async () => {
        await distributorPaymentPage.verifyPaymentSuccessOnPrintAndSaveClick();
    })

    test('verify user is able to make a payment by pressing control plus p', async () => {
        await distributorPaymentPage.verifyPaymentSuccessOnControlPShortcut();
    })

    test("Verify fields on payment details for existing distributor", async () => {
        await distributorPaymentPage.verifyPaymentDetailsFieldsForExistingDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
        await page.keyboard.press('Escape');
    })

    test("Verify fields on credit note for existing distributor", async () => {
        await distributorPaymentPage.verifyCreditNoteFieldsForExistingDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
        await page.keyboard.press('Escape');
    })

    test("Verify Payment Details on New Distributor Drawer", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyUserCanMakeDistributorPayment();
        await distributorPaymentPage.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
        await page.keyboard.press('Escape');
    })

    test("Verify Bill Outstanding on New Distributor Drawer", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        const invoiceNo = fakerData.invoiceNo;
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        const roundedTotal = await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        const cleanedValue = roundedTotal?.replace(/[₹,]/g, '') || '0.00';
        await distributorPaymentPage.verifyBillOutstandingOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, invoiceNo, cleanedValue!);
        await page.keyboard.press('Escape');
    })

    test("Verify last payment date on distributor details on New Distributor Drawer", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        const { paymentDate } = await distributorPaymentPage.verifyUserCanMakeDistributorPayment();
        await distributorPaymentPage.verifyLastPaymentDateOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentDate);
        await page.keyboard.press('Escape');
    })

    test("Verify last invoice amount on distributor details on New Distributor Drawer", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        const roundedTotal = await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyLastInvoiceAmountOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, roundedTotal!);
        await page.keyboard.press('Escape');
    })

    test("Verify last Payment Amount on distributor details on New Distributor Drawer", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        const { cleanedValue } = await distributorPaymentPage.verifyUserCanMakeDistributorPayment();
        await distributorPaymentPage.verifyLastPaymentAmountOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, cleanedValue);
        await page.keyboard.press('Escape');
    })

    test("Verify credit period on distributor details on New Distributor Drawer", async () => {
        const distributorName = fakerData.distributor;
        const creditPeriod = fakerData.creditPeriod.toString();
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseDistributor.setCreditPeriodForNewDistributor(distributorName, creditPeriod);
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyCreditPeriodOnNewDistributorDrawer(distributorName, creditPeriod);
        await page.keyboard.press('Escape');
    })

    test("Verify total pending amount,total pending anvoice and average invoice amount on distributor details on New Distributor Drawer", async ({ request }) => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);

        distributorDetailsResponse = await getDistributorId(request, token, DISTRIBUTOR_NAME.DISTRIBUTOR);
        const distributorId = distributorDetailsResponse.rows[0].distributorId;
        distributorDetailsByIdResponse = await getDistributorDetailsById(request, token, distributorId);

        const averageInvoiceAmount = distributorDetailsByIdResponse.detail?.avgInvoiceAmt;
        const totalBalanceInvoice = distributorDetailsByIdResponse.detail?.balanceInvoice;
        const totalBalanceAmount = distributorDetailsByIdResponse.detail?.balanceAmt;

        await distributorPaymentPage.verifyDistributorPendingAndAverageInvoiceDetailsOnDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, totalBalanceAmount, averageInvoiceAmount, totalBalanceInvoice);
        await page.keyboard.press('Escape');
    })

    test("Verify that the payment type is displayed as UPI in the Payment Details section on the New Distributor drawer.", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyDistributorPaymentTypeAsUPI(1);
        await distributorPaymentPage.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
        await page.keyboard.press('Escape');
    })

    test("Verify that the payment type is displayed as cheque in the Payment Details section on the New Distributor drawer.", async ({ request }) => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        const bankName = getAddBankAccountResponse.bankName;
        console.log(bankName);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        const { paymentMode, paymentDate, cleanedValue, chequeNumber } = await distributorPaymentPage.verifyDistributorPaymentTypeAsCheque(bankName);
        await distributorPaymentPage.verifyCheckNumberOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue, chequeNumber);
        await page.keyboard.press('Escape');
    })

    test("Verify that the payment type is displayed as neft in the Payment Details section on the New Distributor drawer.", async ({ request }) => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        const bankName = getAddBankAccountResponse.bankName;
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyDistributorPaymentTypeAsNEFT(bankName, 3);
        await distributorPaymentPage.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
        await page.keyboard.press('Escape');
    })

    test("Verify that the payment type is displayed as rtgs in the Payment Details section on the New Distributor drawer.", async ({ request }) => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        const bankName = getAddBankAccountResponse.bankName;
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyDistributorPaymentTypeAsNEFT(bankName, 4);
        await distributorPaymentPage.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
        await page.keyboard.press('Escape');
    })

    test("Verify that the payment type is displayed as imps in the Payment Details section on the New Distributor drawer.", async ({ request }) => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        const bankName = getAddBankAccountResponse.bankName;
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyDistributorPaymentTypeAsNEFT(bankName, 5);
        await distributorPaymentPage.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
        await page.keyboard.press('Escape');
    })

    test("Verify that the payment type is displayed as paytm in the Payment Details section on the New Distributor drawer.", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyDistributorPaymentTypeAsUPI(6);
        await distributorPaymentPage.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
        await page.keyboard.press('Escape');
    })

    test("Verify that the payment type is displayed as phonepay in the Payment Details section on the New Distributor drawer.", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyDistributorPaymentTypeAsUPI(7);
        await distributorPaymentPage.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
        await page.keyboard.press('Escape');
    })

    test("Verify that the payment type is displayed as gpay in the Payment Details section on the New Distributor drawer.", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyDistributorPaymentTypeAsUPI(8);
        await distributorPaymentPage.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
        await page.keyboard.press('Escape');
    })

    test("Verify that the payment type is displayed as MOBIKWIK in the Payment Details section on the New Distributor drawer.", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, DISTRIBUTOR_NAME.DISTRIBUTOR, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        const { paymentMode, paymentDate, cleanedValue } = await distributorPaymentPage.verifyDistributorPaymentTypeAsUPI(9);
        await distributorPaymentPage.verifyPaymentDetailsOnNewDistributorDrawer(DISTRIBUTOR_NAME.DISTRIBUTOR, paymentMode, paymentDate, cleanedValue);
        await page.keyboard.press('Escape');
    })

    test('Verify credit note details on distributor drawer', async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await page.keyboard.press('F4');
        const { resultData } = await purchaseReturn.purchaseReturn(distributorName, randomMedicineName);
        const invoiceId = resultData.invoiceId;
        const pendingAmount = resultData.pending;
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN);
        await distributorPaymentPage.verifyCreditNoteDetailsOnNewDistributorDrawer(distributorName, invoiceId, pendingAmount);
        await page.keyboard.press('Escape');
    })

    test('Verify when user press Control+ArrowUp invoice is checked', async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyInvoiceCheckedOnCtrlArrowUp(distributorName);
        await page.keyboard.press('Escape');
    })

    test('Verify when user press Alt+D invoice is unchecked', async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyInvoiceUncheckedOnAltD(distributorName);
        await page.keyboard.press('Escape');
    })

    test('Verify when user press Control+Enter all invoice is checked', async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyInvoiceCheckedOnControlEnter(distributorName);
        await page.keyboard.press('Escape');
    })

    test('verify when user click on cross icon ,invoice drawer is closed', async () => {
        await distributorPaymentPage.verifyInvoiceDrawerClosesOnCrossIconClick();
    })

    test('Verify invoice column  on invoice info drawer', async () => {
        distributorPaymentPage.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
        await distributorPaymentPage.getFooterLocators().paymentInvoice.click();
        await commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
        await distributorPaymentPage.getInvoiceDrawerLocators().invoiceColumn.nth(1).waitFor({ state: 'visible' });
        expect(distributorPaymentPage.getInvoiceDrawerLocators().dateColumn.nth(1)).toBeVisible();
        expect(distributorPaymentPage.getInvoiceDrawerLocators().totalColumn.nth(1)).toBeVisible();
        expect(distributorPaymentPage.getInvoiceDrawerLocators().pendingColumn.nth(1)).toBeVisible();
        expect(distributorPaymentPage.getInvoiceDrawerLocators().remarkColumn.nth(1)).toBeVisible();

        expect(distributorPaymentPage.getInvoiceDrawerLocators().invoiceColumn.nth(1)).toHaveText(testUtils.distributorPaymentInvoiceColumn[0]);
        expect(distributorPaymentPage.getInvoiceDrawerLocators().dateColumn.nth(1)).toHaveText(testUtils.distributorPaymentInvoiceColumn[1]);
        expect(distributorPaymentPage.getInvoiceDrawerLocators().totalColumn.nth(1)).toHaveText(testUtils.distributorPaymentInvoiceColumn[2]);
        expect(distributorPaymentPage.getInvoiceDrawerLocators().pendingColumn.nth(1)).toHaveText(testUtils.distributorPaymentInvoiceColumn[3]);
        expect(distributorPaymentPage.getInvoiceDrawerLocators().remarkColumn.nth(1)).toHaveText(testUtils.distributorPaymentInvoiceColumn[4]);
        await page.keyboard.press('Escape');

    })

     test('Verify column values on invoice info drawer', async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        const {resultData}=await purchaseBill.AddMedicineByAddingRemarkAndExtraDiscount(distributorName, fakerData.invoiceNo,fakerData.extraDiscount,fakerData.remark);
        const invoiceId = resultData.invoice;
        const total= resultData.amount;
        const pending= resultData.pending;
        const remark= resultData.remarks;
        const apiDate = resultData.businessDate;
        const date = new Date(apiDate);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
        const year = date.getFullYear();
        const formatted = `${day}/${month}/${year}`;
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.addDistributor(distributorName);
        await distributorPaymentPage.getFooterLocators().paymentInvoice.click();
        await commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
        expect(distributorPaymentPage.getInvoiceDrawerLocators().invoiceRows.nth(0)).toHaveText(invoiceId);
        expect(distributorPaymentPage.getInvoiceDrawerLocators().dateRows.nth(0)).toHaveText(formatted);
        const amountText = await distributorPaymentPage.getInvoiceDrawerLocators().totalRows.textContent();
        const cleanAmount = cleanValue(amountText);
        expect(cleanAmount).toBe(total.toString());
        const pendingText = await distributorPaymentPage.getInvoiceDrawerLocators().pendingRows.textContent();
        const pendingAmount = cleanValue(pendingText);
        expect(pendingAmount).toBe(pending.toString());
        expect(distributorPaymentPage.getInvoiceDrawerLocators().remarkRows.nth(0)).toHaveText(remark);
        await page.keyboard.press('Escape');
    })

    test("Verify all columns on column container", async () => {
        await distributorPaymentPage.verifyAllColumns(testUtils.distributorPaymentColumns);
        await page.keyboard.press('Escape');
    })

    test("Verify all columns are disabled", async () => {
        await distributorPaymentPage.verifyAllColumnsAreDisabled();
        await page.keyboard.press('Escape');
    })

    test("Verify all columns on distributor payment screen", async () => {
        await page.waitForLoadState('networkidle');
        expect(distributorPaymentPage.getDistributorPaymentLocators().invoiceColumn).toHaveText(testUtils.distributorPaymentColumns[0]);
        expect(distributorPaymentPage.getDistributorPaymentLocators().dateColumn).toHaveText(testUtils.distributorPaymentColumns[1]);
        expect(distributorPaymentPage.getDistributorPaymentLocators().totalColumn).toHaveText(testUtils.distributorPaymentColumns[2]);
        expect(distributorPaymentPage.getDistributorPaymentLocators().pendingColumn).toHaveText(testUtils.distributorPaymentColumns[3]);
        expect(distributorPaymentPage.getDistributorPaymentLocators().remarkColumn).toHaveText(testUtils.distributorPaymentColumns[4]);
        await distributorPaymentPage.getDistributorPaymentLocators().paymentColumn.waitFor({ state: 'visible' });
        expect(distributorPaymentPage.getDistributorPaymentLocators().paymentColumn).toHaveText(testUtils.distributorPaymentColumns[5]);
        expect(distributorPaymentPage.getDistributorPaymentLocators().discountColumn).toHaveText(testUtils.distributorPaymentColumns[6]);
        expect(distributorPaymentPage.getDistributorPaymentLocators().fineColumn).toHaveText(testUtils.distributorPaymentColumns[7]);
        expect(distributorPaymentPage.getDistributorPaymentLocators().totalPayableColumn).toHaveText(testUtils.distributorPaymentColumns[8]);
        expect(distributorPaymentPage.getDistributorPaymentLocators().fullPaymentColumn).toHaveText(testUtils.distributorPaymentColumns[9]);
    })

    test("Verify columns values on distributor payment screen", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        const { resultData } = await purchaseBill.AddMedicineByAddingRemarkAndExtraDiscount(distributorName, fakerData.invoiceNo, fakerData.extraDiscount, fakerData.remark);
        const invoiceId = resultData.invoice;
        const total = resultData.amount;
        const pending = resultData.pending;
        const remark = resultData.remarks;
        const apiDate = resultData.businessDate;
        const date = new Date(apiDate);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
        const year = date.getFullYear();
        const formatted = `${day}/${month}/${year}`;
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyColumnsValueOnDistributorPayment(distributorName, invoiceId, formatted, total, pending, remark);
    })


    test("Verify by defult full payment checbox is checked on distributor payment screen", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.AddMedicineByAddingRemarkAndExtraDiscount(distributorName, fakerData.invoiceNo, fakerData.extraDiscount, fakerData.remark);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyFullPaymentCheckboxIsChecked(distributorName);
    })

    test("Verify user is able to make partial payment", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        const amount = fakerData.saleDiscount;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyUserCanMakePartialPayment(distributorName, amount);
        await page.keyboard.press('Control+S');
        await commonFieldPage.getCommonLocators().toastMsg.waitFor({ state: 'visible' });
        expect(commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.DISTRIBUTOR_PAYMENT_SUCCESS_MSG);
    })


    test("Verify when user press Alt + A ,focused should be on Payment column", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.AddMedicineByAddingRemarkAndExtraDiscount(distributorName, fakerData.invoiceNo, fakerData.extraDiscount, fakerData.remark);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyFocusOnPaymentColumnOnAltA(distributorName);
    })

    test("Verify when user click on full payment button ,focused should be on Payment column", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.AddMedicineByAddingRemarkAndExtraDiscount(distributorName, fakerData.invoiceNo, fakerData.extraDiscount, fakerData.remark);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyFocusOnPaymentColumnOnFullPayment(distributorName);
    })


    test("Verify when user press Control +I,purchase info drawer is open", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.AddMedicineByAddingRemarkAndExtraDiscount(distributorName, fakerData.invoiceNo, fakerData.extraDiscount, fakerData.remark);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifypurchaseInfoDrawerOpenOnControlI(distributorName);
    })


    test("Verify when user click info button,purchase info drawer is open", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.AddMedicineByAddingRemarkAndExtraDiscount(distributorName, fakerData.invoiceNo, fakerData.extraDiscount, fakerData.remark);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifypurchaseInfoDrawerOpenOnControlI(distributorName);
    })

    test("Verify when user press delete key ,invoice should be deleted", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.AddMedicineByAddingRemarkAndExtraDiscount(distributorName, fakerData.invoiceNo, fakerData.extraDiscount, fakerData.remark);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyInvoiceIsDeletedOnDel(distributorName);
    })


    test("Verify when user click delete button ,invoice should be deleted", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.AddMedicineByAddingRemarkAndExtraDiscount(distributorName, fakerData.invoiceNo, fakerData.extraDiscount, fakerData.remark);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyInvoiceIsDeletedOnDeleteClick(distributorName);
    })

    test("Verify when user press escape ,purchase invoice drawer should be closed", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.AddMedicineByAddingRemarkAndExtraDiscount(distributorName, fakerData.invoiceNo, fakerData.extraDiscount, fakerData.remark);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifypurchaseInfoDrawerOpenOnControlI(distributorName);
        await page.keyboard.press('Escape');
        expect(distributorPaymentPage.getPurchaseInfoLocators().distributorText.first()).not.toBeVisible();
    })

    test("Verify when user click on cross icon ,purchase invoice drawer should be closed", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.AddMedicineByAddingRemarkAndExtraDiscount(distributorName, fakerData.invoiceNo, fakerData.extraDiscount, fakerData.remark);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifypurchaseInfoDrawerOpenOnControlI(distributorName);
        await commonFieldPage.getCommonLocators().autocompleteCloseIcon.click();
        expect(distributorPaymentPage.getPurchaseInfoLocators().distributorText.first()).not.toBeVisible();
    })

    test("Verify user is able to make a payment by entering disc and fine on invoice", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        const discount = fakerData.extraDiscount;
        const fine = fakerData.extraDiscount;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.AddMedicineByAddingRemarkAndExtraDiscount(distributorName, fakerData.invoiceNo, fakerData.extraDiscount, fakerData.remark);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyPaymentWithDiscountAndFine(distributorName, discount, fine);
    })

    test("Verify bill summary on distributor payment", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        const discount = fakerData.extraDiscount;
        const fine = fakerData.extraDiscount;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        const rounded_total = await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyBillSummaryOnDistributorPayment(distributorName, discount, fine);
    })

    test("Verify default values of bill summary on distributor payment", async () => {
        await distributorPaymentPage.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
        page.keyboard.press('Alt+F');
        distributorPaymentPage.getBillSummaryLocators().billSummaryContainer.waitFor({ state: 'visible' });
        expect(distributorPaymentPage.getBillSummaryLocators().billSummaryKeysAndValues.nth(1)).toHaveText('0');
        expect(distributorPaymentPage.getBillSummaryLocators().billSummaryKeysAndValues.nth(3)).toHaveText(`₹${DEFAULTVALUE.DEFAULT_VALUE}`);
        expect(distributorPaymentPage.getBillSummaryLocators().billSummaryKeysAndValues.nth(5)).toHaveText(`₹${DEFAULTVALUE.DEFAULT_VALUE}`);
        expect(distributorPaymentPage.getDistributorPaymentLocators().totalValue).toHaveText(`₹${DEFAULTVALUE.DEFAULT_VALUE}`)

    })

    test("Verify total amount by applying discount on invoice", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        const discount = fakerData.extraDiscount;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        const roundedTotalText = await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        const roundedTotal = parseFloat(roundedTotalText!.replace(/[^\d.]/g, ''));
        const finalTotalAmount = roundedTotal - discount;
        await distributorPaymentPage.verifyTotalAmountAfterDiscount(distributorName, discount, finalTotalAmount);
    })

    test("Verify total amount by applying fine on invoice", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        const fine = fakerData.extraDiscount;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        const roundedTotalText = await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        const roundedTotal = parseFloat(roundedTotalText!.replace(/[^\d.]/g, ''));
        const finalTotalAmount = roundedTotal + fine;
        await distributorPaymentPage.verifyTotalAmountAfterFine(distributorName, fine, finalTotalAmount);
    })

    test("Verify total amount by applying discount and fine on invoice", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        const discount = fakerData.extraDiscount;
        const fine = fakerData.discount;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        const roundedTotalText = await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        const roundedTotal = parseFloat(roundedTotalText!.replace(/[^\d.]/g, ''));
        const totalAfterDiscount = roundedTotal - discount;
        const finalTotalAmount = totalAfterDiscount + fine;
        await distributorPaymentPage.verifyTotalAmountAfterDiscountAndFine(distributorName, discount, fine, finalTotalAmount);
    })

    test("Verify total payable amount is same as total amount on distributor payment", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        const discount = fakerData.extraDiscount;
        const fine = fakerData.discount;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        const roundedTotalText = await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        const roundedTotal = parseFloat(roundedTotalText!.replace(/[^\d.]/g, ''));
        const totalAfterDiscount = roundedTotal - discount;
        const finalTotalAmount = totalAfterDiscount + fine;
        await distributorPaymentPage.verifyTotalPayableEqualsBillSummaryTotal(distributorName, discount, fine, finalTotalAmount);
    })

    test("Verify if user make a partial payment ,full payment checkbox should be unchecked", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        const amount = fakerData.saleDiscount;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyFullPaymentCheckboxIsUncheckedOnPartialPayment(distributorName, amount);
    })

    test("Verify after user enter a partial amount on payment and checked full payment checkbox ,full payment should be autofilled in payment", async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
        const distributorName = fakerData.distributor;
        const amount = fakerData.saleDiscount;
        await page.keyboard.press('F2');
        await page.waitForLoadState('networkidle');
        await purchaseBill.search_and_getmedicine(randomMedicineName);
        await purchaseBill.verify_batch_expiry_rate_mrp_quantity(fakerData.batch, nextYear, fakerData.rate, fakerData.mrp, fakerData.quantity);
        await purchaseBill.verify_save_medicine(purchaseBill, purchaseDistributor, distributorName, fakerData.invoiceNo, testUtils.paymentType[1], successMessageList().getPurchasedMessage, successMessageList().getFileDownloadedMessage);
        await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE);
        await distributorPaymentPage.verifyFullPaymentAutofillOnCheckboxClick(distributorName, amount);
    })

    test("Verify error msg if user enter a zero amount in payment and click on save button ", async () => {
        await distributorPaymentPage.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
        const invoice = await distributorPaymentPage.addInvoice();
        await distributorPaymentPage.getDistributorPaymentLocators().paymentRow.nth(0).click();
        await distributorPaymentPage.getDistributorPaymentLocators().paymentRow.locator('input').nth(0).fill('0');
        await page.keyboard.press('Control+S');
        await commonFieldPage.getCommonLocators().toastMsg.waitFor({ state: 'visible' });
        expect(commonFieldPage.getCommonLocators().toastMsg).toHaveText(`${constantData.INVALID_DISTRIBUTOR_PAYMENT_TOAST_MSG} ${invoice}`);
    })

    test("Verify when user select invoice, invoice color change to blue ", async () => {
        await distributorPaymentPage.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
        await distributorPaymentPage.verifyInvoiceSelectionChangesColor();
        page.keyboard.press('Escape');
    })

    test("Verify bill summary should be cleared when distributor is removed  ", async () => {
        await distributorPaymentPage.verifyBillSummaryClearsOnDistributorRemoval();
    })

    test("Verify columns on purchase invoice details ", async () => {
        await distributorPaymentPage.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
        await distributorPaymentPage.addInvoice();
        const locators = distributorPaymentPage.getPurchaseInfoLocators();
        const columnLocators = [
            locators.pruductColumn,
            locators.quantityColumn,
            locators.mrpColumn,
            locators.cpColumn,
            locators.discColumn,
            locators.schemeRupeesColumn,
            locators.schemePercentColumn,
            locators.freeColumn,
            locators.netGstColumn,
            locators.batchColumn,
            locators.expiryColumn,
        ];

        const actualTexts: string[] = [];

        for (const locator of columnLocators) {
            const text = await locator.textContent();
            actualTexts.push(text?.trim() || '');
        }
        expect(actualTexts).toEqual(testUtils.purchaseInvoiceColumns);
    });

})