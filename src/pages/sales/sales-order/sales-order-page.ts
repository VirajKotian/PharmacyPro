import { expect, Page, APIRequestContext } from '@playwright/test'
import { getFormattedDate, scrollHorizontally } from '../../../utils/user-data'
import { APiEndpoints } from '../../../constants/api-endpoints'
import { fakerUtils } from '../../../utils/faker'
import { columnSelectors, footerSelectors, toastMessageSelector, salesSelectors, salesInfoSelectors, filterSelectors, modalSelectors, salesInfoPaymentSelectors, columnSearchSelectors, tabsSelectors } from './locators'
import { salesOrderColumns, salesOrderFilterPaymentModes, SalesOrderfooterValues, successMessageList } from '../../../constants/test-constant'
import { getDistributorDetails, getRandomAvailableMedicine, purchaseMedicine } from '../../../utils/medicine-api'
import { commonLocator } from '../../common/locator'

export class SalesOrderPage {
  readonly page: Page
  private fakerData = fakerUtils()

  constructor(page: Page) {
    this.page = page
  }

  getColumnLocators = () => {
    return {
      columnHeader: this.page.locator(columnSelectors.COLUMN_HEADER),
      HighlightedRow: (i) => this.page.locator(columnSelectors.HIGHLIGHTED_ROW(i - 1)).nth(1),
      rowLimit: (i) => this.page.locator(columnSelectors.ROW_LIMIT(i - 1)).nth(i),
      invoiceNo: (i) => this.page.locator(columnSelectors.INVOICE_NO).nth(i),
      invoiceDate: (i) => this.page.locator(columnSelectors.INVOICE_DATE).nth(i),
      extraDiscount: (i) => this.page.locator(columnSelectors.EXTRA_DISCOUNT).nth(i),
      orderStatus: (i) => this.page.locator(columnSelectors.ORDER_STATUS).nth(i),
      patientName: (i) => this.page.locator(columnSelectors.PATIENT_NAME).nth(i),
      doctorName: (i) => this.page.locator(columnSelectors.DOCTOR_NAME).nth(i),
      terminal: (i) => this.page.locator(columnSelectors.TERMINAL).nth(i),
      paymentMedium: (i) => this.page.locator(columnSelectors.PAYMENT_MEDIUM).nth(i),
      salesAmount: (i) => this.page.locator(columnSelectors.SALES_AMOUNT).nth(i),
      discountRs: (i) => this.page.locator(columnSelectors.DISCOUNT_RS).nth(i),
      selectAll: this.page.locator(columnSelectors.COLUMN_CHECKBOX).first(),
      orderId: (i) => this.page.locator(columnSelectors.ORDER_ID).nth(i),
      totalAmount: (i) => this.page.locator(columnSelectors.TOTAL_AMOUNT).nth(i),
      remarksField: (i) => this.page.locator(columnSelectors.REMARKS_FIELD).nth(i),
      remarksCheckbox: this.page.getByRole('checkbox', { name: columnSelectors.REMARKS_CHECKBOX }),
      createdTime: (i) => this.page.locator(columnSelectors.CREATED_TIME).nth(i)
    }
  }

  getFooterLocators = () => {
    return {
      salesInfoButton: this.page.getByTestId(footerSelectors.INFO_BUTTON),
      editButton: this.page.getByTestId(footerSelectors.EDIT_BUTTON),
      refreshButton: this.page.getByTestId(footerSelectors.REFRESH_BUTTON),
      filterButton: this.page.getByRole('button', { name: footerSelectors.FILTER_BUTTON }),
      exportAsButton: this.page.getByTestId(footerSelectors.EXPORT_AS_BUTTON),
      deleteButton: this.page.getByTestId(footerSelectors.DELETE_BUTTON),
      printButton: this.page.getByTestId(footerSelectors.PRINT_BUTTON),
      salesAmountValue: this.page.getByTestId(footerSelectors.SALES_AMOUNT_VALUE),
      itemDiscountValue: this.page.getByTestId(footerSelectors.ITEM_DISCOUNT_VALUE),
      extraDiscountValue: this.page.getByTestId(footerSelectors.EXTRA_DISCOUNT_VALUE),
      roundOffValue: this.page.getByTestId(footerSelectors.ROUND_OFF_VALUE),
      totalTaxValue: this.page.getByTestId(footerSelectors.TOTAL_TAX_VALUE),
      totalReturnValue: this.page.getByTestId(footerSelectors.TOTAL_RETURN_VALUE),
      totalAmountValue: this.page.getByTestId(footerSelectors.TOTAL_AMOUNT_VALUE),
      netProfitValue: this.page.getByTestId(footerSelectors.NET_PROFIT_VALUE),
      columnButton: this.page.getByRole('button', { name: footerSelectors.COLUMN_BUTTON })
    }
  }

  getModalLocators = () => {
    return {
      passwordModal: this.page.locator(modalSelectors.MODAL),
      passwordInput: this.page.locator(modalSelectors.PASSWORD_INPUT),
      confirmButton: this.page.locator(commonLocator.MODAL_OK_BUTTON),
      cancelButton: this.page.locator(modalSelectors.CANCEL_BUTTON),
      commentInput: this.page.locator(modalSelectors.COMMENT_INPUT),
      closeTab: this.page.locator(modalSelectors.CLOSE_TAB),
      discardButton: this.page.getByText(modalSelectors.DISCARD_BUTTON, { exact: true }),
      confirmDeleteLabel: this.page.getByTestId(modalSelectors.CONFIRM_DELETE_LABEL)
    }
  }

