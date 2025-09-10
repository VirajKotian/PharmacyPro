import test, { expect, Page, request } from "@playwright/test"
import { CommonFieldPage } from "../pages/common/common-page"
import { fakerUtils } from "../utils/faker"
import { getUserData, scrollHorizontally, setUserSessionData } from "../utils/user-data"
import { saveDoctor, getDistributorDetails, getRandomAvailableMedicine, purchaseMedicine, savePatient, saveSalesBill, stageOrder, getReportList, getUsers } from "../utils/medicine-api"
import { MODULE_NAME } from "../constants/enums"
import { GstSalesPage } from "../pages/sales/gstSales/gst-sales-page"
import { gstSalesColumns } from "../constants/test-constant"
import { APiEndpoints } from "../constants/api-endpoints"
import { GstSales } from "../constants/enums"
import { PaymentMode } from "../constants/enums"


test.describe('Verify GST Sales data', () => {
    let page: Page
    let commonFieldPage: CommonFieldPage
    let today: Date
    let sevenDaysAgo: Date
    let getMedicineResponse: any
    let distributorDetailsResponse: any
    let purchaseMedicineResponse: any
    let savePatientResponse: any
    let stageOrderResponse: any
    let salesBillResponse: any
    let reportListResponse: any
    let usersResponse: any
    let gstSalesPage: GstSalesPage
    const fakerData = fakerUtils()
    let saveDoctorResponse: any
    const { token, _u, _z } = getUserData(['token', '_u', '_z'])
    const formatDate = (date: Date) =>
        date.toLocaleDateString('en-GB').split('/').map(num => num.padStart(2, '0')).join('/');
  
    test.beforeAll(async ({ browser }) => {
      page = await browser.newPage()
      await page.addInitScript(() => {
        window.print = () => {
          console.log('Print dialog suppressed in test.')
        }
      })
      await page.goto(`${process.env.PORTAL_URL!}/terminal/pharmacyPro`)
      await setUserSessionData(page, { token, _u, _z })
      commonFieldPage = new CommonFieldPage(page)
    })
  
    test.beforeEach(async ({ request }) => {
        usersResponse = await getUsers(request, token)

      gstSalesPage = new GstSalesPage(page)
      getMedicineResponse = await getRandomAvailableMedicine(request, token)
      distributorDetailsResponse = await getDistributorDetails(request, token)
      purchaseMedicineResponse = await purchaseMedicine(
        request,
        token,
        getMedicineResponse.medicineId,
        distributorDetailsResponse.distributorId
      )
      saveDoctorResponse = await saveDoctor(request, token)
      savePatientResponse = await savePatient(request, token)
      stageOrderResponse = await stageOrder(request, token,purchaseMedicineResponse, getMedicineResponse, savePatientResponse.patientId)
      salesBillResponse = await saveSalesBill(request, token, stageOrderResponse, savePatientResponse, saveDoctorResponse)
      await commonFieldPage.searchModule(MODULE_NAME.GST_SALES)
      today = new Date();
      sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(today.getDate() - 7);
      try {
        reportListResponse = await getReportList(request, token, formatDate(sevenDaysAgo), formatDate(today) )
        await page.waitForResponse(response =>
          response.url().includes(APiEndpoints.REPORT_LIST_ENDPOINT) && response.status() === 200
        );
        expect(reportListResponse).toBeDefined()
      } catch (error) {
        console.error("Test failed:", error)
        throw error
      }
    })
  
    test.afterEach(async () => {
      await commonFieldPage.closeByTabName(MODULE_NAME.GST_SALES)
    })
  
    test.afterAll(async () => {
      await page.close()
    })


    test('Verify after opening the report columns button should be visible', async () => {
        await expect(gstSalesPage.getColumnLocators().columnDropdownButton).toBeVisible()
    })
    
    test('Verify after clicking on columns button columns drawer should open', async () => {
        await gstSalesPage.getColumnLocators().columnDropdownButton.click()
        await expect(gstSalesPage.getColumnLocators().columnDropdownModal).toBeVisible()
        await page.keyboard.press('Escape')
    })

    test('Verify after clicking Alt+O columns drawer should open', async () => {
        await page.keyboard.press('Alt+O')
        await expect(gstSalesPage.getColumnLocators().columnDropdownModal).toBeVisible()
        await page.keyboard.press('Escape')
    })

    test('Verify after clicking on columns button all column options should be visible', async () => {
        await gstSalesPage.getColumnLocators().columnDropdownButton.click()
        await expect(gstSalesPage.getColumnLocators().columnDropdownModal).toBeVisible()
        for (const column of gstSalesColumns.columnOptions) {
            await expect(page.getByTestId(`column-filter-item-content-${column}`)).toBeVisible()
        }
        await page.keyboard.press('Escape')
    })

    test('Verify after clicking on columns button all lockedcolumn options should have locked image', async () => {
        await gstSalesPage.getColumnLocators().columnDropdownButton.click()
        await expect(gstSalesPage.getColumnLocators().columnDropdownModal).toBeVisible()
        for (const column of gstSalesColumns.lockedColumns) {
            await expect(page.getByTestId(`column-filter-item-content-${column}`)).toBeVisible()
            await expect(page.getByTestId(`column-filter-item-locked-icon-${column}`)).toBeVisible()
        }
        await page.keyboard.press('Escape')
    })

    test('Verify all checked columns should have checkbox checked', async () => {
        await gstSalesPage.getColumnLocators().columnDropdownButton.click()
        await expect(gstSalesPage.getColumnLocators().columnDropdownModal).toBeVisible()
        for (const column of gstSalesColumns.checkedColumns) {
            await expect(page.getByTestId(`column-filter-item-content-${column}`)).toBeVisible()
            await expect(page.getByTestId(`columns-select-checkbox-${column}`)).toBeChecked()
        }
        await page.keyboard.press('Escape')
    })

    test('Verify all unchecked columns should have checkbox unchecked', async () => {
        await gstSalesPage.getColumnLocators().columnDropdownButton.click()
        await expect(gstSalesPage.getColumnLocators().columnDropdownModal).toBeVisible()
        for (const column of gstSalesColumns.uncheckedColumns) {
            await expect(page.getByTestId(`column-filter-item-content-${column}`)).toBeVisible()
            await expect(page.getByTestId(`columns-select-checkbox-${column}`)).not.toBeChecked();
        }
        await page.keyboard.press('Escape')
    })

    test('Verify after opening the column drawer select all checkbox should be visible', async () => {
        await gstSalesPage.getColumnLocators().columnDropdownButton.click()
        await expect(gstSalesPage.getColumnLocators().columnDropdownModal).toBeVisible()
       await expect(gstSalesPage.getColumnLocators().columnSelectAllCheckbox).toBeVisible()
       await page.keyboard.press('Escape')
    })

    test('Verify after clicking on select all checkbox all columns should be checked', async () => {
        await gstSalesPage.columnDropdown()
        for (const column of gstSalesColumns.checkedColumns) {
            await expect(page.getByTestId(`columns-select-checkbox-${column}`)).toBeChecked()
        }
        await page.keyboard.press('Escape')
    })

    test('Verify after clicking on select all checkbox twice all columns should be checked', async () => {
        await gstSalesPage.columnDropdown()
        for (const column of gstSalesColumns.checkedColumns) {
            await expect(page.getByTestId(`columns-select-checkbox-${column}`)).toBeChecked()
        }
        await page.keyboard.press('Escape')
    })

    test('Verify all the default columns should be present in GST Sales page when the page is loaded', async () => {
      for (const column of gstSalesColumns.defaultColumns) {
        const header = page.getByRole('columnheader', { name: column, exact: true });
        await expect(header).toBeVisible();
        if(column === GstSales.NET_PROFIT||column === PaymentMode.CARD || column ===PaymentMode.NEFT) {
          await scrollHorizontally(page, 100);
        }
        await scrollHorizontally(page, 10);
      } 
    })

    test('Verify all columns should be present in GST Sales page when the select all checkbox is selected', async () => {
      await gstSalesPage.columnDropdown()
      await page.keyboard.press('Escape')
      for (const column of gstSalesColumns.columnOptions) {
        const header = page.getByRole('columnheader', { name: column, exact: true });
        await expect(header).toBeVisible();
        if(column === GstSales.NET_PROFIT||column === PaymentMode.CARD || column ===PaymentMode.NEFT) {
          await scrollHorizontally(page, 100);
        }
        await scrollHorizontally(page, 10);
      }   
    })

    test('Verify total amount, net gst, net profit, gross profit should be visible in GST Sales page summary', async () => {
      await expect(gstSalesPage.getGstSalesSummaryLocators().totalAmount).toBeVisible();
      await expect(gstSalesPage.getGstSalesSummaryLocators().netGst).toBeVisible();
      await expect(gstSalesPage.getGstSalesSummaryLocators().netProfit).toBeVisible();
      await expect(gstSalesPage.getGstSalesSummaryLocators().grossProfit).toBeVisible();
    })

    test('Verify total amount value is same as response total amount', async () => {
      await expect(gstSalesPage.getGstSalesSummaryLocators().totalAmount).toBeVisible();
    
      const totalAmount = reportListResponse.summary.amount;
      await gstSalesPage.expectAmountToMatch(gstSalesPage.getGstSalesSummaryLocators().totalAmountValue, totalAmount);
    });
    
    test('Verify net gst value is same as response net gst', async () => {
      await expect(gstSalesPage.getGstSalesSummaryLocators().netGst).toBeVisible();
    
      const netGst = reportListResponse.summary.tax;
      await gstSalesPage.expectAmountToMatch(gstSalesPage.getGstSalesSummaryLocators().netGstValue, netGst);
    });
    
    test('Verify net profit value is same as response net profit', async () => {
      await expect(gstSalesPage.getGstSalesSummaryLocators().netProfit).toBeVisible();
    
      const netProfit = reportListResponse.summary.net_profit;
      await gstSalesPage.expectAmountToMatch(gstSalesPage.getGstSalesSummaryLocators().netProfitValue, netProfit);
    });
    

    test('Verify gross profit value is same as response gross profit', async () => {
      await expect(gstSalesPage.getGstSalesSummaryLocators().grossProfit).toBeVisible();
      
      const grossProfit = reportListResponse.summary.gross_profit;
      await gstSalesPage.expectAmountToMatch(gstSalesPage.getGstSalesSummaryLocators().grossProfitValue, grossProfit);
    });
    


    test('Verify in Sales GST page summary refresh and quick export button should be visible', async () => {
       await expect(gstSalesPage.getGstSalesSummaryLocators().refreshButton).toBeVisible();
       await expect(gstSalesPage.getGstSalesSummaryLocators().quickExport).toBeVisible();
    });

    test('Verify after clicking on refresh button the page should refresh and should receive 200 response', async () => {
      await page.waitForLoadState('networkidle');
      await gstSalesPage.getGstSalesSummaryLocators().refreshButton.click();
      await gstSalesPage.verifyRefreshButton();
    })

    test('Verify after pressing Alt+R the page should refresh and should receive 200 response', async () => {
      await page.waitForLoadState('networkidle');
      await page.keyboard.press('Alt+R');
      await gstSalesPage.verifyRefreshButton();
    })

    test('Verify after clicking on quick export button the page should export the data', async () => {
      const downloadPromise = page.waitForEvent('download');
      await gstSalesPage.getGstSalesSummaryLocators().quickExport.click();
      const download = await downloadPromise;
      await gstSalesPage.quickExport(download);
    })

    test('Verify after pressing Alt+E the page should export the data', async () => {
      await gstSalesPage.getGstSalesSummaryLocators().gstSalesSummary.click();
      const downloadPromise = page.waitForEvent('download');
      await page.keyboard.press('Alt+e');
      const download = await downloadPromise;
      await gstSalesPage.quickExport(download);
    })

    test('Verify after clicking on filter button the filter drawer should open', async () => {
      await gstSalesPage.filterDrawer();
      await page.keyboard.press('Escape');
    })

    test('Verify after pressing Alt+F the filter drawer should open', async () => {
      await page.keyboard.press('Alt+F');
      await gstSalesPage.filterDrawer();
      await page.keyboard.press('Escape');
    })

    test('Verify after clicking on start date the date picker should open', async () => {
      await gstSalesPage.filterDrawer();
      await gstSalesPage.filtersVisibility();
      await page.keyboard.press('Escape');
    })

    test('Verify after clicking on enter button the list api should be called', async () => {
      await gstSalesPage.filterDrawer();
      await gstSalesPage.filtersVisibility();
      await gstSalesPage.getFilterDrawerLocators().filterApplyButton.click();
      await page.waitForLoadState("networkidle");
      await expect(gstSalesPage.getFilterDrawerLocators().filterDrawer).toBeHidden();
      await page.keyboard.press('Escape');
    })

    test('Verify after pressing ctrl+enter the list api should be called', async () => {
        await gstSalesPage.filterDrawer()
        await gstSalesPage.filtersVisibility()
        await gstSalesPage.getFilterDrawerLocators().filterStartDate.click()
        await page.keyboard.press('ControlOrMeta+Enter')
      const reportListResponsePromise = page.waitForResponse(
        (response) =>
          response.url().includes(APiEndpoints.REPORT_LIST_ENDPOINT) &&
          response.status() === 200
      );
      const reportListResponse = await reportListResponsePromise;
      expect(reportListResponse).toBeTruthy();
      await expect(gstSalesPage.getFilterDrawerLocators().filterDrawer).toBeHidden();
    });

    test('Verify after entering date field the list api should be called after apply button is clicked', async ({request}) => {
      await gstSalesPage.filterDrawer()
      await gstSalesPage.filtersVisibility()
      await gstSalesPage.getFilterDrawerLocators().filterStartDate.fill(formatDate(sevenDaysAgo))
      await gstSalesPage.getFilterDrawerLocators().filterEndDate.fill(formatDate(today))
      await gstSalesPage.getFilterDrawerLocators().filterApplyButton.click()
      const reportListResponse = await getReportList(request, token, formatDate(sevenDaysAgo), formatDate(today)) 
      expect(reportListResponse).toBeTruthy();
      await gstSalesPage.checkSummaryAfterFilter(reportListResponse);
    })

    test('Verify after entering user name the list api should be called after apply button is clicked', async ({request}) => {
      await gstSalesPage.filterDrawer()
      await gstSalesPage.filtersVisibility()
      await gstSalesPage.getFilterDrawerLocators().filterUser.click();
      await page.getByRole('option', { name: usersResponse[0].firstName+" "+usersResponse[0].lastName }).click();
      await gstSalesPage.getFilterDrawerLocators().filterApplyButton.click();
      const reportListResponse = await getReportList(request, token, formatDate(sevenDaysAgo), formatDate(today),'',usersResponse[0].userId) 
      expect(reportListResponse).toBeTruthy();
      await gstSalesPage.checkSummaryAfterFilter(reportListResponse);
    })

    test('Verify after entering patient name the list api should be called after apply button is clicked', async ({request}) => {
      await gstSalesPage.filterDrawer()
      await gstSalesPage.filtersVisibility()
      await gstSalesPage.getFilterDrawerLocators().filterPatient.click();
      await gstSalesPage.getFilterDrawerLocators().filterPatient.fill(savePatientResponse.patientName)
      await page.waitForLoadState('networkidle');      
      await page.getByRole('gridcell', { name: savePatientResponse.patientName }).click();
      await page.keyboard.press('Enter')
      await gstSalesPage.getFilterDrawerLocators().filterApplyButton.click();
      const reportListResponse = await getReportList(request, token, formatDate(sevenDaysAgo), formatDate(today),'','',`%${savePatientResponse.patientName}%`) 
      expect(reportListResponse).toBeTruthy();
      await gstSalesPage.checkSummaryAfterFilter(reportListResponse);
    })
   
    test('Verify after entering payment mode as cash the list api should be called after apply button is clicked', async ({request}) => {
      await gstSalesPage.checkSummaryAfterFilterWithPaymentMode(request, token, sevenDaysAgo, today,PaymentMode.CASH);
    })

    test('Verify after entering payment mode as card the list api should be called after apply button is clicked', async ({request}) => {
      await gstSalesPage.checkSummaryAfterFilterWithPaymentMode(request, token, sevenDaysAgo, today,PaymentMode.CARD);
    })

    test('Verify after entering payment mode as GPAY the list api should be called after apply button is clicked', async ({request}) => {
      await gstSalesPage.checkSummaryAfterFilterWithPaymentMode(request, token, sevenDaysAgo, today,PaymentMode.GPAY);
    })

    test('Verify after entering payment mode as upi the list api should be called after apply button is clicked', async ({request}) => {
      await gstSalesPage.checkSummaryAfterFilterWithPaymentMode(request, token, sevenDaysAgo, today,PaymentMode.UPI);
    })

    test('Verify after entering payment mode as cheque the list api should be called after apply button is clicked', async ({request}) => {
      await gstSalesPage.checkSummaryAfterFilterWithPaymentMode(request, token, sevenDaysAgo, today,PaymentMode.CHEQUE);
    })


    test('Verify after entering payment mode as NEFT the list api should be called after apply button is clicked', async ({request}) => {
      await gstSalesPage.checkSummaryAfterFilterWithPaymentMode(request, token, sevenDaysAgo, today,PaymentMode.NEFT);
    })

    test('Verify after entering payment mode as RTGS the list api should be called after apply button is clicked', async ({request}) => {
      await gstSalesPage.checkSummaryAfterFilterWithPaymentMode(request, token, sevenDaysAgo, today,PaymentMode.RTGS);
    })

    test('Verify after entering payment mode as IMPS the list api should be called after apply button is clicked', async ({request}) => {
      await gstSalesPage.checkSummaryAfterFilterWithPaymentMode(request, token, sevenDaysAgo, today,PaymentMode.IMPS);
    })

    test('Verify after entering payment mode as PAYTM the list api should be called after apply button is clicked', async ({request}) => {
      await gstSalesPage.checkSummaryAfterFilterWithPaymentMode(request, token, sevenDaysAgo, today,PaymentMode.PAYTM);
    })

    test('Verify after entering payment mode as PHONEPE the list api should be called after apply button is clicked', async ({request}) => {
      await gstSalesPage.checkSummaryAfterFilterWithPaymentMode(request, token, sevenDaysAgo, today,PaymentMode.PHONEPE);
    })

    test('Verify after entering payment mode as MOBIKWIK the list api should be called after apply button is clicked', async ({request}) => {
      await gstSalesPage.checkSummaryAfterFilterWithPaymentMode(request, token, sevenDaysAgo, today,PaymentMode.MOBIKWIK);
    })

    test('Verify after entering terminal name the list api should be called after apply button is clicked', async ({request}) => {
      await gstSalesPage.filterDrawer()
      await gstSalesPage.filtersVisibility()
      await gstSalesPage.getFilterDrawerLocators().filterTerminal.click();
      await gstSalesPage.getFilterDrawerLocators().filterTerminal.fill(salesBillResponse.terminal)
      await gstSalesPage.getFilterDrawerLocators().filterApplyButton.click();
      const reportListResponse = await getReportList(request, token, formatDate(sevenDaysAgo), formatDate(today),'','','','',salesBillResponse.terminal) 
      expect(reportListResponse).toBeTruthy();
      await gstSalesPage.checkSummaryAfterFilter(reportListResponse);
    })


    test('Verify after entering limit  the list api should be called after apply button is clicked and should receive the items only upto the limit or less', async ({request}) => {
      const limit = fakerData.limit
      await gstSalesPage.filterDrawer()
      await gstSalesPage.filtersVisibility()
      await gstSalesPage.getFilterDrawerLocators().filterLimit.click();
      await gstSalesPage.getFilterDrawerLocators().filterLimit.locator('input').fill(limit.toString())
      await gstSalesPage.getFilterDrawerLocators().filterApplyButton.click();
      const reportListResponse = await getReportList(request, token, formatDate(sevenDaysAgo), formatDate(today),'','','','','',limit) 
      if(reportListResponse?.rows?.length){
        expect(reportListResponse.rows.length<=limit).toBeTruthy();
      }else{
        expect(reportListResponse.rows.length).toBe(0);
      }
      expect(reportListResponse).toBeTruthy();
      await gstSalesPage.checkSummaryAfterFilter(reportListResponse);
    })

    test('Verify after entering transaction type as Bill the list api should be called after apply button is clicked', async ({request}) => {
      await gstSalesPage.checkSummaryAfterFilterWithTransactionType(request, token, sevenDaysAgo, today,GstSales.BILL);
    })

    test('Verify after entering transaction type as OTC the list api should be called after apply button is clicked', async ({request}) => {
      await gstSalesPage.checkSummaryAfterFilterWithTransactionType(request, token, sevenDaysAgo, today,GstSales.OTC);
    })

    test('Verify after entering transaction type as STAGE the list api should be called after apply button is clicked', async ({request}) => {
      await gstSalesPage.checkSummaryAfterFilterWithTransactionType(request, token, sevenDaysAgo, today,GstSales.STAGE);
    })

    test('Verify after entering transaction type as REGISTER the list api should be called after apply button is clicked', async ({request}) => {
      await gstSalesPage.checkSummaryAfterFilterWithTransactionType(request, token, sevenDaysAgo, today,GstSales.REGISTER);
    })

    test('Verify after entering transaction type as PENDING the list api should be called after apply button is clicked', async ({request}) => {
      await gstSalesPage.checkSummaryAfterFilterWithTransactionType(request, token, sevenDaysAgo, today,GstSales.PENDING);
    })

    test('Verify multiple users can be selected in the user filter', async ({request}) => {
      await gstSalesPage.filterDrawer()
      await gstSalesPage.filtersVisibility()
      await gstSalesPage.getFilterDrawerLocators().filterUser.click();
      await page.getByRole('option', { name: usersResponse[0].firstName+" "+usersResponse[0].lastName }).click();
      await page.getByRole('option', { name: usersResponse[1].firstName+" "+usersResponse[1].lastName }).click();
      await page.keyboard.press('Escape');
      await gstSalesPage.getFilterDrawerLocators().filterApplyButton.click();
    })

    test('Verify multiple transaction types can be selected in the transaction type filter', async ({request}) => {
      await gstSalesPage.filterDrawer()
      await gstSalesPage.filtersVisibility()
      await gstSalesPage.getFilterDrawerLocators().filterTransactionType.click();
      await page.getByRole('option', { name: GstSales.BILL }).click();
      await page.getByRole('option', { name: GstSales.STAGE }).click();
      await page.keyboard.press('Escape');
      await gstSalesPage.getFilterDrawerLocators().filterApplyButton.click();
    })
})