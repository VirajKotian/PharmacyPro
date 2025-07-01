import { expect, Page, request } from "@playwright/test";
import { columnFilterLocators, salesReturnActorLocator, salesReturnBillSummaryLocator, salesReturnConfigLocators, salesReturnGridFooterLocator, salesReturnGridLocator } from "./locators";
import { CommonFieldPage } from "../common/common-page";
import { searchConstants, successMessageList, warnMessageList } from "../../constants/test-constant";
import { APiEndpoints } from "../../constants/api-endpoints";

export class SalesReturnPage {
  readonly page: Page
  readonly commonFieldPage: CommonFieldPage

  constructor(page: Page) {
    this.page = page
    this.commonFieldPage = new CommonFieldPage(page)
  }

  getColumnFilterLocator = () => {
    return {
      columnFilterButton: this.page.getByTestId(columnFilterLocators.COLUMN_FILTER_BUTTON),
      columnFilter: this.page.getByTestId(columnFilterLocators.COLUMN_FILTER),
      columnFilterCheckbox: this.page.getByTestId(columnFilterLocators.COLUMN_FILTER_CHECKBOX),
    }
  }

  getSalesReturnConfigLocator = () => {
    return {
      allowUnvalidatedSalesReturnCheckbox: this.page.getByTestId(salesReturnConfigLocators.ALLOW_UNVALIDATED_CHECKBOX),
      activateInvoiceScanCheckbox: this.page.getByTestId(salesReturnConfigLocators.ACTIVATE_INVOICE_SCAN),
      forceRemarkOnSavingTransactionCheckbox: this.page.getByTestId(salesReturnConfigLocators.FORCE_REMARK_ON_SAVING_TRANSACTION),
      allowBackDatedSalesReturnCheckbox: this.page.getByTestId(salesReturnConfigLocators.ALLOW_BACK_DATED_SALES_RETURN),
      allowCreditForReturnCheckbox: this.page.getByTestId(salesReturnConfigLocators.ALLOW_CREDIT_FOR_RETURN),
      configFilterPaymentModeCheckbox: this.page.getByTestId(salesReturnConfigLocators.CONFIG_FILTER_PAYMENT_MODE),
      allowAcceptingForExpiredProductCheckbox: this.page.getByTestId(salesReturnConfigLocators.ALLOW_ACCEPTING_FOR_EXPIRED_PRODUCT),
    }
  }

  getSalesReturnActorLocator = () => {
    return {
      salesReturnInvoiceInput: this.page.getByTestId(salesReturnActorLocator.SALES_RETURN_INVOICE),
      salesReturnPatientInput: this.page.getByTestId(salesReturnActorLocator.SALES_RETURN_PATIENT),
      salesReturnDateInput: this.page.getByTestId(salesReturnActorLocator.SALES_RETURN_DATE),
      salesReturnRemarkInput: this.page.getByTestId(salesReturnActorLocator.SALES_RETURN_REMARK),
      salesReturnPaymentModeInput: this.page.getByTestId(salesReturnActorLocator.SALES_RETURN_PAYMENT_MODE),
      salesReturnReturnButton: this.page.getByTestId(salesReturnActorLocator.SALES_RETURN_RETURN),
      salesReturnActorsWrapper: this.page.getByTestId(salesReturnActorLocator.SALES_RETURN_ACTORS_WRAPPER),
    }
  }