  getSalesLocators = () => {
    return {
      searchField: (i) => this.page.locator(salesSelectors.SEARCH_FIELD).nth(i),
      extraDiscount: this.page.getByTestId(salesSelectors.EXTRA_DISCOUNT),
      saveBill: this.page.getByTestId(salesSelectors.SAVE_BILL),
      salesTitle: this.page.getByTitle(salesSelectors.SALES_TITLE, { exact: true }),
      medicineSearchField: this.page.locator(salesSelectors.SEARCH_FIELD).nth(1),
      medicineSearchTextbox: this.page.getByPlaceholder(salesSelectors.SEARCH_PRODUCT),
      medicineList: this.page.locator(salesSelectors.SEARCHED_MEDICINE_LIST),
      firstHighlightedProduct: this.page.locator(salesSelectors.FIRST_HIGHLIGHTED_PRODUCT).nth(1).locator('..'),
      medicineDetails: this.page.getByTestId(salesSelectors.FIRST_MEDICINE_DETAIL),
      addedProduct: this.page.locator(salesSelectors.ADDED_PRODUCT),
      productName: this.page.locator(salesSelectors.ADDED_PRODUCT_NAME),
      addedMedicineInput: this.page.getByTestId(salesSelectors.ADDED_MEDICINE_INPUT).nth(1),
      qtyInput: this.page.getByTestId(salesSelectors.QTY_INPUT),
      paymentModeComboBox: this.page.getByRole('combobox', { name: salesSelectors.PAYMENT_MODE_COMBOBOX }),
      paymentModeOption: (mode: string) => this.page.getByRole('option', { name: salesSelectors.PAYMENT_MODE_OPTION(mode) }),
      transactionIdInput: this.page.getByRole('textbox', { name: salesSelectors.TRANSACTION_ID_INPUT }),
      batchField: index => this.page.locator(salesSelectors.BATCH).nth(index),
      batchSelectContainer: this.page.getByTestId(salesSelectors.BATCH_SELECT_CONTAINER),
      batchSearchField: this.page.getByTestId(salesSelectors.BATCH_SEARCH_Field),
      medicineGridcell: this.page.getByRole('gridcell', { name: salesSelectors.SEARCH_TEXTBOX }),
      searchTextbox: this.page.getByRole('textbox', { name: salesSelectors.SEARCH_TEXTBOX }),
      returnButton: this.page.getByTestId(salesSelectors.RETURN_BUTTON),
      returnIcon: this.page.getByTestId(salesSelectors.RETURN_ICON)
    }
  }

  getFilterLocators = () => {
    return {
      // startDate: this.page.getByTestId(filterSelectors.START_DATE),
      // endDate: this.page.getByTestId(filterSelectors.END_DATE),
      startDate: this.page.getByPlaceholder(filterSelectors.START_DATE).nth(0),
      endDate: this.page.getByPlaceholder(filterSelectors.END_DATE).nth(1),
      applyFilter: this.page.getByTestId(filterSelectors.APPLY_FILTER),
      filterIcon: this.page.locator(filterSelectors.FILTER_ICON),
      userField: this.page.getByTestId(filterSelectors.USER_FIELD),
      statusField: this.page.getByTestId(filterSelectors.STATUS_FIELD),
      patientField: this.page.getByTestId(filterSelectors.PATIENT_FIELD),
      patientTooltip: this.page.locator(filterSelectors.PATIENT_TOOLTIP),
      doctorField: this.page.getByTestId(filterSelectors.DOCTOR_FIELD),
      salesInvoice: this.page.getByTestId(filterSelectors.SALES_INVOICE),
      patientIdentifier: this.page.getByTestId(filterSelectors.PATIENT_IDENTIFIER),
      terminalField: this.page.getByTestId(filterSelectors.TERMINAL_FIELD),
      sortBy: this.page.getByTestId(filterSelectors.SORT_BY),
      limit: this.page.getByTestId(filterSelectors.LIMIT),
      deliveredStatusCheck: this.page.getByTestId(filterSelectors.DELIVERED_STATUS_CHECK),
      paymentModesSelect: this.page.getByTestId(filterSelectors.PAYMENT_MODES_SELECT),
      userCancelIcon: this.page.getByTestId(filterSelectors.USER_CANCEL_ICON)
    }
  }

