import { expect, Page } from '@playwright/test'
import { APIRequestContext } from 'playwright'
import {
  getDistributorDetails,
  getRandomAvailableMedicine
} from '../../../utils/medicine-api'
import {
  constantData,
  searchConstants,
  warnMessageList
} from '../../../constants/test-constant'
import {
  purchaseReturnBillSummaryLocator,
  purchaseReturnLocator,
  purchaseReturnProductGridLocator,
  purchaseReturnSearchTableLocator,
  purchaseReturnToastLocator
} from './locator'
import { commonLocator } from '../../common/locator'
import { SalesBillPage } from '../../sales/sales-bill/sales-bill-page'
import { purchaseReturnConfigLocator } from '../common/locaotrs'
import {
  errorMessageList,
  successMessageList
} from '../../../constants/test-constant'
import { fakerUtils } from '../../../utils/faker'
import { APiEndpoints } from '../../../constants/api-endpoints'
import { CommonFieldPage } from '../../common/common-page'

export class PurchaseReturnPage {
  readonly page: Page
  salesBill: SalesBillPage
  commonFieldPage: CommonFieldPage

  constructor(page: Page) {
    this.page = page
    this.salesBill = new SalesBillPage(page)
    this.commonFieldPage = new CommonFieldPage(this.page)
  }

  getPurchaseReturnLocators = () => {
    return {
      distributorInput: this.page.getByTestId(
        purchaseReturnLocator.PURCHASE_RETURN_DISTRIBUTOR_INPUT
      ),
      distributorInputText: this.page.locator(
        purchaseReturnLocator.DISTRIBUTOR_INPUT_TEXT
      ),
      distributorAutocomplete: this.page.getByTestId(
        purchaseReturnLocator.PURCHASE_RETURN_DISTRIBUTOR_AUTOCOMPLETE
      ),
      distributorSearchGridRow: this.page.locator(
        purchaseReturnLocator.DISTRIBUTOR_SEARCH_GRID_ROW
      ),
      productName: this.page.getByTestId(purchaseReturnLocator.PRODUCT_NAME),
      remarks: this.page.locator(purchaseReturnLocator.PURCHASE_RETURN_REMARKS)
    }
  }

  async purchaseReturn(distributorName: string, medicine: string) {
    await this.searchAndSelectProduct(medicine)
    const responsePromise = this.page.waitForResponse(
      response =>
        response.url().includes(APiEndpoints.GET_DISTRIBUTOR) &&
        response.status() === 200 &&
        response.request().method() === 'GET'
    )
    await this.getPurchaseReturnLocators()
      .distributorInput
      .fill(distributorName)
    await responsePromise
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.first().waitFor({state: 'visible'})

    await this.getPurchaseReturnLocators()
      .distributorSearchGridRow.nth(1)
      .click({ trial: true })
    await this.page.keyboard.press('Enter')
    await this.page.waitForLoadState('networkidle')
    const remark = fakerUtils().remark
    await this.getPurchaseReturnLocators().remarks.fill(remark)
    await this.page.keyboard.press('Tab')
    expect(this.getPurchaseReturnLocators().remarks).toHaveValue(remark, {
      timeout: 5000
    })

    // 👇 Wait for API before pressing Control+S
    const [saveResponse] = await Promise.all([
      this.page.waitForResponse(
        res =>
          res.url().includes(APiEndpoints.PURCHASE_RETURN_SAVE) &&
          res.status() === 200
      ),
      this.page.keyboard.press('Control+s')
    ])
    const modal = this.page.locator('#common-modal')
    if ((await modal.count()) > 0 && (await modal.isVisible())) {
      await this.commonFieldPage.getCommonLocators().modalOKButton.click()
    }
    // Extract data from the response
    const jsonResponse = await saveResponse.json()
    const resultData = jsonResponse.result

    await expect(
      this.commonFieldPage.getCommonLocators().toastMsg
    ).toBeVisible()
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(
      constantData.PURCHASE_RETURN_BILL_SAVED_SUCCESSFULLY_MESSAGE
    )
    return { resultData, remark }
  }

