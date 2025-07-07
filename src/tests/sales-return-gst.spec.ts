import { expect, Page, test } from '@playwright/test'
import { CommonFieldPage } from '../pages/common/common-page'
import { MODULE_NAME } from '../constants/enums'
import { getUserData, setUserSessionData } from '../utils/user-data'
import { salesReturnGstReportColumns } from '../constants/test-constant'
import { footerLocators, columnLocators , filterLocators } from '../pages/salesReturnGst/locator'
import { salesReturnGstList,getDoctorDetails,stageOrder, savePatient, saveSalesBill,  getDistributorDetails, getRandomAvailableMedicine, saveSalesReturnBill, purchaseMedicine } from '../utils/medicine-api'
import { SalesReturnGstPage } from '../pages/salesReturnGst/sales-return-gst.page'

test.describe('Verify Sales Retrun Gst data', () => {
  let page: Page
  let commonFieldPage: CommonFieldPage
  let getMedicineResponse: any
  let savePatientResponse: any
  let saveDoctorResponse: any
  let distributorDetailsResponse: any
  let salesReturnGstListResponse: any
  let purchaseMedicineResponse: any
  let stageOrderResponse: any
  let salesBillResponse: any
  let salesReturnBillResponse: any
  let salesReturnGstPage: SalesReturnGstPage

  const { token, _u, _z } = getUserData(['token', '_u', '_z'])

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
    salesReturnGstPage = new SalesReturnGstPage(page)
  })

  test.beforeEach(async ({ request }) => {
    getMedicineResponse = await getRandomAvailableMedicine(request, token,true)
    distributorDetailsResponse = await getDistributorDetails(request, token)
    savePatientResponse = await savePatient(request, token)
    saveDoctorResponse = await getDoctorDetails(request, token)
    purchaseMedicineResponse = await purchaseMedicine(
      request,
      token,
      getMedicineResponse.medicineId,
      distributorDetailsResponse.distributorId
    )
    stageOrderResponse = await stageOrder(request, token, purchaseMedicineResponse, getMedicineResponse, savePatientResponse.patientId)
    salesBillResponse = await saveSalesBill(request, token, stageOrderResponse, savePatientResponse, saveDoctorResponse)
    salesReturnBillResponse = await saveSalesReturnBill(request , token, salesBillResponse);
    await page.waitForLoadState('networkidle');
    commonFieldPage.searchModule(MODULE_NAME.SALES_RETURN_GST)
    await page.waitForLoadState('networkidle');
    salesReturnGstListResponse = await salesReturnGstList(request,token)
    await page.locator('[row-id="0"][aria-selected="true"]').nth(1).waitFor({state: 'visible'});
    await page.waitForLoadState('networkidle')
  })

  test.afterEach(async () => {
    await commonFieldPage.closeByTabName(MODULE_NAME.SALES_RETURN_GST)
  })

  test.afterAll(async () => {
    await page.close()
  })

  test('Verify Sales Return GST Report Filter Pop up visible using filter cta button', async () => {
    await expect(page.getByTestId(filterLocators.filterButton)).toBeVisible();
    await page.getByTestId(filterLocators.filterButton).click();
    await expect(page.getByTestId(filterLocators.filterContainer)).toBeVisible();
    await page.keyboard.press('Escape');
  })

   test('Verify Sales Return Gst Filter Pop up visible using keyboard shortcut', async () => {
    await page.keyboard.press('Alt+F');
    await expect(page.getByTestId(filterLocators.filterContainer)).toBeVisible();
     await page.keyboard.press('Escape');
  })

  test('Verify Sales Return Gst Columns drawer visible using Columns cta', async () => {
    await expect(page.getByTestId(columnLocators.columnButton)).toBeVisible();
    await page.getByTestId(columnLocators.columnButton).click();
    await expect(page.getByTestId(columnLocators.columnDrawer)).toBeVisible();
     await page.keyboard.press('Escape');
  })

   test('Verify Sales Return Gst Columns drawer visible using Columns cta shortcut button', async () => {
    await page.keyboard.press('Alt+O');
    await expect(page.getByTestId(columnLocators.columnDrawer)).toBeVisible();
     await page.keyboard.press('Escape');
   })

   test('Verify Sales Return Gst footer quick export and refresh button to be visible', async () => {
    await expect(page.getByTestId(footerLocators.quickExportButton)).toBeVisible();
    await expect(page.getByTestId(footerLocators.refreshButton)).toBeVisible();
    await expect(page.getByTestId(footerLocators.totalAmountLabel)).toBeVisible();
    await expect(page.getByTestId(footerLocators.netGstLabel)).toBeVisible();
    await page.keyboard.press('Escape');
   })

   test('Verify Sales Return Gst - all fields are visible in filter pop up', async () => {
    await page.waitForLoadState('networkidle');
    await page.getByTestId(filterLocators.filterButton).click();
    const requiredFields = [
      filterLocators.startDate,
      filterLocators.endDate,
      filterLocators.user,
      filterLocators.patient,
      filterLocators.terminal,
      filterLocators.sortBy,
      filterLocators.applyFilterButton,
    ];
    for (const field of requiredFields) {
      await expect(page.getByTestId(field)).toBeVisible();
    }
    await page.keyboard.press('Escape');
  });

   test('Verify Sales Return Gst Report - verify footer total amount', async () => {
    const initialResponse = salesReturnGstListResponse?.result?.summary;
    await salesReturnGstPage.verifyFooterTotalAmount(initialResponse)
     await page.keyboard.press('Escape');
   });


  test('Verify Sales Return Gst Report - Sort By options are visible', async () => {
    await page.waitForLoadState('networkidle')
    await salesReturnGstPage.verifySortByOptions();
    await page.keyboard.press('Escape');
  });

   test('Sales Return Gst Report verify column options', async ()  => {
    await page.getByTestId(columnLocators.columnButton).click();
    for (const column of salesReturnGstReportColumns.columnOptions) {
      expect(await page.getByRole('list').getByText(column, { exact: true }).isVisible());
    }
     await page.keyboard.press('Escape');
  }) 

  test('Sales Return Gst Report test verfiy default true columns options', async ()  => {
      await page.getByTestId(columnLocators.columnButton).click();
      for (const column of salesReturnGstReportColumns.defaultColumns) {
        expect(await page.getByRole('list').getByText(column, { exact: true }).isVisible()).toBe(true);
      }
       await page.keyboard.press('Escape');
  }) 

  test('Sales Return Gst Report test verfiy locked columns', async ()  => {
      await page.getByTestId(columnLocators.columnButton).click();
      for (const column of salesReturnGstReportColumns.lockedColumns) {
        expect(await page.getByRole('list').getByText(column, { exact: true }).isEditable()).toBe(false);
      }
       await page.keyboard.press('Escape');
  }) 

  test('Sales Return Gst Report test verfiy unlocked columns', async ()  => {
      await page.getByTestId(columnLocators.columnButton).click();
      for (const column of salesReturnGstReportColumns.unlockedColumns) {
        expect(await page.getByRole('list').getByText(column, { exact: true }).isEditable()).toBe(true);
      }
      await page.keyboard.press('Escape');
  }) 

   test('Sales Return Gst Report verify refresh button api called functionality', async ({request}) => {
      await page.getByTestId(footerLocators.refreshButton).click();
      const response = await salesReturnGstList(request, token);
      await page.waitForLoadState('networkidle');
      expect(response?.status).toBe("success");
  })

  test('Sales Return Gst Report verify refresh button api called functionality using keyboard shortcut', async ({request}) => {
    await page.keyboard.press('Alt+r');
    const response = await salesReturnGstList(request, token);
    await page.waitForLoadState('networkidle');
    expect(response?.status).toBe("success");
  })

  test('Sales Return Gst Report verify limit field default value to be 100', async ({request}) => {
    await salesReturnGstPage.verifyDefaultLimitValue();
     await page.keyboard.press('Escape');
  })

  test('Sales Return Gst Report verify default start date to be 7 days ago from current date', async ({request}) => {
    await salesReturnGstPage.verifyDefaultStartDate();
     await page.keyboard.press('Escape');
  })

  test('Sales Return Gst Report verify default end date to be current date', async ({request}) => {
    await salesReturnGstPage.verifyDefaultEndDate();
     await page.keyboard.press('Escape');
  })

   test('Verify Sales Return Gst Report - verify footer net gst amount', async () => {
     const initialResponse = salesReturnGstListResponse?.result?.summary;
     await salesReturnGstPage.verifyFooterNetGstTotal(initialResponse)
     await page.keyboard.press('Escape');
   });

  test('Sales Return Gst Report verify users data list in user dropdown filter', async ({request}) => {
    await salesReturnGstPage.verifyUsersInDropdownFilter(request , token)
  })

  test('Sales Return Gst Report - Verify Ag Grid Columns IGST column total with api SGST Total data', async () => {
    const rows = salesReturnGstListResponse?.result.rows;
    await salesReturnGstPage.verifyIgstTotalWithApiData(rows);
    await page.keyboard.press('Escape');
  })

  test('Sales Return Gst Report - Verify Ag Grid Columns Taxable amount column total with api Taxable amount Total data', async () => {
    const rows = salesReturnGstListResponse?.result.rows;
    await salesReturnGstPage.verifyTaxableAmountTotalWithApiData(rows)
     await page.keyboard.press('Escape');
  })

  test('Sales Return Gst Report - Verify Ag Grid Columns GCCESS column total with api GCCESS Total data' , async ({request}) => {
    const rows = salesReturnGstListResponse?.result?.rows;
    await salesReturnGstPage.verifyGccessTotalWithApiData(rows)
     await page.keyboard.press('Escape');
  })

  test('Sales Return Gst Report - Verify Patient Name Filter', async ({request}) => {
    const patientName = salesReturnGstListResponse?.result.rows[0].patient_name;
    await salesReturnGstPage.verifyPatientNameFilter(patientName, request, token);
     await page.keyboard.press('Escape');
  })

  test('Sales Return Gst Report - Verify Limit Filter', async ({request}) => {
    const initialRowCount = salesReturnGstListResponse?.result.rows.length;
    await salesReturnGstPage.verifyLimitFilter(initialRowCount, request, token);
     await page.keyboard.press('Escape');
  })

  test('Sales Return Gst Report - Verify User Name Filter', async({request}) => {
    await salesReturnGstPage.verifyUserNameFilter(salesReturnGstListResponse, request, token);
  })

   test('Sales Return Gst Report - Verify Terminal Filter', async ({request}) => {
    const terminal = salesReturnGstListResponse?.result.rows[0].terminal;
    await salesReturnGstPage.verifyTerminalFilter(terminal, request, token);
     await page.keyboard.press('Escape');
  })

  test('Sales Return Gst Report - Verify Start Date Filter', async ({request}) => {
    await page.keyboard.press('Alt+F');
    const startDate = salesReturnGstListResponse.result.rows[0].business_date.split('T')[0];
    const formattedStartDate = `${startDate.split('-')[2]}/${startDate.split('-')[1]}/${startDate.split('-')[0]}`;
    await salesReturnGstPage.verifyStartDateFilter(formattedStartDate, request, token);
     await page.keyboard.press('Escape');
  })

  test('Sales Return Gst Report - Verify Start Date and End End Date Filter', async ({request}) => {
    await page.keyboard.press('Alt+F');
    const startDate = salesReturnGstListResponse.result.rows[0].business_date.split('T')[0];
    const formattedStartDate = `${startDate.split('-')[2]}/${startDate.split('-')[1]}/${startDate.split('-')[0]}`;
    const endDate = salesReturnGstListResponse.result.rows[salesReturnGstListResponse.result.rows.length - 1].business_date.split('T')[0];
    const formattedEndDate = `${endDate.split('-')[2]}/${endDate.split('-')[1]}/${endDate.split('-')[0]}`;
    await salesReturnGstPage.verifyStartAndEndDateFilter(formattedStartDate,formattedEndDate, request, token);
     await page.keyboard.press('Escape');

  })

  test('Sales Return Gst Report - Verfiy Ag Grid Columns Net Gst total with api Net Gst Total data', async () => {
    const summary = salesReturnGstListResponse?.result?.summary;
    await salesReturnGstPage.verifyNetGstColumnTotalWithApi(summary);
     await page.keyboard.press('Escape');
  })

  test('Sales Return Gst Report - Verfiy Ag Grid Columns Total Amount with api Total Amount data', async () => {
    const summary = salesReturnGstListResponse?.result?.summary;
    await salesReturnGstPage.verifyTotalAmountColumnTotalWithApi(summary);
     await page.keyboard.press('Escape');
  })

  test('Sales Return Gst Report - Verify Ag Grid Columns CGST column total with api CGST Total data', async () => {
    const rows = salesReturnGstListResponse?.result.rows;
    await salesReturnGstPage.verifyCgstTotalWithApiData(rows);
     await page.keyboard.press('Escape');
  })

  test('Sales Return Gst Report - Verify Ag Grid Columns SGST column total with api SGST Total data', async () => {
    const rows = salesReturnGstListResponse?.result.rows;
    await salesReturnGstPage.verifySgstTotalWithApiData(rows);
     await page.keyboard.press('Escape');
  })

  test('Sales Return Gst Report- Export as CSV and validate file', async () => {
    await salesReturnGstPage.downloadAndValidateCsvFile();
  })

  test('Sales Return Gst Report- Export as CSV and validate file using keyboard shortcut', async () => {
    await salesReturnGstPage.downloadAndValidateCsvFileusingKeyboardShortcut();
  })
})