  getSalesReturnGridFooterLocator = () => {
    return {
      salesReturnAddButton: this.page.getByTestId(salesReturnGridFooterLocator.SALES_RETURN_ADD_BUTTON),
      salesReturnDeleteButton: this.page.getByTestId(salesReturnGridFooterLocator.SALES_RETURN_DELETE_BUTTON),
      salesReturnProductIdKey: this.page.getByTestId(salesReturnGridFooterLocator.SALES_RETURN_PRODUCT_ID_KEY),
      salesReturnProductIdValue: this.page.getByTestId(salesReturnGridFooterLocator.SALES_RETURN_PRODUCT_ID_VALUE),
      salesReturnRackKey: this.page.getByTestId(salesReturnGridFooterLocator.SALES_RETURN_RACK_KEY),
      salesReturnRackValue: this.page.getByTestId(salesReturnGridFooterLocator.SALES_RETURN_RACK_VALUE),
      salesReturnRack2Key: this.page.getByTestId(salesReturnGridFooterLocator.SALES_RETURN_RACK_2_KEY),
      salesReturnRack2Value: this.page.getByTestId(salesReturnGridFooterLocator.SALES_RETURN_RACK_2_VALUE),
      salesReturnHsnKey: this.page.getByTestId(salesReturnGridFooterLocator.SALES_RETURN_HSN_KEY),
      salesReturnHsnValue: this.page.getByTestId(salesReturnGridFooterLocator.SALES_RETURN_HSN_VALUE),
      salesReturnMfgKey: this.page.getByTestId(salesReturnGridFooterLocator.SALES_RETURN_MFG_KEY),
      salesReturnMfgValue: this.page.getByTestId(salesReturnGridFooterLocator.SALES_RETURN_MFG_VALUE),
      salesReturnCompositionKey: this.page.getByTestId(salesReturnGridFooterLocator.SALES_RETURN_COMPOSITION_KEY),
      salesReturnCompositionValue: this.page.getByTestId(salesReturnGridFooterLocator.SALES_RETURN_COMPOSITION_VALUE),
    }
  }

  getSalesReturnGridLocator = () => {
    return {
      salesReturnProductGridCheckbox1: this.page.getByTestId(salesReturnGridLocator.SALES_RETURN_CHECKBOX_1),
      salesReturnProductGridProductName1: this.page.getByTestId(salesReturnGridLocator.SALES_RETURN_PRODUCT_NAME_1),
      salesReturnProductProductAutocomplete: this.page.getByTestId(salesReturnGridLocator.SALES_RETURN_PRODUCT_AUTOCOMPLETE),
      salesReturnProductProductSearchTableProductContainer: this.page.getByTestId(salesReturnGridLocator.SALES_RETURN_SEARCH_TABLE),
      salesReturnProductGridShowDetailsButton: this.page.getByTestId(salesReturnGridLocator.SALES_RETURN_SHOW_DETAILS),
      salesReturnProductGridBillSummaryWrapper: this.page.getByTestId(salesReturnGridLocator.SALES_RETURN_BILL_SUMMARY),
      extraDiscountToastItem0Invoice: this.page.getByTestId(salesReturnGridLocator.EXTRA_DISCOUNT_0_INVOICE),
      extraDiscountToastItem0Amount: this.page.getByTestId(salesReturnGridLocator.EXTRA_DISCOUNT_0_AMOUNT),
      infoIcon: this.page.getByTestId(salesReturnGridLocator.INFO_ICON),
      salesReturnProductGridBatch1: this.page.getByTestId(salesReturnGridLocator.SALES_RETURN_BATCH_1),
      salesBatchSelectSearchInput: this.page.getByTestId(salesReturnGridLocator.SALES_BATCH_SELECT_SEARCH),
      autocompleteCloseIcon: this.page.getByTestId(salesReturnGridLocator.AUTOCOMPLETE_CLOSE_ICON),
      quantityLocator: this.page.locator(salesReturnGridLocator.QUANTITY_COLUMN),
      totalPriceLocator: this.page.locator(salesReturnGridLocator.TOTAL_PRICE_COLUMN),
      returnInfoBarTotalValue: this.page.getByTestId(salesReturnGridLocator.RETURN_INFO_BAR_TOTAL),
      netGstColumn: this.page.locator(salesReturnGridLocator.NET_GST_COLUMN),
      dateColumn: this.page.locator(salesReturnGridLocator.DATE_COLUMN),
      orderIdColumn: this.page.locator(salesReturnGridLocator.ORDER_ID_COLUMN),
      netAmountColumn: this.page.locator(salesReturnGridLocator.NET_AMOUNT_COLUMN),
      listbox: this.page.locator(salesReturnGridLocator.LISTBOX),
      salesReturnRow0: this.page.getByTestId(salesReturnGridLocator.SALES_RETURN_ROW_0),
      firstRow: this.page.locator(salesReturnGridLocator.FIRST_ROW),
    }   
  }

