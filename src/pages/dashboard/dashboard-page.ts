import { expect, Page } from '@playwright/test'
import { APiEndpoints } from '../../constants/api-endpoints'
import { fakerUtils } from '../../utils/faker'
import { homeSelectors, dashboardFilterSelectors, salesByProductSelectors, salesOrderSelectors, commonFilterSelectors, salesReturnOrderSelectors, columnSelectors, salesSummarySelectors, salesDetailsSelectors, returnDetailsSelectors, modalSelectors, tooltipSelectors, moneyReceivedSelectors, grnPurchaseSelectors, stockSelectors, paymentSelectors, searchAndAddMedicine } from './dashboard-locators'
import { STAGED_ORDER_TEXT, searchModule } from '../../constants/test-constant'
import { PaymentMode } from '../../constants/enums'

export class DashboardPage {
  readonly page: Page
  private fakerData = fakerUtils()

  constructor(page: Page) {
    this.page = page
  }

  getColumnLocators = () => {
    return {
      columnSelectorButton: this.page.getByRole('button', { name: columnSelectors.COLUMN_SELECTOR_BUTTON }),
      selectAllCheckbox: this.page.getByRole('checkbox', { name: columnSelectors.SELECT_ALL_CHECKBOX })
    }
  }

  salesSummaryLocators = () => {
    return {
      totalSalesValue: this.page.getByTestId(salesSummarySelectors.TOTAL_SALES_VALUE),
      netSales: this.page.getByTestId(salesSummarySelectors.NET_SALES),
      netSalesReturn: this.page.getByTestId(salesSummarySelectors.NET_SALES_RETURN),
      netSalesInclusiveOfReturns: this.page.getByTestId(salesSummarySelectors.NET_SALES_INCLUSIVE_OF_RETURNS),
      earlierCreditReceived: this.page.getByTestId(salesSummarySelectors.EARLIER_CREDIT_RECEIVED),
      creditSales: this.page.getByTestId(salesSummarySelectors.CREDIT_SALES)
    }
  }

  salesDetailsLocators = () => {
    return {
      discount: this.page.getByTestId(salesDetailsSelectors.DISCOUNT),
      extraDiscount: this.page.getByTestId(salesDetailsSelectors.EXTRA_DISCOUNT),
      roundOff: this.page.getByTestId(salesDetailsSelectors.ROUND_OFF),
      margin: this.page.getByTestId(salesDetailsSelectors.MARGIN),
      netCostPrice: this.page.getByTestId(salesDetailsSelectors.NET_COST_PRICE),
      marginPercentage: this.page.getByTestId(salesDetailsSelectors.MARGIN_PERCENTAGE),
      noOfSalesBill: this.page.getByTestId(salesDetailsSelectors.NO_OF_SALES_BILL),
      SalesDetailStageOrderText: this.page.locator(salesDetailsSelectors.SALES_DETAIL_STAGE_ORDER_TEXT)
    }
  }

  returnDetailsLocators = () => {
    return {
      totalReturnsInSalesBill: this.page.getByTestId(returnDetailsSelectors.TOTAL_RETURNS_IN_SALES_BILL),
      totalSalesReturn: this.page.getByTestId(returnDetailsSelectors.TOTAL_SALES_RETURN),
      noOfBillsReturned: this.page.getByTestId(returnDetailsSelectors.NO_OF_BILLS_RETURNED)
    }
  }

  moneyReceivedLocators = () => {
    return {
      cashAmount: this.page.locator(moneyReceivedSelectors.CASH_AMOUNT).nth(0),
      cash: this.page.getByText(moneyReceivedSelectors.CASH, { exact: true }),
      earlierCredit: this.page.locator(moneyReceivedSelectors.EARLIER_CREDIT).nth(1)
    }
  }

