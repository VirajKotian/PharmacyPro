import { expect, Page, request, test } from '@playwright/test'
import { MODULE_NAME } from '../constants/enums'
import {
  getDistributorDetails,
  getPurchaseReturnData,
  getRandomAvailableMedicine,
  purchaseMedicine,
  savePurchaseReturn,
  purchaseReturnGstList,
} from '../utils/medicine-api'
import { CommonFieldPage } from '../pages/common/common-page'
import { PurchaseOrderPage } from '../pages/purchase/purchase-order/purchase-order-page'
import { PurchaseReturnPage } from '../pages/purchase/purchase-return/purchase-return-page'
import { PurchaseReturnGstPage } from '../pages/purchase/purchaseReturnGst/purchase-return-gst-page'
import { getUserData, setUserSessionData } from '../utils/user-data'
import {
  filterReportLocators,
  gridLocators,
} from '../pages/purchase/purchaseReturnGst/locator'
import { constantData, purchaseReturnGstColumns } from '../constants/test-constant'
import { reportGridBody } from '../pages/common/locator'

test.describe('Verify Purchase Return Gst', () => {
  let page: Page
  let purchaseOrder: PurchaseOrderPage
  let purchaseReturn: PurchaseReturnPage
  let purchaseReturnGst: PurchaseReturnGstPage
  let purchaseMedicineResponse: any
  let getMedicineResponse: any
  let getRandomMedicineName: any
  let distributorDetailsResponse: any

  let commonFieldPage: CommonFieldPage
  let savePurchaseReturnResponse: any
  const { token, _u, _z } = getUserData(['token', '_u', '_z'])

  test.beforeAll(async ({ browser, request }) => {
    page = await browser.newPage()
    await page.goto(`${process.env.PORTAL_URL!}/terminal/pharmacyPro`)
    await setUserSessionData(page, { token, _u, _z })
    commonFieldPage = new CommonFieldPage(page)
    purchaseOrder = new PurchaseOrderPage(page)
    purchaseReturn = new PurchaseReturnPage(page)
    purchaseReturnGst = new PurchaseReturnGstPage(page)
    getMedicineResponse = await getRandomAvailableMedicine(request, token)
    const medicineId = getMedicineResponse.medicineId
    getRandomMedicineName = getMedicineResponse.medicineNameDetailed

    distributorDetailsResponse = await getDistributorDetails(request, token)
    const distributorId = distributorDetailsResponse.distributorId

    purchaseMedicineResponse = await purchaseMedicine (
      request,
      token,
      medicineId,
      distributorId
    )
    savePurchaseReturnResponse = await savePurchaseReturn(
      request,
      token,
      purchaseMedicineResponse,
      getMedicineResponse,
      distributorId
    )
  })

  test.beforeEach(async ({ request }) => {
    await page.locator('body').press('Control+Space')
    await commonFieldPage
      .getCommonLocators()
      .spotlightSearchInput.waitFor({ state: 'visible' })
    await commonFieldPage
      .getCommonLocators()
      .spotlightSearchInput.locator('input')
      .fill(MODULE_NAME.PURCHASE_RETURN_GST)
    await commonFieldPage
      .getCommonLocators()
      .spotlight0Item.waitFor({ state: 'visible' })
    await commonFieldPage.getCommonLocators().spotlight0Item.click()
    await commonFieldPage
      .getCommonLocators()
      .spotlightSearchInput.waitFor({ state: 'hidden' })
    await expect(
      commonFieldPage.getCommonLocators().tabName.nth(1),
    ).toHaveText(MODULE_NAME.PURCHASE_RETURN_GST)
    await page.waitForLoadState('networkidle')
    
  })

  test.afterEach(async () => {
    await commonFieldPage.closeByTabName(MODULE_NAME.PURCHASE_RETURN_GST)
  })

  test.afterAll(async () => {
    await page.close()
  })

  test('Verify column drawer is visible when column button is clicked', async () => {
    await expect(purchaseReturnGst.getColumnLocators().columnButton).toBeVisible()
    await purchaseReturnGst.getColumnLocators().columnButton.click()
    await expect(purchaseReturnGst.getColumnLocators().columnDrawer).toBeVisible()
    await page.keyboard.press('Escape')
  })

  test('Verify column drawer is visible when used alt+o keyboard shortcut', async () => {
    await page.keyboard.press('Alt+O')
    await expect(purchaseReturnGst.getColumnLocators().columnDrawer).toBeVisible()
    await page.keyboard.press('Escape')
  })

  test('Purchase Return Gst Report test verfiy locked columns', async () => {
    await page.keyboard.press('Alt+O')
    for (const column of purchaseReturnGstColumns.lockedColumns) {
      expect(
        await page
          .getByRole('list')
          .getByText(column, { exact: true })
          .isEditable(),
      ).toBe(false)
    }
    await page.keyboard.press('Escape')
  })

  test('Purchase Return Gst Report test verfiy unlocked columns', async () => {
    await page.keyboard.press('Alt+O')
    for (const column of purchaseReturnGstColumns.unlockedColumns) {
      expect(
        await page
          .getByRole('list')
          .getByText(column, { exact: true })
          .isEditable(),
      ).toBe(true)
    }
    await page.keyboard.press('Escape')
  })

  test('Verify purchase return gst report - Verify using alt + b all column will be checked', async () => {
    await page.keyboard.press('Alt+o')
    await expect(purchaseReturnGst.getColumnLocators().columnDrawer).toBeVisible()
    await page.keyboard.press('Alt+B')
    for (const column of purchaseReturnGstColumns.columnOptions) {
      expect(
        await page
          .getByRole('list')
          .getByText(column, { exact: true })
          .isChecked(),
      ).toBe(true)
    }
    await page.keyboard.press('Escape')
  })

  test('Verify purchase return gst report - Verify using select all checkbox all column will be checked', async () => {
    await page.keyboard.press('Alt+o')
    await expect(purchaseReturnGst.getColumnLocators().columnDrawer).toBeVisible()
    await purchaseReturnGst.getColumnLocators().columnDrawerSelectAllCheckbox.click()
    for (const column of purchaseReturnGstColumns.columnOptions) {
      expect(
        await page
          .getByRole('list')
          .getByText(column, { exact: true })
          .isChecked(),
      ).toBe(true)
    }
    await page.keyboard.press('Escape')
  })

  test('Verify filter drawer is visible when filter button is clicked', async () => {
    await expect(purchaseReturnGst.getFilterLocators().filterButton).toBeVisible()
    await purchaseReturnGst.getFilterLocators().filterButton.click()
    await expect(purchaseReturnGst.getFilterLocators().filterContainer).toBeVisible()
    await page.keyboard.press('Escape')
  })

  test('Verify filter drawer is visible when used alt+f keyboard shortcut', async () => {
    await page.keyboard.press('Alt+F')
    await expect(purchaseReturnGst.getFilterLocators().filterContainer).toBeVisible()
    await page.keyboard.press('Escape')
  })

  test('Verify purchase return gst footer quick export and refresh button to be visible', async () => {
    await expect(purchaseReturnGst.getFooterLocators().quickExportButton).toBeVisible()
    await expect(purchaseReturnGst.getFooterLocators().refreshButton).toBeVisible()
  })

  test('Verify all fields are visible in filter drawer', async () => {
    await page.waitForLoadState('networkidle')
    await page.keyboard.press('Alt+F')
    const requiredFields = [
      filterReportLocators.START_DATE,
      filterReportLocators.END_DATE,
      filterReportLocators.USER,
      filterReportLocators.DISTRIBUTOR,
      filterReportLocators.TERMINAL,
      filterReportLocators.SORT_BY,
      filterReportLocators.APPLY_FILTER_BUTTON,
    ]
    for (const field of requiredFields) {
      await expect(page.getByTestId(field)).toBeVisible()
    }
    await page.keyboard.press('Escape')
  })

  test('Verify purchase return gst report end date contain to date of today', async () => {
    const today = new Date()
    const day = String(today.getDate()).padStart(2, '0')
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const year = today.getFullYear()
    const endDate = `${day}/${month}/${year}`
    await page.waitForLoadState('networkidle')
    await page.waitForLoadState('load')
    await page.keyboard.press('Alt+F')
    await expect(purchaseReturnGst.getFilterLocators().endDate).toHaveValue(endDate)
    await page.keyboard.press('Escape')
  })

  test('Verify purchase return gst report start date contain to date of today', async () => {
    await purchaseReturnGst.verifyStartDate(filterReportLocators.START_DATE)
  })

  test('Verify purchase return gst report - Verfiy Ag Grid cgst column contain correct cgst amount of purchase return', async () => {
    const cgstValue = savePurchaseReturnResponse?.returnOrderItems[0]?.cgstValue
    await page.waitForLoadState('networkidle')
    await page.keyboard.press('Alt+R')
    await purchaseReturnGst.verifyColumnValueWithApi(
      gridLocators.CGST_VALUE,
      cgstValue,
      false,
    )
  })

  test('Verify purchase return gst report - Verfiy Ag Grid sgst column contain correct sgst amount of purchase return', async () => {
    const sgstValue = savePurchaseReturnResponse?.returnOrderItems[0]?.sgstValue
    await page.waitForLoadState('networkidle')
    await page.keyboard.press('Alt+R')
    await purchaseReturnGst.verifyColumnValueWithApi(
      gridLocators.SGST_VALUE,
      sgstValue,
      false,
    )
  })

  test('Verify purchase return gst report - Verfiy Ag Grid net gst column contain correct net gst amount of purchase return', async () => {
    const netGstValue = savePurchaseReturnResponse?.returnOrderItems[0]?.netGstValue
    await page.waitForLoadState('networkidle')
    await page.keyboard.press('Alt+R')
    await purchaseReturnGst.verifyColumnValueWithApi(
      gridLocators.NET_GST_VALUE,
      netGstValue,
      false,
    )
  })

  test('Verify purchase return gst report - Verify in filter drawer limit field is contain 100', async () => {
    await purchaseReturnGst.verifyFilterDrawerOpen()
    const limitField = purchaseReturnGst.getFilterLocators().limit
    const limitInput = limitField.locator('input')
    await expect(limitInput).toHaveValue('100')
    await page.keyboard.press('Escape')
  })

  test('Verify purchase return gst report - Verify in filter drawer open that time start date field will be focus', async () => {
    await purchaseReturnGst.verifyFilterDrawerOpen()
    await expect(purchaseReturnGst.getFilterLocators().startDate).toBeFocused()
    await page.keyboard.press('Escape')
  })

  test('Verify purchase return gst report - Verify in filter drawer open that time sort by field will be contain default value is Transaction Date', async () => {
    await purchaseReturnGst.verifyFilterDrawerOpen()
    await expect(purchaseReturnGst.getFilterLocators().sortBy.locator('input')).toHaveValue(
      constantData.PURCHASE_RETURN_GST_SORT_BY_VALUE_DEFAULT,
    )
    await page.keyboard.press('Escape')
  })

  test('Verify purchase return gst report - Verify in filter we can change sort by field value Transaction Date to Created Date', async () => {
    await purchaseReturnGst.verifyFilterDrawerSortByField()
  })

  test('Purchase Return Gst Report verify users data list in user dropdown filter', async ({
    request,
  }) => {
    await page.locator(reportGridBody.AG_BODY_VIEWPORT).click();
    await purchaseReturnGst.verifyUsersInDropdownFilter(request, token)
  })

  test('Verify purchase return gst report - Verify refresh button api called functionality using keyboard shortcut', async ({
    request,
  }) => {
    await page.keyboard.press('Alt+r')
    const response = await purchaseReturnGstList(request, token)
    await page.waitForLoadState('networkidle')
    expect(response?.status).toBe('success')
  })

  test('Verify purchase return gst report - Verify refresh button api called functionality using clicked button', async ({
    request,
  }) => {
    await purchaseReturnGst.getFooterLocators().refreshButton.click()
    const response = await purchaseReturnGstList(request, token)
    await page.waitForLoadState('networkidle')
    expect(response?.status).toBe('success')
    await page.keyboard.press('Escape')
  })

  test('Verify purchase return gst report - Verify distributor dropdown filter contain placeholder text', async ({
    request,
  }) => {
    await purchaseReturnGst.verifyDistributorDropdownFilterPlaceholderText()
  })

  test('Verify purchase return gst report - Verify distributor dropdown field search is working properly.', async ({
    request,
  }) => {
    await purchaseReturnGst.verifyDistributorDropdownFilter(request, token)
  })

  test('Verify purchase return gst report - Verify start date changes when arrow up key is pressed', async () => {
    await purchaseReturnGst.verifyStartDateArrowUpKeyChange(filterReportLocators.START_DATE)
  })

  test('Verify purchase return gst report - Verify end date changes when arrow up key is pressed', async () => {
    await purchaseReturnGst.verifyEndDateArrowUpKeyChange(filterReportLocators.END_DATE)
  })

  test('Verify purchase return gst report - Verify distributor filter functionality', async ({
    request,
  }) => {
    await purchaseReturnGst.verifyDistributorFilterFunctionality(request, token)
  })

  test('Verify purchase return gst report - Verify terminal filter functionality', async ({
    request,
  }) => {
    const terminal = savePurchaseReturnResponse?.terminal
    await purchaseReturnGst.verifyTerminalFilter(terminal, request, token)
  })

  test('Verify purchase return gst report - Verify limit filter functionality', async ({
    request,
  }) => {
    await purchaseReturnGst.verifyLimitFilterFunctionality(request, token, 2)
  })

  test('Verify purchase return gst report - Verify user name filter functionality', async ({
    request,
  }) => {
    await purchaseReturnGst.verifyUserNameFilter(request, token)
  })

  test('Verify purchase return gst report - Export as CSV and validate file using clicked button', async () => {
     await purchaseReturnGst.downloadAndValidateCsvFile(false)
  })

  test('Verify purchase return gst report - Export as CSV and validate file using keyboard shortcut', async () => {
    await purchaseReturnGst.downloadAndValidateCsvFile(true)
  })
})