  getSalesReturnBillSummaryLocator = () => {
    return {
      salesReturnBillLabelItemQty: this.page.getByTestId(salesReturnBillSummaryLocator.BILL_LABEL_ITEM_QTY),
      salesReturnBillValueItemQty: this.page.getByTestId(salesReturnBillSummaryLocator.BILL_VALUE_ITEM_QTY),
      salesReturnBillValueBillTotal: this.page.getByTestId(salesReturnBillSummaryLocator.BILL_VALUE_BILL_TOTAL),
      salesReturnBillValueTaxTotal: this.page.getByTestId(salesReturnBillSummaryLocator.BILL_VALUE_TAX_TOTAL),
      salesReturnBillValueDiscount: this.page.getByTestId(salesReturnBillSummaryLocator.BILL_VALUE_DISCOUNT),
      salesReturnBillValueAddLess: this.page.getByTestId(salesReturnBillSummaryLocator.BILL_VALUE_ADD_LESS),
    }
  }

  async selectProduct(productName: string) {
    await this.page.getByRole('textbox', { name: 'Search product the customer' }).fill(productName.slice(0, 3));
    await this.page.waitForLoadState('networkidle');
    const autoComplete =
      await this.getSalesReturnGridLocator().salesReturnProductProductAutocomplete.first()
    await autoComplete.waitFor({ state: 'visible' })
    await this.getSalesReturnGridLocator().salesReturnProductProductSearchTableProductContainer.first().click();
    await this.page.keyboard.press('Enter');
    await this.page.waitForLoadState('networkidle');
  }

  async verifyInvoiceConfig(isEnabled: boolean) {
    await this.commonFieldPage.openConfigurationTab(4);
    const unvalidatedSalesReturnCheckbox = this.getSalesReturnConfigLocator().allowUnvalidatedSalesReturnCheckbox
    const invoiceConfig = this.getSalesReturnConfigLocator().activateInvoiceScanCheckbox
    if (isEnabled) {
      if (await unvalidatedSalesReturnCheckbox.isChecked()) {
        await unvalidatedSalesReturnCheckbox.click({ force: true })
      }
      if (!await invoiceConfig.isChecked()) {
        await invoiceConfig.click({ force: true })
      }
    } else {
      if (!await unvalidatedSalesReturnCheckbox.isChecked()) {
        await unvalidatedSalesReturnCheckbox.click({ force: true })
      }
    }
    await this.commonFieldPage.closeTab(2);
  }

  async verifyInvoiceScan(invoice: string) {
    await this.verifyInvoiceConfig(true);
    const invoiceInput = this.getSalesReturnActorLocator().salesReturnInvoiceInput
    await invoiceInput.fill(invoice)
    await this.page.waitForLoadState('networkidle')
    await this.page.keyboard.press('Enter')
  }

  async verifyBackDateConfig(isEnabled: boolean) {
    await this.commonFieldPage.openConfigurationTab(4);
    const backDateConfig = this.getSalesReturnConfigLocator().allowBackDatedSalesReturnCheckbox
    if (isEnabled) {
      if (!await backDateConfig.isChecked()) {
        await backDateConfig.click({ force: true })
      }
    }
    else {
      if (await backDateConfig.isChecked()) {
        await backDateConfig.click({ force: true })
      }
    }
    await this.commonFieldPage.closeTab(2);
    await this.getSalesReturnActorLocator().salesReturnDateInput.click();
    await this.page.keyboard.press('ArrowDown')
  }

  async verifyCreditConfig(isEnabled: boolean) {
    await this.commonFieldPage.openConfigurationTab(4);
    const creditConfig = this.getSalesReturnConfigLocator().allowCreditForReturnCheckbox
    if (isEnabled) {
      if (!await creditConfig.isChecked()) {
        await creditConfig.click({ force: true })
      }
    }
    else {
      if (await creditConfig.isChecked()) {
        await creditConfig.click({ force: true })
      }
    }
  }

  async verifyExpiryLimitConfig(days: number) {
    await this.commonFieldPage.openConfigurationTab(4);
    const expiryLimitConfig = this.getSalesReturnConfigLocator().allowAcceptingForExpiredProductCheckbox
    await expiryLimitConfig.fill(days.toString())
    await this.commonFieldPage.closeTab(2);
  }

