import { expect, Page } from "@playwright/test";
import { CommonFieldPage } from "../../common/common-page";
import { billSummarySelectors, distributorPaymentSelector, footerSelectors, invoiceDrawerSelectors, purchaseInfoSelectors } from "./locator";
import { DISTRIBUTOR_NAME, MODULE_NAME } from "../../../constants/enums";
import { PurchaseBillDistributorPage } from "../../purchase/purchase-bill/purchase-distributor-page";
import { PurchaseBill } from "../../purchase/purchase-bill/purchase-bill-page";
import { constantData, errorMessageList, testUtils } from "../../../constants/test-constant";
import { cleanValue, generateRandomBankName, generateRandomIFSCCode, generateRandomTxnId, generateSixDigitChequeNumber, generateTenDigitAccountNumber, getCurrentDate } from "../../../utils/user-data";
import { fakerUtils } from "../../../utils/faker";
import { billOutstandingSelectors, commonLocator, creditNoteSelectors, distributorDetailsSelectors, paymentDetailsSelectors } from "../../common/locator";

export class DistributorPaymentPage {
  readonly page: Page
  readonly commonFieldPage: CommonFieldPage
  readonly purchaseBillDistributor: PurchaseBillDistributorPage
  readonly purchaseBill: PurchaseBill
  readonly fakerData = fakerUtils()

  constructor(page: Page) {
    this.page = page
    this.commonFieldPage = new CommonFieldPage(page)
    this.purchaseBillDistributor = new PurchaseBillDistributorPage(page)
    this.purchaseBill = new PurchaseBill(page)
  }

  getDistributorPaymentLocators = () => {
    return {
      columnsButton: this.page.getByText(distributorPaymentSelector.COLUMNS_BUTTON),
      deleteButton: this.page.getByText(distributorPaymentSelector.DELETE_BUTTON),
      fullPaymentButton: this.page.getByText(distributorPaymentSelector.FULL_PAYMENT_BUTTON),
      partialPaymentButton: this.page.getByText(distributorPaymentSelector.PARTIAL_PAYMENT_BUTTON),
      totalValue: this.page.locator(distributorPaymentSelector.TOTAL_VALUE),
      moreDetailsButton: this.page.getByText(distributorPaymentSelector.MORE_DETAILS_BUTTON),
      lessDetailsButton: this.page.getByText(distributorPaymentSelector.LESS_DETAILS_BUTTON),
      allColumnslist: this.page.locator(distributorPaymentSelector.ALL_COLUMNS),
      invoiceColumn: this.page.locator(distributorPaymentSelector.INVOICE_COLUMN),
      dateColumn: this.page.locator(distributorPaymentSelector.DATE_COLUMN),
      totalColumn: this.page.locator(distributorPaymentSelector.TOTAL_COLUMN),
      pendingColumn: this.page.locator(distributorPaymentSelector.PENDING_COLUMN),
      remarkColumn: this.page.locator(distributorPaymentSelector.REMARK_COLUMN),
      paymentColumn: this.page.locator(distributorPaymentSelector.PAYMENT_COLUMN),
      discountColumn: this.page.locator(distributorPaymentSelector.DISCOUNT_COLUMN),
      fineColumn: this.page.locator(distributorPaymentSelector.FINE_COLUMN),
      totalPayableColumn: this.page.locator(distributorPaymentSelector.TOTAL_PAYABLE_COLUMN),
      fullPaymentColumn: this.page.locator(distributorPaymentSelector.FULL_PAYMENT_COLUMN),
      paymentRow: this.page.locator(distributorPaymentSelector.PAYMENT_ROW),
      discountRow: this.page.locator(distributorPaymentSelector.DISCOUNT_ROW),
      fineRow: this.page.locator(distributorPaymentSelector.FINE_ROW),
      totalPayableRow: this.page.locator(distributorPaymentSelector.TOTAL_PAYABLE_ROW),
      fullPaymentCheckbox: this.page.locator(distributorPaymentSelector.FULL_PAYMENT_CHECKBOX),
      infoButton: this.page.locator(distributorPaymentSelector.INFO_BUTTON),

    }
  }

  getFooterLocators = () => {
    return {
      distributorName: this.page.locator(footerSelectors.DISTRIBUTOR_NAME),
      startDate: this.page.locator(footerSelectors.START_DATE),
      endDate: this.page.locator(footerSelectors.END_DATE),
      paymentInvoice: this.page.locator(footerSelectors.PAYMENT_INVOICE),
      paymentDate: this.page.locator(footerSelectors.PAYMENT_DATE),
      paymentRemark: this.page.locator(footerSelectors.PAYMENT_REMARK),
      paymentMode: this.page.locator(footerSelectors.PAYMENT_MODE),
      printAndSaveButton: this.page.locator(footerSelectors.PRINT_AND_SAVE_BUTTON),
      saveButton: this.page.locator(footerSelectors.SAVE_BUTTON),
      paymentTxnId: this.page.locator(footerSelectors.PAYMENT_TXN_ID),
      payeeName: this.page.locator(footerSelectors.PAYEE_NAME),
      bankName: this.page.locator(footerSelectors.BANK_NAME),
      chequeDate: this.page.locator(footerSelectors.CHEQUE_DATE),
      accountNumber: this.page.locator(footerSelectors.ACCOUNT_NUMBER),
      ifscCode: this.page.locator(footerSelectors.IFSC_CODE),

    }
  }

  getInvoiceDrawerLocators = () => {
    return {
      checkboxList: this.page.locator(invoiceDrawerSelectors.CHECKBOX_LIST),
      insertSelectedButton: this.page.locator(invoiceDrawerSelectors.INSERT_SELECTED_BUTTON),
      invoiceColumn: this.page.locator(invoiceDrawerSelectors.INVOICE_COLUMN),
      dateColumn: this.page.locator(invoiceDrawerSelectors.DATE_COLUMN),
      totalColumn: this.page.locator(invoiceDrawerSelectors.TOTAL_COLUMN),
      pendingColumn: this.page.locator(invoiceDrawerSelectors.PENDING_COLUMN),
      remarkColumn: this.page.locator(invoiceDrawerSelectors.REMARK_COLUMN),
      invoiceRows: this.page.locator(invoiceDrawerSelectors.INVOICE_ROWS),
      dateRows: this.page.locator(invoiceDrawerSelectors.DATE_ROWS),
      totalRows: this.page.locator(invoiceDrawerSelectors.TOTAL_ROWS),
      pendingRows: this.page.locator(invoiceDrawerSelectors.PENDING_ROWS),
      remarkRows: this.page.locator(invoiceDrawerSelectors.REMARK_ROWS),
    }
  }

  getBillSummaryLocators = () => {
    return {
      billSummaryContainer: this.page.locator(billSummarySelectors.BILL_SUMMARY_CONTAINER),
      billSummaryKeysAndValues: this.page.locator(billSummarySelectors.BILL_SUMMARY_KEYS_VALUES),
    }
  }

  getDistributorDetailsLocators = () => {
    return {
      distributorDetailsHeader: this.page.locator(distributorDetailsSelectors.DISTRIBUTOR_DETAILS_HEADER),
      distributorDetailsFields: this.page.locator(distributorDetailsSelectors.DISTRIBUTOR_DETAILS_FIELDS),
      distributorDetailsValues: this.page.locator(distributorDetailsSelectors.DISTRIBUTOR_DETAILS_VALUES),
      bill_details: this.page.locator(distributorDetailsSelectors.BILLDETAILS),
    }
  }

  getBillOutstandingLocators = () => {
    return {
      billOutstandingHeader: this.page.locator(billOutstandingSelectors.BILL_OUTSTANDING_HEADER),
      invoiceColumn: this.page.locator(billOutstandingSelectors.INVOICE_COLUMNS),
      dueDaysColumn: this.page.locator(billOutstandingSelectors.DUEDAYS_COLUMNS),
      amountColumn: this.page.locator(billOutstandingSelectors.AMOUNT_COLUMNS),
      invoiceRows: this.page.locator(billOutstandingSelectors.INVOICE_ROWS),
      dueDaysRows: this.page.locator(billOutstandingSelectors.DUEDAYS_ROWS),
      amountRows: this.page.locator(billOutstandingSelectors.PENDING_AMOUNT_ROWS),
    }
  }