  getSalesInfoLocators = () => {
    return {
      salesDetailsField: this.page.getByTestId(salesInfoSelectors.SALES_DETAIL),
      paymentDetails: this.page.getByText(salesInfoSelectors.PAYMENT_DETAILS),
      closeIcon: this.page.getByTestId(salesInfoSelectors.CLOSE_ICON),
      viewPaymentModes: this.page.getByRole('button', { name: salesInfoSelectors.VIEW_PAYMENT_MODES }),
      viewEditHistory: this.page.getByRole('button', { name: salesInfoSelectors.EDIT_HISTORY }),
      editHistoryDetails: this.page.getByText(salesInfoSelectors.EDIT_HISTORY_DETAILS, { exact: true }),
      comments: (i) => this.page.locator(salesInfoSelectors.COMMENTS).nth(i),
      medicineName: (i) => this.page.locator(salesInfoSelectors.MEDICINE_NAME).nth(i),
      batchNumber: (i) => this.page.locator(salesInfoSelectors.BATCH_NUMBER).nth(i),
      quantity: (i) => this.page.locator(salesInfoSelectors.QUANTITY).nth(i),
      loose: (i) => this.page.locator(salesInfoSelectors.LOOSE).nth(i),
      mrp: (i) => this.page.locator(salesInfoSelectors.MRP).nth(i),
      sellingPrice: (i) => this.page.locator(salesInfoSelectors.SELLING_PRICE).nth(i),
      extraDiscount: (value) => this.page.getByTestId(salesInfoSelectors.SALES_DETAIL).locator(salesInfoSelectors.EXTRA_DISCOUNT(value)).nth(0),
      discountPercent: (i) => this.page.locator(salesInfoSelectors.DISCOUNT_PERCENT).nth(i),
      gstValue: (i) => this.page.locator(salesInfoSelectors.NET_GST_VALUE).nth(i),
      totalPrice: (i) => this.page.locator(salesInfoSelectors.NET_AMOUNT).nth(i),
      createdBy: (i) => this.page.locator(salesInfoSelectors.CREATED_BY).nth(i),
      createdTime: (i) => this.page.locator(salesInfoSelectors.CREATED_TIME).nth(i),
      terminalDetails: (i) => this.page.locator(salesInfoSelectors.TERMINAL_DETAILS).nth(i),
      gcessValue: (i) => this.page.locator(salesInfoSelectors.GCESS_VALUE).nth(i)
    }
  }

  getInfoPaymentDetailsLocators = () => {
    return {
      paymentMode: (i) => this.page.locator(salesInfoPaymentSelectors.PAYMENT_MODE).nth(i),
      paymentRefId: (i) => this.page.locator(salesInfoPaymentSelectors.PAYMENT_REF_ID).nth(i),
      paymentDate: (i) => this.page.locator(salesInfoPaymentSelectors.PAYMENT_DATE).nth(i),
      paymentAmount: (i) => this.page.locator(salesInfoPaymentSelectors.PAYMENT_AMOUNT).nth(i),
      paymentId: (i) => this.page.locator(salesInfoPaymentSelectors.PAYMENT_ID).nth(i),
      machineType: (i) => this.page.locator(salesInfoPaymentSelectors.MACHINE_TYPE).nth(i),
      payeeName: (i) => this.page.locator(salesInfoPaymentSelectors.PAYEE_NAME).nth(i)
    }
  }

  getColumnSearchLocators = () => {
    return {
      invoiceFilterInput: this.page.locator(columnSearchSelectors.INVOICE_FILTER_INPUT),
      patientFilterInput: this.page.locator(columnSearchSelectors.PATIENT_FILTER_INPUT),
      doctorFilterInput: this.page.locator(columnSearchSelectors.DOCTOR_FILTER_INPUT),
      paymentFilterInput: this.page.locator(columnSearchSelectors.PAYMENT_FILTER_INPUT),
      statusFilterInput: this.page.locator(columnSearchSelectors.STATUS_FILTER_INPUT),
      salesAmtFilterInput: this.page.locator(columnSearchSelectors.SALES_AMT_FILTER_INPUT),
      discRsFilterInput: this.page.locator(columnSearchSelectors.DISC_RS_FILTER_INPUT),
      exDiscFilterInput: this.page.locator(columnSearchSelectors.EX_DISC_FILTER_INPUT),
      userFullNameFilterInput: this.page.locator(columnSearchSelectors.USER_FULL_NAME_FILTER_INPUT),
      dateFilterInput: this.page.locator(columnSearchSelectors.DATE_FILTER_INPUT),
      columnFilterMenu: (i) => this.page.locator(columnSearchSelectors.COLUMN_FILTER_MENU).nth(i),
      columnMenuDialog: this.page.getByRole('dialog', { name: columnSearchSelectors.COLUMN_MENU_TEXT }),
      filterOptionsDialog: this.page.locator(columnSearchSelectors.FILTER_OPTIONS_DIALOG),
      columnMenuArrow: this.page.getByRole('dialog', { name: columnSearchSelectors.COLUMN_MENU_TEXT }).locator('span').first()
    }
  }

  getToastMessageLocators = () => {
    return {
      errorToastMessage: (i) => this.page
        .locator(toastMessageSelector.TOAST_ERROR_MESSAGE).nth(i)
        .locator('..'),
      warnToastMessage: this.page
        .locator(toastMessageSelector.TOAST_WARN_MESSAGE)
        .locator('..'),
      successToastMessage: this.page
        .locator(toastMessageSelector.TOAST_SUCCESS_MESSAGE)
        .locator('..'),
      infoToastMessage: this.page
        .locator(toastMessageSelector.TOAST_INFO_MESSAGE)
        .locator('..')
    }
  }

  getTabsLocators = () => {
    return {
      salesOrderTab: this.page.getByTitle(tabsSelectors.SALES_ORDER_TAB, { exact: true })
    }
  }

  async verifyColumns(columnsToVerify: string[]) {
    const initialColumns = await this.getColumnLocators().columnHeader.allInnerTexts();
    await this.getColumnLocators().HighlightedRow(1).click();
    await scrollHorizontally(this.page, 2000);
    await this.page.waitForLoadState("domcontentloaded");
    const columnsAfterScroll = await this.getColumnLocators().columnHeader.allInnerTexts();
    const allColumns = [...initialColumns, ...columnsAfterScroll];
    const clean = (arr) =>
      arr
        .filter(Boolean)
        .map((col) => col.trim())
        .filter(Boolean);
    expect(new Set(clean(allColumns))).toEqual(
      new Set(clean(columnsToVerify))
    );
  }

