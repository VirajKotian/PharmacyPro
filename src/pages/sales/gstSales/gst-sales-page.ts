import { APIRequestContext, Download, expect, Locator, Page } from "@playwright/test"
import { CommonFieldPage } from "../../common/common-page"
import { columnLocators, filterDrawerLocators, gstSalesSummaryLocators } from "./locators"
import { APiEndpoints } from "../../../constants/api-endpoints"
import { getReportList } from "../../../utils/medicine-api"

export class GstSalesPage {
    readonly page: Page
    readonly commonFieldPage: CommonFieldPage
  
    constructor(page: Page) {
      this.page = page
      this.commonFieldPage = new CommonFieldPage(page)
    }

    getColumnLocators = () => {
        return {
            columnDropdownButton: this.page.getByTestId(columnLocators.COLUMN_DROPDOWN_BUTTON),
            columnDropdownModal: this.page.getByTestId(columnLocators.COLUMN_DROPDOWN_MODAL),
            columnSelectAllCheckbox: this.page.getByTestId(columnLocators.COLUMN_SELECT_ALL_CHECKBOX)
        }
    }

    getGstSalesSummaryLocators = () => {
        return {
            totalAmount: this.page.getByTestId(gstSalesSummaryLocators.TOTAL_AMOUNT),
            netGst: this.page.getByTestId(gstSalesSummaryLocators.NET_GST),
            netProfit: this.page.getByTestId(gstSalesSummaryLocators.NET_PROFIT),
            grossProfit: this.page.getByTestId(gstSalesSummaryLocators.GROSS_PROFIT),
            quickExport: this.page.getByTestId(gstSalesSummaryLocators.QUICK_EXPORT),
            totalAmountValue: this.page.getByTestId(gstSalesSummaryLocators.TOTAL_AMOUNT_VALUE),
            netGstValue: this.page.getByTestId(gstSalesSummaryLocators.NET_GST_VALUE),
            netProfitValue: this.page.getByTestId(gstSalesSummaryLocators.NET_PROFIT_VALUE),
            grossProfitValue: this.page.getByTestId(gstSalesSummaryLocators.GROSS_PROFIT_VALUE),
            refreshButton: this.page.getByTestId(gstSalesSummaryLocators.REFRESH_BUTTON),
            gstSalesSummary: this.page.getByTestId(gstSalesSummaryLocators.GST_SALES_SUMMARY),
        }
    }

    getFilterDrawerLocators = () => {
        return {
            filterButton: this.page.getByTestId(filterDrawerLocators.FILTER_BUTTON),
            filterDrawer: this.page.getByTestId(filterDrawerLocators.FILTER_DRAWER),
            filterStartDate: this.page.getByTestId(filterDrawerLocators.FILTER_START_DATE),
            filterEndDate: this.page.getByTestId(filterDrawerLocators.FILTER_END_DATE),
            filterUser: this.page.getByTestId(filterDrawerLocators.FILTER_USER),
            filterPatient: this.page.getByTestId(filterDrawerLocators.FILTER_PATIENT),
            filterPaymentMode: this.page.getByTestId(filterDrawerLocators.FILTER_PAYMENT_MODE),
            filterTerminal: this.page.getByTestId(filterDrawerLocators.FILTER_TERMINAL),
            filterSortBy: this.page.getByTestId(filterDrawerLocators.FILTER_SORT_BY),
            filterLimit: this.page.getByTestId(filterDrawerLocators.FILTER_LIMIT),
            filterTransactionType: this.page.getByTestId(filterDrawerLocators.FILTER_TRANSACTION_TYPE),
            filterApplyButton: this.page.getByTestId(filterDrawerLocators.FILTER_APPLY_BUTTON),
            listbox: this.page.getByTestId(filterDrawerLocators.LISTBOX),
        }
    }

    async columnDropdown() {
        await this.getColumnLocators().columnDropdownButton.click()
        await expect(this.getColumnLocators().columnDropdownModal).toBeVisible()
        await expect(this.getColumnLocators().columnSelectAllCheckbox).toBeVisible()
        await this.getColumnLocators().columnSelectAllCheckbox.click()    
    }