  getCreditNoteLocators = () => {
    return {
      creditNoteHeader: this.page.locator(creditNoteSelectors.BILL_OUTSTANDING_HEADER),
      creditNoteNoColumn: this.page.locator(creditNoteSelectors.CREDITNOTE_NUMBER_COLUMNS),
      dueDaysRows: this.page.locator(creditNoteSelectors.DUEDAYS_ROWS),
      amountRows: this.page.locator(creditNoteSelectors.AMOUNT_ROWS),
    }
  }

  getPaymentDetailsLocators = () => {
    return {
      paymentDetailsHeader: this.page.locator(paymentDetailsSelectors.BILL_OUTSTANDING_HEADER),
      typeColumn: this.page.locator(paymentDetailsSelectors.TYPE_COLUMNS),
      dateColumn: this.page.locator(paymentDetailsSelectors.DATE_COLUMNS),
      transactionNoColumn: this.page.locator(paymentDetailsSelectors.TRANSACTION_NO_COLUMNS),
      paymentTypeRows: this.page.locator(paymentDetailsSelectors.PAYMENTTYPE_ROWS),
      dateRows: this.page.locator(paymentDetailsSelectors.DATE_ROWS),
      chequeNumberRows: this.page.locator(paymentDetailsSelectors.CHEQUENUMBER_ROWS),
      totalPaidRows: this.page.locator(paymentDetailsSelectors.TOTAL_PAID_ROWS),
    }
  }

  getPurchaseInfoLocators = () => {
    return {
      distributorText: this.page.locator(purchaseInfoSelectors.FIELDS),
      pruductColumn: this.page.locator(purchaseInfoSelectors.PRODUCT_COLUMN),
      quantityColumn: this.page.locator(purchaseInfoSelectors.QUANTITY_COLUMN),
      mrpColumn: this.page.locator(purchaseInfoSelectors.MRP_COLUMN),
      cpColumn: this.page.locator(purchaseInfoSelectors.CP_COLUMN),
      discColumn: this.page.locator(purchaseInfoSelectors.DISC_COLUMN),
      schemeRupeesColumn: this.page.locator(purchaseInfoSelectors.SCHEMERUPEES_COLUMN),
      schemePercentColumn: this.page.locator(purchaseInfoSelectors.SCHEMEPERCENT_COLUMN),
      freeColumn: this.page.locator(purchaseInfoSelectors.FREE_COLUMN),
      netGstColumn: this.page.locator(purchaseInfoSelectors.NETGST_COLUMN),
      batchColumn: this.page.locator(purchaseInfoSelectors.BATCH_COLUMN),
      expiryColumn: this.page.locator(purchaseInfoSelectors.EXPIRY_COLUMN),
      productRow: this.page.locator(purchaseInfoSelectors.PRODUCT_ROW),
      batchRow: this.page.locator(purchaseInfoSelectors.BATCH_ROW),
      expiryRow: this.page.locator(purchaseInfoSelectors.EXPIRY_ROW),
      mrpRow: this.page.locator(purchaseInfoSelectors.MRP_ROW),
      cpRow: this.page.locator(purchaseInfoSelectors.CP_ROW),
      discRow: this.page.locator(purchaseInfoSelectors.DISC_ROW),
      quantityRow: this.page.locator(purchaseInfoSelectors.QUANTITY_ROW),
      schemeRupeesRow: this.page.locator(purchaseInfoSelectors.SCHEMERUPEES_ROW),
      schemePercentRow: this.page.locator(purchaseInfoSelectors.SCHEMEPERCENT_ROW),
      freeRow: this.page.locator(purchaseInfoSelectors.FREE_ROW),
      netGstRow: this.page.locator(purchaseInfoSelectors.NETGST_ROW),

    };
  }


  // Verifies that the columns drawer is opened when the user presses the "Alt + O" keyboard shortcut.
  async verifyColumnsDrawerOpensOnAltO() {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorPaymentLocators().columnsButton.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Alt+O');
    await expect(this.commonFieldPage.getCommonLocators().selectAllModal).toBeVisible();

  }

  // Verifies that the columns drawer opens when the user clicks on the Columns button.
  async verifyColumnsDrawerOpensOnClick() {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorPaymentLocators().columnsButton.waitFor({ state: 'visible' });
    await this.getDistributorPaymentLocators().columnsButton.last().click();
    await expect(this.commonFieldPage.getCommonLocators().selectAllModal).toBeVisible();
  }