  getSearchLocators() {
    return {
      searchField: this.page.getByText(
        searchConstants().PURCHASE_RETURN_SEARCH_FIELD
      ),
      searchInput: this.page.getByRole('textbox', {
        name: searchConstants().PURCHASE_RETURN_SEARCH_FIELD
      }),
      productName: this.page
        .getByTestId(purchaseReturnSearchTableLocator.PRODUCT_NAME)
        .locator('span')
        .first(),
      distributorSearchGridRow: this.page.locator(
        purchaseReturnSearchTableLocator.DISTRIBUTOR_SEARCH_GRID_ROW
      )
    }
  }

  getFormLocators() {
    return {
      distributorInput: this.page
        .getByTestId(purchaseReturnLocator.PURCHASE_RETURN_DISTRIBUTOR_INPUT),
        // .locator(purchaseReturnLocator.DISTRIBUTOR_INPUT_TEXT),
      distributorAutocomplete: this.page.getByTestId(
        purchaseReturnLocator.PURCHASE_RETURN_DISTRIBUTOR_AUTOCOMPLETE
      ),
      returnReason: this.page.getByTestId(
        purchaseReturnLocator.PURCHASE_RETURN_REASON
      ),
      returnReasonContainer: this.page.getByTestId(
        purchaseReturnLocator.PURCHASE_RETURN_REASON
      ),
      datePicker: this.page.getByTestId(
        purchaseReturnLocator.PURCHASE_RETURN_DATE_PICKER
      ),
      deductionInput: this.page.getByTestId(
        purchaseReturnLocator.PURCHASE_RETURN_DEDUCTION_INPUT
      ),
      remarksInput: this.page.getByTestId(
        purchaseReturnLocator.PURCHASE_RETURN_REMARKS_INPUT
      ),
      returnTypeChangeModal: this.page.getByTestId(
        purchaseReturnLocator.PURCHASE_RETURN_RETURN_TYPE_CHANGE_MODAL
      )
    }
  }

  getButtonLocators() {
    return {
      printAndReturnButton: this.page.getByTestId(
        purchaseReturnLocator.PURCHASE_RETURN_PRINT_AND_RETURN_BUTTON
      ),
      saveBillButton: this.page.getByTestId(
        purchaseReturnLocator.PURCHASE_RETURN_SAVE_BILL_BUTTON
      ),
      modalConfirmButton: this.page.locator(
        purchaseReturnLocator.PURCHASE_RETURN_MODAL_CONFIRM_BUTTON
      )
    }
  }

  getSwitchLocators() {
    return {
      cdSchemeSwitch: this.page.getByTestId(
        purchaseReturnLocator.PURCHASE_RETURN_CD_SCHEME_SWITCH
      ),
      editTcsSwitch: this.page.getByTestId(
        purchaseReturnLocator.PURCHASE_RETURN_EDIT_TCS_SWITCH
      ),
      applyGstSwitch: this.page.getByTestId(
        purchaseReturnLocator.PURCHASE_RETURN_APPLY_GST_SWITCH
      ),
      editCdCheckbox: this.page.getByTestId(
        purchaseReturnLocator.PURCHASE_RETURN_EDIT_CD_CHECKBOX
      )
    }
  }

