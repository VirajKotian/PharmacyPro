import test, { expect, Page, request } from "@playwright/test"
import { CommonFieldPage } from "../pages/common/common-page"
import { fakerUtils } from "../utils/faker"
import { getUserData, setUserSessionData } from "../utils/user-data"
import { saveDoctor, getDistributorDetails, getRandomAvailableMedicine, purchaseMedicine, savePatient, saveSalesBill, stageOrder, getReportList } from "../utils/medicine-api"
import { MODULE_NAME } from "../constants/enums"
import { GstSalesPage } from "../pages/sales/gstSales/gst-sales-page"
import { gstSalesColumns } from "../constants/test-constant"


test.describe('Verify GST Sales data', () => {
    let page: Page
    let commonFieldPage: CommonFieldPage
    let getMedicineResponse: any
    let distributorDetailsResponse: any
    let purchaseMedicineResponse: any
    let savePatientResponse: any
    let stageOrderResponse: any
    let salesBillResponse: any
    let reportListResponse: any
    let gstSalesPage: GstSalesPage
    const fakerData = fakerUtils()
    let saveDoctorResponse: any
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
    })
  
    test.beforeEach(async ({ request }) => {

      // TODO: Commented for future testcases on gst sales. Will be uncommented after the gst sales is implemented.

      // gstSalesPage = new GstSalesPage(page)
      // getMedicineResponse = await getRandomAvailableMedicine(request, token)
      // distributorDetailsResponse = await getDistributorDetails(request, token)
      // purchaseMedicineResponse = await purchaseMedicine(
      //   request,
      //   token,
      //   getMedicineResponse.medicineId,
      //   distributorDetailsResponse.distributorId
      // )
      // saveDoctorResponse = await saveDoctor(request, token)
      // savePatientResponse = await savePatient(request, token)
      // stageOrderResponse = await stageOrder(request, token, getMedicineResponse, savePatientResponse.patientId)
      // salesBillResponse = await saveSalesBill(request, token, stageOrderResponse, savePatientResponse, saveDoctorResponse)
      gstSalesPage = new GstSalesPage(page)
      await commonFieldPage.searchModule(MODULE_NAME.GST_SALES)
      const today = new Date();
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(today.getDate() - 7);
      const formatDate = (date: Date) =>
        date.toLocaleDateString('en-GB').split('/').map(num => num.padStart(2, '0')).join('/');
      try {
        reportListResponse = await getReportList(request, token, formatDate(sevenDaysAgo), formatDate(today))
        await page.waitForLoadState('networkidle');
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
        await gstSalesPage.getColumnLocators().columnDropdownButton.click()
        await expect(gstSalesPage.getColumnLocators().columnDropdownModal).toBeVisible()
        await expect(gstSalesPage.getColumnLocators().columnSelectAllCheckbox).toBeVisible()
        await gstSalesPage.getColumnLocators().columnSelectAllCheckbox.click()
        for (const column of gstSalesColumns.checkedColumns) {
            await expect(page.getByTestId(`columns-select-checkbox-${column}`)).toBeChecked()
        }
        await page.keyboard.press('Escape')
    })

    test('Verify after clicking on select all checkbox twice all columns should be checked', async () => {
        await gstSalesPage.getColumnLocators().columnDropdownButton.click()
        await expect(gstSalesPage.getColumnLocators().columnDropdownModal).toBeVisible()
        await expect(gstSalesPage.getColumnLocators().columnSelectAllCheckbox).toBeVisible()
        await gstSalesPage.getColumnLocators().columnSelectAllCheckbox.click()
        for (const column of gstSalesColumns.checkedColumns) {
            await expect(page.getByTestId(`columns-select-checkbox-${column}`)).toBeChecked()
        }
        await page.keyboard.press('Escape')
    })

    
    
    
})