  async verifySelectAllFunctionality(columnsToVerify: string[]) {
    await this.getFooterLocators().columnButton.click();
    await this.page.locator('body').press('Alt+b');
    await this.page.keyboard.press("Escape");
    await this.getColumnLocators().orderId(1).waitFor({ state: 'visible' });
    await expect(this.getColumnLocators().orderId(1)).toBeVisible();
    await this.verifyColumns(columnsToVerify);
  }

  async verifyByDefaultEnabledColumns(columnsToVerify: string[]) {
    await this.getFooterLocators().columnButton.click();
    await this.page.locator('body').press('Alt+b');
    await this.page.locator('body').press('Alt+b');
    await this.page.keyboard.press("Escape");
    await this.getColumnLocators().extraDiscount(1).waitFor({ state: 'hidden' });
    await expect(this.getColumnLocators().extraDiscount(1)).not.toBeVisible();
    await this.page.waitForLoadState("domcontentloaded");
    await this.verifyColumns(columnsToVerify);
  }

  async getSalesDetailField(keyboardkey: string) {
    await this.getColumnLocators().HighlightedRow(1).waitFor({ state: 'visible' });
    await this.getColumnLocators().HighlightedRow(1).press(keyboardkey);
    await expect(this.getSalesInfoLocators().salesDetailsField).toBeVisible();
    await this.getSalesInfoLocators().closeIcon.click();
  }

  async getPaymentDetails(useKeyboardShortcut: boolean = false) {
    await this.getColumnLocators().invoiceNo(1).click();
    await expect(this.getSalesInfoLocators().salesDetailsField).toBeVisible();
    if (useKeyboardShortcut) {
      await this.getSalesInfoLocators().salesDetailsField.press('Alt+Q');
    } else {
      await this.getSalesInfoLocators().viewPaymentModes.click();
    }
    await expect(this.getSalesInfoLocators().paymentDetails).toBeVisible();
    await this.getSalesInfoLocators().closeIcon.click();
  }

  async getEditPassword(password: string, saleBill: boolean = false, useKeyboardShortcut: boolean = false) {
    if (useKeyboardShortcut) {
      await expect(this.getColumnLocators().HighlightedRow(1)).toBeVisible();
      await this.page.locator('body').press('Control+e');
    } else {
      await this.getFooterLocators().editButton.click();
    }
    await this.getModalLocators().passwordModal.isVisible();
    if (saleBill) {
      await this.getModalLocators().passwordInput.click();
      await this.getModalLocators().passwordInput.fill(password);
      await this.getModalLocators().confirmButton.click();
    }
  }

  async getDeletePassword(password: string, deleteSale: boolean = false, useKeyboardShortcut: boolean = false) {
    if (useKeyboardShortcut) {
      await expect(this.getColumnLocators().HighlightedRow(1)).toBeVisible();
      await this.page.locator('body').press('Delete');
    } else {
      await this.getFooterLocators().deleteButton.click();
    }
    await this.getModalLocators().passwordModal.isVisible();
    if (deleteSale) {
      await this.getModalLocators().passwordInput.click();
      await this.getModalLocators().passwordInput.fill(password);
      await this.getModalLocators().confirmButton.click();
    }
  }

  async verifyDeleteConfirmation(confirmText: string, successText: string, shouldConfirm: boolean = true) {
    await expect(this.getModalLocators().confirmDeleteLabel).toHaveText(confirmText);
    if (shouldConfirm) {
      await this.getModalLocators().confirmButton.click();
      await expect(this.getToastMessageLocators().successToastMessage).toHaveText(successText);
      await this.getToastMessageLocators().successToastMessage.waitFor({ state: 'hidden' });
    } else {
      await this.getModalLocators().cancelButton.click();
    }
  }

  async saveBillWithComment(comment: string) {
    await this.getSalesLocators().saveBill.click();
    await this.getModalLocators().commentInput.waitFor({ state: 'visible' });
    await this.getModalLocators().commentInput.click();
    await this.getModalLocators().commentInput.fill(comment);
    await this.getModalLocators().confirmButton.click();
    await this.getToastMessageLocators().successToastMessage.waitFor({ state: 'visible' });
    await expect(this.getToastMessageLocators().successToastMessage).toHaveText(successMessageList().getBillSavedSuccessfully);
    await this.getToastMessageLocators().successToastMessage.waitFor({ state: 'hidden' });
  }

  async saveBillCloseAndRefresh(comment: string) {
    await this.saveBillWithComment(comment);
    await this.closeTab(2);
    await this.getFooterLocators().refreshButton.click();
  }

  async editExtraDiscount(ExtraDiscount: any) {
    await expect(this.getSalesLocators().salesTitle).toBeVisible();
    await this.getSalesLocators().extraDiscount.click();
    await this.getSalesLocators().extraDiscount.fill(ExtraDiscount.toFixed(2));
    await this.getSalesLocators().extraDiscount.press('Enter');

  }