  getGridLocators() {
    return {
      columnsDrawer: this.page.getByTestId(
        purchaseReturnLocator.PURCHASE_RETURN_COLUMNS_DRAWER
      ),
      selectAllCheckbox: this.page.getByTestId(
        purchaseReturnProductGridLocator.COLUMN_DRAWER_SELECT_ALL_CHECKBOX
      ),
      quantityCell: this.page.locator(
        purchaseReturnProductGridLocator.PURCHASE_RETURN_QUANTITY_CELL
      ),
      addButton: this.page.getByTestId(
        purchaseReturnProductGridLocator.PURCHASE_RETURN_ADD_BUTTON
      ),
      deleteButton: this.page.getByTestId(
        purchaseReturnProductGridLocator.PURCHASE_RETURN_DELETE_BUTTON
      ),
      checkboxFirstRow: this.page.getByTestId(
        purchaseReturnProductGridLocator.PURCHASE_RETURN_CHECKBOX_FIRST_ROW
      ),
      checkedItemsTotal: this.page.getByTestId(
        purchaseReturnProductGridLocator.PURCHASE_RETURN_CHECKED_ITEMS_TOTAL
      ),
      checkedItemsCount: this.page.getByTestId(
        purchaseReturnProductGridLocator.PURCHASE_RETURN_CHECKED_ITEMS_COUNT
      ),
      footerHsn: this.page.getByTestId(
        purchaseReturnProductGridLocator.PURCHASE_RETURN_FOOTER_HSN
      ),
      footerMfg: this.page.getByTestId(
        purchaseReturnProductGridLocator.PURCHASE_RETURN_FOOTER_MFG
      ),
      footerComposition: this.page.getByTestId(
        purchaseReturnProductGridLocator.PURCHASE_RETURN_FOOTER_COMPOSITION
      )
    }
  }

  getConfigurationLocators() {
    return {
      configurationIconButton: this.page.getByTestId(
        commonLocator.CONFIGURATION_ICON_BUTTON
      ),
      configurationPasswordModalTextInput: this.page.getByTestId(
        commonLocator.CONFIGURATION_PASSWORD_MODEL_TEXTINPUT
      ),
      modalPassword: this.page.getByTestId(commonLocator.MODAL_PASSWORD),
      maxReturnableQuantity: this.page
        .getByTestId(purchaseReturnConfigLocator.MAX_RETURNABLE_QUANTITY),
        //.locator('input'),
      validateDistributor: this.page.getByTestId(
        purchaseReturnConfigLocator.VALIDATE_DISTRIBUTOR
      ),
      deductionPercent: this.page.getByTestId(
        purchaseReturnConfigLocator.PURCHASE_RETURN_DEDUCTION_PERCENT
      )
    }
  }

  getToastLocators() {
    return {
      distributorError: this.page.getByText(
        warnMessageList().getPurchaseReturnDistributorErrorMessage
      ),
      deleteError: this.page.getByText(
        warnMessageList().getPurchaseReturnDeleteErrorMessage
      ),
      futureDateError: this.page.getByText(
        warnMessageList().getPurchaseReturnFutureDateErrorMessage
      ),
      maxReturnableQuantityError: this.page.getByText(
        warnMessageList().getPurchaseReturnMaxReturnableQuantityErrorMessage
      ),
      billSavedSuccessfully: this.page.getByText(
        successMessageList().getPurchaseReturnBillSavedSuccessfullyMessage
      ),
      getDistributorValidationError: (distributorName: string) =>
        this.page.getByText(
          warnMessageList().getPurchaseReturnDistributorValidationMessage(
            distributorName
          )
        )
    }
  }

  getBillSummaryLocators() {
    return {
      deductionValue: this.page.getByTestId(
        purchaseReturnBillSummaryLocator.PURCHASE_RETURN_BILL_SUMMARY_DEDUCTION_VALUE
      ),
      container: this.page.getByTestId(
        purchaseReturnBillSummaryLocator.PURCHASE_RETURN_BILL_SUMMARY_CONTAINER
      ),
      totalValue: this.page.getByTestId(
        purchaseReturnBillSummaryLocator.PURCHASE_RETURN_TOTAL_VALUE
      ),
      content: this.page.getByTestId(
        purchaseReturnBillSummaryLocator.PURCHASE_RETURN_BILL_SUMMARY_CONTENT
      ),
      button: this.page.getByTestId(
        purchaseReturnBillSummaryLocator.PURCHASE_RETURN_BILL_SUMMARY_BUTTON
      ),
      mrpValue: this.page.getByTestId(
        purchaseReturnBillSummaryLocator.PURCHASE_RETURN_BILL_SUMMARY_MRP_VALUE
      ),
      effectiveCpValue: this.page.getByTestId(
        purchaseReturnBillSummaryLocator.PURCHASE_RETURN_BILL_SUMMARY_EFFECTIVE_CP_VALUE
      ),
      billAmountValue: this.page.getByTestId(
        purchaseReturnBillSummaryLocator.PURCHASE_RETURN_BILL_SUMMARY_BILL_AMOUNT_VALUE
      ),
      tcsValue: this.page.getByTestId(
        purchaseReturnBillSummaryLocator.PURCHASE_RETURN_BILL_SUMMARY_TCS_VALUE
      ),
      gstValue: this.page.getByTestId(
        purchaseReturnBillSummaryLocator.PURCHASE_RETURN_BILL_SUMMARY_GST_VALUE
      )
    }
  }