  grnPurchaseLocators = () => {
    return {
      purchaseInsights: this.page.getByText(grnPurchaseSelectors.PURCHASE_INSIGHTS),
      purchaseDetails: this.page.getByText(grnPurchaseSelectors.PURCHASE_DETAILS),
      returnDetails: this.page.getByText(grnPurchaseSelectors.RETURN_DETAILS),
      billSummary: this.page.getByText(grnPurchaseSelectors.BILL_SUMMARY),
      grnPurchaseTab: this.page.getByTitle(grnPurchaseSelectors.GRN_PURCHASE_TAB)
    }
  }

  stockLocators = () => {
    return {
      otherStockDetails: this.page.getByText(stockSelectors.OTHER_STOCK_DETAILS),
      stockValues: this.page.getByText(stockSelectors.STOCK_VALUES),
      expiredStock: this.page.getByText(stockSelectors.EXPIRED_STOCK),
      stockAdjustments: this.page.getByText(stockSelectors.STOCK_ADJUSTMENTS),
      stockTab: this.page.getByTitle(stockSelectors.STOCK_TAB)
    }
  }

  paymentLocators = () => {
    return {
      paymentSummary: this.page.getByText(paymentSelectors.PAYMENT_SUMMARY),
      amountPayableToDistributors: this.page.getByText(paymentSelectors.AMOUNT_PAYABLE_TO_DISTRIBUTORS),
      receivableSummary: this.page.getByText(paymentSelectors.RECEIVABLE_SUMMARY),
      amountReceivableFrom: this.page.getByText(paymentSelectors.AMOUNT_RECEIVABLE_FROM),
      paymentsTab: this.page.getByTitle(paymentSelectors.PAYMENTS_TAB)
    }
  }


  tooltipLocators = () => {
    return {
      averageSalesValueToolTip: this.page.getByTestId(tooltipSelectors.AVERAGE_SALES_VALUE_TOOLTIP).getByTestId(tooltipSelectors.TOOLTIP_ICON),
      marginToolTip: this.page.getByTestId(tooltipSelectors.MARGIN_TOOLTIP).getByTestId(tooltipSelectors.TOOLTIP_ICON),
      marginPercentageToolTip: this.page.getByTestId(tooltipSelectors.MARGIN_PERCENTAGE_TOOLTIP).getByTestId(tooltipSelectors.TOOLTIP_ICON),
      cashToolTip: this.page.getByText(tooltipSelectors.CASH_TOOLTIP).getByTestId(tooltipSelectors.TOOLTIP_ICON),
      netSalesInclusiveOfReturnsToolTip: this.page.getByTestId(tooltipSelectors.NET_SALES_INCLUSIVE_OF_RETURNS_TOOLTIP).getByTestId(tooltipSelectors.TOOLTIP_ICON),
      netSalesReturnToolTip: this.page.getByTestId(tooltipSelectors.NET_SALES_RETURN_TOOLTIP).getByTestId(tooltipSelectors.TOOLTIP_ICON),
      netSalesToolTip: this.page.getByTestId(tooltipSelectors.NET_SALES_TOOLTIP).getByTestId(tooltipSelectors.TOOLTIP_ICON),
      totalSalesValueToolTip: this.page.getByTestId(tooltipSelectors.TOTAL_SALES_VALUE_TOOLTIP).getByTestId(tooltipSelectors.TOOLTIP_ICON),
      tooltip: this.page.getByRole('tooltip')
    }
  }

  homeLocators = () => {
    return {
      searchTextbox: this.page.getByRole('textbox', { name: homeSelectors.SEARCH_TEXTBOX }),
      dashBoardIcon: this.page.locator(homeSelectors.DASHBOARD_ICON),
    }
  }