  async verifyRemarksConfig(isEnabled: boolean) {
    await this.commonFieldPage.openConfigurationTab(4);
    const remarksConfig = this.getSalesReturnConfigLocator().forceRemarkOnSavingTransactionCheckbox
    if (isEnabled) {
      if (!await remarksConfig.isChecked()) {
        await remarksConfig.click({ force: true })
      }
    }
    else {
      if (await remarksConfig.isChecked()) {
        await remarksConfig.click({ force: true })
      }
    }
    await this.commonFieldPage.closeTab(2);
  }

  async openBillSummary() {
    const showDetailsButton = this.getSalesReturnGridLocator().salesReturnProductGridShowDetailsButton
    await expect(showDetailsButton).toContainText('More Details')
    await showDetailsButton.click();
    const billSummaryWrapper = this.getSalesReturnGridLocator().salesReturnProductGridBillSummaryWrapper
    await expect(billSummaryWrapper.first()).toBeVisible();
  }

  async verifyExtraDiscountToast(invoice: string) {
    await this.verifyInvoiceScan(invoice);
    await expect(this.page.getByText(warnMessageList().getExtraDiscountToastMessage)).toBeVisible();
  }

  async verifyInfoIcon(invoice: string) {
    await this.verifyInvoiceScan(invoice);
    const infoIcon = this.getSalesReturnGridLocator().infoIcon
    await expect(infoIcon).toBeVisible();
  }

  async verifyBatchSearchField() {
    const salesReturnProductGridBatch1 = this.getSalesReturnGridLocator().salesReturnProductGridBatch1
    await salesReturnProductGridBatch1.click();
    await expect(this.getSalesReturnGridLocator().salesBatchSelectSearchInput).toBeVisible();
    await this.getSalesReturnGridLocator().salesBatchSelectSearchInput.click();
  }

  async verifyBatchSearch(batch: string) {
    const salesBatchSelectSearchInput = this.getSalesReturnGridLocator().salesBatchSelectSearchInput
    await salesBatchSelectSearchInput.click();
    await this.page.waitForTimeout(2000)
    await salesBatchSelectSearchInput.locator('input').fill(batch)
    await this.page.waitForLoadState('networkidle')
    await this.page.locator(salesReturnGridLocator.BATCH_COLUMN).first().click();
    await this.page.keyboard.press('Enter')
  }

   async verifyInvoiceAutocomplete(options: string[]) {
    await this.page.getByRole('textbox', { name: searchConstants().SALES_RETURN_SEARCH_FIELD }).click();
    await this.page.getByRole('textbox', { name: searchConstants().SALES_RETURN_SEARCH_FIELD }).fill('#');
    for (const option of options) {
      await expect(this.page.getByText(option, { exact: true }).first()).toBeVisible();
    }
   }

   async verifyProductPurchase(newMedicine: string,isVerify:boolean=true){
    await this.selectProduct(newMedicine)
    await this.verifyRemarksConfig(false);
    await this.getSalesReturnActorLocator().salesReturnReturnButton.click();
    if(isVerify){
      await expect(this.page.getByText(warnMessageList().getReturnProductNotAvailableErrorMessage)).toBeVisible();
    }
   }

   async saveSalesReturn() {
    await this.getSalesReturnActorLocator().salesReturnRemarkInput.click();
    const options = this.getSalesReturnGridLocator().listbox;
    await expect(options).toHaveCount(3);
    await options.nth(0).click();
    await this.getSalesReturnActorLocator().salesReturnReturnButton.click();
    await this.page.waitForResponse(
      response =>
        response.url().includes(APiEndpoints.SAVE_SALES_RETURN) &&
        response.status() === 200 &&
        response.request().method() === 'POST'
    )
    await this.page.waitForLoadState('networkidle');
    await expect(this.page.getByText(successMessageList().getSalesReturnSuccessMessage)).toBeVisible();
   }