  async searchAndSelectProduct(medicineName: string) {
    await this.page.waitForLoadState('networkidle')
    const searchField = this.page.getByText(
      searchConstants().PURCHASE_RETURN_SEARCH_FIELD
    )
    await searchField.waitFor({ state: 'visible' })
    await searchField.click()
    const searchInput = this.page.getByRole('textbox', {
      name: searchConstants().PURCHASE_RETURN_SEARCH_FIELD
    })
    await expect(searchInput).toBeFocused()
    await searchInput.fill(medicineName)
    await this.page.waitForLoadState('networkidle')
    const medicineNameElement = this.page
      .getByTestId(purchaseReturnSearchTableLocator.PRODUCT_NAME)
      .locator('span')
      .first()
    await medicineNameElement.waitFor({ state: 'visible' })
    await expect(medicineNameElement).toBeVisible()
    await medicineNameElement.click()
    await medicineNameElement.press('Enter')
    await this.page.waitForLoadState('networkidle')
  }

  async selectAllCheckboxInColumns() {
    await this.getPurchaseReturnLocators().distributorInput.waitFor({ state: 'visible' })
    await this.page.keyboard.press('Alt+o')
    const gridLocators = this.getGridLocators()
    await expect(gridLocators.columnsDrawer).toBeVisible()
    await gridLocators.selectAllCheckbox.waitFor({ state: 'visible' })
    await expect(gridLocators.selectAllCheckbox).not.toBeChecked()
    await gridLocators.selectAllCheckbox.click()
    await expect(gridLocators.selectAllCheckbox).toBeChecked()
    const individualCheckboxes = this.page.locator(
      `[data-testid^="${purchaseReturnProductGridLocator.COLUMN_DRAWER_CHECKBOX}"]:not([aria-disabled="true"]):not(.Mui-disabled)`
    )
    const count = await individualCheckboxes.count()
    for (let i = 0; i < count; i++) {
      const checkbox = individualCheckboxes.nth(i)
      const isDisabled =
        (await checkbox.getAttribute('aria-disabled')) === 'true'
      const isLocked = await checkbox.evaluate(el =>
        el.closest('li')?.classList.contains('locked')
      )
      if (!isDisabled && !isLocked) {
        await expect(checkbox).toBeChecked()
      }
    }
    await this.page.keyboard.press('Escape')
  }

  async verifyDistributorErrorAndFocus() {
    const formLocators = this.getFormLocators()
    const toastLocators = this.getToastLocators()
    await formLocators.distributorInput.waitFor({ state: 'visible' })
    await expect(formLocators.distributorInput).toBeFocused()
    await expect(toastLocators.distributorError).toBeVisible()
    await expect(toastLocators.distributorError).toHaveText(
      warnMessageList().getPurchaseReturnDistributorErrorMessage
    )
  }

  async verifyPurchaseReturnDate() {
    await this.page.waitForLoadState('networkidle')
    const today = new Date()
    const day = String(today.getDate()).padStart(2, '0')
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const year = today.getFullYear()
    const formattedDate = `${day}/${month}/${year}`
    const formLocators = this.getFormLocators()
    await expect(formLocators.datePicker).toHaveValue(formattedDate)
  }