  searchAndAddMedicineLocators = () => {
    return {
      searchField: this.page.locator(searchAndAddMedicine.SEARCH_FIELD),
      searchProduct: this.page.getByPlaceholder(searchAndAddMedicine.SEARCH_PRODUCT),
      searchedMedicineList: this.page.locator(searchAndAddMedicine.SEARCHED_MEDICINE_LIST),
      highlightedRow: this.page.locator(searchAndAddMedicine.HIGHLIGHTED_ROW).nth(1),
      deleteSelectedButton: this.page.getByRole('button', { name: searchAndAddMedicine.DELETE_SELECTED_BUTTON }),
      salesTab: this.page.getByTitle(searchAndAddMedicine.SALES_TAB).nth(0)
    }
  }
  getModalLocators = () => {
    return {
      closeTab: this.page.locator(modalSelectors.CLOSE_TAB),
      discardButton: this.page.locator(modalSelectors.DISCARD_BUTTON)
    }
  }

  dashboardFilterLocators = () => {
    return {
      userFilter: this.page.locator(dashboardFilterSelectors.USER_FILTER),
      startDatePicker: this.page.locator(dashboardFilterSelectors.START_DATE_PICKER),
      endDatePicker: this.page.locator(dashboardFilterSelectors.END_DATE_PICKER),
      getDataButton: this.page.locator(dashboardFilterSelectors.GET_DATA_BUTTON),
      refreshButton: this.page.getByRole('button', { name: dashboardFilterSelectors.REFRESH_BUTTON }),
      salesTitle: this.page.getByTitle(dashboardFilterSelectors.SALES_TITLE),
      dashboardTab: this.page.getByTitle(dashboardFilterSelectors.DASHBOARD_TAB),
      cancelIcon: this.page.getByTestId(dashboardFilterSelectors.CANCEL_ICON).nth(0)
    }
  }

  salesByProductLocators = () => {
    return {
      salesByProductIcon: this.page.getByAltText(salesByProductSelectors.SALES_BY_PRODUCT),
      salesAmt: this.page.getByTestId(salesByProductSelectors.SALES_AMT),
      totalAmt: this.page.getByTestId(salesByProductSelectors.TOTAL_AMT),
      totalReturn: this.page.getByTestId(salesByProductSelectors.TOTAL_RETURN),
      itemDiscount: this.page.getByTestId(salesByProductSelectors.ITEM_DISCOUNT),
      margin: this.page.getByTestId(salesByProductSelectors.MARGIN),
      roundOff: this.page.getByTestId(salesByProductSelectors.ROUND_OFF),
      paymentModeCombobox: this.page.getByRole('combobox', { name: salesByProductSelectors.PAYMENT_MODE_COMBOBOX })
    }
  }

  salesOrderLocators = () => {
    return {
      salesOrderIcon: this.page.getByAltText(salesOrderSelectors.SALES_ORDER),
      totalReturn: this.page.getByTestId(salesOrderSelectors.TOTAL_RETURN),
      itemDiscount: this.page.getByTestId(salesOrderSelectors.ITEM_DISCOUNT),
      roundOff: this.page.getByTestId(salesOrderSelectors.ROUND_OFF),
      totalAmt: this.page.getByTestId(salesOrderSelectors.TOTAL_AMT),
      salesAmt: this.page.getByTestId(salesOrderSelectors.SALES_AMT),
      serviceItem: this.page.getByTestId(salesOrderSelectors.SERVICE_ITEM)
    }
  }

  salesReturnOrderLocators = () => {
    return {
      salesReturnOrderIcon: this.page.getByAltText(salesReturnOrderSelectors.SALES_RETURN_ORDERS),
      totalReturnAmt: this.page.getByTestId(salesReturnOrderSelectors.TOTAL_AMOUNT),
      rowId: (i: number) => this.page.locator(salesReturnOrderSelectors.ROW_ID(i))
    }
  }