   async unvalidatedSalesReturn(newMedicine:any,savePatientResponse:any){
    await this.getSalesReturnActorLocator().salesReturnPatientInput.click();
    await this.getSalesReturnActorLocator().salesReturnPatientInput.fill(savePatientResponse.patientName)
    await this.page.getByRole('gridcell', { name: savePatientResponse.patientNames }).first().click();
    await this.page.keyboard.press('Enter');
    await this.page.waitForLoadState('networkidle');
    await this.verifyProductPurchase(newMedicine.medicineNameNospace,false)
    await expect(this.page.getByText(successMessageList().getSalesReturnSuccessMessage)).toBeVisible();
   }

   async uncheckConfig(){
    await this.commonFieldPage.openConfigurationTab(4);
    if(await this.getSalesReturnConfigLocator().allowUnvalidatedSalesReturnCheckbox.isChecked()){
        await this.getSalesReturnConfigLocator().allowUnvalidatedSalesReturnCheckbox.click({ force: true })
    }
    if(await this.getSalesReturnConfigLocator().activateInvoiceScanCheckbox.isChecked()){
      await this.getSalesReturnConfigLocator().activateInvoiceScanCheckbox.click({ force: true })
    }
    if(await this.getSalesReturnConfigLocator().forceRemarkOnSavingTransactionCheckbox.isChecked()){
      await this.getSalesReturnConfigLocator().forceRemarkOnSavingTransactionCheckbox.click({ force: true })
    }
    if(await this.getSalesReturnConfigLocator().allowBackDatedSalesReturnCheckbox.isChecked()){
      await this.getSalesReturnConfigLocator().allowBackDatedSalesReturnCheckbox.click({ force: true })
    }
    if(await this.getSalesReturnConfigLocator().allowCreditForReturnCheckbox.isChecked()){
      await this.getSalesReturnConfigLocator().allowCreditForReturnCheckbox.click({ force: true })
    }
    await this.commonFieldPage.closeTab(2);
   }

   async VerifyUnvalidatedSalesReturn(newMedicine:any,savePatientResponse:any){
    await this.getSalesReturnActorLocator().salesReturnPatientInput.click();
    await this.getSalesReturnActorLocator().salesReturnPatientInput.fill(savePatientResponse.patientName)
    await this.page.getByRole('gridcell', { name: savePatientResponse.patientNames }).first().click();
    await this.page.keyboard.press('Enter');
    await this.page.waitForLoadState('networkidle');
    await this.selectProduct(newMedicine.medicineNameNospace)

   }

   async verifyProductInfo(getMedicineResponse: any) {
    const footer = this.getSalesReturnGridFooterLocator();
  
    const fields = [
      { key: 'salesReturnProductId', value: getMedicineResponse.medicineId },
      { key: 'salesReturnRack', value: getMedicineResponse.rack },
      { key: 'salesReturnRack2', value: getMedicineResponse.rack1 },
      { key: 'salesReturnHsn', value: getMedicineResponse.hsnCode },
      { key: 'salesReturnMfg', value: getMedicineResponse.manufacturerName },
      { key: 'salesReturnComposition', value: getMedicineResponse.genericDosage },
    ];
  
    for (const field of fields) {
      const keyLocator = footer[`${field.key}Key`];
      const valueLocator = footer[`${field.key}Value`];
  
      if (await keyLocator.isVisible()) {
        await expect(valueLocator).toHaveText(field.value);
      }
    }
  }

  async verifyRemarksOnReturn(index: number) {
    await this.getSalesReturnActorLocator().salesReturnRemarkInput.click();
    await this.getSalesReturnGridLocator().listbox.nth(index).click();
    await this.getSalesReturnActorLocator().salesReturnReturnButton.click();
    await this.page.waitForLoadState('networkidle');
    await expect(this.page.getByText(successMessageList().getSalesReturnSuccessMessage)).toBeVisible();
  }

    async verifyQuantityOnReturn(savePatientResponse: any, getMedicineResponse: any) {
    await this.getSalesReturnActorLocator().salesReturnPatientInput.click();
    await this.getSalesReturnActorLocator().salesReturnPatientInput.fill(savePatientResponse.patientName)
    await this.page.getByRole('gridcell', { name: savePatientResponse.patientNames }).first().click();
    await this.page.keyboard.press('Enter');
    await this.page.waitForLoadState('networkidle');
    await this.selectProduct(getMedicineResponse.medicineNameNospace)
  }
}