  async formatNumber(
    value: number,
    decimals: number = 2,
    showCurrency: boolean = true,
    currency: string = 'INR'
  ): Promise<string> {
    const formattedNumber = value.toFixed(decimals)
    if (showCurrency) {
      return `${currency === 'INR' ? '₹' : currency}${formattedNumber}`
    }
    return formattedNumber
  }

  async verifyColumnVisibility(columnCheckboxId: string, columnId: string) {
    await this.getPurchaseReturnLocators().distributorInput.waitFor({ state: 'visible' })
    await this.page.keyboard.press('Alt+o')
    await this.getGridLocators().columnsDrawer.waitFor({ state: 'visible' })
    const checkbox = this.page.getByTestId(columnCheckboxId)
    await checkbox.waitFor({ state: 'visible' })
    const isChecked = await checkbox.isChecked()
    if (isChecked) {
      await checkbox.click()
      await expect(checkbox).not.toBeChecked()
    }
    await checkbox.click()
    await expect(checkbox).toBeChecked()
    await this.page.keyboard.press('Escape')
    const column = this.page.locator(`[col-id="${columnId}"]`)
    await expect(column).toBeVisible()
  }

  async verifyByDefaultReturnReason() {
    const formLocators = this.getFormLocators()
    await expect(formLocators.returnReason).toBeVisible()
    const value =
      (await formLocators.returnReason.textContent()) ||
      (await formLocators.returnReason.inputValue())
    expect(value).toContain('Damage')
    return formLocators.returnReason
  }

  async purchaseReturnConfiguration() {
    const configLocators = this.getConfigurationLocators()
    await configLocators.configurationIconButton.click();
    await configLocators.configurationPasswordModalTextInput.waitFor({state:'visible' })
    await configLocators.configurationPasswordModalTextInput.click()
    await configLocators.modalPassword.fill(
      commonLocator.CONFIGURATION_PASSWORD
    )
    await configLocators.modalPassword.press('Enter')
    await this.page.keyboard.press('Alt+4')
  }

  async purchaseReturnSaveOrder(
    request: APIRequestContext,
    token: string,
    medicine: string
  ) {
    await this.searchAndSelectProduct(medicine)
    const distributorDetailsResponse = await getDistributorDetails(
      request,
      token
    )
    const distributorName = distributorDetailsResponse.distributorName
    const formLocators = this.getFormLocators()
    const searchLocators = this.getSearchLocators()
    const toastLocators = this.getToastLocators()

    await formLocators.distributorInput.fill(distributorName)
    await this.page.waitForLoadState('networkidle')
    await searchLocators.distributorSearchGridRow.nth(1).click()
    await this.page.keyboard.press('Enter')
    await this.page.waitForLoadState('networkidle')
    await this.page.keyboard.press('Control+s')
    await this.page.keyboard.press('Enter')
    await expect(toastLocators.billSavedSuccessfully).toBeVisible()
    await expect(toastLocators.billSavedSuccessfully).toHaveText(
      successMessageList().getPurchaseReturnBillSavedSuccessfullyMessage
    )
  }

  async verifyMaxReturnableQuantity(getRandomMedicineName: string) {
    await this.purchaseReturnConfiguration()
    const configLocators = this.getConfigurationLocators()
    const gridLocators = this.getGridLocators()
    const toastLocators = this.getToastLocators()

    await expect(configLocators.maxReturnableQuantity).toBeVisible()
    await configLocators.maxReturnableQuantity.click()
    await this.page.keyboard.press('Backspace')
    await configLocators.maxReturnableQuantity.fill('10')
    await this.page.keyboard.press('Enter')
    await this.salesBill.closeTab(2)
    await this.page.waitForLoadState('networkidle')
    await this.searchAndSelectProduct(getRandomMedicineName)
    const quantityCell = gridLocators.quantityCell.first()
    await quantityCell.dblclick()
    await this.page.keyboard.press('Backspace')
    await quantityCell.locator('input').fill('11')
    await this.page.keyboard.press('Enter')
    await expect(toastLocators.maxReturnableQuantityError).toBeVisible()
    await expect(toastLocators.maxReturnableQuantityError).toHaveText(
      warnMessageList().getPurchaseReturnMaxReturnableQuantityErrorMessage
    )
  }