  commonFilterLocators = () => {
    return {
      altFFilterButton: this.page.getByRole('button', { name: commonFilterSelectors.ALT_F_FILTER_BUTTON }),
      startDateTextbox: this.page.getByRole('textbox', { name: commonFilterSelectors.START_DATE_TEXTBOX }),
      endDateTextbox: this.page.getByRole('textbox', { name: commonFilterSelectors.END_DATE_TEXTBOX }),
      limitTextbox: this.page.getByRole('textbox', { name: commonFilterSelectors.LIMIT_TEXTBOX }),
      applyFilter: this.page.getByRole('button', { name: commonFilterSelectors.APPLY_FILTER })
    }
  }

  async navigateToDashboard(adminUser: string, startDate: string, endDate: string) {
    await this.page.locator('body').press('Control+Space');
    await this.homeLocators().searchTextbox.click();
    await this.homeLocators().searchTextbox.fill(searchModule.DASHBOARD);
    await this.homeLocators().dashBoardIcon.click();
    await this.page.waitForLoadState('networkidle');
    await this.dashboardFilterLocators().startDatePicker.click();
    await this.dashboardFilterLocators().startDatePicker.fill(startDate);
    await this.dashboardFilterLocators().endDatePicker.click();
    await this.dashboardFilterLocators().endDatePicker.fill(endDate);
    await this.page.waitForLoadState('domcontentloaded');
    const paymentResponsePromise = this.page.waitForResponse(
      response => response.url().includes(APiEndpoints.DASHBOARD_PAYMENT_SUMMARY) && response.ok()
    );
    const salesResponsePromise = this.page.waitForResponse(
      response => response.url().includes(APiEndpoints.DASHBOARD_SALES_SUMMARY) && response.ok()
    );
    await this.dashboardFilterLocators().getDataButton.click();
    const paymentResponse = await paymentResponsePromise;
    const salesResponse = await salesResponsePromise;
    const paymentResponseData = await paymentResponse.json();
    const salesResponseData = await salesResponse.json();
    return { paymentResponseData, salesResponseData };

  }

  async waitForFilterButtonAndClick() {
    await this.page.waitForLoadState('domcontentloaded');
    const HighlightedRow = this.searchAndAddMedicineLocators().highlightedRow;
    if (await HighlightedRow.isVisible()) {
      await HighlightedRow.waitFor({ state: 'visible' });
    }
    await expect(this.commonFilterLocators().altFFilterButton).toBeVisible();
    await this.commonFilterLocators().altFFilterButton.waitFor({ state: 'attached' });
    await this.commonFilterLocators().altFFilterButton.click();
  }

  async modifyStartAndEndDate(startDate: string, endDate: string) {
    await this.commonFilterLocators().startDateTextbox.click();
    await this.commonFilterLocators().startDateTextbox.fill(startDate);
    await this.commonFilterLocators().endDateTextbox.click();
    await this.commonFilterLocators().endDateTextbox.fill(endDate);
  }

  async clearLimit() {
    await this.commonFilterLocators().limitTextbox.click();
    await this.commonFilterLocators().limitTextbox.press('Backspace');
    await this.commonFilterLocators().limitTextbox.press('Enter');
  }

  async applyCommonFilter() {
    const reportResponsePromise = this.page.waitForResponse(
      response => response.url().includes(APiEndpoints.REPORT_LIST_ENDPOINT) && response.ok()
    );
    await this.commonFilterLocators().applyFilter.click();
    const reportResponse = await reportResponsePromise;
    const reportResponseData = await reportResponse.json();
    return reportResponseData;
  }

  async navigateToReport(reportName: string, iconLocator: any) {
    const selectedRow = this.searchAndAddMedicineLocators().highlightedRow;
    if (await selectedRow.isVisible()) {
      await selectedRow.waitFor({ state: 'visible' });
    }
    await this.selectAllColumns();
    await this.page.locator('body').waitFor({ state: 'attached' });
    await this.page.locator('body').focus();
    await this.page.locator('body').press('Control+Space');
    await this.homeLocators().searchTextbox.click();
    await this.homeLocators().searchTextbox.fill(reportName);
    await iconLocator.click();
  }

