import { PurchaseOrderPage } from '../pages/purchase/purchase-order/purchase-order-page'
import { PurchaseBill } from '../pages/purchase/purchase-bill/purchase-bill-page'
import test, { Page } from '@playwright/test'
import { testUtils } from '../constants/test-constant'
import { getUserData, setUserSessionData } from '../utils/user-data'
import {
  getDistributorDetails,
  getRandomAvailableMedicine,
  purchaseMedicine
} from '../utils/medicine-api'
import { ExportType, GSTVALUE, PaymentMode } from '../constants/enums'
import { fakerUtils } from '../utils/faker'

test.describe('Verify purchase order', () => {
  let page: Page
  let purchaseOrder: PurchaseOrderPage
  let purchaseBill: PurchaseBill
  let purchaseMedicineResponse: any
  let getMedicineResponse: any
  let getRandomMedicineName: any
  let distributorDetailsResponse: any
  let invoiceNumber: any
  let batchExpiry: any
  const fakerData = fakerUtils();
  const { token, _u, _z } = getUserData(['token', '_u', '_z'])

  const currentYear = new Date().getFullYear()

  test.beforeAll(async ({ browser, request }) => {
    page = await browser.newPage()
    await page.goto(`${process.env.PORTAL_URL!}/terminal/pharmacyPro`)
    await setUserSessionData(page, { token, _u, _z })
    purchaseOrder = new PurchaseOrderPage(page)
    purchaseBill = new PurchaseBill(page)

    const getMedicineResponse = await getRandomAvailableMedicine(request, token)
    const medicineId = getMedicineResponse.medicineId
    getRandomMedicineName = getMedicineResponse.medicineNameDetailed

    distributorDetailsResponse = await getDistributorDetails(request, token)
    const distributorId = distributorDetailsResponse.distributorId

    purchaseMedicineResponse = await purchaseMedicine(
      request,
      token,
      medicineId,
      distributorId
    )
    invoiceNumber = purchaseMedicineResponse.invoice
    const batchExpiryRaw =
      purchaseMedicineResponse.inventoryMedicines[0].batch.batchExpiry
    const date = new Date(batchExpiryRaw)
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const year = String(date.getFullYear()).slice(-2)
    batchExpiry = `${month}/${year}`
  })

  test.beforeEach(async () => {
    await page.keyboard.press('Control+F2')
    await page.waitForResponse(
      response =>
        response.url().includes('/protected/v0/report/list') &&
        response.status() === 200 &&
        response.request().method() === 'POST'
    )
    await page.waitForLoadState('load')
    await page.waitForTimeout(2000)
  })

  test.afterEach(async () => {
    await purchaseOrder.closePurchaseOrderTab()
  })

  test.afterAll(async () => {
    await page.close()
  })

  test('Verify footer labels is displayed', async () => {
    await purchaseOrder.verifyFooterLabel(testUtils.footerlabels)
  })

  test('Verify shortcut keys is displayed', async () => {
    await purchaseOrder.verifyShortcutKeysIsDisplayed(testUtils.shortcutkeys)
  })

  test('Verify export as dropdown has CSV and PDF options', async () => {
    await purchaseOrder.verifyExportAsDropdownOptions(testUtils.exportasoptions)
  })

  test('Verify refresh button is displayed', async () => {
    await purchaseOrder.verifyRefreshButtonIsDisplayed()
  })

  test('Verify columns shortcut keys is working', async () => {
    await purchaseOrder.verifyColumnsShortcutKeysIsWorking()
  })

  test('Verify all elements on filter is displayed', async () => {
    await purchaseOrder.verifyFilterFieldsIsDisplayed()
  })

  test('Verify ALL,PAID,UNPAID is displayed in order status dropdown ', async () => {
    await purchaseOrder.verifyPaymentStatusDropdownOptions(
      testUtils.paymentstatusoption
    )
  })

  test('Verify limit value 100 is set by default', async () => {
    await purchaseOrder.verifyLimitValueIsSet(testUtils.limit)
  })

  test('Verify current date is selected in end date filter', async () => {
    await purchaseOrder.verifyCurrentDateIsSelected()
  })

  test('Verify past date 7 days ago date is selected in start date filter', async () => {
    await purchaseOrder.verifyPastDateIsSelected()
  })

  test('Verify functionality of Export as csv', async () => {
    await purchaseOrder.downloadAndValidateExportFile(ExportType.CSV)
  })

  test('Verify functionality of Export as pdf', async () => {
    await purchaseOrder.downloadAndValidateExportFile(ExportType.PDF)
  })

  test('validate api call on refresh', async () => {
    await purchaseOrder.validateApiCallOnRefresh()
  })

  test('verify edit modal', async () => {
    await purchaseOrder.filterByPurchaseInvoice(invoiceNumber)
    await purchaseOrder.verifyWarningMessageOnEditModal()
  })

  test('verify data is displayed on purchase bill after edit', async () => {
    await purchaseOrder.filterByPurchaseInvoice(invoiceNumber)
    await purchaseOrder.verifyDataOnPurchaseBillAfterEdit(
      getRandomMedicineName,
      purchaseMedicineResponse.inventoryMedicines[0].batch.batchNumber,
      batchExpiry,
      purchaseMedicineResponse.inventoryMedicines[0].costPrice,
      purchaseMedicineResponse.inventoryMedicines[0].mrp,
      purchaseMedicineResponse.inventoryMedicines[0].quantity
        .inventoryMedicines[0].quantity,
      purchaseMedicineResponse.inventoryMedicines[0].cgstPer,
      distributorDetailsResponse.distributorName,
      purchaseMedicineResponse.invoice,
      PaymentMode.CREDIT,
      purchaseMedicineResponse.remarks
    )
  })

  test('verify data on order details', async () => {
    await purchaseOrder.filterByPurchaseInvoice(invoiceNumber)
    // Calculate total GST%
    const totalGst =
      purchaseMedicineResponse?.inventoryMedicines[0]?.cgstPer * 2
    // Step 1: Calculate base amount
    const baseAmount =
      purchaseMedicineResponse.inventoryMedicines?.[0]?.costPrice *
      purchaseMedicineResponse?.inventoryMedicines[0]?.quantity
    // Step 2: Apply scheme discount
    const schemeAmount =
      (baseAmount *
        purchaseMedicineResponse?.inventoryMedicines[0]?.schemePer) /
      100
    const netBaseAmountAfterScheme = baseAmount - schemeAmount
    // Step 3: Apply regular discount
    const discountAmount = parseFloat(
      (
        (netBaseAmountAfterScheme *
          purchaseMedicineResponse.inventoryMedicines?.[0]?.batch?.cdPer) /
        100
      ).toFixed(2)
    )
    const finalBaseAmount = parseFloat(
      (baseAmount - schemeAmount - discountAmount).toFixed(2)
    )
    // Step 4: Calculate GST on the final base amount
    const netGst = parseFloat((finalBaseAmount * (totalGst / 100)).toFixed(2))
    // Step 5: Calculate total amount
    const totalAmount = parseFloat((finalBaseAmount + netGst).toFixed(2))
    const totalAmountAfterExtraDiscount = parseFloat(
      (totalAmount - purchaseMedicineResponse.extraDiscount).toFixed(2)
    )
    // Step 6: Apply round-off adjustment
    const adjustedNetTotal = parseFloat(
      (totalAmountAfterExtraDiscount + purchaseMedicineResponse.roff).toFixed(0)
    )
    await purchaseOrder.verifyDataOnBillInfo(
      distributorDetailsResponse?.distributorName,
      purchaseMedicineResponse.invoice,
      purchaseMedicineResponse.extraDiscount,
      '0.00',
      purchaseMedicineResponse.remarks
    )
  })

  test('verify column and its values on order details', async () => {
    await purchaseOrder.filterByPurchaseInvoice(invoiceNumber)
    await purchaseOrder.verifyColumnNameOnBillInfo(
      testUtils.invoiceDetailColumns
    )
    await purchaseOrder.verifyColumnValueOnBillInfo(
      getRandomMedicineName,
      purchaseMedicineResponse.inventoryMedicines?.[0]?.batch?.batchNumber,
      batchExpiry,
      purchaseMedicineResponse.inventoryMedicines[0].mrp,
      purchaseMedicineResponse.inventoryMedicines?.[0]?.costPrice,
      purchaseMedicineResponse?.inventoryMedicines[0]?.cashDiscountValue,
      purchaseMedicineResponse?.inventoryMedicines[0]?.quantity,
      purchaseMedicineResponse?.inventoryMedicines[0]?.schemeValueInr,
      purchaseMedicineResponse?.inventoryMedicines[0]?.schemePer,
      purchaseMedicineResponse.inventoryMedicines[0].free,
      GSTVALUE.NETGST
    )
  })

  test('verify data and column is displayed on print barcode', async () => {
    await purchaseOrder.filterByPurchaseInvoice(invoiceNumber)
    await purchaseOrder.verifyColumnNameOnPrintBarcode(
      testUtils.printBarcodeColumns
    )
    const expectedPrintCount =
      Number(purchaseMedicineResponse?.inventoryMedicines?.[0]?.quantity || 0) +
      Number(purchaseMedicineResponse?.inventoryMedicines?.[0]?.free || 0)
    await purchaseOrder.verifyDataOnPrintBarcode(
      getRandomMedicineName,
      purchaseMedicineResponse.inventoryMedicines?.[0]?.batch?.batchNumber,
      purchaseMedicineResponse.inventoryMedicines[0].mrp,
      purchaseMedicineResponse?.inventoryMedicines[0]?.quantity,
      purchaseMedicineResponse.inventoryMedicines[0].free,
      purchaseMedicineResponse.inventoryMedicines?.[0]?.medicine
        ?.manufacturerName,
      expectedPrintCount,
      purchaseMedicineResponse.remarks
    )
  })

  test('verify data after filtering through start date', async () => {
    const today = new Date()
    const date = String(today.getDate()).padStart(2, '0')
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const year = today.getFullYear()
    const currentDate = `${date}/${month}/${year}`
    await purchaseOrder.applyFiltersAndValidate({
      filterByStartDate: currentDate,
      expectedDate: currentDate
    })
  })

  test('verify data after filtering through distributor', async () => {
    await purchaseOrder.applyFiltersAndValidate({
      filterByDistributor: distributorDetailsResponse?.distributorName,
      expecteddistributorName: distributorDetailsResponse?.distributorName
    })
  })

  test('verify data after filtering through purchase invoice', async () => {
    await purchaseOrder.applyFiltersAndValidate({
      filterByPurchaseInvoice: invoiceNumber,
      purchaseInvoice: invoiceNumber
    })
  })

  // test('verify data after filtering through payment status', async () => {
  //     await purchaseOrder.applyFiltersAndValidate({ paymentStatus: PaymentStatus.UNPAID });
  // });

  test('verify Values in Footer', async () => {
    await purchaseOrder.filterByPurchaseInvoice(invoiceNumber)
    // Calculate total GST%
    const totalGst =
      purchaseMedicineResponse?.inventoryMedicines[0]?.cgstPer * 2
    // Step 1: Calculate base amount
    const baseAmount =
      purchaseMedicineResponse.inventoryMedicines?.[0]?.costPrice *
      purchaseMedicineResponse?.inventoryMedicines[0]?.quantity
    // Step 2: Apply scheme discount
    const schemeAmount =
      (baseAmount *
        purchaseMedicineResponse?.inventoryMedicines[0]?.schemePer) /
      100
    const netBaseAmountAfterScheme = baseAmount - schemeAmount
    // Step 3: Apply regular discount
    const discountAmount = parseFloat(
      (
        (netBaseAmountAfterScheme *
          purchaseMedicineResponse.inventoryMedicines?.[0]?.batch?.cdPer) /
        100
      ).toFixed(2)
    )
    const finalBaseAmount = parseFloat(
      (baseAmount - schemeAmount - discountAmount).toFixed(2)
    )
    // Step 4: Calculate GST on the final base amount
    const netGst = parseFloat((finalBaseAmount * (totalGst / 100)).toFixed(2))
    // Step 5: Calculate total amount
    const totalAmount = parseFloat((finalBaseAmount + netGst).toFixed(2))
    const totalAmountAfterExtraDiscount = parseFloat(
      (totalAmount - purchaseMedicineResponse.extraDiscount).toFixed(2)
    )
    // Step 6: Apply round-off adjustment
    const adjustedNetTotal = parseFloat(
      (totalAmountAfterExtraDiscount + purchaseMedicineResponse.roff).toFixed(0)
    )
    purchaseOrder.verifyFooterValues(
      adjustedNetTotal,
      netGst,
      purchaseMedicineResponse.roff
    )
  })

  test('Verify columns on Alt Plus O ', async () => {
    await purchaseOrder.verifyColumnOnAltO(testUtils.purchaseOrderColumnsList)
  })

  test('Verify All column is displayed after selecting Select All ', async () => {
    await purchaseOrder.verifyAllColumnsIsDisplayed()
  })

  test('Verify default column is displayed', async () => {
    await purchaseOrder.verifyDefaultColumnsIsDisplayed()
  })

  test('Verify total values of all numeric column', async () => {
    const today = new Date()
    const date = String(today.getDate()).padStart(2, '0')
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const year = today.getFullYear()
    const currentDate = `${date}/${month}/${year}`
    await purchaseOrder.verifyTotalValueOfColumns(currentDate)
  })

  test('verify order is deleted after clicking on delete button', async () => {
    await purchaseOrder.filterByPurchaseInvoice(invoiceNumber)
    await purchaseOrder.verifyDeleteButtonFunctionality()
  })

  test('Verify when user press Control + K ,Set Details drawer is open', async () => {
        await purchaseOrder.filterByPurchaseInvoice(invoiceNumber);
        await purchaseOrder.verifyControlPlusKIsWorking();
        await page.keyboard.press('Escape');

    });

    test('Verify when user press Control + K ,Discount Percent should be focused', async () => {
        await purchaseOrder.filterByPurchaseInvoice(invoiceNumber);
        await purchaseOrder.verifyDiscountPercentIsFocused();
        await page.keyboard.press('Escape');
    });

    test('Verify toast message when user set the details on set details drawer', async () => {
        await purchaseOrder.filterByPurchaseInvoice(invoiceNumber);
        const discount = fakerData.saleDiscount.toString();
        await purchaseOrder.verifySetDetailsToastMessage(discount);
    });

    test('Verify toast message when user set the discount more than 99 percent on set details drawer', async () => {
        await purchaseOrder.filterByPurchaseInvoice(invoiceNumber);
        await purchaseOrder.verifySetDetailsMaximumDiscountAlert(99);
        await page.keyboard.press('Escape');
    });

    test('Verify zero is displayed for unassigned rack if rack is set for medicine', async () => {
        await purchaseOrder.filterByPurchaseInvoice(invoiceNumber);
        const rack = fakerData.rack;
        await purchaseOrder.checkUnassignedRackValueIsZero(rack);
        await page.keyboard.press('Escape');
    });

    test('Verify One is displayed for unassigned rack if rack is not set for medicine', async () => {
        await purchaseOrder.filterByPurchaseInvoice(invoiceNumber);
        await purchaseOrder.checkUnassignedRackValueIsOne();
        await page.keyboard.press('Escape');
    });

    test('Verify column and its values on set details', async () => {
        await purchaseOrder.filterByPurchaseInvoice(invoiceNumber);
        await purchaseOrder.verifyColumnsOnSetDetails(testUtils.setDetailsColumns);
        const manufacturerName = purchaseMedicineResponse.inventoryMedicines[0].medicine.manufacturerName;
        const categoryName = purchaseMedicineResponse.inventoryMedicines[0].medicine.category.categoryName;
        const costPrice = purchaseMedicineResponse.inventoryMedicines[0].batch.costPrice;
        const effectiveCostPrice = purchaseMedicineResponse.inventoryMedicines[0].batch.effectiveCostPrice;
        const mrp = purchaseMedicineResponse.inventoryMedicines[0].batch.mrp;
        const sellingPrice = purchaseMedicineResponse.inventoryMedicines[0].medicine.sellingPrice;
        const markup = purchaseMedicineResponse.inventoryMedicines[0].medicine.markup;
        const rack = purchaseMedicineResponse.inventoryMedicines[0].medicine.rack;
        const rack1 = purchaseMedicineResponse.inventoryMedicines[0].medicine.rack1;
        await purchaseOrder.verifyValuesOnSetDetails(getRandomMedicineName, manufacturerName, categoryName, costPrice, effectiveCostPrice, mrp, sellingPrice, markup, rack, rack1);
        await page.keyboard.press('Escape');
    });

    test('Verify entered discount is set for medicine on product master', async () => {
        await purchaseOrder.filterByPurchaseInvoice(invoiceNumber);
        const discount = fakerData.saleDiscount;
        await purchaseOrder.verifyDiscountIsSetOnProductMaster(discount, getRandomMedicineName);
        await page.keyboard.press('Escape');
    });

    test('Verify entered rack is set for medicine on product master', async () => {
        await purchaseOrder.filterByPurchaseInvoice(invoiceNumber);
        const rack = fakerData.rack;
        await purchaseOrder.verifyRackIsSetOnProductMaster(rack, getRandomMedicineName);
        await page.keyboard.press('Escape');
    });

})
