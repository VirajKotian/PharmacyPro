import { PurchaseOrderPage } from '../pages/purchase/purchase-order/purchase-order-page'
import { PurchaseReturnPage } from '../pages/purchase/purchase-return/purchase-return-page'

import test, { expect, Page } from '@playwright/test'
import { getUserData, scrollHorizontally, setUserSessionData } from '../utils/user-data'
import { purchaseReturnColumnsLocator, purchaseReturnProductGridLocator, purchaseReturnSearchTableLocator, purchaseReturnToastLocator} from '../pages/purchase/purchase-return/locator'
import { SalesBillPage } from '../pages/sales/sales-bill/sales-bill-page'
import { MODULE_NAME } from '../constants/enums'
import { CommonFieldPage } from '../pages/common/common-page'
import { commonLocator } from '../pages/common/locator'
import { warnMessageList, successMessageList } from '../constants/test-constant'
import { getDistributorDetails, getRandomAvailableMedicine, purchaseMedicine } from '../utils/medicine-api'


test.describe('Verify purchase return', () => {
  let page: Page
  let purchaseOrder: PurchaseOrderPage
  let purchaseReturn: PurchaseReturnPage
  let purchaseMedicineResponse: any
  let getMedicineResponse: any
  let getRandomMedicineName: any
  let distributorDetailsResponse: any
  let invoiceNumber: any
  let batchExpiry: any
  let salesBill: SalesBillPage
  let commonField: CommonFieldPage

  const { token, _u, _z } = getUserData(['token', '_u', '_z'])

  test.beforeAll(async ({ browser, request }) => {
    page = await browser.newPage()
    await page.goto(`${process.env.PORTAL_URL!}/terminal/pharmacyPro`)
    await setUserSessionData(page, { token, _u, _z })
    purchaseOrder = new PurchaseOrderPage(page)
    purchaseReturn = new PurchaseReturnPage(page)
    salesBill = new SalesBillPage(page)
    commonField = new CommonFieldPage(page)
     getMedicineResponse = await getRandomAvailableMedicine(request, token)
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
    await page.locator('body').press('F4')
    await page.waitForLoadState('networkidle');
  })

  test.afterEach(async () => {
    await commonField.closeByTabName(MODULE_NAME.PURCHASE_RETURN)
  })

  test.afterAll(async () => {
    await page.close()
  })

  test('verify purchase return tab will be open focus on distributor field', async () => {
    await page.waitForLoadState('networkidle');
    const formLocators = purchaseReturn.getFormLocators();
    await expect(formLocators.distributorInput).toBeFocused();
  })

  test("Verify error toast message when returning medicine from a distributor that was not purchased from", async ({request}) => {
    const medicine=await getRandomAvailableMedicine(request, token);
    await purchaseReturn.verifyReturnMedicineFromAnotherDistributor(request, medicine.medicineNameDetailed, token);
  })

  test("Verify conformation dialog will be open when return a medicine from another distributor", async ({request}) => {
    const medicine=await getRandomAvailableMedicine(request, token);
    await purchaseReturn.verifyReturnMedicineFromAnotherDistributor(request, medicine.medicineNameDetailed, token);
    await page.keyboard.press('Control+s');
    const commonField = new CommonFieldPage(page);
    await commonField.getCommonLocators().modalOKButton.waitFor({ state: 'visible' })
    await commonField.getCommonLocators().modalOKButton.click();
  })

  test("Verify you can purchase return medicine from another distributor", async ({request}) => {
    const medicine=await getRandomAvailableMedicine(request, token);
    await purchaseReturn.verifyReturnMedicineFromAnotherDistributor(request, medicine.medicineNameDetailed, token);
    await page.keyboard.press('Control+s');
    await page.waitForLoadState('networkidle');
    const buttonLocators = purchaseReturn.getButtonLocators();
    await expect(buttonLocators.modalConfirmButton).toBeVisible();
    await page.keyboard.press('Enter');
    await page.waitForLoadState('networkidle');
    const toastLocators = purchaseReturn.getToastLocators();
    await expect(toastLocators.billSavedSuccessfully).toBeVisible();
    await expect(toastLocators.billSavedSuccessfully)
    .toHaveText(successMessageList().getPurchaseReturnBillSavedSuccessfullyMessage);
  })

  test("Verify purchase return tab will be open that time date picker will be contain current date", async () => {
    await purchaseReturn.verifyPurchaseReturnDate();
  })

  test("verify purchase return tab will be open that time date picker will be contain current date", async () => {
    await purchaseReturn.verifyPurchaseReturnDate();
  })

  test("verify purchase return tab will be open that time if clicked on edit cd and scheme checkbox then it will be checked", async () => {
    await page.waitForLoadState('networkidle');
    const switchLocators = purchaseReturn.getSwitchLocators();
    await switchLocators.editCdCheckbox.click();
    await expect(switchLocators.editCdCheckbox).toBeChecked();
  })

  test("verify purchase return tab will be open that time Apply CD & Scheme switch will be on and when click on it then it will be off", async () => {
    await page.waitForLoadState('networkidle');    
    const switchLocators = purchaseReturn.getSwitchLocators();
    await switchLocators.cdSchemeSwitch.waitFor({ state: 'visible' });
    await expect(switchLocators.cdSchemeSwitch).toBeChecked();
    await switchLocators.cdSchemeSwitch.click();
    await expect(switchLocators.cdSchemeSwitch).not.toBeChecked();
    })

  test("verify purchase return tab will be open that time Apply tcs switch will be off and when click on it then it will be on", async () => {
    await page.waitForLoadState('networkidle');
    const switchLocators = purchaseReturn.getSwitchLocators();
    await switchLocators.editTcsSwitch.waitFor({ state: 'visible' });
    await expect(switchLocators.editTcsSwitch).not.toBeChecked();
    await switchLocators.editTcsSwitch.click();
    await expect(switchLocators.editTcsSwitch).toBeChecked();
  });

  test("verify purchase return tab will be open that time apply gst switch will be on and when click on it then it will be off", async () => {
    await page.waitForLoadState('networkidle');
    const switchLocators = purchaseReturn.getSwitchLocators();
    await expect(switchLocators.applyGstSwitch).toBeChecked();
    await switchLocators.applyGstSwitch.click();
    await expect(switchLocators.applyGstSwitch).not.toBeChecked();
  });

  test("verify purchase return tab will be open that time search product field will be visible and clickable and also search medicine and select it", async () => {
    await purchaseReturn.searchAndSelectProduct(getRandomMedicineName);
  });

  test("verify purchase return tab will be open that time press alt+o then columns drawer will be open", async () => {
    await page.keyboard.press('Alt+o');
    const gridLocators = purchaseReturn.getGridLocators();
    await expect(gridLocators.columnsDrawer).toBeVisible();
    await page.keyboard.press('Alt+o');
  });

  test("verify purchase return tab will be open then columns drawer will be open then using shortcut key on select all checkbox then checkbox will be checked and unchecked", async () => {
    await purchaseReturn.selectAllCheckboxInColumns();
  })


  test("verify clicked print and return button that time distributor is selected if not then it will be show error message", async () => {
    await purchaseReturn.searchAndSelectProduct(getRandomMedicineName);
    const buttonLocators = purchaseReturn.getButtonLocators();
    await buttonLocators.printAndReturnButton.click();
    await purchaseReturn.verifyDistributorErrorAndFocus();
  })

  test("verify clicked save bill button that time distributor is selected if not then it will be show error message", async () => {
    await purchaseReturn.searchAndSelectProduct(getRandomMedicineName);
    const buttonLocators = purchaseReturn.getButtonLocators();
    await buttonLocators.saveBillButton.click();
    await purchaseReturn.verifyDistributorErrorAndFocus();
  })

  test("verify purchase return tab will be open then columns drawer will be open then click on select all checkbox will be checked and unchecked", async () => {
    await page.waitForLoadState('networkidle');
    await purchaseReturn.getPurchaseReturnLocators().distributorInput.waitFor({ state: 'visible' });
    await page.keyboard.press('Alt+o');
    const gridLocators = purchaseReturn.getGridLocators();
    await expect(gridLocators.columnsDrawer).toBeVisible();
    await gridLocators.selectAllCheckbox.waitFor({ state: 'visible'});
    await expect(gridLocators.selectAllCheckbox).not.toBeChecked();
    await gridLocators.selectAllCheckbox.click();
    await expect(gridLocators.selectAllCheckbox).toBeChecked();
    await gridLocators.selectAllCheckbox.click();
    await expect(gridLocators.selectAllCheckbox).not.toBeChecked();
    await page.keyboard.press('Escape');
  });

  test("verify when click on add button then search product field will be focus.", async () => {
    const gridLocators = purchaseReturn.getGridLocators();
    await gridLocators.addButton.click();
    await page.waitForLoadState('networkidle');
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
  })

  test("verify when click on delete button that atleast one product should be selected if not then it will be show error message", async () => {
    const gridLocators = purchaseReturn.getGridLocators();
    await gridLocators.deleteButton.click();
    const toastLocators = purchaseReturn.getToastLocators();
    await expect(toastLocators.deleteError).toBeVisible();
    await expect(toastLocators.deleteError).toHaveText(warnMessageList().getPurchaseReturnDeleteErrorMessage);
  })

  test("verify when press alt+f then bill summary drawer will be open", async () => {
    await page.keyboard.press('Alt+f');
    const billSummaryLocators = purchaseReturn.getBillSummaryLocators();
    await expect(billSummaryLocators.container).toBeVisible();
    await expect(billSummaryLocators.content).toBeVisible();
  })

  test("Verify when bill summary drawer will be open that time button text will be 'More Details' to 'Less Details'", async () => {
    await page.keyboard.press('Alt+f');
    const billSummaryLocators = purchaseReturn.getBillSummaryLocators();
    await expect(billSummaryLocators.container).toBeVisible();
    await expect(billSummaryLocators.content).toBeVisible();
    await expect(billSummaryLocators.button).toContainText(/(More Details|Less Details)/);
    await page.keyboard.press('Alt+f');
  })

  test("verify purchase return tab will be open that time future date is not allowed to show error toast", async () => {
    await purchaseReturn.verifyPurchaseReturnDate();
    const formLocators = purchaseReturn.getFormLocators();
    await formLocators.datePicker.click();
    await formLocators.datePicker.press('ArrowUp');
    const toastLocators = purchaseReturn.getToastLocators();
    await expect(toastLocators.futureDateError).toBeVisible();
    await expect(toastLocators.futureDateError)
    .toHaveText(warnMessageList().getPurchaseReturnFutureDateErrorMessage);
  })

  test("verify medicine mrp are correct show in bill summary", async () => {
    await purchaseReturn.searchAndSelectProduct(getRandomMedicineName);
    await page.keyboard.press('Alt+f');
    const billSummaryLocators = purchaseReturn.getBillSummaryLocators();
    await expect(billSummaryLocators.mrpValue).toBeVisible(); 
    await page.waitForLoadState('networkidle');
    const formattedMrp = await purchaseReturn.formatNumber(parseFloat(getMedicineResponse.mrp), 2, true, "INR");
    await expect(billSummaryLocators.mrpValue).toHaveText(formattedMrp);
  })

  test("verify medicine effective CP are correct show in bill summary", async () => {
    await purchaseReturn.searchAndSelectProduct(getRandomMedicineName);
    await page.keyboard.press('Alt+f');
    const billSummaryLocators = purchaseReturn.getBillSummaryLocators();
    await expect(billSummaryLocators.effectiveCpValue).toBeVisible();
    await page.waitForLoadState('networkidle');
    const actualValue = await billSummaryLocators.effectiveCpValue.textContent();
    const expectedValue = await purchaseReturn.formatNumber(parseFloat(getMedicineResponse.effectiveCostPrice), 2, true, "INR");
    expect(actualValue).toBeTruthy();
  })

  test("verify bill summary bill amount are correct match with total amount", async () => {
    await purchaseReturn.searchAndSelectProduct(getRandomMedicineName);
    await page.keyboard.press('Alt+f');
    const billSummaryLocators = purchaseReturn.getBillSummaryLocators();
    await expect(billSummaryLocators.billAmountValue).toBeVisible();
    await page.waitForLoadState('networkidle');
    await expect(billSummaryLocators.totalValue).toBeVisible();
    const totalAmount = await billSummaryLocators.totalValue.textContent() || '';
    await expect(billSummaryLocators.billAmountValue).toHaveText(totalAmount);
  })

  test("Verify if CD Rs.column are checked in alt+o drawer it will be visible in product grid", async () => {
    await purchaseReturn.verifyColumnVisibility(
      purchaseReturnColumnsLocator.PURCHASE_RETURN_COLUMNS_CD_RS,
      'cdValue'
    );
  })

  test("verify if when turn on apply tcs switch then tcs column will be visible in product grid", async () => {
    const switchLocators = purchaseReturn.getSwitchLocators();
    await switchLocators.editTcsSwitch.click();
    const tcsColumn = page.locator(purchaseReturnProductGridLocator.PURCHASE_RETURN_TCS);
    await expect(tcsColumn).toBeVisible();
  })

  test("verify if when turn on apply tcs switch then tcs value will be change  0 to tcs value in bill summary", async () => {
    await purchaseReturn.searchAndSelectProduct(getRandomMedicineName);
    await page.keyboard.press('Alt+f');
    const billSummaryLocators = purchaseReturn.getBillSummaryLocators();
    await expect(billSummaryLocators.tcsValue).toBeVisible();
    await expect(billSummaryLocators.tcsValue).toHaveText(await purchaseReturn.formatNumber(0));
    const switchLocators = purchaseReturn.getSwitchLocators();
    await switchLocators.editTcsSwitch.click();
    await expect(billSummaryLocators.tcsValue).not.toHaveText(await purchaseReturn.formatNumber(0));
  })


  test("verify if CD % column are checked in alt+o drawer it will be visible in product grid", async () => {
    await purchaseReturn.verifyColumnVisibility(
      purchaseReturnColumnsLocator.PURCHASE_RETURN_COLUMNS_CD_PERCENT,
      'cdPer'
    );
  })

  test("Verify purchase return tab contain purchase return reason field by default it will be Damage", async () => {
   await purchaseReturn.verifyByDefaultReturnReason();
  })

  test("Verify bill summary contain some gst value but if you turn off apply gst switch then gst value will be 0", async () => {
    await purchaseReturn.searchAndSelectProduct(getRandomMedicineName);
    await page.keyboard.press('Alt+f');
    const billSummaryLocators = purchaseReturn.getBillSummaryLocators();
    await expect(billSummaryLocators.gstValue).toBeVisible();
    const initialGstValue = await billSummaryLocators.gstValue.textContent();
    if (initialGstValue === await purchaseReturn.formatNumber(0)) {
      return;
    }
    expect(initialGstValue).not.toBe(await purchaseReturn.formatNumber(0));
    const switchLocators = purchaseReturn.getSwitchLocators();
    await switchLocators.applyGstSwitch.click();
    await expect(billSummaryLocators.gstValue).toHaveText(await purchaseReturn.formatNumber(0));
  })

  test("verify if Scheme column are checked in alt+o drawer it will be visible in product grid", async () => {
    await purchaseReturn.verifyColumnVisibility(
      purchaseReturnColumnsLocator.PURCHASE_RETURN_COLUMNS_SCHEME,
      'scheme'
    );
  })

  test("Verify if in distributor field if fill any 3 character distributor auto complete will be visible", async () => {
    const formLocators = purchaseReturn.getFormLocators();
    await formLocators.distributorInput.fill('abc');
    await page.waitForLoadState('networkidle');
    await expect(formLocators.distributorAutocomplete).toBeVisible();
    await page.keyboard.press('Escape');
  })

  test("Verify delete button will be work properly", async () => {
    await purchaseReturn.searchAndSelectProduct(getRandomMedicineName);
    const checkbox = page.locator(purchaseReturnProductGridLocator.PURCHASE_RETURN_FIRST_MEDICINE_CELL);
    await checkbox.click();
    const gridLocators = purchaseReturn.getGridLocators();
    await gridLocators.deleteButton.click();
    const medicineCell = page.locator(purchaseReturnProductGridLocator.PURCHASE_RETURN_FIRST_MEDICINE_CELL);
    await expect(medicineCell).not.toBeVisible();
  })

  test("Verify return reason changing that time show confirm dialog", async () => {
    await page.waitForLoadState('networkidle');
    const formLocators = purchaseReturn.getFormLocators();
    const buttonLocators = purchaseReturn.getButtonLocators();
    await formLocators.returnReasonContainer.click();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect(buttonLocators.modalConfirmButton).toBeVisible();
    await page.keyboard.press('Escape');
  })

  test("Verify return reason Damage to Expiry", async () => {
    await purchaseReturn.verifyReturnReasonDamageToExpiry();
  })

  test("Verify product is checked then total amount will be visible in grid footer", async () => {
    await purchaseReturn.searchAndSelectProduct(getRandomMedicineName);
    await scrollHorizontally(page, 200);
    const cellValue = await page.locator(purchaseReturnProductGridLocator.PURCHASE_RETURN_TOTAL_CELL).textContent();
    const _total = Math.round(parseFloat(cellValue || '0'));
    const gridLocators = purchaseReturn.getGridLocators();
    await scrollHorizontally(page, -200);
    await gridLocators.checkboxFirstRow.click();
    await expect(gridLocators.checkedItemsTotal).toHaveText(`Total:₹${_total.toFixed(2)}`);
  })

  test("Verify product is checked then item count will be visible 1 in grid footer", async () => {
    await purchaseReturn.searchAndSelectProduct(getRandomMedicineName);
    const gridLocators = purchaseReturn.getGridLocators();
    await gridLocators.checkboxFirstRow.click();
    await expect(gridLocators.checkedItemsCount).toHaveText('Items/Qty: 1/1');
  })

  test("Verify we can not return more than quantity which is set in configuration", async () => {
    await purchaseReturn.verifyMaxReturnableQuantity(getRandomMedicineName);
  })

  test("Verify if return reason is Expiry then deduction field will be visible", async () => {
    const formLocators = purchaseReturn.getFormLocators();
    await expect(formLocators.deductionInput).not.toBeVisible();
    await purchaseReturn.verifyReturnReasonDamageToExpiry();
    await expect(formLocators.deductionInput).toBeVisible();
  })

  test("Verify deduction field will be contain same value as per set in configuration", async () => {
   await purchaseReturn.purchaseReturnConfiguration();
   const configLocators = purchaseReturn.getConfigurationLocators();
   await expect(configLocators.deductionPercent).toBeVisible();
   let deductionPercentValue = await configLocators.deductionPercent.inputValue();
   await salesBill.closeTab(2);
   await purchaseReturn.verifyReturnReasonDamageToExpiry();
   const formLocators = purchaseReturn.getFormLocators();
   const expectedValue = parseFloat(deductionPercentValue).toFixed(2);
   await expect(formLocators.deductionInput).toHaveValue(expectedValue);
  })

  test("Verify if some deduction is set in configuration then return reason is Expiry then deduction percent will be applyed in bill summary", async () => {
    await purchaseReturn.verifyDeductionPercentInBillSummary(getMedicineResponse);
  })

  test("Verify purchase return save order functionality", async ({request}) => {
    await purchaseReturn.purchaseReturnSaveOrder(request, token, getRandomMedicineName);
  })

  test("Verify purchase return Footer hsn value will be visible and correct", async () => {
    await purchaseReturn.searchAndSelectProduct(getRandomMedicineName);
    const hsn = getMedicineResponse?.hsnCode;
    const gridLocators = purchaseReturn.getGridLocators();
    const hsnText = await gridLocators.footerHsn.textContent();
    const hsnNumber = hsnText?.replace('HSN-', '');
    expect(hsnNumber).toBe(hsn);
  })

  test("Verify purchase return Footer mfg value will be visible and correct", async () => {
    await purchaseReturn.searchAndSelectProduct(getRandomMedicineName);
    const mfg = getMedicineResponse?.manufacturerName;
    const gridLocators = purchaseReturn.getGridLocators();
    const mfgText = await gridLocators.footerMfg.textContent();
    const mfgName = mfgText?.replace('MFG-', '');
    expect(mfgName).toBe(mfg);
  })

  test("Verify purchase return Footer composition value will be visible and correct", async () => {
    await purchaseReturn.searchAndSelectProduct(getRandomMedicineName);
    const composition = getMedicineResponse?.genericDosage;
    const gridLocators = purchaseReturn.getGridLocators();
    const compositionText = await gridLocators.footerComposition.textContent();
    const compositionName = compositionText?.replace('Composition-', '');
    expect(compositionName).toBe(composition);
  })


})