  async selectAllColumns() {
    if (await this.getColumnLocators().columnSelectorButton.isVisible()) {
      await this.getColumnLocators().columnSelectorButton.click();
      await this.getColumnLocators().selectAllCheckbox.check();
    }
  }

  formatCurrencyValue(value: number): string {
    const formatted = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);

    if (value < 0 && formatted.includes('₹')) {
      return formatted.replace('₹-', '-₹');
    }

    return formatted;
  }

  async navigateToSalesByProduct() {
    await this.page.waitForLoadState('load');
    await this.navigateToReport(searchModule.SALES_BY_PRODUCT, this.salesByProductLocators().salesByProductIcon);
  }


  async navigateToSalesOrder() {
    await this.page.waitForLoadState('load');
    await this.navigateToReport(searchModule.SALES_ORDER_B2C, this.salesOrderLocators().salesOrderIcon);
  }

  async navigateToSalesReturnOrders() {
    await this.page.waitForLoadState('load');
    await this.navigateToReport(searchModule.SALES_RETURN_ORDERS, this.salesReturnOrderLocators().salesReturnOrderIcon);
  }


  async applySalesByProductFilter(startDate: string, endDate: string) {
    await this.navigateToSalesByProduct();
    await this.waitForFilterButtonAndClick()
    await this.modifyStartAndEndDate(startDate, endDate);
    await this.clearLimit();
    return await this.applyCommonFilter();
  }

  async applySalesOrderFilter(startDate: string, endDate: string, mode: boolean = false, paymentMode?: string) {
    await this.navigateToSalesOrder();
    await this.waitForFilterButtonAndClick()
    await this.modifyStartAndEndDate(startDate, endDate);
    if (mode) {
      await this.salesByProductLocators().paymentModeCombobox.click();
      await this.page.getByRole('option', { name: paymentMode }).click();
    }
    await this.clearLimit();
    return await this.applyCommonFilter();
  }

  async applySalesReturnOrdersFilter(startDate: string, endDate: string, mode: boolean = false, paymentMode?: string) {
    await this.navigateToSalesReturnOrders();
    await this.waitForFilterButtonAndClick()
    await this.modifyStartAndEndDate(startDate, endDate);
    if (mode) {
      await this.salesByProductLocators().paymentModeCombobox.click();
      await this.page.getByRole('option', { name: paymentMode }).click();
    }
    await this.clearLimit();
    return await this.applyCommonFilter();
  }


  async closeTab(tab: number) {
    await this.getModalLocators().closeTab.nth(tab).click()
    await this.getModalLocators().discardButton.click()
  }

  async getActualBillCount(): Promise<number> {
    let i = 0;
    let actualBillCount = 0;
    while (true) {
      const locator = this.salesReturnOrderLocators().rowId(i);
      const count = await locator.nth(1).count();
      if (count === 0) {
        break;
      }
      actualBillCount++;
      i++;
    }
    return actualBillCount;
  }

  async getCashModeAmount(startDate: string, endDate: string): Promise<number> {
    await this.applySalesOrderFilter(startDate, endDate, true, PaymentMode.CASH);
    const cashAmount = await this.salesOrderLocators().totalAmt.textContent();
    await this.closeTab(2);
    return parseFloat(cashAmount!.replace(/[₹,]/g, ''));
  }

  async getCashReturnAmount(startDate: string, endDate: string): Promise<number> {
    await this.applySalesReturnOrdersFilter(startDate, endDate, true, PaymentMode.CASH);
    const cashReturnAmount = await this.salesReturnOrderLocators().totalReturnAmt.textContent();
    await this.closeTab(2);
    return parseFloat(cashReturnAmount!.replace(/[₹,]/g, ''));
  }

  async calculateCashAmount(startDate: string, endDate: string): Promise<number> {
    const cashModeAmount = await this.getCashModeAmount(startDate, endDate);
    const cashReturnAmount = await this.getCashReturnAmount(startDate, endDate);
    return cashModeAmount - cashReturnAmount;
  }

  async verifyDashboardElementsAfterRefresh() {
    await expect(this.dashboardFilterLocators().salesTitle).toBeVisible();
    await expect(this.salesSummaryLocators().totalSalesValue).toBeVisible();
    await expect(this.salesSummaryLocators().netSalesInclusiveOfReturns).toBeVisible();
    await expect(this.salesSummaryLocators().earlierCreditReceived).toBeVisible();
    await expect(this.returnDetailsLocators().noOfBillsReturned).toBeVisible();
    await expect(this.returnDetailsLocators().totalReturnsInSalesBill).toBeVisible();
    await expect(this.returnDetailsLocators().totalSalesReturn).toBeVisible();
    await expect(this.salesDetailsLocators().noOfSalesBill).toBeVisible();
    await expect(this.salesDetailsLocators().margin).toBeVisible();
    await expect(this.salesDetailsLocators().netCostPrice).toBeVisible();
    await expect(this.moneyReceivedLocators().cash).toBeVisible();
  }

  async verifyGrnPurchaseElements() {
    await expect(this.grnPurchaseLocators().purchaseInsights).toBeVisible();
    await expect(this.grnPurchaseLocators().purchaseDetails).toBeVisible();
    await expect(this.grnPurchaseLocators().returnDetails).toBeVisible();
    await expect(this.grnPurchaseLocators().billSummary).toBeVisible();
  }

  async verifyStockElements() {
    await expect(this.stockLocators().otherStockDetails).toBeVisible();
    await expect(this.stockLocators().stockValues).toBeVisible();
    await expect(this.stockLocators().expiredStock).toBeVisible();
    await expect(this.stockLocators().stockAdjustments).toBeVisible();
  }

  async verifyPaymentElements() {
    await expect(this.paymentLocators().paymentSummary).toBeVisible();
    await expect(this.paymentLocators().amountPayableToDistributors).toBeVisible();
    await expect(this.paymentLocators().receivableSummary).toBeVisible();
    await expect(this.paymentLocators().amountReceivableFrom).toBeVisible();
  }

  async addMedicineToSalesBill(medicineNameNospace: string, medicineNameDetailed: string, salesBillPage: any) {
    await this.page.locator('body').press('F1');
    await expect(this.searchAndAddMedicineLocators().salesTab).toBeVisible();
    await salesBillPage.getSearchAndAddMedicineLocator().searchField.click();
    await salesBillPage.getSearchAndAddMedicineLocator().searchProduct.fill(medicineNameNospace);
    await expect(this.page.getByRole('gridcell', { name: medicineNameDetailed, exact: true })).toBeVisible();
    await this.page.getByRole('gridcell', { name: medicineNameDetailed, exact: true }).click();
    await this.page.getByRole('gridcell', { name: medicineNameDetailed, exact: true }).press('Enter');
    await expect(salesBillPage.getSearchAndAddMedicineLocator().added_product).toBeVisible();
  }

  async verifyStagedOrdersWithItems(medicineNameNospace: string, medicineNameDetailed: string, salesBillPage: any) {
    await this.addMedicineToSalesBill(medicineNameNospace, medicineNameDetailed, salesBillPage);
    await this.dashboardFilterLocators().dashboardTab.click();
    await expect(this.salesDetailsLocators().SalesDetailStageOrderText).toHaveText(STAGED_ORDER_TEXT);
    await this.searchAndAddMedicineLocators().salesTab.click();
    await salesBillPage.getSearchAndAddMedicineLocator().checkbox(1).click();
    await this.searchAndAddMedicineLocators().deleteSelectedButton.click();
    await this.closeTab(2);
    await expect(this.salesDetailsLocators().SalesDetailStageOrderText).not.toBeVisible();
  }

}