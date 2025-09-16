import { expect, Page, request, test } from '@playwright/test'
import { ChallanOrderPaymentStatus, ChallanOrderStatus, MODULE_NAME } from '../constants/enums'
import { getUserData, setUserSessionData } from '../utils/user-data'
import { CommonFieldPage } from '../pages/common/common-page'
import { challanOrdersList, getDistributorDetails, getRandomAvailableMedicine, purchaseMedicine } from '../utils/medicine-api'
import { ChallanOrderPage } from '../pages/purchase/challanOrders/challan-order.page'
import { challanOrderFilterLocators, challanOrderGridColumns } from '../pages/purchase/challanOrders/locator'
import { PurchaseReturnGstPage } from '../pages/purchase/purchaseReturnGst/purchase-return-gst-page'
import { commonLocator } from '../pages/common/locator'
import { challanOrderColumns, constantData, purchaseReturnGstColumns } from '../constants/test-constant'
import { reportGridBody } from '../pages/common/locator'
test.describe('Verify Challan Orders', () => {
  let page: Page
  let challanOrder: ChallanOrderPage
  let purchaseMedicineResponse: any
  let getMedicineResponse: any
  let getRandomMedicineName: any
  let distributorDetailsResponse: any
  let commonFieldPage: CommonFieldPage
  let purchaseReturnGst: PurchaseReturnGstPage
  let medicineId: any
  let distributorId: any
  const { token, _u, _z } = getUserData(['token', '_u', '_z'])

  test.beforeAll(async ({ browser, request }) => {
    page = await browser.newPage()
    await page.goto(`${process.env.PORTAL_URL!}/terminal/pharmacyPro`)
    await setUserSessionData(page, { token, _u, _z })
    commonFieldPage = new CommonFieldPage(page)
    challanOrder = new ChallanOrderPage(page)
    getMedicineResponse = await getRandomAvailableMedicine(request, token)
    medicineId = getMedicineResponse.medicineId
    getRandomMedicineName = getMedicineResponse.medicineNameDetailed
    distributorDetailsResponse = await getDistributorDetails(request, token)
    distributorId = distributorDetailsResponse.distributorId
    purchaseReturnGst = new PurchaseReturnGstPage(page)
    purchaseMedicineResponse = await purchaseMedicine (
      request,
      token,
      medicineId,
      distributorId,
      true
    )
  })

  test.beforeEach(async () => {
    await page.waitForLoadState('networkidle');
    await page.locator('body').press('Control+Space')
    await commonFieldPage
      .getCommonLocators()
      .spotlightSearchInput.waitFor({ state: 'visible' })
    await commonFieldPage
      .getCommonLocators()
      .spotlightSearchInput.locator('input')
      .fill(MODULE_NAME.CHALLAN_ORDERS)
    await commonFieldPage
      .getCommonLocators()
      .spotlight0Item.waitFor({ state: 'visible' })
    await commonFieldPage.getCommonLocators().spotlight0Item.click()
    await commonFieldPage
      .getCommonLocators()
      .spotlightSearchInput.waitFor({ state: 'hidden' })
    await expect(
      commonFieldPage.getCommonLocators().tabName.nth(1),
    ).toHaveText(MODULE_NAME.CHALLAN_ORDERS)
    await page.waitForLoadState('networkidle')
  })

  test.afterEach(async () => {
    await commonFieldPage.closeByTabName(MODULE_NAME.CHALLAN_ORDERS)
  })

  test.afterAll(async () => {
    await page.close()
  })

  test('Verify filter drawer is visible when filter button is clicked', async () => {
    await expect(challanOrder.getFilterLocators().filterButton).toBeVisible()
    await challanOrder.getFilterLocators().filterButton.click()
    await expect(challanOrder.getFilterLocators().filterContainer).toBeVisible()
    await page.keyboard.press('Escape')
  })

  test('Verify filter drawer is visible when used alt+f keyboard shortcut', async () => {
    await challanOrder.verifyOpenFilterDrawer();
    await expect(challanOrder.getFilterLocators().filterContainer).toBeVisible()
    await page.keyboard.press('Escape')
  })

  test('Verify challan orders footer refresh button to be visible', async () => {
    await expect(challanOrder.getFooterLocators().refreshButton).toBeVisible()
  })

  test('Verify challan orders footer export dropdown to be visible', async () => {
    await expect(challanOrder.getFooterLocators().quickExportButton).toBeVisible()
  })

  test('Verify challan orders report - Verify in filter drawer open that time start date field will be focus', async () => {
    await challanOrder.verifyOpenFilterDrawer();
    await expect(challanOrder.getFilterLocators().startDate).toBeFocused()
    await page.keyboard.press('Escape')
  })

  test("Verify challan orders report - when press print barcode button challan medicine will be visible in grid",async()=>{
    await page.locator(reportGridBody.AG_BODY_VIEWPORT).click();
    await page.keyboard.press("Alt+p")
    await expect(page.locator(challanOrderGridColumns.MEDICINE_NAME_DETAILED).nth(1)).toHaveText(getRandomMedicineName);
    await page.keyboard.press('Escape');
  })

  test('Verify all fields are visible in filter drawer', async () => {
    await challanOrder.verifyOpenFilterDrawer();
    const requiredFields = [
      challanOrderFilterLocators.START_DATE,
      challanOrderFilterLocators.END_DATE,
      challanOrderFilterLocators.USER,
      challanOrderFilterLocators.DISTRIBUTOR,
      challanOrderFilterLocators.CHALLAN,
      challanOrderFilterLocators.ORDER_STATUS,
      challanOrderFilterLocators.PAYMENT_STATUS,
      challanOrderFilterLocators.LIMIT,
      challanOrderFilterLocators.APPLY_FILTER_BUTTON,
    ]
    for (const field of requiredFields) {
      await expect(page.getByTestId(field)).toBeVisible()
    }
    await page.keyboard.press('Escape')
  })

  test('Verify challan orders report end date contain to date of today', async () => {
    const today = new Date()
    const day = String(today.getDate()).padStart(2, '0')
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const year = today.getFullYear()
    const endDate = `${day}/${month}/${year}`
    await challanOrder.verifyOpenFilterDrawer();
    await expect(challanOrder.getFilterLocators().endDate).toHaveValue(endDate)
    await page.keyboard.press('Escape')
  })

  test('Verify challan orders report start date contain to date of today', async () => {
    await purchaseReturnGst.verifyStartDate(challanOrderFilterLocators.START_DATE)
  })

  test('Verify challan orders report end date arrow up key change', async () => {
    await purchaseReturnGst.verifyEndDateArrowUpKeyChange(challanOrderFilterLocators.END_DATE)
  })

  test('Verify challan orders report start date arrow up key change', async () => {
    await purchaseReturnGst.verifyStartDateArrowUpKeyChange(challanOrderFilterLocators.START_DATE)
  })

  test("Verify challan orders report order status dropdown filter contain ALL status by default", async () => {
    await challanOrder.verifyOrderStatusFilterDefaultValues();
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
  })

  test("Verify challan orders report order status dropdown filter value change using arrow down key", async () => {
    await challanOrder.verifyOrderStatusDropdownFilterValueChange();
  })

  test("Verify challan orders report payment status dropdown filter contain ALL status by default", async () => {
    await challanOrder.verifyPaymentStatusFilterDefaultValues();
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
  })

  test("Verify challan orders report payment status dropdown filter value change using arrow down key", async () => {
    await challanOrder.verifyPaymentStatusDropdownFilterValueChange();
  })

  test('Verify purchase return gst report - Verify in filter drawer limit field is contain 100', async () => {
    await challanOrder.verifyOpenFilterDrawer();
    const limitField = challanOrder.getFilterLocators().limit
    const limitInput = limitField.locator('input')
    await expect(limitInput).toHaveValue('100')
    await page.keyboard.press('Escape')
  })

  test('Verify challan orders report - Verify user dropdown filter functionality', async ({ request }) => {
    await challanOrder.verifyUsersInDropdownFilter(request, token)
  })

  test('Verify challan orders report - Verify distributor dropdown filter placeholder text', async () => {
    await challanOrder.verifyDistributorDropdownFilterPlaceholderText()
  })

  test('Verify challan orders report - Verify distributor dropdown field search is working properly.', async ({ request }) => {
    await challanOrder.verifyDistributorDropdownFilter(request, token)
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape'); 
  })

  test('Verify challan orders report - Verify distributor filter functionality', async ({ request }) => {
    await challanOrder.verifyDistributorFilterFunctionality(request, token)
  })


  test('Verify challan orders report - Verify order status filter functionality when status is CHALLAN', async ({ request }) => {
    await challanOrder.verifyChallanOrderStatusFilterFunctionality(ChallanOrderStatus.CHALLAN, request, token);
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape'); 
  });

  test('Verify challan orders report - Verify order status filter functionality when status is CLOSED', async ({ request }) => {
    await challanOrder.verifyChallanOrderStatusFilterFunctionality(ChallanOrderStatus.CLOSED, request, token);
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape'); 
  });

  test('Verify challan orders report - Verify payment status filter functionality when status is PAID', async ({ request }) => {
    await challanOrder.verifyChallanOrderPaymentStatusFilterFunctionality(ChallanOrderPaymentStatus.PAID, request, token);
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape'); 
  });

  test('Verify challan orders report - Verify payment status filter functionality when status is UNPAID', async ({ request }) => {
    await challanOrder.verifyChallanOrderPaymentStatusFilterFunctionality(ChallanOrderPaymentStatus.UNPAID, request, token);
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape'); 
  });

  test('Verify challan orders report - Verify limit filter functionality', async ({ request }) => {
    await challanOrder.verifyLimitFilterFunctionality(request, token, 1);
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape'); 
  });

  test('Verify challan order report - Verify refresh button api called functionality using keyboard shortcut', async ({
    request,
  }) => {
    await page.waitForLoadState('networkidle')
    await page.keyboard.press('Alt+r')
    await page.waitForLoadState('networkidle')
    const response = await challanOrdersList(request, token)
    await page.waitForLoadState('networkidle')
    expect(response?.status).toBe('success')
  })

  test('Verify purchase return gst report - Verify refresh button api called functionality using button clicked', async ({
    request,
  }) => {
    await challanOrder.getFooterLocators().refreshButton.click()
    const response = await challanOrdersList(request, token)
    await page.waitForLoadState('networkidle')
    expect(response?.status).toBe('success')
  })

  test('Verify challan orders report - Verify challan amount footer is visible correct amount', async ({ request }) => {
    await challanOrder.verifyChallanAmountFooter(request, token)
  });

  test('Verify challan orders report - Verify tax value in footer is visible correct amount', async ({ request }) => {
    await challanOrder.verifyTaxValueInFooter(request, token)
  });

  test('Verify challan orders report - Verify round off value in footer is visible correct amount', async ({ request }) => {
    await challanOrder.verifyRoundOffValueInFooter(request, token)
  });

  test('Verify challan orders report - Verify Edit,delete,print barcode and info button are visible', async () => {
    await challanOrder.verifyCTAButtonsAreVisible()
  });

  test('Verify challan orders report - Verify using button click Info button will open autocomplete modal', async () => {
    await challanOrder.getCTAButtonsLocators().info.click();
    await expect(page.getByTestId(commonLocator.AUTOCOMPLETE_OPEN)).toBeVisible();
    await page.keyboard.press('Escape');
  });

  test('Verify challan orders report - Verify using keyboard shortcut Info button will open autocomplete modal', async ({ request }) => {
    await page.locator(reportGridBody.AG_BODY_VIEWPORT).click();
    await page.keyboard.press('Control+i')
    await expect(page.getByTestId(commonLocator.AUTOCOMPLETE_OPEN)).toBeVisible();
    await page.keyboard.press('Escape');
  });

  test('Verify challan orders report - Verify Info modal is closed using escape key.', async ({ request }) => {
    await challanOrder.getCTAButtonsLocators().info.click();
    await expect(page.getByTestId(commonLocator.AUTOCOMPLETE_OPEN)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByTestId(commonLocator.AUTOCOMPLETE_OPEN)).not.toBeVisible();
  });

  test('Verify challan orders report - Verify Info modal is closed using close icon click', async ({ request }) => {
    await challanOrder.getCTAButtonsLocators().info.click();
    await expect(page.getByTestId(commonLocator.AUTOCOMPLETE_OPEN)).toBeVisible();
    await page.getByTestId(commonLocator.AUTOCOMPLETE_CLOSE_ICON).click();
    await expect(page.getByTestId(commonLocator.AUTOCOMPLETE_OPEN)).not.toBeVisible();
  });

  test('Verify challan orders report - Verify Info modal is open that time View Edit History and Quick Export button is visible', async () => {
    await challanOrder.getCTAButtonsLocators().info.click();
    await expect(page.getByTestId(commonLocator.AUTOCOMPLETE_OPEN)).toBeVisible();
    await expect(challanOrder.getChallanOrderInfoModalLocators().viewEditHistory).toBeVisible();
    await expect(challanOrder.getChallanOrderInfoModalLocators().quickExport).toBeVisible();
    await page.keyboard.press('Escape');
  });

  test('Verify challan orders report - Verify same distributor name is visible in info autocomplete modal.', async () => {
    await challanOrder.getCTAButtonsLocators().info.click();
    await expect(challanOrder.getChallanOrderInfoModalLocators().distributor).toHaveText(distributorDetailsResponse.distributorName)
    await page.keyboard.press('Escape');
  });

  test('Verify challan orders report - Verify same challan number is visible in info autocomplete modal.', async () => {
    await challanOrder.getCTAButtonsLocators().info.click();
    await expect(challanOrder.getChallanOrderInfoModalLocators().challanNumber).toHaveText(purchaseMedicineResponse.invoice)
    await page.keyboard.press('Escape');
  });

  test('Verify challan orders report - Verify Before delete challan order show confirm modal using button click', async () => {
    await challanOrder.getCTAButtonsLocators().delete.click();
    await expect(page.getByText(constantData.DELETE_HEADER_TEXT)).toBeVisible();
    await expect(challanOrder.getChallanOrderInfoModalLocators().modalOkButton).toBeVisible();
    await page.keyboard.press('Escape');
  });

  test('Verify challan orders report - Verify Before delete challan order show confirm modal using keyboard shortcut', async () => {
    await page.locator(reportGridBody.AG_BODY_VIEWPORT).click();
    await page.keyboard.press('Delete');
    await expect(page.getByText(constantData.DELETE_HEADER_TEXT)).toBeVisible();
    await expect(challanOrder.getChallanOrderInfoModalLocators().modalOkButton).toBeVisible();
    await page.keyboard.press('Escape');
  });

  test('Verify challan orders report - Verify delete challan order functionality', async ({ request }) => {
     await purchaseMedicine(request, token, medicineId, distributorId, true)
    await challanOrder.verifyDeleteChallanOrderFunctionality();
  });

  test('Verify challan orders report - Verify After press alt+o column drawer will be visible', async () => {
    await page.keyboard.press('Alt+o');
    await expect(challanOrder.getColumnLocators().columnDrawer).toBeVisible();
    await page.keyboard.press('Escape');
  });

  test('Verify challan orders report - Verify After press column button column drawer will be visible', async () => {
    await challanOrder.getColumnLocators().columnButton.click();
    await expect(challanOrder.getColumnLocators().columnDrawer).toBeVisible();
    await page.keyboard.press('Escape');
  });

  test('Verify challan orders report - Verify locked columns', async () => {
    await page.keyboard.press('Alt+O')
    for (const column of challanOrderColumns.lockedColumns) {
      expect(
        await page
          .getByRole('list')
          .getByText(column, { exact: true })
          .isEditable(),
      ).toBe(false)
    }
    await page.keyboard.press('Escape')
  });

  test('Verify challan orders report - Verify unlocked columns', async () => {
    await page.keyboard.press('Alt+O')
    for (const column of challanOrderColumns.unlockedColumns) {
      expect(
        await page
          .getByRole('list')
          .getByText(column, { exact: true })
          .isEditable(),
      ).toBe(true)
    }
    await page.keyboard.press('Escape')
  });

  test('Verify challan orders report - Verify using alt + b all column will be checked', async () => {
    await page.keyboard.press('Alt+o')
    await expect(challanOrder.getColumnLocators().columnDrawer).toBeVisible()
    await page.keyboard.press('Alt+B')
    for (const column of challanOrderColumns.columnOptions) {
      expect(
        await page
          .getByRole('list')
          .getByText(column, { exact: true })
          .isChecked(),
      ).toBe(true)
    }
    await page.keyboard.press('Escape')
  })

  test('Verify challan orders report - Verify using select all checkbox all column will be checked', async () => {
    await page.keyboard.press('Alt+o')
    await expect(challanOrder.getColumnLocators().columnDrawer).toBeVisible()
    await challanOrder.getColumnLocators().columnDrawerSelectAllCheckbox.click()
    for (const column of challanOrderColumns.columnOptions) {
      expect(
        await page
          .getByRole('list')
          .getByText(column, { exact: true })
          .isChecked(),
      ).toBe(true)
    }
    await page.keyboard.press('Escape')
  })

  test('Verify purchase return gst report - Export as CSV and validate file using clicked button', async () => {
    await challanOrder.downloadAndValidateCsvFile(false)

  })

  test('Verify purchase return gst report - Export as CSV and validate file using keyboard shortcut', async () => {
    await challanOrder.downloadAndValidateCsvFile(true)
  })

  test('Verify challan orders report - Export as PDF and validate file using shortcut', async () => {
    await challanOrder.downloadAndValidatePdfFile()
  })

  test('Verify challan orders report - when clicked in print barcode button will open barcode modal', async () => {
    await challanOrder.getCTAButtonsLocators().printBarcode.click();
    await expect(page.getByTestId(commonLocator.AUTOCOMPLETE_OPEN)).toBeVisible();
    await page.getByTestId(commonLocator.AUTOCOMPLETE_CLOSE_ICON).click();
  })

  test('Verify challan orders report - when press alt+p will open barcode modal', async () => {
    await page.locator(reportGridBody.AG_BODY_VIEWPORT).click();
    await page.keyboard.press("Alt+p")
    await expect(page.getByTestId(commonLocator.AUTOCOMPLETE_OPEN)).toBeVisible();
    await page.getByTestId(commonLocator.AUTOCOMPLETE_CLOSE_ICON).click();
  });

  test("Verify challan orders report - when clicked in print barcode button focus will be in print qty field",async()=>{
    await page.locator(reportGridBody.AG_BODY_VIEWPORT).click();
    await page.keyboard.press("Alt+p")
    await expect(challanOrder.getchallanOrderPrintBarcodeLocator().printQty.locator('input')).toBeFocused();
    await page.keyboard.press('Escape');
  })


})