  async addSubstituteManually(request: APIRequestContext, token: string) {
    const medicineName = await getRandomAvailableMedicine(request, token);
    await this.getSalesLocators().addedMedicineInput.click();
    await this.getSalesLocators().productName.fill(medicineName.medicineNameNospace);
    await this.getSalesLocators().medicineList.press('Enter');
    await expect(this.getSalesLocators().firstHighlightedProduct).toBeVisible();
    await this.getSalesLocators().medicineDetails.click();
    await this.getSalesLocators().medicineList.press("Enter");
    await this.getSalesLocators().addedProduct.click();
    await expect(this.getSalesLocators().productName).toHaveValue(medicineName.medicineNameDetailed);
    await this.saveBillWithComment('Test');
    await this.closeTab(2);
    await this.getFooterLocators().refreshButton.click();
    await this.getColumnLocators().invoiceNo(1).click();
    return medicineName.medicineNameDetailed;
  }

  async editDiscountPercent(discountPercent: any, salesBillPage: any) {
    await salesBillPage.getFooterLocators().billLevelDiscountPercent.click();
    await salesBillPage.getFooterLocators().billLevelDiscountPercent.fill(discountPercent.toFixed(2));
    await salesBillPage.getFooterLocators().billLevelDiscountPercent.press('Enter');
  }

  async verifyDiscountPercent(discountPercent: number) {
    await this.getFooterLocators().salesInfoButton.click();
    await expect(this.getSalesInfoLocators().discountPercent(1)).toHaveText(discountPercent.toString());
    await this.getSalesInfoLocators().closeIcon.click();
  }

  async getPurchasedBatchNo(batchNo: any) {
    await this.getSalesLocators().batchField(1).click();
    await this.getSalesLocators().batchSelectContainer.waitFor({
      state: "visible",
    });
    await this.page.waitForResponse((response) => {
      return (
        response.url().includes(APiEndpoints.BATCH_ID_DETAILS) &&
        response.status() === 200
      );
    });
    await expect(
      this.getSalesLocators().batchField(1)
    ).toBeVisible();
    await this.getSalesLocators()
      .batchSearchField.getByRole("gridcell", { name: `${batchNo}` })
      .click();
    await this.getSalesLocators().batchSearchField.press("Enter");
  }

  async getPurchasedMedicine(request: APIRequestContext, token: string, getMedicineResponse: any, distributorDetailsResponse: any, purchaseMedicineResponse: any) {
    getMedicineResponse = await getRandomAvailableMedicine(request, token)
    distributorDetailsResponse = await getDistributorDetails(request, token)
    purchaseMedicineResponse = await purchaseMedicine(
      request,
      token,
      getMedicineResponse.medicineId,
      distributorDetailsResponse.distributorId
    )
    return purchaseMedicineResponse;
  }

  async modifySubstituteMedicine(purchaseMedicineResponse: any) {
    const medicineName = purchaseMedicineResponse.inventoryMedicines[0].medicine;
    await this.getSalesLocators().addedMedicineInput.click();
    await this.getSalesLocators().productName.fill(medicineName.medicineNameNospace);
    await this.getSalesLocators().medicineList.press('Enter');
    await expect(this.getSalesLocators().firstHighlightedProduct).toBeVisible();
    await this.getSalesLocators().medicineDetails.click();
    await this.getSalesLocators().medicineList.press("Enter");
    await this.getSalesLocators().addedProduct.click();
    await expect(this.getSalesLocators().productName).toHaveValue(medicineName.medicineNameDetailed);
    let purchaseBatchNo = purchaseMedicineResponse.inventoryMedicines[0].batch.batchNumber;
    await this.getPurchasedBatchNo(purchaseBatchNo);
    return medicineName.medicineNameDetailed;
  }

  async verifySubstituteMedicine(medicineName: string) {
    await this.getColumnLocators().invoiceNo(1).click();
    await expect(this.getSalesInfoLocators().medicineName(1)).toHaveText(medicineName);
    await this.getSalesInfoLocators().closeIcon.click();
  }

  async deletePatient(salesBillPage: any) {
    await salesBillPage.getPatientLocators().patientSearch.click();
    await salesBillPage.getPatientLocators().patientSearch.press('Backspace');
    await salesBillPage.getPatientLocators().patientSearch.press('Enter');
  }

  async deleteDoctor(salesBillPage: any) {
    await salesBillPage.getSalesBillFooterLocators().doctorName.click();
    await salesBillPage.getSalesBillFooterLocators().doctorName.press('Backspace');
    await salesBillPage.getSalesBillFooterLocators().doctorName.press('Enter');
  }

  async modifyRemarks(salesBillPage: any, remark: string) {
    await salesBillPage.getSalesBillFooterLocators().remarks.click();
    await salesBillPage.getSalesBillFooterLocators().remarks.fill(remark);
    await salesBillPage.getSalesBillFooterLocators().remarks.press('Enter');
  }

  async verifyRemarks(remark: string) {
    await this.getFooterLocators().columnButton.click();
    await this.getColumnLocators().remarksCheckbox.check();
    await this.getColumnLocators().remarksCheckbox.press('Escape');
    await this.getColumnLocators().HighlightedRow(1).click();
    await scrollHorizontally(this.page, 2000);
    await expect(this.getColumnLocators().remarksField(1)).toHaveText(remark);
  }

  async modifyQuantity(quantity: string, salesBillPage: any) {
    const TotalAmount = await salesBillPage.getFooterLocators().roundedTotal.textContent();
    await salesBillPage.getSearchAndAddMedicineLocator().qtyField(1).click();
    await salesBillPage.getSearchAndAddMedicineLocator().qtyInput.fill(quantity);
    await salesBillPage.getSearchAndAddMedicineLocator().qtyInput.press('Enter');
    await expect(salesBillPage.getFooterLocators().roundedTotal).not.toHaveText(TotalAmount!);
  }

