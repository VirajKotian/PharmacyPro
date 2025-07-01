import test, { expect, Page, request } from "@playwright/test"
import { CommonFieldPage } from "../pages/common/common-page"
import { fakerUtils } from "../utils/faker"
import { getUserData, scrollHorizontally, setUserSessionData } from "../utils/user-data"
import { MODULE_NAME } from "../constants/enums"
import { errorMessageList, salesReturnColumns, searchConstants, searchMessage, successMessageList, warnMessageList } from "../constants/test-constant"
import { SalesReturnPage } from "../pages/salesReturn/sales-return.page"
import { salesReturnGridLocator } from "../pages/salesReturn/locators"
import { commonLocator } from "../pages/common/locator"
import { getDistributorDetails, getDoctorDetails, getRandomAvailableMedicine, purchaseMedicine, savePatient, saveSalesBill, stageOrder } from "../utils/medicine-api"
test.describe('Verify Sales Return data', () => {
  let page: Page
  let commonFieldPage: CommonFieldPage
  let getMedicineResponse: any
  let distributorDetailsResponse: any
  let purchaseMedicineResponse: any
  let savePatientResponse: any
  let stageOrderResponse: any
  let salesBillResponse: any
  let salesReturnPage: SalesReturnPage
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
    salesReturnPage = new SalesReturnPage(page)
    getMedicineResponse = await getRandomAvailableMedicine(request, token)
    saveDoctorResponse = await getDoctorDetails(request, token)
    savePatientResponse = await savePatient(request, token)
    distributorDetailsResponse = await getDistributorDetails(request, token)
    purchaseMedicineResponse = await purchaseMedicine(
      request,
      token,
      getMedicineResponse.medicineId,
      distributorDetailsResponse.distributorId
    )
    stageOrderResponse = await stageOrder(request, token, purchaseMedicineResponse,getMedicineResponse, savePatientResponse.patientId)
    salesBillResponse = await saveSalesBill(request, token, stageOrderResponse, savePatientResponse, saveDoctorResponse)
    await page.keyboard.press('Escape')
    await page.keyboard.press('F3')
    await page.waitForLoadState('load')
  })

  test.afterEach(async () => {
    await commonFieldPage.closeByTabName(MODULE_NAME.SALES_RETURN)
  })

  test.afterAll(async () => {
    await page.close()
  })


  test('Verify all columns are present in column filter', async () => {
    await salesReturnPage.getColumnFilterLocator().columnFilterButton.click();
    for (const column of salesReturnColumns.columnOptions) {
      expect(await salesReturnPage.getColumnFilterLocator().columnFilter.getByText(column).isVisible()).toBe(true);
    }
    await page.keyboard.press('Escape')
  })

  test('Verify locked columns which are not editable in column filter', async () => {
    await salesReturnPage.getColumnFilterLocator().columnFilterButton.click();
    for (const column of salesReturnColumns.lockedColumns) {
      expect(await salesReturnPage.getColumnFilterLocator().columnFilter.getByText(column).isEditable()).toBe(false);
    }
    await page.keyboard.press('Escape')
  })

  test('Verify all default columns are present in Sales Return page', async () => {
    await salesReturnPage.getColumnFilterLocator().columnFilterButton.click();
    const columnsCheckbox = salesReturnPage.getColumnFilterLocator().columnFilterCheckbox
    await columnsCheckbox.waitFor({ state: 'visible' });
    await columnsCheckbox.scrollIntoViewIfNeeded();
    if (!await columnsCheckbox.isChecked()) {
      await columnsCheckbox.click({ force: true })
    }
    await page.keyboard.press('Escape')
    for (const column of salesReturnColumns.columnOptions) {
      await page.getByRole('columnheader', { name: column }).click();
      await scrollHorizontally(page, 100)
    }
  })

  test('Verify only locked columns are present in Sales Return page if selected all checkbox is not selected', async () => {
    await salesReturnPage.getColumnFilterLocator().columnFilterButton.click();
    const columnsCheckbox = salesReturnPage.getColumnFilterLocator().columnFilterCheckbox
    await columnsCheckbox.waitFor({ state: 'visible' });
    await columnsCheckbox.scrollIntoViewIfNeeded();
    if (await columnsCheckbox.isChecked()) {
      await columnsCheckbox.click({ force: true })
    }
    await page.keyboard.press('Escape')
    for (const column of salesReturnColumns.lockedColumns) {
      await expect(salesReturnPage.getColumnFilterLocator().columnFilter.getByText(column)).toBeVisible();
    }
    for (const column of salesReturnColumns.unlockedColumns) {
      await expect(salesReturnPage.getColumnFilterLocator().columnFilter.getByText(column)).toBeHidden();
    }
  })

  test('Verify if Allow Unvalidated Sales Return in configuration is disabled then invoice field should be visible', async () => {
    await salesReturnPage.verifyInvoiceConfig(true)
    await expect(salesReturnPage.getSalesReturnActorLocator().salesReturnInvoiceInput).toBeVisible();
  })

  test('Verify if invoice field is present in Sales Return page then it should be editable and patient name field should be disabled', async () => {
    await salesReturnPage.verifyInvoiceConfig(true)
    await expect(salesReturnPage.getSalesReturnActorLocator().salesReturnInvoiceInput).toBeEditable();
    await expect(salesReturnPage.getSalesReturnActorLocator().salesReturnPatientInput).not.toBeEditable();
  })

  test('Verify if Allow Unvalidated Sales Return in configuration is enabled then invoice field should be hidden', async () => {
    await salesReturnPage.verifyInvoiceConfig(false)
    await expect(salesReturnPage.getSalesReturnActorLocator().salesReturnInvoiceInput).toBeHidden();
  })

  test('Verify after entering invoice number in Sales Return page then it should show patient name in patient name field', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await page.waitForLoadState('networkidle');
    await expect(salesReturnPage.getSalesReturnActorLocator().salesReturnPatientInput).toHaveValue(savePatientResponse.patientName)
  })

  test('Verify after product is displayed in sales return page then after clicking on add button then focus should be on product search field and it shold be editable', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.getSalesReturnGridFooterLocator().salesReturnAddButton.click();
    await expect(page.getByRole('gridcell', { name: 'search' })).toHaveCSS('background-color', 'rgb(253, 206, 87)');
  })

  test('Verify if product is not displayed in sales return page then after clicking on add button focus should be on product search field and it should not be editable', async () => {
    await salesReturnPage.getSalesReturnGridFooterLocator().salesReturnAddButton.click();
    await expect(page.getByRole('gridcell', { name: 'search' })).not.toHaveCSS('background-color', 'rgb(253, 206, 87)');
  })

  test('Verify if product is not available then after clicking on delete button then it should show "Please select a product to delete"', async () => {
    await salesReturnPage.getSalesReturnGridFooterLocator().salesReturnDeleteButton.click();
    await expect(page.getByText(warnMessageList().getDeleteProductErrorMessage)).toBeVisible();
  })

  test('Verify after clicking on checkbox at product level the delete button is renamed to "Delete Selected"', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await expect(
      salesReturnPage.getSalesReturnGridFooterLocator().salesReturnDeleteButton
    ).toContainText('Delete');
    await salesReturnPage.getSalesReturnGridLocator().salesReturnProductGridCheckbox1.check();
    await expect(
      salesReturnPage.getSalesReturnGridFooterLocator().salesReturnDeleteButton
    ).toContainText('Delete Selected');
  })

  test('Verify after clicking on delete button the product should be deleted', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await expect(salesReturnPage.getSalesReturnGridLocator().salesReturnProductGridProductName1).toBeVisible();
    await salesReturnPage.getSalesReturnGridLocator().salesReturnProductGridProductName1.click();
    await salesReturnPage.getSalesReturnGridFooterLocator().salesReturnDeleteButton.click();
    await expect(salesReturnPage.getSalesReturnGridLocator().salesReturnProductGridProductName1).not.toBeVisible();
  })

  test('Verify if "Allow Back Dated Sales Return" in configuration is enabled then back date field should be visible', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.verifyBackDateConfig(true)
  })

  test('Verify if "Allow Back Dated Sales Return" in configuration is disabled then it should show "Future or Past dates are not allowed"', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.verifyBackDateConfig(false)
    await expect(page.getByText(warnMessageList().getBackDateNotAllowedErrorMessage)).toBeVisible();
  })

  test("Verify if 'Allow Credit For Return' in configuration is enabled then credit field should be visible in payment options in configuration payment", async () => {
    await salesReturnPage.verifyCreditConfig(true)
    await salesReturnPage.getSalesReturnConfigLocator().configFilterPaymentModeCheckbox.click();
    const options = salesReturnPage.getSalesReturnGridLocator().listbox;
    await expect(options).toHaveCount(2);
    await expect(options.nth(1)).toBeVisible();
    await commonFieldPage.closeTab(2);
  })

  test("Verify if 'Allow Credit For Return' in configuration is disabled then credit field should not be visible in payment options in configuration payment", async () => {
    await salesReturnPage.verifyCreditConfig(false)
    await salesReturnPage.getSalesReturnConfigLocator().configFilterPaymentModeCheckbox.click();
    const options = salesReturnPage.getSalesReturnGridLocator().listbox;
    await expect(options).toHaveCount(1);
    await expect(options.nth(1)).toBeHidden();
    await commonFieldPage.closeTab(2);
  })

  test("Verify if 'Allow Credit For Return' in configuration is enabled then credit field should be visible in payment options in sales return page", async () => {
    await salesReturnPage.verifyCreditConfig(true)
    await commonFieldPage.closeTab(2);
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.getSalesReturnActorLocator().salesReturnPaymentModeInput.click();
    const options = salesReturnPage.getSalesReturnGridLocator().listbox;
    await expect(options).toHaveCount(2);
    await expect(options.nth(1)).toBeVisible();
  })

  test("Verify if 'Allow Credit For Return' in configuration is disabled then credit field should not be visible in payment options in sales return page", async () => {
    await salesReturnPage.verifyCreditConfig(false)
    await commonFieldPage.closeTab(2);
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.getSalesReturnActorLocator().salesReturnPaymentModeInput.click();
    const options = salesReturnPage.getSalesReturnGridLocator().listbox;
    await expect(options).toHaveCount(1);
    await expect(options.nth(1)).toBeHidden();
  })

  test('Verify if in configuration expiry limit is set then expiry alert comes while saving sales return', async () => {
    await salesReturnPage.verifyExpiryLimitConfig(90);
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.getSalesReturnActorLocator().salesReturnReturnButton.click();
    await page.waitForLoadState('networkidle');
    await expect(page.getByText(`Cannot return ${getMedicineResponse.medicineNameDetailed} as it is expired.`)).toBeVisible();

  })

  test('Verify if in configuration expiry limit is set then expiry alert not comes bill should be returned successfully', async () => {
    await salesReturnPage.verifyExpiryLimitConfig(0)
    await salesReturnPage.verifyRemarksConfig(false)
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.getSalesReturnActorLocator().salesReturnReturnButton.click();
    await page.waitForLoadState('networkidle');
    await expect(page.getByText(successMessageList().getSalesReturnSuccessMessage)).toBeVisible();
  })

  test('Verify if in configuration "Force remarks on saving Transaction" is enabled then remarks is mandatory in sales return page', async () => {
    await salesReturnPage.verifyRemarksConfig(true)
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.getSalesReturnActorLocator().salesReturnReturnButton.click();
    await expect(page.getByText(warnMessageList().getRemarksRequiredErrorMessage)).toBeVisible();
  })

  test('Verify if in configuration "Force remarks on saving Transaction" is disabled then remarks is not mandatory in sales return page', async () => {
    await salesReturnPage.verifyRemarksConfig(false)
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.getSalesReturnActorLocator().salesReturnReturnButton.click();
    await expect(page.getByText(successMessageList().getSalesReturnSuccessMessage)).toBeVisible();
  })

  test('Verify while saving sales return bill if product is not purchased by the patient then it should through error message', async ({ request }) => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await page.getByRole('textbox', { name: 'Search product the customer' }).click();
    let newMedicine = await getRandomAvailableMedicine(request, token, false, getMedicineResponse.medicineId)
    await salesReturnPage.verifyProductPurchase(newMedicine.medicineNameNospace)
  })

  test('Verify if Alt+F button contains More Details text then after clicking on it bill summary should be visible', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.openBillSummary();
  })

  test('Verify if Alt+F button does not contain Less Details text then after clicking on it bill summary should not be visible', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    const showDetailsButton = salesReturnPage.getSalesReturnGridLocator().salesReturnProductGridShowDetailsButton
    if (await showDetailsButton.textContent() === 'Less Details') {
      await showDetailsButton.click({ force: true });
    }
  })

  test("Verify if extra discount is present in sales bill then after entering invoice number in sales return page a toast message should be visible", async () => {
    await salesReturnPage.verifyExtraDiscountToast(salesBillResponse.invoice);
  })

  test("Verify if extra discount is present in sales bill then after entering invoice number in sales return page a toast message should be visible along with invoice number and extra discount amount", async () => {
    await salesReturnPage.verifyExtraDiscountToast(salesBillResponse.invoice);
    await expect(salesReturnPage.getSalesReturnGridLocator().extraDiscountToastItem0Invoice).toHaveText(salesBillResponse.invoice);
    await expect(salesReturnPage.getSalesReturnGridLocator().extraDiscountToastItem0Amount).toHaveText('₹' + salesBillResponse.extraDiscount.toFixed(2));
  })

  test('Verify if extra discount is present then a red info button comes near the total amount', async () => {
    await salesReturnPage.verifyInfoIcon(salesBillResponse.invoice);
  })

  test('Verify if extra discount is present then after clicking on info button a toast message should be visible along with invoice number and extra discount amount', async () => {
    await salesReturnPage.verifyInfoIcon(salesBillResponse.invoice);
    await salesReturnPage.getSalesReturnGridLocator().infoIcon.click();
    await expect(page.getByText(warnMessageList().getExtraDiscountToastMessage)).toBeVisible();
  })

  test('Verify after clicking on batch field then batch search field should be visible', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.verifyBatchSearchField();
    await salesReturnPage.getSalesReturnGridLocator().autocompleteCloseIcon.click();
  })

  test('Verify after entering batch number in batch search field then batch should be selected', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.verifyBatchSearchField();
    await salesReturnPage.verifyBatchSearch(purchaseMedicineResponse.inventoryMedicines[0].batch.batchNumber);
  })

  test('Verify all the values in sales return grid when invoice is entered and product is populated on grid', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.verifyBatchSearchField();
    await salesReturnPage.verifyBatchSearch(purchaseMedicineResponse.inventoryMedicines[0].batch.batchNumber);
    const productData = {
      product: getMedicineResponse.medicineNameDetailed,
      batch: purchaseMedicineResponse.inventoryMedicines[0].batch.batchNumber,
      invoice: salesBillResponse.invoice,
      discPer: salesBillResponse.orderItems[0].discPer,
      quantity: salesBillResponse.orderItems[0].quantity,
      loose: salesBillResponse.orderItems[0].mrp ? salesBillResponse.orderItems[0].mrp : "",
      perSKU: salesBillResponse.orderItems[0].mrp,
      discountedSellingRate: salesBillResponse.orderItems[0].perSKU,
      gccessValue: salesBillResponse.orderItems[0].gccessValue ? salesBillResponse.orderItems[0].gccessValue : "0.00",
      batchExpiry: salesBillResponse.orderItems[0].batch.batchExpiry,
      totalPrice: salesBillResponse.orderItems[0].perSKU + salesBillResponse.extraDiscount
    }
    const expiryDate = new Date(productData.batchExpiry);
    const formatted = `${(expiryDate.getMonth() + 2
    ).toString().padStart(2, '0')}/${expiryDate.getFullYear().toString().slice(-2)}`;
    page.locator(salesReturnGridLocator.PRODUCT_COLUMN, { hasText: productData.product })
    page.locator(salesReturnGridLocator.BATCH_COLUMN, { hasText: productData.batch })
    page.locator(salesReturnGridLocator.INVOICE_COLUMN, { hasText: productData.invoice })
    page.locator(salesReturnGridLocator.DISC_PER_COLUMN, { hasText: productData.discPer })
    page.locator(salesReturnGridLocator.QUANTITY_COLUMN, { hasText: productData.quantity })
    page.locator(salesReturnGridLocator.LOOSE_COLUMN, { hasText: productData.loose })
    page.locator(salesReturnGridLocator.PER_SKU_COLUMN, { hasText: productData.perSKU })
    page.locator(salesReturnGridLocator.DISCOUNTED_SELLING_RATE_COLUMN, { hasText: productData.discountedSellingRate })
    page.locator(salesReturnGridLocator.GCESS_VALUE_COLUMN, { hasText: productData.gccessValue ? productData.gccessValue : "0.00" })
    page.locator(salesReturnGridLocator.BATCH_EXPIRY_COLUMNS, { hasText: formatted })
    page.locator(salesReturnGridLocator.TOTAL_PRICE_COLUMN, { hasText: productData.totalPrice.toFixed(2) })
  })

  test('Verify the item/qty in the bill summary should be same as the item/qty in the sales return grid', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.openBillSummary();
    const quantity = await salesReturnPage.getSalesReturnGridLocator().quantityLocator.first().textContent();
    const item = salesBillResponse.orderItems.length;
    await expect(salesReturnPage.getSalesReturnBillSummaryLocator().salesReturnBillLabelItemQty).toBeVisible();
    await expect(salesReturnPage.getSalesReturnBillSummaryLocator().salesReturnBillValueItemQty).toHaveText(`${item}/${quantity}`);
  })

  test('Verify bill total in summary matches with the total amount in the sales return grid', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await scrollHorizontally(page, 500);
    const totalPrice = await salesReturnPage.getSalesReturnGridLocator().totalPriceLocator.nth(1).textContent();
    const totalPriceNumber = Math.round(parseFloat(totalPrice || '0'));
    await salesReturnPage.openBillSummary();
    await expect(salesReturnPage.getSalesReturnBillSummaryLocator().salesReturnBillValueBillTotal).toHaveText("₹" + totalPriceNumber.toFixed(2));
  })

  test('Verify Tax Total in summary matches with the Net GST in the sales return grid', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await scrollHorizontally(page, 300);
    const netGstValue = await salesReturnPage.getSalesReturnGridLocator().netGstColumn.textContent();
    const netGstValueNumber = parseFloat(netGstValue || '0');
    const roundedNetGstValue = netGstValueNumber.toFixed(2);
    await salesReturnPage.openBillSummary();
    await expect(salesReturnPage.getSalesReturnBillSummaryLocator().salesReturnBillValueTaxTotal).toHaveText("₹" + roundedNetGstValue);
  })

  test('Verify discount in bill summary matches with the discount in the sales return grid', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    const perSkuValue = await page.locator(salesReturnGridLocator.PER_SKU_COLUMN).nth(0).textContent() || '0';
    const discountPercentage = await page.locator(salesReturnGridLocator.DISC_PER_COLUMN).nth(0).textContent() || '0';
    const discount = parseFloat(perSkuValue) - (parseFloat(perSkuValue) - (parseFloat(perSkuValue) * parseFloat(discountPercentage) / 100));
    await salesReturnPage.openBillSummary();
    await expect(salesReturnPage.getSalesReturnBillSummaryLocator().salesReturnBillValueDiscount).toHaveText("₹" + discount.toFixed(2));
  })

  test('Verify Add/less value in bill summary matches with the Add/less value in the sales return grid', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await scrollHorizontally(page, 500);
    const totalPrice = await salesReturnPage.getSalesReturnGridLocator().totalPriceLocator.nth(1).textContent();
    const totalPricewithoutRound = parseFloat(totalPrice || '0');
    const totalPriceNumber = Math.round(totalPricewithoutRound);
    const addLessValue = totalPriceNumber - totalPricewithoutRound;
    await salesReturnPage.openBillSummary();
    await expect(salesReturnPage.getSalesReturnBillSummaryLocator().salesReturnBillValueAddLess).toHaveText((addLessValue >= 0 ? "" : "-") + "₹" + Math.abs(addLessValue).toFixed(2));
  })

  test('Verify bill total in summary matches with the total value in sales return grid footer', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.openBillSummary();
    const totalPrice = await salesReturnPage.getSalesReturnBillSummaryLocator().salesReturnBillValueBillTotal.textContent() || '0';
    await expect(salesReturnPage.getSalesReturnGridLocator().returnInfoBarTotalValue).toHaveText(totalPrice);
  })

  test('Verify "Please select a patient" toast comes when there is no product in sales return grid and return button is clicked', async () => {
    await salesReturnPage.getSalesReturnActorLocator().salesReturnReturnButton.click();
    await expect(page.getByText(warnMessageList().getReturnPatientRequiredErrorMessage)).toBeVisible();
  })

  test('Verify after entering # in search field then invoice select autocomplete should be visible', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.verifyInvoiceAutocomplete(["Invoice Number", "Order Id", "Date", "Amount ₹"]);
    await page.waitForLoadState('networkidle');
    await page.keyboard.press('Enter');
  })

  test('Verify all the row values when the invoice select autocomplete is visible', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.verifyInvoiceAutocomplete(["Invoice Number", "Order Id", "Date", "Amount ₹"]);
    await page.locator(salesReturnGridLocator.INVOICE_COLUMN, { hasText: salesBillResponse.invoice });
    await page.locator(salesReturnGridLocator.ORDER_ID_COLUMN, { hasText: salesBillResponse.orderId });
    await page.locator(salesReturnGridLocator.DATE_COLUMN, { hasText: salesBillResponse.createdTime });
    await page.locator(salesReturnGridLocator.NET_AMOUNT_COLUMN, { hasText: (salesBillResponse.amount - salesBillResponse.discount).toFixed(2) });
    await page.waitForLoadState('networkidle');
    await page.keyboard.press('Enter');
  })

  test('Verify return bill should get saved successfully after clicking on return button', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.verifyRemarksConfig(true)
    await salesReturnPage.saveSalesReturn();
  })  

  test('Verify when unvalidated sales return is enabled then patient can return any product', async ({ request }) => {
    await salesReturnPage.verifyInvoiceConfig(false)
    await salesReturnPage.verifyRemarksConfig(false)
    let newMedicine = await getRandomAvailableMedicine(request, token);
    await salesReturnPage.unvalidatedSalesReturn(newMedicine,savePatientResponse);
  })

  test('Verify when unvalidated sales return is disabled then medicine which is not sale by the patient should be highlighted different color', async ({ request }) => {
    await salesReturnPage.uncheckConfig();
    let newMedicine = await getRandomAvailableMedicine(request, token);
    await salesReturnPage.VerifyUnvalidatedSalesReturn(newMedicine,savePatientResponse);
    await salesReturnPage.getSalesReturnGridLocator().salesReturnRow0.click();
    const row = salesReturnPage.getSalesReturnGridLocator().firstRow.nth(0);
    await expect(row).toHaveCSS('background-color', 'rgb(227, 129, 58)');
  })

  test('Verify product id, rack1, rack2, hsn, mfg and composition should be visible in sales return grid when the product is focused', async () => {
    await salesReturnPage.verifyInvoiceConfig(true)
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.getSalesReturnGridLocator().salesReturnProductGridProductName1.click();
    await salesReturnPage.verifyProductInfo(getMedicineResponse);
  })

  test ('Verify if wrong invoice number is entered then it should show "No such invoice present in the current financial year" toast', async () => {
    await salesReturnPage.verifyInvoiceScan(fakerData.invoiceNo)
    await page.waitForLoadState('networkidle');
    await page.keyboard.press('Enter');
    await expect(page.getByText(errorMessageList().getNoSuchInvoiceErrorMessage)).toBeVisible();
  })

  test('Verify bill is saved in credit mode then it should show "Product(s) returned successfully" toast', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.verifyCreditConfig(true)
    await commonFieldPage.closeTab(2);
    await salesReturnPage.getSalesReturnActorLocator().salesReturnPaymentModeInput.click();
    await salesReturnPage.getSalesReturnGridLocator().listbox.nth(1).click();
    await salesReturnPage.getSalesReturnActorLocator().salesReturnReturnButton.click();
    await page.waitForLoadState('networkidle');
    await expect(page.getByText(successMessageList().getSalesReturnSuccessMessage)).toBeVisible();
  })

  test('Verify return bill is saved when remarks is required and the value is "Not Required"', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.verifyRemarksConfig(true)
    await salesReturnPage.verifyRemarksOnReturn(0)
  })

  test('Verify return bill is saved when remarks is required and the value is "Defective"', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.verifyRemarksConfig(true)
    await salesReturnPage.verifyRemarksOnReturn(1)
  })

  test('Verify return bill is saved when remarks is required and the value is "Expired"', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.verifyRemarksConfig(true)
    await salesReturnPage.verifyRemarksOnReturn(2)
  })

  test('Extra discount info icon should not be visible when invoice is not entered', async () => {
    await expect(salesReturnPage.getSalesReturnGridLocator().infoIcon).toBeHidden();
  })

  test('Verify if invoice is entered and extra discount is present then extra discount info icon should be visible', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    if(salesBillResponse.extraDiscount > 0) {
      await expect(salesReturnPage.getSalesReturnGridLocator().infoIcon).toBeVisible();
    } else {
      await expect(salesReturnPage.getSalesReturnGridLocator().infoIcon).toBeHidden();
    }
  })

  test('Verify when a product is displayed on grid after entering invoice number then by default one quantity is displayed in the quantity column', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await expect(salesReturnPage.getSalesReturnGridLocator().quantityLocator.first()).toHaveText('1');
  })

  test('Verify when a product is searched and selected ber then by default one quantity is displayed in the quantity column', async () => {
    await salesReturnPage.verifyInvoiceConfig(false)
    await salesReturnPage.verifyQuantityOnReturn(savePatientResponse, getMedicineResponse)
    await expect(salesReturnPage.getSalesReturnGridLocator().quantityLocator.first()).toHaveText('1');
  })

  test('Varify after invoice scan if a product is entered then by default 1 quantity is displayed in the quantity column', async () => {
    await salesReturnPage.verifyInvoiceConfig(true)
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.selectProduct(getMedicineResponse.medicineNameNospace)
    await expect(salesReturnPage.getSalesReturnGridLocator().quantityLocator.first()).toHaveText('1');
  })

  test('Verify after pressing Alt+P then patient input field should be focused', async () => {
    await salesReturnPage.getSalesReturnActorLocator().salesReturnActorsWrapper.click();
    await page.keyboard.press('Alt+P');
    await expect(salesReturnPage.getSalesReturnActorLocator().salesReturnPatientInput).toBeFocused();
  })

  test('Verify after pressing Ctrl+S then sales should be return successfully', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice);
    await salesReturnPage.verifyRemarksConfig(false);
    await salesReturnPage.getSalesReturnActorLocator().salesReturnActorsWrapper.click();
    await page.keyboard.press('Control+s');
    await expect(
      page.getByText(successMessageList().getSalesReturnSuccessMessage)
    ).toBeVisible();
  });

  test('Verify after pressing Alt+O then columns drawer should open', async () => {
    await salesReturnPage.getSalesReturnActorLocator().salesReturnActorsWrapper.click();
    await page.keyboard.press('Alt+O');
    await expect(salesReturnPage.getColumnFilterLocator().columnFilter).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(salesReturnPage.getColumnFilterLocator().columnFilter).toBeHidden();
  })

  test('Verify after pressing "+" then medicine search field should be focused', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await expect(salesReturnPage.getSalesReturnGridLocator().salesReturnProductGridProductName1).toBeVisible();
    await salesReturnPage.getSalesReturnGridLocator().salesReturnProductGridProductName1.click();
    await page.keyboard.press('+');
    await expect(page.getByRole('gridcell', { name: 'search' })).toHaveCSS('background-color', 'rgb(253, 206, 87)');
  })

  test('Verify after pressing "Delete" then medicine on sales return grid should be deleted', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await expect(salesReturnPage.getSalesReturnGridLocator().salesReturnProductGridProductName1).toBeVisible();
    await salesReturnPage.getSalesReturnGridLocator().salesReturnProductGridProductName1.click();
    await page.keyboard.press('Delete');
    await expect(salesReturnPage.getSalesReturnGridLocator().salesReturnProductGridProductName1).toBeHidden();
  })

  test('Verify after pressing Ctrl+L "Keyboard Shortcuts" should be visible', async () => {
    await salesReturnPage.getSalesReturnActorLocator().salesReturnActorsWrapper.click();
    await page.keyboard.press('Control+L');
    await expect(page.getByText(searchMessage().getKeyboardShortcutsMessage)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByText(searchMessage().getKeyboardShortcutsMessage)).toBeHidden();
  })

  test('Verify after pressing Ctrl+I if medicine is not present in grid then medicine details autocomplete should open', async () => {
    await salesReturnPage.getSalesReturnActorLocator().salesReturnActorsWrapper.click();
    await expect(salesReturnPage.getSalesReturnGridLocator().salesReturnProductGridProductName1).toBeHidden();
    await page.keyboard.press('Control+I');
    await expect(page.getByTestId(commonLocator.AUTOCOMPLETE_OPEN)).toBeHidden();
  })

  test('Verify after pressing Ctrl+I if medicine is present in grid then medicine details autocomplete should open', async () => {
    await salesReturnPage.verifyInvoiceScan(salesBillResponse.invoice)
    await salesReturnPage.getSalesReturnGridLocator().salesReturnProductGridProductName1.click();
    await page.keyboard.press('Control+I');
    await expect(page.getByTestId(commonLocator.AUTOCOMPLETE_OPEN)).toBeVisible();
    await page.keyboard.press('Escape');
  })

})