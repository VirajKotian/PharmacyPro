import { expect, Page, test } from '@playwright/test'
import { getDateRangeForTesting, getDateRangeForAPI } from '../utils/user-data'
import { getUserData, setUserSessionData } from '../utils/user-data'
import { fakerUtils } from '../utils/faker'
import { SalesOrderPage } from '../pages/sales/sales-order/sales-order-page'
import { getRandomAvailableMedicine, getDashboardSalesSummary } from '../utils/medicine-api'
import { SalesBillPage } from '../pages/sales/sales-bill/sales-bill-page'
import { UserFilter, TooltipFormulas, PaymentMode } from '../constants/enums'
import { DashboardPage } from '../pages/dashboard/dashboard-page'

test.describe('Verify Dashboard data', () => {
    let page: Page
    let salesBillPage: SalesBillPage
    let salesOrderPage: SalesOrderPage
    let dashboardPage: DashboardPage
    let salesSummaryResponse: any
    let getMedicineResponse: any

    const fakerData = fakerUtils()
    const nextYear = (new Date().getFullYear() + 1).toString().slice(-2)
    const { token, _u, _z } = getUserData(['token', '_u', '_z'])
    const adminUser = 'admin'
    const { startDateApi, endDateApi } = getDateRangeForAPI(7);
    const { startDate, endDate } = getDateRangeForTesting(7);

    test.beforeAll(async ({ browser, request }) => {
        page = await browser.newPage()
        await page.goto(`${process.env.PORTAL_URL!}/terminal/pharmacyPro`)
        await setUserSessionData(page, { token, _u, _z })
        dashboardPage = new DashboardPage(page)
        salesBillPage = new SalesBillPage(page)
        salesOrderPage = new SalesOrderPage(page)
        getMedicineResponse = await getRandomAvailableMedicine(request, token, true)
        salesSummaryResponse = await getDashboardSalesSummary(
            request,
            token,
            //adminUser,
            startDateApi,
            endDateApi
        );

    });

    test.beforeEach(async () => {
      await dashboardPage.navigateToDashboard(adminUser, startDate, endDate);
    });

    test.afterEach(async () => {
        await dashboardPage.closeTab(1);
    });

    test.afterAll(async () => {
        await page.close()
    });

    test("Verify user is getting exact Total sales value in Sales Summary with respect to other sales report tab", async () => {
        const response = salesSummaryResponse.salesDetails.totalAmountOnMrpWithService;
        const expectedTotalSalesValue = dashboardPage.formatCurrencyValue(response);
        const totalSalesValue = await dashboardPage.salesSummaryLocators().totalSalesValue.textContent();
        await expect(expectedTotalSalesValue).toBe(totalSalesValue!.toString());
        await dashboardPage.applySalesByProductFilter(startDate, endDate);
        await expect(dashboardPage.salesByProductLocators().salesAmt).toHaveText(expectedTotalSalesValue);
        await salesOrderPage.closeTab(2);
    });

        //There is a bug in this Formula also the Formula is not correct
    //(TotalSalesValue = salesFromProductsValue + salesFromServiceItemsValue - totalReturnsValue)
    test("Verify user is getting Exact info tooltip when user hovers on i icon of Total Sales Value", async () => {
        await dashboardPage.tooltipLocators().totalSalesValueToolTip.hover();
        await expect(dashboardPage.tooltipLocators().tooltip).toHaveText(TooltipFormulas.TOTAL_SALES_VALUE)
    });


    //There is a bug in this Formula also the Formula is not correct
    //(TotalSalesValue = salesFromProductsValue + salesFromServiceItemsValue - totalReturnsValue)
    test("Verify user is getting exact calculated value of Total sales as per formula and Dashboard elements", async () => {
        const totalSalesValue = await dashboardPage.salesSummaryLocators().totalSalesValue.textContent();
        await dashboardPage.applySalesOrderFilter(startDate, endDate);
        const salesFromProducts = await dashboardPage.salesOrderLocators().salesAmt.textContent();
        const salesFromServiceItems = await dashboardPage.salesOrderLocators().serviceItem.textContent();
        const totalReturns = await dashboardPage.salesOrderLocators().totalReturn.textContent();
        const salesFromProductsValue = parseFloat(salesFromProducts!.replace(/[₹,]/g, ''));
        const salesFromServiceItemsValue = parseFloat(salesFromServiceItems!.replace(/[₹,]/g, ''));
        const totalReturnsValue = parseFloat(totalReturns!.replace(/[₹,]/g, ''));
        const calculatedTotalSalesValue = salesFromProductsValue + salesFromServiceItemsValue - totalReturnsValue;
        const formattedCalculatedValue = dashboardPage.formatCurrencyValue(calculatedTotalSalesValue);
        await expect(formattedCalculatedValue).toBe(totalSalesValue!.toString());
    });

    test("Verify user is getting Exact Net Sales value in Sales Summary with respect to Total amount in Sales Order", async () => {
        const response = salesSummaryResponse.salesSummary.totalSalesAmount;
        const expectedNetSalesValue = dashboardPage.formatCurrencyValue(response);
        const NetSalesValue = await dashboardPage.salesSummaryLocators().netSales.textContent();
        await expect(expectedNetSalesValue).toBe(NetSalesValue!.toString());
        await dashboardPage.applySalesOrderFilter(startDate, endDate);
        await expect(dashboardPage.salesOrderLocators().totalAmt).toHaveText(expectedNetSalesValue);
        await salesOrderPage.closeTab(2);

    });

    test("Verify user is getting Exact Net Sales value in Sales Summary with respect to Total amount in Sales By Product", async () => {
        const response = salesSummaryResponse.salesSummary.totalSalesAmount;
        const expectedNetSalesValue = dashboardPage.formatCurrencyValue(response);
        const NetSalesValue = await dashboardPage.salesSummaryLocators().netSales.textContent();
        await expect(expectedNetSalesValue).toBe(NetSalesValue!.toString());
        await dashboardPage.applySalesByProductFilter(startDate, endDate);
        await expect(dashboardPage.salesByProductLocators().totalAmt).toHaveText(expectedNetSalesValue);
        await salesOrderPage.closeTab(2);
    });


    test("Verify user is getting Exact info tooltip when user hovers on i icon of Net Sales", async () => {
        await dashboardPage.tooltipLocators().netSalesToolTip.hover();
        await expect(dashboardPage.tooltipLocators().tooltip).toHaveText(TooltipFormulas.NET_SALES)

    });

    test("Verify user is getting exact calculated value of Net Sales as per formula and Dashboard elements", async () => {
        const netSalesValue = await dashboardPage.salesSummaryLocators().netSales.textContent();
        const totalSalesValue = await dashboardPage.salesSummaryLocators().totalSalesValue.textContent();
        const discount = await dashboardPage.salesDetailsLocators().discount.textContent();
        const extraDiscount = await dashboardPage.salesDetailsLocators().extraDiscount.textContent();
        const roundOff = await dashboardPage.salesDetailsLocators().roundOff.textContent();
        const totalSalesValueNum = parseFloat(totalSalesValue!.replace(/[₹,]/g, ''));
        const discountValue = parseFloat(discount!.replace(/[₹,]/g, ''));
        const extraDiscountValue = parseFloat(extraDiscount!.replace(/[₹,]/g, ''));
        const roundOffValue = parseFloat(roundOff!.replace(/[₹,]/g, ''));
        const calculatedNetSalesValue = totalSalesValueNum - discountValue - extraDiscountValue + roundOffValue;
        const formattedCalculatedValue = dashboardPage.formatCurrencyValue(calculatedNetSalesValue);
        await expect(formattedCalculatedValue).toBe(netSalesValue!.toString());

    });

    test("Verify user is getting Exact Net Sales Return in Sales Summary with respect to Total return in Sales By Product", async () => {
        const response = salesSummaryResponse.salesSummary.netSalesReturn;
        const expectedNetSaleReturn = dashboardPage.formatCurrencyValue(response);
        const netSalesReturn = await dashboardPage.salesSummaryLocators().netSalesReturn.textContent();
        await expect(expectedNetSaleReturn).toBe(netSalesReturn!.toString());
        await dashboardPage.applySalesByProductFilter(startDate, endDate);
        await expect(dashboardPage.salesByProductLocators().totalReturn).toHaveText(expectedNetSaleReturn);
        await salesOrderPage.closeTab(2);
    });

    test("Verify user is getting Exact info tooltip when user hovers on i icon of Net Sales Return", async () => {
        await dashboardPage.tooltipLocators().netSalesReturnToolTip.hover();
        await expect(dashboardPage.tooltipLocators().tooltip).toHaveText(TooltipFormulas.NET_SALES_RETURN)

    });

    test("Verify user is getting exact calculated value of Net Sales Return as per formula and Dashboard elements", async () => {
        const netSalesReturn = await dashboardPage.salesSummaryLocators().netSalesReturn.textContent();
        const totalReturnsInSalesBill = await dashboardPage.returnDetailsLocators().totalReturnsInSalesBill.textContent();
        const totalSalesReturn = await dashboardPage.returnDetailsLocators().totalSalesReturn.textContent();
        const totalReturnsInSalesBillValue = parseFloat(totalReturnsInSalesBill!.replace(/[₹,]/g, ''));
        const totalSalesReturnValue = parseFloat(totalSalesReturn!.replace(/[₹,]/g, ''));
        const calculatedNetSalesReturnValue = totalReturnsInSalesBillValue + totalSalesReturnValue;
        const formattedCalculatedValue = dashboardPage.formatCurrencyValue(calculatedNetSalesReturnValue);
        await expect(formattedCalculatedValue).toBe(netSalesReturn!.toString());
    });

    test("Verify user is getting exact Net Sales(Inclusive of returns) value in Sales Summary with respect Dashboard element", async () => {
        const response = salesSummaryResponse.salesSummary.totalNetSalesInclusiveOfReturns;
        const expectedNetSalesInclusive = dashboardPage.formatCurrencyValue(response);
        const netSalesInclusive = await dashboardPage.salesSummaryLocators().netSalesInclusiveOfReturns.textContent();
        await expect(expectedNetSalesInclusive).toBe(netSalesInclusive!.toString());
    });

    test("Verify user is getting Exact info tooltip formula when user hovers on i icon of Net Sales(Inclusive of returns) Value", async () => {
        await dashboardPage.tooltipLocators().netSalesInclusiveOfReturnsToolTip.hover();
        await expect(dashboardPage.tooltipLocators().tooltip).toHaveText(TooltipFormulas.NET_SALES_INCLUSIVE_OF_RETURNS)

    });

    test("Verify user is getting exact calculated value of Net Sales(Inclusive of returns) as per formula and Dashboard elements", async () => {
        const netSalesInclusive = await dashboardPage.salesSummaryLocators().netSalesInclusiveOfReturns.textContent();
        const netSales = await dashboardPage.salesSummaryLocators().netSales.textContent();
        const totalSalesReturn = await dashboardPage.returnDetailsLocators().totalSalesReturn.textContent();
        const netSalesValue = parseFloat(netSales!.replace(/[₹,]/g, ''));
        const totalSalesReturnValue = parseFloat(totalSalesReturn!.replace(/[₹,]/g, ''));
        const calculatedNetSalesInclusiveValue = netSalesValue - totalSalesReturnValue;
        const formattedCalculatedValue = dashboardPage.formatCurrencyValue(calculatedNetSalesInclusiveValue);
        await expect(formattedCalculatedValue).toBe(netSalesInclusive!.toString());
    });

    test("Verify user is getting exact Credit Sales value in Sales Summary", async () => {
        const response = salesSummaryResponse.salesSummary.creditSales;
        const expectedCreditSales = dashboardPage.formatCurrencyValue(response);
        const creditSales = await dashboardPage.salesSummaryLocators().creditSales.textContent();
        await expect(expectedCreditSales).toBe(creditSales!.toString());
    });


    test("Verify user is getting exact Credit Sales value  with respect to sales Order credit filter Total Amount", async () => {
        const response = salesSummaryResponse.salesSummary.creditSales;
        const expectedCreditSales = dashboardPage.formatCurrencyValue(response);
        const creditSales = await dashboardPage.salesSummaryLocators().creditSales.textContent();
        await expect(expectedCreditSales).toBe(creditSales!.toString());
        await dashboardPage.applySalesOrderFilter(startDate, endDate, true, PaymentMode.CREDIT);
        await expect(dashboardPage.salesOrderLocators().totalAmt).toHaveText(expectedCreditSales);
        await salesOrderPage.closeTab(2);
    });

    test("Verify user is getting exact Earlier Credit Received in Sales Summary", async () => {
        const response = salesSummaryResponse.salesSummary.earlierCredit;
        const expectedEarlierCredit = dashboardPage.formatCurrencyValue(response);
        const earlierCredit = await dashboardPage.salesSummaryLocators().earlierCreditReceived.textContent();
        await expect(expectedEarlierCredit).toBe(earlierCredit!.toString());
    });

    test("Verify user is getting exact count of No. of Bills Returned with respect to sales return orders", async () => {
        const response = salesSummaryResponse.returnDetails.numberOfBill;
        const expectedNumberOfReturnBill = response.toString();
        const noOfReturnedBills = await dashboardPage.returnDetailsLocators().noOfBillsReturned.textContent();
        await expect(expectedNumberOfReturnBill).toBe(noOfReturnedBills!.toString()); 
        await dashboardPage.applySalesReturnOrdersFilter(startDate, endDate);
        const actualBillCount = await dashboardPage.getActualBillCount();
        await expect(actualBillCount.toString()).toBe(expectedNumberOfReturnBill);
        await dashboardPage.closeTab(2);
    });


    test("Verify user is getting Exact Total Returns in Sales Bill with respect to Total return in Sales Order", async () => {
        const response = salesSummaryResponse.salesSummary.totalReturnAmountInSales;
        const expectedtotalReturnAmountInSales = dashboardPage.formatCurrencyValue(response);
        const totalReturnAmountInSales = await dashboardPage.returnDetailsLocators().totalReturnsInSalesBill.textContent();
        await expect(totalReturnAmountInSales).toBe(expectedtotalReturnAmountInSales!.toString());
        await dashboardPage.applySalesOrderFilter(startDate, endDate);
        await expect(dashboardPage.salesOrderLocators().totalReturn).toHaveText(expectedtotalReturnAmountInSales);
        await salesOrderPage.closeTab(2);
    });

    test("Verify user is getting Exact Total Sales Return with respect to Total Amount in Sales Return report", async () => {
        const response = salesSummaryResponse.salesSummary.totalReturnAmount;
        const expectedtotalReturnAmount = dashboardPage.formatCurrencyValue(response);
        const totalSalesReturn = await dashboardPage.returnDetailsLocators().totalSalesReturn.textContent();
        await expect(totalSalesReturn).toBe(expectedtotalReturnAmount!.toString());
        await dashboardPage.applySalesReturnOrdersFilter(startDate, endDate);
        await expect(dashboardPage.salesReturnOrderLocators().totalReturnAmt).toHaveText(expectedtotalReturnAmount);
        await salesOrderPage.closeTab(2);
    });

    test("Verify user is getting exact count of No. of Sales Bill Returned with respect to other sales report tab", async () => {
        const response = salesSummaryResponse.salesDetails.numberOfBill;
        const expectedNumberOfSalesBill = response.toString();
        const noOfSalesBills = await dashboardPage.salesDetailsLocators().noOfSalesBill.textContent();
        await expect(expectedNumberOfSalesBill).toBe(noOfSalesBills!.toString()); 
        await dashboardPage.applySalesOrderFilter(startDate, endDate);
        const actualBillCount = await dashboardPage.getActualBillCount();
        await expect(actualBillCount.toString()).toBe(expectedNumberOfSalesBill);
        await dashboardPage.closeTab(2);
    });

    test("Verify user is getting exact Discount value with respect to Item discount in Sales Order tab", async () => {
        const response = salesSummaryResponse.salesDetails.discount;
        const expectedDiscount = dashboardPage.formatCurrencyValue(response);
        const discountValue = await dashboardPage.salesDetailsLocators().discount.textContent();
        await expect(expectedDiscount).toBe(discountValue!.toString());
        await dashboardPage.applySalesByProductFilter(startDate, endDate);
        await expect(dashboardPage.salesOrderLocators().itemDiscount).toHaveText(expectedDiscount);
        await dashboardPage.closeTab(2);

    });

    test("Verify user is getting exact Discount value with respect to Item discount in Sales By Product tab", async () => {
        const response = salesSummaryResponse.salesDetails.discount;
        const expectedDiscount = dashboardPage.formatCurrencyValue(response);
        const discountValue = await dashboardPage.salesDetailsLocators().discount.textContent();
        await expect(expectedDiscount).toBe(discountValue!.toString());
        await dashboardPage.applySalesByProductFilter(startDate, endDate);
        await expect(dashboardPage.salesByProductLocators().itemDiscount).toHaveText(expectedDiscount);
        await dashboardPage.closeTab(2);

    });

    test("Verify user is getting exact Extra Discount recieved in Sales Details", async () => {
        const response = salesSummaryResponse.salesDetails.extraDiscount;
        const expectedExtraDiscount = dashboardPage.formatCurrencyValue(response);
        const extraDiscountValue = await dashboardPage.salesDetailsLocators().extraDiscount.textContent();
        await expect(expectedExtraDiscount).toBe(extraDiscountValue!.toString());
    });

    test("Verify user is getting Exact info tooltip when user hovers on i icon of  Average Sales Value", async () => {
        await dashboardPage.tooltipLocators().averageSalesValueToolTip.hover();
        await expect(dashboardPage.tooltipLocators().tooltip).toHaveText(TooltipFormulas.AVERAGE_SALES_VALUE)
    });

    test("Verify user is getting exact calculated value of  Average Sales value as per formula and Dashboard elements", async () => {
        const netSalesValue = await dashboardPage.salesSummaryLocators().netSales.textContent();
        const noOfSalesBill = await dashboardPage.salesDetailsLocators().noOfSalesBill.textContent();
        const netSalesNum = parseFloat(netSalesValue!.replace(/[₹,]/g, ''));
        const noOfSalesBillNum = parseFloat(noOfSalesBill!.replace(/[,]/g, ''));
        const calculatedAverageSalesValue = netSalesNum / noOfSalesBillNum;
        const formattedCalculatedValue = dashboardPage.formatCurrencyValue(calculatedAverageSalesValue);
        const averageSalesValue = await page.getByTestId('average-sales-value').textContent();
        await expect(formattedCalculatedValue).toBe(averageSalesValue!.toString());
    });

    test("Verify user is getting exact Margin value with respect to Margin in Sales By Product Tab", async () => {
        const response = salesSummaryResponse.salesDetails.margin;
        let expectedMargin = dashboardPage.formatCurrencyValue(response)
        const marginValue = await dashboardPage.salesDetailsLocators().margin.textContent();
        await expect(expectedMargin).toBe(marginValue!.toString());
        expectedMargin = expectedMargin.replace('₹', '');
        await dashboardPage.applySalesByProductFilter(startDate, endDate);
        await expect(dashboardPage.salesByProductLocators().margin).toHaveText(expectedMargin);
        await dashboardPage.closeTab(2);
    });

    test("Verify user is getting Exact info tooltip when user hovers on i icon of  Margin in Sales Details", async () => {
        await dashboardPage.tooltipLocators().marginToolTip.hover();
        await expect(dashboardPage.tooltipLocators().tooltip).toHaveText(TooltipFormulas.MARGIN)
    });

    test("Verify user is getting exact calculated value of Margin as per formula and Dashboard elements", async () => {
        const netSalesInclusiveOfReturns = await dashboardPage.salesSummaryLocators().netSalesInclusiveOfReturns.textContent();
        const netCostPrice = await dashboardPage.salesDetailsLocators().netCostPrice.textContent();
        const netSalesInclusiveValue = parseFloat(netSalesInclusiveOfReturns!.replace(/[₹,]/g, ''));
        const netCostPriceValue = parseFloat(netCostPrice!.replace(/[₹,]/g, ''));
        const calculatedMarginValue = netSalesInclusiveValue - netCostPriceValue;
        const formattedCalculatedValue = dashboardPage.formatCurrencyValue(calculatedMarginValue);
        const marginValue = await dashboardPage.salesDetailsLocators().margin.textContent();
        await expect(formattedCalculatedValue).toBe(marginValue!.toString());
    });

    test("Verify user is getting Exact Net Cost Price as required in Sales Details", async () => {
        const response = salesSummaryResponse.salesDetails.netCostPrice;
        const expectedNetCostPrice = dashboardPage.formatCurrencyValue(response);
        const netCostPrice = await dashboardPage.salesDetailsLocators().netCostPrice.textContent();
        await expect(expectedNetCostPrice).toBe(netCostPrice!.toString());
    });

    test("Verify user is getting Exact Round Off with respect to Round off in Sales By product tab", async () => {
        const response = salesSummaryResponse.salesDetails.roff;
        const expectedRoundOff = dashboardPage.formatCurrencyValue(response);
        const roundOffValue = await dashboardPage.salesDetailsLocators().roundOff.textContent();
        await expect(expectedRoundOff).toBe(roundOffValue!.toString());
        await dashboardPage.applySalesByProductFilter(startDate, endDate);
        await expect(dashboardPage.salesByProductLocators().roundOff).toHaveText(expectedRoundOff);
        await dashboardPage.closeTab(2);
    });

    test("Verify user is getting Exact Round Off with respect to Round off in Sales Order tab", async () => {
        const response = salesSummaryResponse.salesDetails.roff;
        const expectedRoundOff = dashboardPage.formatCurrencyValue(response);
        const roundOffValue = await dashboardPage.salesDetailsLocators().roundOff.textContent();
        await expect(expectedRoundOff).toBe(roundOffValue!.toString());
        await dashboardPage.applySalesOrderFilter(startDate, endDate);
        await expect(dashboardPage.salesOrderLocators().roundOff).toHaveText(expectedRoundOff);
        await dashboardPage.closeTab(2);
    });

    test("Verify user is getting Exact info tooltip when user hovers on i icon of  Margin percent in Sales Details", async () => {
        await dashboardPage.tooltipLocators().marginPercentageToolTip.hover();
        await expect(dashboardPage.tooltipLocators().tooltip).toHaveText(TooltipFormulas.MARGIN_PERCENTAGE)
    });

    test("Verify user is getting exact calculated value of Margin percent as per formula and Dashboard elements", async () => {
        const marginValue = await dashboardPage.salesDetailsLocators().margin.textContent();
        const netSalesInclusiveOfReturns = await dashboardPage.salesSummaryLocators().netSalesInclusiveOfReturns.textContent();
        const marginNum = parseFloat(marginValue!.replace(/[₹,]/g, ''));
        const netSalesInclusiveValue = parseFloat(netSalesInclusiveOfReturns!.replace(/[₹,]/g, ''));
        const calculatedMarginPercent = (marginNum / netSalesInclusiveValue) * 100;
        const formattedCalculatedValue = calculatedMarginPercent.toFixed(2) + '%';
        const marginPercentValue = await dashboardPage.salesDetailsLocators().marginPercentage.textContent();
        await expect(formattedCalculatedValue).toBe(marginPercentValue!.toString());
    });


    test("Verify user is getting 'Figures include 1 Staged orders with 1 items' when item in stage of sales", async () => {
        await dashboardPage.verifyStagedOrdersWithItems(getMedicineResponse.medicineNameNospace, getMedicineResponse.medicineNameDetailed, salesBillPage);
    });

    test("Verify user is getting Exact info tooltip when user hovers on i icon of  CASH in Money Recieved", async () => {
        await dashboardPage.tooltipLocators().cashToolTip.hover();
        await expect(dashboardPage.tooltipLocators().tooltip).toHaveText(TooltipFormulas.CASH)
    });

    test("Verify user is getting exact CASH Amt with respect to other sales report tab with Cash filter", async () => {
        const response = salesSummaryResponse.moneyRecieved.totalMoneyRecieved;
        const expectedCashAmount = dashboardPage.formatCurrencyValue(response);
        const cashAmount = await dashboardPage.moneyReceivedLocators().cashAmount.textContent();
        await expect(expectedCashAmount).toBe(cashAmount!.toString());
        await dashboardPage.applySalesOrderFilter(startDate, endDate, true, PaymentMode.CASH);
        await dashboardPage.salesOrderLocators().totalAmt.textContent();
        await dashboardPage.closeTab(2);
        await dashboardPage.applySalesReturnOrdersFilter(startDate, endDate, true, PaymentMode.CASH);
        await dashboardPage.salesReturnOrderLocators().totalReturnAmt.textContent();
        await dashboardPage.closeTab(2);
    });


    test("Verify user is getting exact Earlier credit recieved in Money Recieved", async () => {
        const response = salesSummaryResponse.moneyRecieved.rows[0].earlierCredit;
        const expectedEarlierCredit = dashboardPage.formatCurrencyValue(response);
        const earlierCredit = await dashboardPage.moneyReceivedLocators().earlierCredit.textContent();
        await expect(expectedEarlierCredit).toBe(earlierCredit!.trim());
    });

    test("Verify user is getting exact calculated value of CASH amount as per formula and Dashboard elements", async () => {
        const response = salesSummaryResponse.moneyRecieved.totalMoneyRecieved;
        const expectedCashAmount = dashboardPage.formatCurrencyValue(response);
        const cashAmount = await dashboardPage.moneyReceivedLocators().cashAmount.textContent();
        await expect(expectedCashAmount).toBe(cashAmount!.toString());
        const calculatedCashAmount = await dashboardPage.calculateCashAmount(startDate, endDate);
        const formattedCalculatedValue = dashboardPage.formatCurrencyValue(calculatedCashAmount);
        await expect(formattedCalculatedValue).toBe(expectedCashAmount);
    });

    test("Verify user is able to refresh the Dashboard page by clicking on Refresh Button", async () => {
        await dashboardPage.dashboardFilterLocators().refreshButton.click();
        await dashboardPage.verifyDashboardElementsAfterRefresh();
    });

    test("Verify user is able to refresh the Dashboard page by Keyboard pressing Alt + R", async () => {
        await page.locator('body').press('Alt+R');
        await dashboardPage.verifyDashboardElementsAfterRefresh();
    });

    test("Verify user is getting a combobox when user clicks on User field", async () => {
        await dashboardPage.dashboardFilterLocators().userFilter.click();
        await expect(dashboardPage.page.getByRole('listbox')).toBeVisible();
    });

    test("Verify user is getting the options of Admin PharmacyPro and SYSTEM PharmaPro as user options", async () => {
        await dashboardPage.dashboardFilterLocators().userFilter.click();
        await expect(dashboardPage.page.getByRole('option', { name: UserFilter.ADMIN_PHARMACY_PRO })).toBeVisible();
        await expect(dashboardPage.page.getByRole('option', { name: UserFilter.SYSTEM_PHARMA_PRO })).toBeVisible();
    });

    test("Verify user can cancel the selected user option by clicking on the cancel icon", async () => {
        await dashboardPage.dashboardFilterLocators().userFilter.click();
        await dashboardPage.page.getByRole('option', { name: UserFilter.ADMIN_PHARMACY_PRO }).click();
        await dashboardPage.dashboardFilterLocators().cancelIcon.click();
        await expect(dashboardPage.page.getByRole('button', { name: UserFilter.ADMIN_PHARMACY_PRO })).not.toBeVisible();
        await dashboardPage.page.getByRole('option', { name: UserFilter.SYSTEM_PHARMA_PRO }).click();
        await dashboardPage.dashboardFilterLocators().cancelIcon.click();
        await expect(dashboardPage.page.getByRole('button', { name: UserFilter.SYSTEM_PHARMA_PRO })).not.toBeVisible();
        expect(true).toBe(true);
    });

    test("Verify user is able to open GRN Purchase tab by keyboard pressing Alt + 2", async () => {
        await page.locator('body').press('Alt+2');
        await dashboardPage.verifyGrnPurchaseElements();
    });

    test("Verify user is able to open GRN Purchase tab by clicking on Purchase tab", async () => {
        await dashboardPage.grnPurchaseLocators().grnPurchaseTab.click();
        await dashboardPage.verifyGrnPurchaseElements();
    });

    test("Verify user is able to open Stock tab by keyboard pressing Alt + 3", async () => {
        await page.locator('body').press('Alt+3');
        await dashboardPage.verifyStockElements();
    });

    test("Verify user is able to open Stock tab by clicking on Stock tab", async () => {
        await dashboardPage.stockLocators().stockTab.click();
        await dashboardPage.verifyStockElements();
    });

    test("Verify user is able to open Payments tab by keyboard pressing Alt + 4", async () => {
        await page.locator('body').press('Alt+4');
        await dashboardPage.verifyPaymentElements();
    });

    test("Verify user is able to open Payments tab by clicking on Payments tab", async () => {
        await dashboardPage.paymentLocators().paymentsTab.click();
        await dashboardPage.verifyPaymentElements();
    });

    test("Verify user is able to open Sales tab by keyboard pressing Alt + 1 from another tab", async () => {
        await page.locator('body').press('Alt+2');
        await dashboardPage.verifyGrnPurchaseElements();
        await page.locator('body').press('Alt+1');
        await dashboardPage.verifyDashboardElementsAfterRefresh();
    });

    test("Verify user is able to open Sales tab by clicking on Sales tab from another tab", async () => {
        await page.locator('body').press('Alt+3');
        await dashboardPage.verifyStockElements();
        await dashboardPage.dashboardFilterLocators().salesTitle.click();
        await dashboardPage.verifyDashboardElementsAfterRefresh();
    });

});