  // Verifies that the appropriate warning message is displayed when attempting to delete an invoice.
  async verifyInvoiceWarningMsgOnDelete() {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorPaymentLocators().columnsButton.waitFor({ state: 'visible' });
    await this.getDistributorPaymentLocators().deleteButton.last().click();
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.DISTRIBUTOR_PAYMENT_INVOICE_WARNING_MSG);
  }

  // Verifies that only the distributor fields in the footer are enabled by default.
  async verifyOnlyDistributorFieldsEnabledInFooterByDefault() {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().distributorName.waitFor({ state: 'visible' });
    await expect(this.getFooterLocators().distributorName).toBeEnabled();
    await expect(this.getFooterLocators().startDate).toBeDisabled();
    await expect(this.getFooterLocators().endDate).toBeDisabled();
    await expect(this.getFooterLocators().paymentInvoice).toBeDisabled();
    await expect(this.getFooterLocators().paymentDate).toBeDisabled();
    await expect(this.getFooterLocators().paymentRemark).toBeDisabled();
    await expect(this.getFooterLocators().paymentMode).toBeDisabled();

  }

  // Verifies that the footer fields are enabled after a distributor is selected.
  async verifyFooterFieldsEnabledAfterDistributorSelection() {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().distributorName.waitFor({ state: 'visible' });
    await this.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await this.getFooterLocators().startDate.waitFor({ state: 'visible' });
    await expect(this.getFooterLocators().startDate).toBeEnabled();
    await expect(this.getFooterLocators().endDate).toBeEnabled();
    await expect(this.getFooterLocators().paymentInvoice).toBeEnabled();
    await expect(this.getFooterLocators().paymentDate).toBeEnabled();
    await expect(this.getFooterLocators().paymentRemark).toBeEnabled();
    await expect(this.getFooterLocators().paymentMode).toBeEnabled();
  }

  // Verifies that the distributor autocomplete opens when the user types three characters.
  async verifyDistributorAutocompleteOpensOnThreeCharacters() {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().distributorName.click();
    await this.getFooterLocators().distributorName.fill('tes');
    await this.purchaseBillDistributor.getDistributorDetailsLocators().distributorDetailsHeader.waitFor({ state: 'visible' });
    await expect(this.purchaseBillDistributor.getDistributorDetailsLocators().distributorDetailsHeader).toBeVisible();
  }

  // Verifies that the drawer closes when the third letter is removed from the distributor name.
  async verifyDrawerClosesOnThirdLetterRemovalFromName() {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().distributorName.click();
    await this.getFooterLocators().distributorName.fill('tes');
    await this.purchaseBillDistributor.getDistributorDetailsLocators().distributorDetailsHeader.waitFor({ state: 'visible' });
    await expect(this.purchaseBillDistributor.getDistributorDetailsLocators().distributorDetailsHeader).toBeVisible();
    await this.page.keyboard.press('Backspace');
    await expect(this.purchaseBillDistributor.getDistributorDetailsLocators().distributorDetailsHeader).not.toBeVisible();
  }

  // Verifies that the user can successfully make a distributor payment.
  async verifyUserCanMakeDistributorPayment() {

    await this.page.waitForLoadState('networkidle');
    await this.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await this.addInvoice();
    const paymentMode = await this.getFooterLocators().paymentMode.getAttribute('value') ?? '';;
    const paymentDate = await this.getFooterLocators().paymentDate.getAttribute('value') ?? '';;
    const rawValue = await this.getDistributorPaymentLocators().totalValue.textContent();
    const cleanedValue = rawValue?.replace(/[₹,]/g, '') || '0.00';
    await this.getFooterLocators().paymentRemark.click();
    await this.page.keyboard.press('Control+S');
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.DISTRIBUTOR_PAYMENT_SUCCESS_MSG);
    return {
      paymentMode,
      paymentDate,
      cleanedValue
    };
  }

  // Adds a distributor to the form.
  async addDistributor(
    distributorName: string
  ) {
    //please add distributor without space eg: DistributorOne
    await this.page.waitForLoadState('load')
    await expect(this.commonFieldPage.getCommonLocators().tabName.nth(2)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await this.getFooterLocators().distributorName.click()
    await this.getFooterLocators().distributorName.fill(distributorName)
    const DistributorResponse = await this.page.waitForResponse(
      response =>
        response
          .url()
          .includes(
            `/service/protected/v0/distributor/search?query=${distributorName}`
          ) && response.status() === 200
    )
    const DistributorResponseData = await DistributorResponse.json();
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    if (DistributorResponseData.result.count > 0) {
      await this.purchaseBillDistributor.getDistributorLocators().first_added_distributor.click();
      await this.page.keyboard.press('Enter');
    }
  }

  // Verifies that the footer fields are disabled after the distributor is removed.
  async verifyFooterFieldsDisabledAfterDistributorIsRemoved() {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().distributorName.waitFor({ state: 'visible' });
    await this.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await this.getFooterLocators().startDate.waitFor({ state: 'visible' });
    await expect(this.getFooterLocators().startDate).toBeEnabled();
    await expect(this.getFooterLocators().endDate).toBeEnabled();
    await expect(this.getFooterLocators().paymentInvoice).toBeEnabled();
    await expect(this.getFooterLocators().paymentDate).toBeEnabled();
    await expect(this.getFooterLocators().paymentRemark).toBeEnabled();
    await expect(this.getFooterLocators().paymentMode).toBeEnabled();
    await this.getFooterLocators().distributorName.click();
    await this.page.keyboard.press('Backspace');
    await this.commonFieldPage.getCommonLocators().modalOKButton.click();
    await expect(this.getFooterLocators().startDate).toBeDisabled();
    await expect(this.getFooterLocators().endDate).toBeDisabled();
    await expect(this.getFooterLocators().paymentInvoice).toBeDisabled();
    await expect(this.getFooterLocators().paymentDate).toBeDisabled();
    await expect(this.getFooterLocators().paymentRemark).toBeDisabled();
    await expect(this.getFooterLocators().paymentMode).toBeDisabled();
  }

  // Verifies that the correct toast message is shown when Control + P is pressed without selecting a distributor.
  async verifyToastMessageOnCtrlPWithoutDistributorSelection() {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorPaymentLocators().columnsButton.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Control+P');
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(errorMessageList().getDistributorErrorMessage);
  }

  // Verifies that the correct toast message is shown when Control + S is pressed without selecting a distributor.
  async verifyToastMessageOnCtrlSWithoutDistributorSelection() {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorPaymentLocators().columnsButton.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Control+S');
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(errorMessageList().getDistributorErrorMessage);
  }

  // Verifies that the Bill Summary drawer opens when the user presses Alt + F.
  async verifyBillSummaryDrawerOpensOnAltFPress() {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorPaymentLocators().columnsButton.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Alt+F');
    await expect(this.getBillSummaryLocators().billSummaryContainer).toBeVisible();
  }

  //Verifies that the Bill Summary drawer closes when Alt + F is pressed a second time.
  async verifyBillSummaryDrawerClosesOnSecondAltFPress() {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorPaymentLocators().moreDetailsButton.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Alt+F');
    await expect(this.getBillSummaryLocators().billSummaryContainer).toBeVisible();
    await this.page.keyboard.press('Alt+F');
    await expect(this.getBillSummaryLocators().billSummaryContainer).not.toBeVisible();
  }

  // Verifies that the Bill Summary drawer opens when the user clicks on the More Details button.
  async verifyBillSummaryDrawerOpensOnMoreDetailsClick() {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorPaymentLocators().moreDetailsButton.waitFor({ state: 'visible' });
    await this.getDistributorPaymentLocators().moreDetailsButton.click();
    await expect(this.getBillSummaryLocators().billSummaryContainer).toBeVisible();
  }

  //Verifies that the Bill Summary drawer closes when the user clicks on the Less Details button.
  async verifyBillSummaryDrawerClosesOnLessDetailsClick() {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorPaymentLocators().moreDetailsButton.waitFor({ state: 'visible' });
    await this.getDistributorPaymentLocators().moreDetailsButton.click();
    await expect(this.getBillSummaryLocators().billSummaryContainer).toBeVisible();
    await this.getDistributorPaymentLocators().lessDetailsButton.click();
    await expect(this.getBillSummaryLocators().billSummaryContainer).not.toBeVisible();
  }

  // Verifies that the distributor name is displayed in the field after selecting it from the autocomplete suggestions.
  async verifyDistributorNameDisplayedAfterSelectingFromAutocomplete() {
    await this.page.waitForLoadState('networkidle');
    await this.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await this.getFooterLocators().distributorName.waitFor({ state: 'visible' });
    await expect(this.getFooterLocators().distributorName).toHaveValue(DISTRIBUTOR_NAME.DISTRIBUTOR);
  }

  // Verifies that the end date field defaults to today's date.
  async verifyEndDateDefaultsToToday(currentDate: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().endDate.waitFor({ state: 'visible' });
    await expect(this.getFooterLocators().endDate).toHaveValue(currentDate);
  }

  // Verify distributor payment by selecting payment type as UPI.
  async verifyDistributorPaymentTypeAsUPI(paymentModeIndex: number) {
    await this.page.waitForLoadState('networkidle');
    await expect(this.commonFieldPage.getCommonLocators().tabName.nth(2)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await this.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await this.addInvoice();
    await this.getFooterLocators().paymentMode.click();
    this.commonFieldPage.getCommonLocators().dropdownOptions.nth(paymentModeIndex).click();
    const txnId = generateRandomTxnId();
    await this.getFooterLocators().paymentTxnId.fill(txnId);
    const paymentMode = await this.getFooterLocators().paymentMode.getAttribute('value') ?? '';;
    const paymentDate = await this.getFooterLocators().paymentDate.getAttribute('value') ?? '';;
    const rawValue = await this.getDistributorPaymentLocators().totalValue.textContent();
    const cleanedValue = rawValue?.replace(/[₹,]/g, '') || '0.00';
    await this.getFooterLocators().paymentRemark.click();
    await this.page.keyboard.press('Control+S');
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.DISTRIBUTOR_PAYMENT_SUCCESS_MSG);
    return {
      paymentMode,
      paymentDate,
      cleanedValue
    };
  }

  // Verify distributor payment by selecting payment type as Cheque.
  async verifyDistributorPaymentTypeAsCheque(bankName: string) {
    await this.page.waitForLoadState('networkidle');
    await expect(this.commonFieldPage.getCommonLocators().tabName.nth(2)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await this.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await this.addInvoice();
    await this.getFooterLocators().paymentMode.click();
    this.commonFieldPage.getCommonLocators().dropdownOptions.nth(2).click();
    const chequeNumber = generateSixDigitChequeNumber();
    await this.getFooterLocators().paymentTxnId.fill(chequeNumber)
    const payeeName = this.fakerData.payeeName
    await this.getFooterLocators().payeeName.pressSequentially(payeeName, { delay: 100 });
    await this.getFooterLocators().bankName.click();
    await this.getFooterLocators().bankName.fill(bankName);
    await this.getFooterLocators().bankName.press('Enter');
    await this.getFooterLocators().bankName.click();
    await this.commonFieldPage.getCommonLocators().dropdownOptions.nth(0).waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    const chequeDate = getCurrentDate();
    await this.getFooterLocators().chequeDate.click();
    await this.getFooterLocators().chequeDate.fill(chequeDate);
    const paymentMode = await this.getFooterLocators().paymentMode.getAttribute('value') ?? '';;
    const paymentDate = await this.getFooterLocators().paymentDate.getAttribute('value') ?? '';;
    const rawValue = await this.getDistributorPaymentLocators().totalValue.textContent();
    const cleanedValue = rawValue?.replace(/[₹,]/g, '') || '0.00';
    await this.getFooterLocators().paymentRemark.click();
    await this.page.keyboard.press('Control+S');
    const modal = this.page.locator('#common-modal');
    try {
      await modal.waitFor({ state: 'visible', timeout: 3000 });
      await this.commonFieldPage.getCommonLocators().modalOKButton.click();
    } catch (error) {
    }
    await expect(this.purchaseBill.getToastMessageLocators().success_toast_message).toHaveText(constantData.DISTRIBUTOR_PAYMENT_SUCCESS_MSG);
    return {
      paymentMode,
      paymentDate,
      cleanedValue,
      chequeNumber
    };
  }

  // Verify distributor payment by selecting payment type as NEFT.
  async verifyDistributorPaymentTypeAsNEFT(bankName: string, paymentModeIndex: number) {
    await this.page.waitForLoadState('networkidle');
    await expect(this.commonFieldPage.getCommonLocators().tabName.nth(2)).toHaveText(MODULE_NAME.DISTRIBUTOR_PAYMENT);
    await this.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await this.addInvoice();
    await this.getFooterLocators().paymentMode.click();
    await this.commonFieldPage.getCommonLocators().dropdownOptions.nth(paymentModeIndex).click();
    const txnId = generateRandomTxnId();
    await this.getFooterLocators().paymentTxnId.fill(txnId);
    const accountNumber = generateTenDigitAccountNumber();
    await this.getFooterLocators().accountNumber.pressSequentially(accountNumber, { delay: 100 });
    const ifscCode = generateRandomIFSCCode();
    await this.getFooterLocators().ifscCode.pressSequentially(ifscCode, { delay: 100 });
    await this.getFooterLocators().bankName.click();
    await this.getFooterLocators().bankName.fill(bankName);
    await this.getFooterLocators().bankName.press('Enter');
    await this.getFooterLocators().bankName.click();
    await this.commonFieldPage.getCommonLocators().dropdownOptions.nth(0).waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    const paymentMode = await this.getFooterLocators().paymentMode.getAttribute('value') ?? '';;
    const paymentDate = await this.getFooterLocators().paymentDate.getAttribute('value') ?? '';;
    const rawValue = await this.getDistributorPaymentLocators().totalValue.textContent();
    const cleanedValue = rawValue?.replace(/[₹,]/g, '') || '0.00';
    await this.getFooterLocators().paymentRemark.click();
    await this.page.keyboard.press('Control+S');
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.DISTRIBUTOR_PAYMENT_SUCCESS_MSG);
    return {
      paymentMode,
      paymentDate,
      cleanedValue,
    };
  }

  //Verifies that the invoice drawer opens when the user clicks on the invoice field.
  async verifyInvoiceDrawerOpensOnInvoiceFieldClick() {
    await this.page.waitForLoadState('networkidle');
    await this.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await this.getFooterLocators().paymentInvoice.click();
    await expect(this.getInvoiceDrawerLocators().insertSelectedButton).toBeVisible();
    await this.getInvoiceDrawerLocators().insertSelectedButton.click();
  }

  // Verifies that the invoice drawer closes when the Escape key is pressed.
  async verifyInvoiceDrawerClosesOnEscapeKeyPress() {
    await this.page.waitForLoadState('networkidle');
    await this.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await this.getFooterLocators().paymentInvoice.click();
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await expect(this.getInvoiceDrawerLocators().insertSelectedButton).toBeVisible();
    await this.page.keyboard.press('Escape');
    await expect(this.getInvoiceDrawerLocators().insertSelectedButton).not.toBeVisible();
  }

  // Verifies that the distributor drawer closes when the Escape key is pressed.
  async verifyDistributorDrawerClosesOnEscapeKeyPress() {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().distributorName.click()
    await this.getFooterLocators().distributorName.fill(DISTRIBUTOR_NAME.DISTRIBUTOR)
    await this.page.waitForResponse(response => response.url().includes
      (`/service/protected/v0/distributor/search?query=${DISTRIBUTOR_NAME.DISTRIBUTOR}`) && response.status() === 200)
    await expect(this.purchaseBillDistributor.getPaymentDetailsLocators().paymentDetailsHeader).toBeVisible();
    await this.page.keyboard.press('Escape');
    await expect(this.purchaseBillDistributor.getPaymentDetailsLocators().paymentDetailsHeader).not.toBeVisible();
  }

  // Verifies that a confirmation popup appears when the distributor is removed from the field.
  async verifyConfirmationPopupAppearsOnDistributorRemoval() {
    await this.page.waitForLoadState('networkidle');
    await this.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await this.getFooterLocators().distributorName.click();
    await this.page.keyboard.press('Backspace');
    await expect(this.commonFieldPage.getCommonLocators().modalOKButton).toBeVisible();
    await expect(this.commonFieldPage.getCommonLocators().modal_header).toHaveText(constantData.REMOVE_DISTRIBUTOR_MODAL_HEADER_TEXT);
  }

  //Verifies that the distributor field is cleared after confirming the distributor change.
  async verifyDistributorFieldClearedAfterConfirmation() {
    await this.page.waitForLoadState('networkidle');
    await this.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await this.getFooterLocators().distributorName.click();
    await this.page.keyboard.press('Backspace');
    await expect(this.commonFieldPage.getCommonLocators().modalOKButton).toBeVisible();
    await expect(this.commonFieldPage.getCommonLocators().modal_header).toHaveText(constantData.REMOVE_DISTRIBUTOR_MODAL_HEADER_TEXT);
    await this.commonFieldPage.getCommonLocators().modalOKButton.click();
    const distributorName = await this.getFooterLocators().distributorName.getAttribute('value');
    expect(distributorName).toBe('');
  }

  // Verifies that the distributor field remains unchanged when the distributor change confirmation is cancelled.
  async verifyDistributorFieldUnchangedOnCancelConfirmation() {
    await this.page.waitForLoadState('networkidle');
    await this.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await this.getFooterLocators().distributorName.click();
    await this.page.keyboard.press('Backspace');
    await expect(this.commonFieldPage.getCommonLocators().modalOKButton).toBeVisible();
    await expect(this.commonFieldPage.getCommonLocators().modal_header).toHaveText(constantData.REMOVE_DISTRIBUTOR_MODAL_HEADER_TEXT);
    await this.commonFieldPage.getCommonLocators().cancelButton.click();
    const distributorName = await this.getFooterLocators().distributorName.getAttribute('value');
    expect(distributorName).toBe('');
  }

  // Verifies that the payment date field defaults to today's date.
  async verifyPaymentDateDefaultsToToday(currentDate: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().paymentDate.waitFor({ state: 'visible' });
    await expect(this.getFooterLocators().paymentDate).toHaveValue(currentDate);
  }

  // Verifies that the payment is successfully processed when the user clicks the Save Bill button.
  async verifyPaymentSuccessOnSaveBillClick() {
    await this.page.waitForLoadState('networkidle');
    await this.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await this.getFooterLocators().paymentInvoice.click();
    await this.getInvoiceDrawerLocators().checkboxList.nth(0).waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(1).click();
    await this.page.keyboard.press('Enter');
    await this.getFooterLocators().paymentRemark.click();
    await this.getFooterLocators().saveButton.click();
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.DISTRIBUTOR_PAYMENT_SUCCESS_MSG);
  }

  // Verifies that the payment is successfully processed when the user clicks the Print and Save button.
  async verifyPaymentSuccessOnPrintAndSaveClick() {
    await this.page.waitForLoadState('networkidle');
    await this.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await this.addInvoice();
    await this.getFooterLocators().paymentRemark.click();
    await this.getFooterLocators().printAndSaveButton.click();
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.DISTRIBUTOR_PAYMENT_SUCCESS_MSG);
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.PRINT_SUCCESS_TOAST_MSG);
  }

  // Verifies that the payment is successfully processed when the user presses the Control + P keyboard shortcut.
  async verifyPaymentSuccessOnControlPShortcut() {
    await this.page.waitForLoadState('networkidle');
    await this.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await this.addInvoice();
    await this.getFooterLocators().paymentRemark.click();
    await this.page.keyboard.press('Control+P');
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.DISTRIBUTOR_PAYMENT_SUCCESS_MSG);
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.PRINT_SUCCESS_TOAST_MSG);
  }

  async verifyDistributorDetailsFieldsForExistingDistributor(distributorName: string, options: string[]) {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().distributorName.click();
    await this.getFooterLocators().distributorName.fill(distributorName);
    await this.getDistributorDetailsLocators().distributorDetailsHeader.waitFor({ state: 'visible' });
    expect(this.getDistributorDetailsLocators().distributorDetailsHeader).toBeVisible();
    expect(this.getDistributorDetailsLocators().distributorDetailsHeader).toHaveText(constantData.DISTRIBUTOR_DETAILS_HEADER);
    const distributorDetailsLabels = this.getDistributorDetailsLocators().distributorDetailsFields;
    const distributorDetailsLabelsCount = await distributorDetailsLabels.count();
    for (let i = 0; i < distributorDetailsLabelsCount; i++) {
      await expect(this.getDistributorDetailsLocators().distributorDetailsFields.nth(i)).toBeVisible();
      const labelText = await distributorDetailsLabels.nth(i).textContent();
      expect(labelText).toBe(options[i])
    }
  }

  async verifyBillOutstandingFieldsForExistingDistributor(distributorName: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().distributorName.click();
    await this.getFooterLocators().distributorName.fill(distributorName);
    await this.getBillOutstandingLocators().billOutstandingHeader.waitFor({ state: 'visible' });
    await expect(this.getBillOutstandingLocators().billOutstandingHeader).toBeVisible();
    await expect(this.getBillOutstandingLocators().billOutstandingHeader).toHaveText(constantData.BILL_OUTSTANDING_HEADER);
    await expect(this.getBillOutstandingLocators().invoiceColumn).toBeVisible();
    await expect(this.getBillOutstandingLocators().dueDaysColumn).toBeVisible();
    await expect(this.getBillOutstandingLocators().amountColumn.first()).toBeVisible();
    await expect(this.getBillOutstandingLocators().invoiceColumn).toHaveText(testUtils.billOutstandingColumns[0]);
    await expect(this.getBillOutstandingLocators().dueDaysColumn).toHaveText(testUtils.billOutstandingColumns[1]);
    await expect(this.getBillOutstandingLocators().amountColumn.first()).toHaveText(testUtils.billOutstandingColumns[2]);
  }

  async verifyPaymentDetailsFieldsForExistingDistributor(distributorName: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().distributorName.click();
    await this.getFooterLocators().distributorName.fill(distributorName);
    await this.getPaymentDetailsLocators().paymentDetailsHeader.waitFor({ state: 'visible' });
    await expect(this.getPaymentDetailsLocators().paymentDetailsHeader).toBeVisible();
    await expect(this.getPaymentDetailsLocators().paymentDetailsHeader).toHaveText(constantData.PAYMENT_DETAILS_HEADER);
    await expect(this.getPaymentDetailsLocators().typeColumn).toBeVisible();
    await expect(this.getPaymentDetailsLocators().dateColumn).toBeVisible();
    await expect(this.getPaymentDetailsLocators().transactionNoColumn.first()).toBeVisible();
    await expect(this.getBillOutstandingLocators().amountColumn.last()).toBeVisible();
    await expect(this.getPaymentDetailsLocators().typeColumn).toHaveText(testUtils.paymentDetailsColumns[0]);
    await expect(this.getPaymentDetailsLocators().dateColumn).toHaveText(testUtils.paymentDetailsColumns[1]);
    await expect(this.getPaymentDetailsLocators().transactionNoColumn).toHaveText(testUtils.paymentDetailsColumns[2]);
    await expect(this.getBillOutstandingLocators().amountColumn.last()).toHaveText(testUtils.paymentDetailsColumns[3]);
  }

  async verifyCreditNoteFieldsForExistingDistributor(distributorName: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().distributorName.click();
    await this.getFooterLocators().distributorName.fill(distributorName);
    await this.getCreditNoteLocators().creditNoteHeader.waitFor({ state: 'visible' });
    await expect(this.getCreditNoteLocators().creditNoteHeader).toBeVisible();
    await expect(this.getCreditNoteLocators().creditNoteHeader).toHaveText(constantData.CREDIT_NOTE_HEADER);
    await expect(this.getCreditNoteLocators().creditNoteNoColumn).toBeVisible();
    await expect(this.getBillOutstandingLocators().amountColumn.nth(1)).toBeVisible();
    await expect(this.getCreditNoteLocators().creditNoteNoColumn).toHaveText(testUtils.creditNoteColumns[0]);
    await expect(this.getBillOutstandingLocators().amountColumn.nth(1)).toHaveText(testUtils.creditNoteColumns[1]);
  }

  async verifyPaymentDetailsOnNewDistributorDrawer(distributorName: string,
    paymentType: string,
    paymentDate: string,
    paymentamount: string,) {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().distributorName.click();
    await this.getFooterLocators().distributorName.fill(distributorName);
    const paymentTypeValue = await this.getPaymentDetailsLocators().paymentTypeRows.nth(0).textContent();
    const paymentDateValue = await this.getPaymentDetailsLocators().dateRows.nth(0).textContent();
    await this.getPaymentDetailsLocators().chequeNumberRows.nth(0).textContent();
    const paymentAmountValue = await this.getPaymentDetailsLocators().totalPaidRows.nth(0).textContent();
    expect(paymentTypeValue).toBe(paymentType);
    expect(paymentDateValue).toBe(paymentDate);
    expect(paymentAmountValue).toBe(paymentamount);

  }

  async verifyBillOutstandingOnNewDistributorDrawer(distributorName: string,
    invoiceNo: string, pendingAmount: string,) {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().distributorName.click();
    await this.getFooterLocators().distributorName.fill(distributorName);
    const invoiceNumber = await this.getBillOutstandingLocators().invoiceRows.nth(0).textContent();
    const dueDaysText = await this.getBillOutstandingLocators().dueDaysRows.nth(0).textContent();
    const pendingAmountValue = await this.getBillOutstandingLocators().amountRows.nth(0).textContent();
    expect(invoiceNumber).toBe(invoiceNo);
    expect(dueDaysText).toBe(constantData.DUE_DAYS_TEXT);
    expect(pendingAmountValue).toBe(pendingAmount);

  }

  async verifyLastPaymentDateOnNewDistributorDrawer(distributorName: string,
    paymentDate: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().distributorName.click();
    await this.getFooterLocators().distributorName.fill(distributorName);
    const lastPaymentDate = await this.getDistributorDetailsLocators().distributorDetailsValues.nth(5).textContent();
    expect(lastPaymentDate).toBe(paymentDate);
  }

  async verifyLastInvoiceAmountOnNewDistributorDrawer(distributorName: string,
    invoiceAmount: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().distributorName.click();
    await this.getFooterLocators().distributorName.fill(distributorName);
    const lastInvoiceAmount = await this.getDistributorDetailsLocators().distributorDetailsValues.nth(6).textContent();
    expect(lastInvoiceAmount).toBe(invoiceAmount);
  }

  async verifyLastPaymentAmountOnNewDistributorDrawer(distributorName: string,
    invoiceAmount: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().distributorName.click();
    await this.getFooterLocators().distributorName.fill(distributorName);
    const lastInvoiceAmount = await this.getDistributorDetailsLocators().distributorDetailsValues.nth(4).textContent();
    const cleanedValue = lastInvoiceAmount?.replace(/[₹,]/g, '') || '0.00';
    expect(cleanedValue).toBe(invoiceAmount);
  }

  async setCreditPeriodForNewDistributor(distributorName: string, creditPeriod: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().distributorName.click();
    await this.getFooterLocators().distributorName.fill(distributorName);
    await this.page.keyboard.press('Enter');
    //await this.page.waitForTimeout(1000);
    await this.page.keyboard.press('Alt+3');
    await this.purchaseBillDistributor.getAccountLocators().creditPeriod.waitFor({ state: 'visible' });
    await this.purchaseBillDistributor.getAccountLocators().creditPeriod.fill(creditPeriod);
    await expect(this.purchaseBillDistributor.getAccountLocators().creditPeriod).toHaveValue(creditPeriod);
    await this.page.keyboard.press('Control+s');
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'visible' });
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'hidden' });
    await this.getFooterLocators().distributorName.click();
    await this.page.keyboard.press('Backspace');
    await this.purchaseBill.getSearchAndAddMedicineLocator().search_field(0).click();
  }

  async verifyDistributorPendingAndAverageInvoiceDetailsOnDrawer(
    distributorName: string,
    pendingAmount: string,
    averageInvoice: string,
    pendingInvoice: string
  ) {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().distributorName.click();
    await this.getFooterLocators().distributorName.fill(distributorName);
    await this.page.waitForResponse((resp) =>
      resp.url().includes('/service/protected/v0/ims/return/get/distributor/id') && resp.status() === 200
    );
    await this.getDistributorDetailsLocators().distributorDetailsValues.nth(0).waitFor({ state: 'visible' });

    const totalPendingValue = await this.getDistributorDetailsLocators().distributorDetailsValues.nth(0).textContent();
    const totalPendingInvoice = await this.getDistributorDetailsLocators().distributorDetailsValues.nth(1).textContent();
    const averageInvoiceValue = await this.getDistributorDetailsLocators().distributorDetailsValues.nth(3).textContent();
    expect(cleanValue(totalPendingValue!)).toBe(cleanValue(pendingAmount));
    expect(cleanValue(averageInvoiceValue!)).toBe(cleanValue(averageInvoice));
    expect(cleanValue(totalPendingInvoice!)).toBe(cleanValue(pendingInvoice));
  }

  async verifyCheckNumberOnNewDistributorDrawer(distributorName: string,
    paymentType: string,
    paymentDate: string,
    paymentamount: string,
    chequeNumber: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().distributorName.click();
    await this.getFooterLocators().distributorName.fill(distributorName);
    const paymentTypeValue = await this.getPaymentDetailsLocators().paymentTypeRows.nth(0).textContent();
    const paymentDateValue = await this.getPaymentDetailsLocators().dateRows.nth(0).textContent();
    const checkNumber = await this.getPaymentDetailsLocators().chequeNumberRows.nth(0).textContent();
    const paymentAmountValue = await this.getPaymentDetailsLocators().totalPaidRows.nth(0).textContent();
    expect(paymentTypeValue).toBe(paymentType);
    expect(paymentDateValue).toBe(paymentDate);
    expect(paymentAmountValue).toBe(paymentamount);
    expect(checkNumber).toBe(chequeNumber);

  }

  async verifyCreditPeriodOnNewDistributorDrawer(distributorName: string,
    creditPeriod: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().distributorName.click();
    await this.getFooterLocators().distributorName.fill(distributorName);
    const creditPeriodValue = await this.getDistributorDetailsLocators().distributorDetailsValues.nth(2).textContent();
    const integerPart = creditPeriodValue!.split('.')[0];
    expect(integerPart).toBe(creditPeriod);
  }

  async verifyCreditNoteDetailsOnNewDistributorDrawer(distributorName: string,
    cnNo: string,
    amount: string,) {
    await this.page.waitForLoadState('networkidle');
    await this.getFooterLocators().distributorName.click();
    await this.getFooterLocators().distributorName.fill(distributorName);
    const invoiceValue = await this.purchaseBillDistributor.getCreditNoteLocators().invoiceRows.nth(1).textContent();
    const pendingAmount = await this.purchaseBillDistributor.getCreditNoteLocators().amountRows.nth(1).textContent();
    expect(invoiceValue).toBe(cnNo);
    expect(cleanValue(pendingAmount!)).toBe(amount.toString());
  }

  async verifyInvoiceCheckedOnCtrlArrowUp(distributorName: string) {
    await this.page.waitForLoadState('networkidle');
    await this.addDistributor(distributorName);
    await this.getFooterLocators().paymentInvoice.click();
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(1).waitFor({ state: 'visible' });
    await this.page.keyboard.press('Control+ArrowUp');
    expect(this.getInvoiceDrawerLocators().checkboxList.nth(1).isChecked());
  }

  async verifyInvoiceUncheckedOnAltD(distributorName: string) {
    await this.page.waitForLoadState('networkidle');
    await this.addDistributor(distributorName);
    await this.getFooterLocators().paymentInvoice.click();
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(1).waitFor({ state: 'visible' });
    await this.page.keyboard.press('Control+ArrowUp');
    expect(this.getInvoiceDrawerLocators().checkboxList.nth(1)).toBeChecked();
    await this.page.keyboard.press('Alt+d');
    expect(this.getInvoiceDrawerLocators().checkboxList.nth(1)).not.toBeChecked();
  }

  async verifyInvoiceCheckedOnControlEnter(distributorName: string) {
    await this.page.waitForLoadState('networkidle');
    await this.addDistributor(distributorName);
    await this.getFooterLocators().paymentInvoice.click();
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(1).waitFor({ state: 'visible' });
    await this.page.keyboard.press('Control+Enter');
    // Get all checkboxes
    const checkboxList = this.getInvoiceDrawerLocators().checkboxList;
    const count = await checkboxList.count();
    for (let i = 1; i < count; i++) {
      const checkbox = checkboxList.nth(i);
      await expect(checkbox).toBeChecked();
    }
  }

  async verifyInvoiceDrawerClosesOnCrossIconClick() {
    await this.page.waitForLoadState('networkidle');
    await this.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await this.getFooterLocators().paymentInvoice.click();
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await expect(this.getInvoiceDrawerLocators().insertSelectedButton).toBeVisible();
    this.commonFieldPage.getCommonLocators().autocompleteCloseIcon.click();
    await expect(this.getInvoiceDrawerLocators().insertSelectedButton).not.toBeVisible();
  }

  async addInvoice() {
    await this.getFooterLocators().paymentInvoice.waitFor({state:'visible'});
    const responsePromise = this.page.waitForResponse(
          response =>
            response.url().includes('/service/protected/v0/inventory/get/pending?distributorId') &&
            response.status() === 200 &&
            response.request().method() === 'GET'
        )
    await this.getFooterLocators().paymentInvoice.click();
    await responsePromise
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(0).waitFor({ state: 'visible' });
    const invoice = await this.getInvoiceDrawerLocators().invoiceRows.nth(0).textContent();
    await this.getInvoiceDrawerLocators().checkboxList.nth(1).click();
    this.page.keyboard.press('Enter');
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'hidden' });
    return invoice;
  }

  async verifyAllColumns(options: string[]) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorPaymentLocators().columnsButton.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Alt+O');
    await expect(this.commonFieldPage.getCommonLocators().selectAllModal).toBeVisible();
    const columnHeaders = this.getDistributorPaymentLocators().allColumnslist;
    const columnHeadersCount = await columnHeaders.count();
    expect(columnHeadersCount).toBeGreaterThan(0);
    for (let i = 0; i < columnHeadersCount; i++) {
      const columnHeader = await columnHeaders.nth(i).textContent();
      expect(columnHeader).toBe(options[i]);
    }
  }

  async verifyAllColumnsAreDisabled() {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorPaymentLocators().columnsButton.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Alt+O');
    await expect(this.commonFieldPage.getCommonLocators().selectAllModal).toBeVisible();
    const columnCheckboxes = this.getDistributorPaymentLocators().allColumnslist;
    const count = await columnCheckboxes.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const checkbox = columnCheckboxes.nth(i);
      await expect(checkbox).toBeDisabled();
    }
  }

  async verifyColumnsValueOnDistributorPayment(
    distributorName: string,
    invoiceValue: string,
    date: string,
    amount: number,
    pending: number,
    remarks: string,
  ) {

    await this.addDistributor(distributorName);
    await this.getFooterLocators().paymentInvoice.click();
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(0).waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(1).click();
    this.page.keyboard.press('Enter');
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'hidden' });
    expect(this.getInvoiceDrawerLocators().invoiceRows.nth(0)).toHaveText(invoiceValue);
    expect(this.getInvoiceDrawerLocators().dateRows.nth(0)).toHaveText(date);
    const amountText = await this.getInvoiceDrawerLocators().totalRows.textContent();
    const cleanAmount = cleanValue(amountText);
    expect(cleanAmount).toBe(amount.toString());
    const pendingText = await this.getInvoiceDrawerLocators().pendingRows.textContent();
    const pendingAmount = cleanValue(pendingText);
    expect(pendingAmount).toBe(pending.toString());
    expect(this.getInvoiceDrawerLocators().remarkRows.nth(0)).toHaveText(remarks);
    this.page.keyboard.press('Tab');

    const paymentAmountText = await this.getDistributorPaymentLocators().paymentRow.nth(0).textContent();
    const paymentAmount = cleanValue(paymentAmountText);

    expect(paymentAmount).toBe(amount.toString());
    expect(this.getDistributorPaymentLocators().discountRow.nth(0)).toHaveText('0');
    expect(this.getDistributorPaymentLocators().fineRow.nth(0)).toHaveText('0');

    const totalPaymentAmountText = await this.getDistributorPaymentLocators().totalPayableRow.nth(0).textContent();
    const totalPaymentAmount = cleanValue(totalPaymentAmountText);
    expect(totalPaymentAmount).toBe(amount.toString());
  }

  async verifyFullPaymentCheckboxIsChecked(
    distributorName: string,
  ) {

    await this.addDistributor(distributorName);
    await this.getFooterLocators().paymentInvoice.click();
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(0).waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(1).click();
    this.page.keyboard.press('Enter');
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'hidden' });
    expect(this.getDistributorPaymentLocators().fullPaymentCheckbox.nth(0)).toBeChecked();
  }

  async verifyUserMakePartialPayment(
    distributorName: string,
  ) {

    await this.addDistributor(distributorName);
    await this.getFooterLocators().paymentInvoice.click();
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(0).waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(1).click();
    this.page.keyboard.press('Enter');
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'hidden' });
    await this.getDistributorPaymentLocators().fullPaymentCheckbox.nth(0).click();
    expect(this.getDistributorPaymentLocators().fullPaymentCheckbox.nth(0)).not.toBeChecked();
    this.page.keyboard.press('Control+S');

    this.commonFieldPage.getCommonLocators().toastMsg.waitFor({ state: 'visible' });
    expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.DISTRIBUTOR_PAYMENT_SUCCESS_MSG);
  }

  async verifyFocusOnPaymentColumnOnAltA(
    distributorName: string,
  ) {

    await this.addDistributor(distributorName);
    await this.getFooterLocators().paymentInvoice.click();
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(0).waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(1).click();
    this.page.keyboard.press('Enter');
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'hidden' });
    this.page.keyboard.press('Tab');
    this.page.keyboard.press('Alt+A');
    expect(this.getDistributorPaymentLocators().paymentRow.nth(0)).toBeFocused();
  }

  async verifyFocusOnPaymentColumnOnFullPayment(
    distributorName: string,
  ) {

    await this.addDistributor(distributorName);
    await this.getFooterLocators().paymentInvoice.click();
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(0).waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(1).click();
    this.page.keyboard.press('Enter');
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'hidden' });
    this.page.keyboard.press('Tab');
    this.getDistributorPaymentLocators().fullPaymentButton.last().click();
    expect(this.getDistributorPaymentLocators().paymentRow.nth(0)).toBeFocused();
  }

  async verifypurchaseInfoDrawerOpenOnControlI(
    distributorName: string,
  ) {

    await this.addDistributor(distributorName);
    await this.getFooterLocators().paymentInvoice.click();
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(0).waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(1).click();
    this.page.keyboard.press('Enter');
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'hidden' });
    this.page.keyboard.press('Control+i');
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await this.getPurchaseInfoLocators().distributorText.first().waitFor({ state: 'visible' });
    expect(this.getPurchaseInfoLocators().distributorText.first()).toBeVisible();
  }

  async verifypurchaseInfoDrawerOpenOnInfoButtonClick(
    distributorName: string,
  ) {

    await this.addDistributor(distributorName);
    await this.getFooterLocators().paymentInvoice.click();
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(0).waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(1).click();
    this.page.keyboard.press('Enter');
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'hidden' });
    this.getDistributorPaymentLocators().infoButton.last().click();
    expect(this.getPurchaseInfoLocators().distributorText.first()).toBeVisible();
  }


  async verifyInvoiceIsDeletedOnDel(
    distributorName: string,
  ) {

    await this.addDistributor(distributorName);
    await this.addInvoice();
    this.page.keyboard.press('Delete');
    expect(this.getInvoiceDrawerLocators().invoiceRows.first()).not.toBeVisible();
  }

  async verifyInvoiceIsDeletedOnDeleteClick(
    distributorName: string,
  ) {
    await this.addDistributor(distributorName);
    await this.addInvoice();
    await this.getDistributorPaymentLocators().deleteButton.last().click();
    expect(this.getInvoiceDrawerLocators().invoiceRows.first()).not.toBeVisible();
  }

  async verifyPaymentWithDiscountAndFine(
    distributorName: string,
    discount: number,
    fine: number
  ) {
    await this.addDistributor(distributorName);
    await this.addInvoice();
    await this.getDistributorPaymentLocators().discountRow.first().click();
    await this.getDistributorPaymentLocators().discountRow.nth(0).locator('input').fill(String(discount));
    this.page.keyboard.press('Tab');
    await this.getDistributorPaymentLocators().fineRow.locator('input').nth(0).fill(String(fine));
    this.page.keyboard.press('Tab');
    this.page.keyboard.press('Control+S');
    expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.DISTRIBUTOR_PAYMENT_SUCCESS_MSG);
  }

  async verifyBillSummaryOnDistributorPayment(
    distributorName: string,
    discount: number,
    fine: number,

  ) {
    await this.addDistributor(distributorName);
    await this.addInvoice();
    await this.getDistributorPaymentLocators().discountRow.first().click();
    await this.getDistributorPaymentLocators().discountRow.nth(0).locator('input').fill(String(discount));
    this.page.keyboard.press('Tab');
    await this.getDistributorPaymentLocators().fineRow.locator('input').nth(0).fill(String(fine));
    this.page.keyboard.press('Tab');
    this.page.keyboard.press('Alt+F');
    this.getBillSummaryLocators().billSummaryContainer.waitFor({ state: 'visible' });

    expect(this.getBillSummaryLocators().billSummaryKeysAndValues.nth(1)).toHaveText('1');
    const discountText = await this.getBillSummaryLocators().billSummaryKeysAndValues.nth(3).textContent();
    const cleanDiscount = cleanValue(discountText);
    expect(cleanDiscount).toBe(discount.toString());
    const fineText = await this.getBillSummaryLocators().billSummaryKeysAndValues.nth(3).textContent();
    const cleanFine = cleanValue(fineText);
    expect(cleanFine).toBe(fine.toString());
  }

  async verifyTotalAmountAfterDiscount(
    distributorName: string,
    discount: number,
    total: number
  ) {
    await this.addDistributor(distributorName);
    await this.addInvoice();
    await this.getDistributorPaymentLocators().discountRow.first().click();
    await this.getDistributorPaymentLocators().discountRow.nth(0).locator('input').fill(String(discount));
    this.page.keyboard.press('Tab');
    this.page.keyboard.press('Alt+F');
    this.getBillSummaryLocators().billSummaryContainer.waitFor({ state: 'visible' });
    await this.getDistributorPaymentLocators().totalValue.waitFor({ state: 'visible' });
    const totalText = await this.getDistributorPaymentLocators().totalValue.textContent();
    const cleanTotal = cleanValue(totalText);
    expect(cleanTotal).toBe(total.toString());
  }

  async verifyTotalAmountAfterFine(
    distributorName: string,
    fine: number,
    total: number
  ) {
    await this.addDistributor(distributorName);
    await this.addInvoice();
    await this.getDistributorPaymentLocators().fineRow.first().click();
    await this.getDistributorPaymentLocators().fineRow.locator('input').nth(0).fill(String(fine));
    this.page.keyboard.press('Tab');
    this.page.keyboard.press('Alt+F');
    this.getBillSummaryLocators().billSummaryContainer.waitFor({ state: 'visible' });
    await this.getDistributorPaymentLocators().totalValue.waitFor({ state: 'visible' });
    const totalText = await this.getDistributorPaymentLocators().totalValue.textContent();
    const cleanTotal = cleanValue(totalText);
    expect(cleanTotal).toBe(total.toString());
  }

  async verifyTotalAmountAfterDiscountAndFine(
    distributorName: string,
    discount: number,
    fine: number,
    total: number

  ) {
    await this.addDistributor(distributorName);
    await this.addInvoice();
    await this.getDistributorPaymentLocators().discountRow.first().click();
    await this.getDistributorPaymentLocators().discountRow.nth(0).locator('input').fill(String(discount));
    this.page.keyboard.press('Tab');
    await this.getDistributorPaymentLocators().fineRow.locator('input').nth(0).fill(String(fine));
    this.page.keyboard.press('Tab');
    this.page.keyboard.press('Alt+F');
    this.getBillSummaryLocators().billSummaryContainer.waitFor({ state: 'visible' });
    await this.getDistributorPaymentLocators().totalValue.waitFor({ state: 'visible' });
    const totalAmount = await this.getDistributorPaymentLocators().totalValue.textContent();
    const cleanTotal = cleanValue(totalAmount);
    expect(cleanTotal).toBe(total.toString());
  }

  async verifyTotalPayableEqualsBillSummaryTotal(
    distributorName: string,
    discount: number,
    fine: number,
    total: number

  ) {
    await this.addDistributor(distributorName);
    await this.addInvoice();
    await this.getDistributorPaymentLocators().discountRow.first().click();
    await this.getDistributorPaymentLocators().discountRow.nth(0).locator('input').fill(String(discount));
    this.page.keyboard.press('Tab');
    await this.getDistributorPaymentLocators().fineRow.locator('input').nth(0).fill(String(fine));
    this.page.keyboard.press('Tab');
    await this.getDistributorPaymentLocators().totalPayableRow.nth(0).click();
    const payableAmount = await this.getDistributorPaymentLocators().totalPayableRow.nth(0).textContent();
    const cleanPayable = cleanValue(payableAmount);
    console.log('Payable Amount:', cleanPayable);
    this.page.keyboard.press('Alt+F');
    this.getBillSummaryLocators().billSummaryContainer.waitFor({ state: 'visible' });
    await this.getDistributorPaymentLocators().totalValue.waitFor({ state: 'visible' });
    const totalAmount = await this.getDistributorPaymentLocators().totalValue.textContent();
    const cleanTotal = cleanValue(totalAmount);
    expect(cleanTotal).toBe(cleanPayable);
  }

  async verifyUserCanMakePartialPayment(
    distributorName: string,
    amount: number
  ) {

    await this.addDistributor(distributorName);
    await this.getFooterLocators().paymentInvoice.click();
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(0).waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(1).click();
    this.page.keyboard.press('Enter');
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'hidden' });
    const paymentAmountText = await this.getDistributorPaymentLocators().totalPayableRow.nth(0).textContent();
    const paymentAmount = parseFloat(paymentAmountText?.replace(/[₹,]/g, '') || '0');
    const finalPaymentAmount = paymentAmount - amount;
    await this.page.keyboard.press('Backspace');
    await this.getDistributorPaymentLocators().paymentRow.nth(0).click();
    await this.getDistributorPaymentLocators().paymentRow.locator('input').nth(0).fill(String(finalPaymentAmount));
    await this.page.keyboard.press('Tab');
  }

  async verifyFullPaymentCheckboxIsUncheckedOnPartialPayment(
    distributorName: string,
    amount: number
  ) {

    await this.addDistributor(distributorName);
    await this.addInvoice();
    expect(this.getDistributorPaymentLocators().fullPaymentCheckbox).toBeChecked();
    const paymentAmountText = await this.getDistributorPaymentLocators().totalPayableRow.nth(0).textContent();
    const paymentAmount = parseFloat(paymentAmountText?.replace(/[₹,]/g, '') || '0');
    const finalPaymentAmount = paymentAmount - amount;
    await this.page.keyboard.press('Backspace');
    await this.getDistributorPaymentLocators().paymentRow.nth(0).click();
    await this.getDistributorPaymentLocators().paymentRow.locator('input').nth(0).fill(String(finalPaymentAmount));
    await this.page.keyboard.press('Tab');
    expect(this.getDistributorPaymentLocators().fullPaymentCheckbox).not.toBeChecked();
  }

  async verifyFullPaymentAutofillOnCheckboxClick(
    distributorName: string,
    amount: number
  ) {

    await this.addDistributor(distributorName);
    await this.addInvoice();
    expect(this.getDistributorPaymentLocators().fullPaymentCheckbox).toBeChecked();
    const paymentAmountText = await this.getDistributorPaymentLocators().totalPayableRow.nth(0).textContent();
    const paymentAmount = parseFloat(paymentAmountText?.replace(/[₹,]/g, '') || '0');
    const finalPaymentAmount = paymentAmount - amount;
    await this.page.keyboard.press('Backspace');
    await this.getDistributorPaymentLocators().paymentRow.nth(0).click();
    await this.getDistributorPaymentLocators().paymentRow.locator('input').nth(0).fill(String(finalPaymentAmount));
    await this.page.keyboard.press('Tab');
    expect(this.getDistributorPaymentLocators().fullPaymentCheckbox).not.toBeChecked();
    await this.getDistributorPaymentLocators().fullPaymentCheckbox.click();
    expect(this.getDistributorPaymentLocators().fullPaymentCheckbox).toBeChecked();
    const paymentAmountValue = await this.getDistributorPaymentLocators().totalPayableRow.nth(0).textContent();
    const finalpaymentAmount = parseFloat(paymentAmountValue?.replace(/[₹,]/g, '') || '0');
    expect(finalpaymentAmount).toEqual(paymentAmount);
  }

  async verifyInvoiceSelectionChangesColor() {
    await this.getFooterLocators().paymentInvoice.click();
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await this.getInvoiceDrawerLocators().checkboxList.nth(0).waitFor({ state: 'visible' });
    await this.page.keyboard.press('Control+ArrowDown');
    await expect(this.page.locator('//div[@row-id="0"]').nth(1)).toHaveCSS('background-color', 'rgb(89, 216, 216)');
  }

  async verifyBillSummaryClearsOnDistributorRemoval() {
    await this.addDistributor(DISTRIBUTOR_NAME.DISTRIBUTOR);
    await this.addInvoice();
    const totalValueText = await this.getDistributorPaymentLocators().totalValue.textContent();
    const totalValue = parseFloat(totalValueText?.replace(/[₹,]/g, '') || '0');
    expect(totalValue).toBeGreaterThan(0);
    await this.getFooterLocators().distributorName.click();
    await this.page.keyboard.press('Backspace');
    await this.commonFieldPage.getCommonLocators().modalOKButton.click();
    const finalTotalValueText = await this.getDistributorPaymentLocators().totalValue.textContent();
    const finalTotalValue = parseFloat(finalTotalValueText?.replace(/[₹,]/g, '') || '0');
    expect(finalTotalValue).toBe(0);
  }

}