  async verifyReturnMedicineFromAnotherDistributor(
    request: APIRequestContext,
    getRandomMedicineName: string,
    token: string
  ) {
    await this.purchaseReturnConfiguration()
    const configLocators = this.getConfigurationLocators()
    const formLocators = this.getFormLocators()
    const searchLocators = this.getSearchLocators()
    const toastLocators = this.getToastLocators()

    if (!(await configLocators.validateDistributor.isChecked())) {
      await configLocators.validateDistributor.click({ force: true })
    }
    await expect(configLocators.validateDistributor).toBeChecked()
    await this.salesBill.closeTab(2)
    await this.page.waitForLoadState('networkidle')
    const distributorDetailsResponse = await getDistributorDetails(
      request,
      token,
      true
    )
    const distributorName = distributorDetailsResponse.distributorName
    await formLocators.distributorInput.fill(distributorName)
    await this.page.waitForLoadState('networkidle')
    try {
      await searchLocators.distributorSearchGridRow.nth(1).click()
      await this.page.keyboard.press('Enter')
    } catch (error) {
      await formLocators.distributorAutocomplete.click()
      await this.page.keyboard.press('Enter')
    }
    await this.searchAndSelectProduct(getRandomMedicineName)
    const toast = toastLocators.getDistributorValidationError(distributorName)
    await expect(toast).toBeVisible()
    await expect(toast).toHaveText(
      warnMessageList().getPurchaseReturnDistributorValidationMessage(
        distributorName
      )
    )
  }

  async verifyReturnReasonDamageToExpiry() {
    const defaultReason = await this.verifyByDefaultReturnReason()
    const formLocators = this.getFormLocators()
    const buttonLocators = this.getButtonLocators()
    await formLocators.returnReasonContainer.click()
    await this.page.keyboard.press('ArrowDown')
    await this.page.keyboard.press('Enter')
    await expect(buttonLocators.modalConfirmButton).toBeVisible()
    await this.page.keyboard.press('Enter')
    await this.page.keyboard.press('Enter')
    //await expect(defaultReason).toHaveValue('Expiry');
    // Check if the reason changed to 'Expiry'
    const value =
      (await formLocators.returnReasonContainer.textContent()) ||
      (await formLocators.returnReasonContainer.inputValue())
    expect(value).toContain('Expiry')
  }

  async verifyDeductionPercentInBillSummary(getMedicineResponse: any) {
    await this.purchaseReturnConfiguration()
    const configLocators = this.getConfigurationLocators()
    const billSummaryLocators = this.getBillSummaryLocators()

    await expect(configLocators.deductionPercent).toBeVisible()
    let deductionPercentValue = await configLocators.deductionPercent.inputValue()
    if (!parseFloat(deductionPercentValue)) {
      await configLocators.deductionPercent.fill('10')
      await this.page.keyboard.press('Enter')
      deductionPercentValue = '10'
    }
    await this.salesBill.closeTab(2)
    await this.verifyReturnReasonDamageToExpiry()
    await this.searchAndSelectProduct(getMedicineResponse.medicineNameDetailed)
    await this.page.keyboard.press('Alt+f')
    await expect(billSummaryLocators.deductionValue).toBeVisible()
    const finalDeductionValue =
      getMedicineResponse.mrp * (parseFloat(deductionPercentValue) / 100)
    const formattedDeductionValue = `₹${finalDeductionValue.toFixed(2)}`
    await expect(billSummaryLocators.deductionValue).toHaveText(
      formattedDeductionValue
    )
  }
}