    async verifyRefreshButton() {
        const reportListResponsePromise = this.page.waitForResponse(
            (response) =>
              response.url().includes(APiEndpoints.REPORT_LIST_ENDPOINT) &&
              response.status() === 200
          );
          const reportListResponse = await reportListResponsePromise;
          expect(reportListResponse).toBeTruthy();
    }

    async quickExport(download: Download) {
        const fileName = download.suggestedFilename();
        await download.saveAs(`./downloads/${fileName}`);
    }

    async filterDrawer() {
        await this.getFilterDrawerLocators().filterButton.click();
        await expect(this.getFilterDrawerLocators().filterDrawer).toBeVisible();
    }

    async filtersVisibility() {
        await expect(this.getFilterDrawerLocators().filterStartDate).toBeVisible();
        await expect(this.getFilterDrawerLocators().filterEndDate).toBeVisible();
        await expect(this.getFilterDrawerLocators().filterUser).toBeVisible();
        await expect(this.getFilterDrawerLocators().filterPatient).toBeVisible();
        await expect(this.getFilterDrawerLocators().filterPaymentMode).toBeVisible();
        await expect(this.getFilterDrawerLocators().filterTerminal).toBeVisible();
        await expect(this.getFilterDrawerLocators().filterSortBy).toBeVisible();
        await expect(this.getFilterDrawerLocators().filterLimit).toBeVisible();
        await expect(this.getFilterDrawerLocators().filterTransactionType).toBeVisible();
    }

    async expectAmountToMatch(locator: Locator, expectedAmount: number) {
        const expectedText = expectedAmount >= 0
          ? `₹${Math.abs(expectedAmount).toFixed(2)}`
          : `-₹${Math.abs(expectedAmount).toFixed(2)}`;
      
        const uiText = await locator.textContent();
        const normalizedText = uiText?.replace(/,/g, '');
      
        expect(normalizedText).toBe(expectedText);
      }
      
    async checkSummaryAfterFilter(reportListResponse: any) {
        await this.expectAmountToMatch(this.getGstSalesSummaryLocators().totalAmountValue, reportListResponse.summary.amount);
        await this.expectAmountToMatch(this.getGstSalesSummaryLocators().netGstValue, reportListResponse.summary.tax);
        await this.expectAmountToMatch(this.getGstSalesSummaryLocators().netProfitValue, reportListResponse.summary.net_profit);
        await this.expectAmountToMatch(this.getGstSalesSummaryLocators().grossProfitValue, reportListResponse.summary.gross_profit);
    }

    formatDate = (date: Date) =>
        date.toLocaleDateString('en-GB').split('/').map(num => num.padStart(2, '0')).join('/');

    async checkSummaryAfterFilterWithPaymentMode(request: APIRequestContext, token: string, sevenDaysAgo: Date, today: Date, paymentMode: string) {
        await this.filterDrawer();
        await this.filtersVisibility();
        await this.getFilterDrawerLocators().filterPaymentMode.click();
        await this.page.getByRole('option', { name: paymentMode }).click();
        await this.page.keyboard.press('Enter')
        await this.getFilterDrawerLocators().filterApplyButton.click();
        const reportListResponse = await getReportList(request, token, this.formatDate(sevenDaysAgo), this.formatDate(today),'','','',paymentMode);
        expect(reportListResponse).toBeTruthy();        
        await this.checkSummaryAfterFilter(reportListResponse);
    }

    async checkSummaryAfterFilterWithTransactionType(request: APIRequestContext, token: string, sevenDaysAgo: Date, today: Date, transactionType: string) {
        await this.filterDrawer();
        await this.filtersVisibility();
        await this.getFilterDrawerLocators().filterTransactionType.click();
        await this.page.getByRole('option', { name: transactionType }).click();
        await this.page.keyboard.press('Escape')
        await this.getFilterDrawerLocators().filterApplyButton.click();
        const reportListResponse = await getReportList(request, token, this.formatDate(sevenDaysAgo), this.formatDate(today),transactionType);
        expect(reportListResponse).toBeTruthy();        
        await this.checkSummaryAfterFilter(reportListResponse);
    }

    
      
}