  async verifyQuantity(quantity: string) {
    await this.getColumnLocators().invoiceNo(1).click();
    const quantity2Exists = await this.getSalesInfoLocators().quantity(2).isVisible();
    if (quantity2Exists) {
      await expect(this.getSalesInfoLocators().quantity(1)).toHaveText('1');
      await expect(this.getSalesInfoLocators().quantity(2)).toHaveText('1');
    } else {
      await expect(this.getSalesInfoLocators().quantity(1)).toHaveText(quantity);
    }
    await this.getSalesInfoLocators().closeIcon.click();
  }

  async modifyReturn() {
    await this.getSalesLocators().medicineGridcell.click();
    await this.getSalesLocators().searchTextbox.press('ArrowDown');
    await this.getSalesLocators().returnButton.click();
    await expect(this.getSalesLocators().returnIcon).toBeVisible();
    await this.getSalesLocators().saveBill.click();
    await this.getSalesLocators().extraDiscount.click();
    await this.getSalesLocators().extraDiscount.fill('0');
    await this.getSalesLocators().extraDiscount.press('Enter');
  }

  async verifyReturn() {
    await this.getFooterLocators().salesInfoButton.click();
    await expect(this.getSalesInfoLocators().quantity(1)).toHaveText('-1');
    await expect(this.getSalesInfoLocators().totalPrice(1)).toContainText('-');
    await this.getSalesInfoLocators().viewPaymentModes.click();
    await expect(this.getInfoPaymentDetailsLocators().paymentAmount(1)).toContainText('-');
    await this.getSalesInfoLocators().closeIcon.click();
  }

  async editAndVerifyInSalesOrder(
    editAction: () => Promise<any>,
    verificationAction: (result?: any) => Promise<void>,
    comment: string
  ) {
    await this.getEditPassword('pro', true);
    const result = await editAction();
    await this.saveBillCloseAndRefresh(comment);
    await verificationAction(result);
  }

  async getEditHistory(useKeyboardShortcut: boolean = false) {
    await this.getColumnLocators().invoiceNo(1).click();
    await expect(this.getSalesInfoLocators().salesDetailsField).toBeVisible();
    if (useKeyboardShortcut) {
      await this.getSalesInfoLocators().salesDetailsField.press('Alt+E');
    } else {
      await this.getSalesInfoLocators().viewEditHistory.click();
    }
    await expect(this.getSalesInfoLocators().editHistoryDetails).toBeVisible();
  }

  async openFilterDrawer(keyboardKey: string = 'Alt+F') {
    await this.page.locator('body').press(keyboardKey);
    await expect(this.getFilterLocators().filterIcon).toBeVisible();
    await this.page.locator('body').press('Escape');
  }

  getFormattedFakerDate = (fakerDate: Date) => {
    const dateStr = fakerDate.toISOString();
    const day = dateStr.substring(8, 10);
    const month = dateStr.substring(5, 7);
    const year = dateStr.substring(0, 4);
    return `${day}/${month}/${year}`;
  }

  async getFilterResponse(useKeyboardShortcut: boolean = false) {
    const responsePromise = this.page.waitForResponse(
      response =>
        response.url().includes(APiEndpoints.FILTER_LIST) &&
        response.ok() &&
        response.request().method() === 'POST'
    );
    if (useKeyboardShortcut) {
      await this.page.locator('body').press('Control+Enter');
    } else {
      await this.getFilterLocators().applyFilter.click();
    }
    const response = await responsePromise;
    const responseData = await response.json();
    const rowData = responseData.result.rows?.[0] ?? null;
    const summary = responseData.result.summary ?? {};

    return {
      rowData: rowData,
      summary: summary
    };
  }

  async waitForFilterButtonAndClick() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.getFooterLocators().filterButton.waitFor({ state: 'visible' });
    await this.getFooterLocators().filterButton.click();
  }

  async selectAndApplyFilterDate(startDate: Date, endDate: string) {
    await this.waitForFilterButtonAndClick();
    await this.getFilterLocators().startDate.click();
    const formattedDate = this.getFormattedFakerDate(startDate)
    await this.getFilterLocators().startDate.fill(formattedDate);
    await this.getFilterLocators().endDate.fill(endDate);
    await this.getFilterLocators().endDate.press('Enter');
    const { rowData, summary } = await this.getFilterResponse();
    return { rowData, summary };
  }

  async selectAndApplyFilterUser(users: string[], shouldCancel: boolean = false) {
    await this.waitForFilterButtonAndClick();
    await this.getFilterLocators().userField.click();
    for (const user of users) {
      await this.page.getByRole('option', { name: user }).click();
      await expect(this.page.getByRole('button', { name: user })).toBeVisible();
      if (shouldCancel) {
        await this.getFilterLocators().userCancelIcon.click();
      }
    }
    return await this.getFilterResponse();
  }

  async selectAndApplyFilterStatus(status: string, useKeyboardShortcut: boolean = false) {
    await this.waitForFilterButtonAndClick();
    await this.getFilterLocators().statusField.click();
    await this.page.getByRole('option', { name: status }).click();
    await this.getFilterResponse(useKeyboardShortcut);
  }

  async selectAndApplyFilterPatient(patientName: string) {
    await this.waitForFilterButtonAndClick();
    await this.getFilterLocators().patientField.fill(patientName);
    await this.getFilterLocators().patientTooltip.getByRole('gridcell', { name: patientName }).waitFor({ state: 'visible' });
    await this.getFilterLocators().patientTooltip.getByRole('gridcell', { name: patientName }).click();
    await this.getFilterLocators().patientField.press('Enter');
    await this.getFilterResponse();
  }

  async selectAndApplyFilterDoctor(doctorName: string) {
    await this.waitForFilterButtonAndClick();
    await this.getFilterLocators().doctorField.fill(doctorName);
    await this.getFilterLocators().doctorField.press('Enter');
    await this.getFilterResponse();
  }

  async selectAndApplyFilterInvoice(invoice: string) {
    await this.waitForFilterButtonAndClick();
    await this.getFilterLocators().salesInvoice.fill(invoice);
    await this.getFilterLocators().salesInvoice.press('Enter');
    await this.getFilterResponse();
  }

  async selectAndApplyFilterPatientIdentifier(patientIdentifier: string) {
    await this.waitForFilterButtonAndClick();
    await this.getFilterLocators().patientIdentifier.fill(patientIdentifier);
    await this.getFilterLocators().patientIdentifier.press('Enter');
    await this.getFilterResponse();
  }

  async selectAndApplyFilterTerminal(terminal: string) {
    await this.waitForFilterButtonAndClick();
    await this.getFilterLocators().terminalField.fill(terminal);
    await this.getFilterLocators().terminalField.press('Enter');
    await this.getFilterResponse();
    await this.getColumnLocators().HighlightedRow(1).click();
    await scrollHorizontally(this.page, 2000);
  }

  async selectAndApplyFilterSortBy(sortOption: string) {
    await this.waitForFilterButtonAndClick();
    await this.getFilterLocators().sortBy.click();
    await this.page.getByRole('option', { name: sortOption }).click();
    await this.getFilterResponse();
  }

  async selectAndApplyFilterDeliveredStatus() {
    await this.waitForFilterButtonAndClick();
    await this.getFilterLocators().deliveredStatusCheck.check();
    const { rowData } = await this.getFilterResponse();
    if (rowData === null) {
      await expect(this.getColumnLocators().HighlightedRow(1)).not.toBeVisible();
    } else {
      await expect(this.getColumnLocators().HighlightedRow(1)).toBeVisible();
    }
  }

  async selectFilterPaymentModes(paymentModes: string[]) {
    await this.waitForFilterButtonAndClick();
    await this.getFilterLocators().paymentModesSelect.click();
    for (const mode of paymentModes) {
      await this.page.getByRole('option', { name: mode }).click();
      await this.getFilterLocators().paymentModesSelect.click();
    }
    await this.page.locator('body').press('Enter');
    await this.getFooterLocators().filterButton.click();
  }

  async selectAndApplyFilterPaymentMode(paymentMode: string) {
    await this.waitForFilterButtonAndClick();
    await this.getFilterLocators().paymentModesSelect.click();
    await this.page.getByRole('option', { name: paymentMode }).click();
    await this.getFilterLocators().paymentModesSelect.click();
    await this.page.locator('body').press('Enter');
    const { rowData } = await this.getFilterResponse();
    return { rowData };
  }

  async selectAndApplyFilterLimit(limit: number) {
    await this.waitForFilterButtonAndClick();
    await this.getFilterLocators().limit.fill(limit.toString());
    await this.getFilterLocators().limit.press('Enter');
    await this.getFilterResponse();
  }

  async verifyPaymentMode(rowData: any, salesPaymentMode: string) {
    if (rowData === null) {
      await expect(this.getColumnLocators().HighlightedRow(1)).not.toBeVisible();
    } else {
      await expect(this.getColumnLocators().HighlightedRow(1)).toBeVisible();
      await this.getColumnLocators().paymentMedium(1).waitFor({ state: 'visible' });
      await expect(this.getColumnLocators().paymentMedium(1)).toHaveText(salesPaymentMode);
    }
  }

  async closeTab(tab: number) {
    await this.getModalLocators().closeTab.nth(tab).click()
    await this.getModalLocators().discardButton.click()
  }

  async exportSalesOrder(format: string) {
    await this.getFooterLocators().exportAsButton.click();
    const downloadPromise = this.page.waitForEvent('download');
    await this.page.getByRole('option', { name: format }).click();
    const download = await downloadPromise;
    return download;
  }

  async openExportMenu(exportFormats: string[]) {
    for (const format of exportFormats) {
      await expect(this.page.getByRole('option', { name: format })).toBeVisible();
    }
    await this.page.locator('body').press('Escape');
  }

  async printBill(useKeyboardShortcut: boolean = false, successMessage: string) {
    await this.getColumnLocators().HighlightedRow(1).waitFor({ state: 'visible' });
    await this.getColumnLocators().HighlightedRow(1).click();
    await this.page.evaluate(() => {
      window.print = () => {
        console.log('Print dialog triggered');
      };
    });
    if (useKeyboardShortcut) {
      await this.getColumnLocators().HighlightedRow(1).press('Control+P');
    } else {
      await this.getFooterLocators().printButton.click();
    }
    await this.getToastMessageLocators().successToastMessage.waitFor({ state: 'visible' });
    await expect(this.getToastMessageLocators().successToastMessage).toHaveText(successMessage);
    await this.getToastMessageLocators().successToastMessage.waitFor({ state: 'hidden' });
  }

  async modifyPaymentMode(paymentMode: string, transactionId: boolean = false, fakerData?: any) {
    await this.getSalesLocators().paymentModeComboBox.click();
    await this.getSalesLocators().paymentModeOption(paymentMode).click();
    if (transactionId && fakerData) {
      await this.getSalesLocators().transactionIdInput.click();
      await this.getSalesLocators().transactionIdInput.fill(fakerData.paymentRefId);
      return fakerData.paymentRefId;
    }
  }

  async verifySalesPaymentMode(paymentMode: string, paymentRefId?: any) {
    await expect(this.getColumnLocators().paymentMedium(1)).toHaveText(paymentMode);
    await this.getColumnLocators().invoiceNo(1).click();
    await this.getSalesInfoLocators().viewPaymentModes.click();
    await expect(this.getInfoPaymentDetailsLocators().paymentMode(1)).toHaveText(paymentMode);

    if (paymentRefId) {
      //await expect(this.getSalesInfoLocators().paymentRefId(1)).toHaveText(paymentRefId);
    }

    await this.getSalesInfoLocators().closeIcon.click();
  }

  async applyStartAndEndDateFilter(daysAgo: number, today: any, fakerData: any) {
    const startDate = fakerData.getRecentDate(daysAgo);
    const endDate = today;
    const { rowData, summary } = await this.selectAndApplyFilterDate(startDate, endDate);
    return { rowData, summary };
  }

  async applyFutureDateFilter(daysAfter: number, tomorrow: any) {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + daysAfter);
    const endDate = tomorrow;
    const { rowData, summary } = await this.selectAndApplyFilterDate(futureDate, endDate);
    return { rowData, summary };
  }

  async verifyFooterValuesAgainstSummary(summary: any, rowData?: any) {
    if (rowData === null) {
      await expect(this.getColumnLocators().HighlightedRow(1)).not.toBeVisible();
    } else {
      await expect(this.getColumnLocators().HighlightedRow(1)).toBeVisible();
      const salesAmountValue = await this.getFooterLocators().salesAmountValue.textContent();
      expect(salesAmountValue!.replace(/[₹,]/g, '')).toBe(summary.sales_amt.toFixed(2));
      const itemDiscountValue = await this.getFooterLocators().itemDiscountValue.textContent();
      expect(itemDiscountValue!.replace(/[₹,]/g, '')).toBe(summary.discount.toFixed(2));
      const extraDiscountValue = await this.getFooterLocators().extraDiscountValue.textContent();
      expect(extraDiscountValue!.replace(/[₹,]/g, '')).toBe(summary.extra_discount.toFixed(2));
      const roundOffValue = await this.getFooterLocators().roundOffValue.textContent();
      expect(roundOffValue!.replace(/[₹,]/g, '')).toBe(summary.roundoff.toFixed(2));
      const totalTaxValue = await this.getFooterLocators().totalTaxValue.textContent();
      expect(totalTaxValue!.replace(/[₹,]/g, '')).toBe(summary.tax.toFixed(2));
      const totalReturnValue = await this.getFooterLocators().totalReturnValue.textContent();
      expect(totalReturnValue!.replace(/[₹,]/g, '')).toBe(summary.ret_amt.toFixed(2));
      const totalAmountValue = await this.getFooterLocators().totalAmountValue.textContent();
      expect(totalAmountValue!.replace(/[₹,]/g, '')).toBe(summary.total_amt.toFixed(2));
      const netProfitValue = await this.getFooterLocators().netProfitValue.textContent();
      expect(netProfitValue!.replace(/[₹,]/g, '')).toBe(summary.net_profit.toFixed(2));
    }
  }

  async verifyZeroFooterValues() {
    const footerValues = SalesOrderfooterValues;
    for (const value of footerValues) {
      const textContent = await this.getFooterLocators()[value].textContent();
      expect(textContent!.replace(/[₹,]/g, '')).toBe('0.00');
    }
  }

  async applyDateAndStatusFilter(daysAgo: number, today: any, fakerData: any, status: string) {
    const startDate = fakerData.getRecentDate(daysAgo);
    await this.waitForFilterButtonAndClick();
    await this.getFilterLocators().startDate.click();
    const formattedDate = this.getFormattedFakerDate(startDate)
    await this.getFilterLocators().startDate.fill(formattedDate);
    await this.getFilterLocators().endDate.fill(today);
    await this.getFilterLocators().endDate.press('Enter');
    await this.getFilterLocators().statusField.click();
    await this.page.getByRole('option', { name: status }).click();
    const { rowData, summary } = await this.getFilterResponse();
    return { rowData, summary };
  }

  async applyDateAndPaymentModeFilter(daysAgo: number, today: any, fakerData: any, paymentMode: string) {
    const startDate = fakerData.getRecentDate(daysAgo);
    await this.waitForFilterButtonAndClick();
    await this.getFilterLocators().startDate.click();
    const formattedDate = this.getFormattedFakerDate(startDate)
    await this.getFilterLocators().startDate.fill(formattedDate);
    await this.getFilterLocators().endDate.fill(today);
    await this.getFilterLocators().endDate.press('Enter');
    await this.getFilterLocators().paymentModesSelect.click();
    await this.page.getByRole('option', { name: paymentMode }).click();
    const { rowData, summary } = await this.getFilterResponse();
    return { rowData, summary };
  }

  async selectColumnFilterOption(columnIndex: number, filterOption: string) {
    await this.getColumnSearchLocators().columnFilterMenu(columnIndex).click();
    await this.getColumnSearchLocators().columnMenuArrow.click();
    await this.page.getByRole('option', { name: filterOption, exact: true }).click();
  }
}