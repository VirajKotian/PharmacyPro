import { Locator, expect, Page } from '@playwright/test'
import { distributorSelectors } from './locator'
import { selectRandomOptionFromDropdown } from '../../../utils/user-data'
import { PurchaseBill } from './purchase-bill-page'

export class PurchaseBillDistributorPage {
  readonly page: Page

  constructor(page: Page) {
    this.page = page
  }

  getDistributorLocators = () => {
    return {
      search_here: this.page.getByRole('textbox', {
        name: distributorSelectors.SEARCH_HERE
      }),
      general_distributor_name: this.page.locator(
        distributorSelectors.GENERAL_DISTRIBUTOR_NAME
      ),
      general_short_name: this.page.locator(
        distributorSelectors.GENERAL_SHORT_NAME
      ),
      general_contact: this.page.locator(distributorSelectors.GENERAL_CONTACT),
      general_address: this.page.locator(distributorSelectors.GENERAL_ADDRESS),
      general_building_name: this.page.locator(
        distributorSelectors.GENERAL_BUILDING_NAME
      ),
      general_locality: this.page.locator(
        distributorSelectors.GENERAL_LOCALITY
      ),
      general_landmark: this.page.locator(
        distributorSelectors.GENERAL_LANDMARK
      ),
      general_area: this.page.locator(distributorSelectors.GENERAL_AREA),
      general_city: this.page.locator(distributorSelectors.GENERAL_CITY),
      general_pincode: this.page.locator(distributorSelectors.GENERAL_PINCODE),
      general_region: this.page.locator(distributorSelectors.GENERAL_REGION),
      general_zone: this.page.locator(distributorSelectors.GENERAL_ZONE),
      general_country: this.page.locator(distributorSelectors.GENERAL_COUNTRY),
      general_lat_long: this.page.locator(
        distributorSelectors.GENERAL_LAT_LONG
      ),
      general_send_email: this.page.locator(
        distributorSelectors.GENERAL_SEND_EMAIL
      ),
      general_purchase_email: this.page.locator(
        distributorSelectors.GENERAL_PURCHASE_EMAIL
      ),
      general_calculation_type: this.page.locator(
        distributorSelectors.GENERAL_CALCULATION_TYPE
      ),
      general_due_date_type: this.page.locator(
        distributorSelectors.GENERAL_DUE_DATE_TYPE
      ),
      general_distributor_type: this.page.locator(
        distributorSelectors.GENERAL_DISTRIBUTOR_TYPE
      ),
      general_credit_days: this.page.locator(
        distributorSelectors.GENERAL_CREDIT_DAYS
      ),
      general_distributor_manufacturer: this.page.locator(
        distributorSelectors.GENERAL_DISTRIBUTOR_MANUFACTURER
      ),
      distributor: this.page.getByPlaceholder(distributorSelectors.DISTRIBUTOR),
      add_distributor_logo: this.page.locator(
        distributorSelectors.ADD_DUSTRIBUTOR_LOGO
      ),
      add_distributor_text: this.page
        .locator(distributorSelectors.ADD_DUSTRIBUTOR_LOGO)
        .locator('xpath=parent::div'),
      distributor_id: this.page
        .locator(distributorSelectors.SELECTED_ROW)
        .nth(1)
        .locator(distributorSelectors.DISTRIBUTOR_ID),
      save_distributor_button: this.page.locator(
        distributorSelectors.DISTRIBUTOR_SAVE_BUTTON
      ),
      first_added_distributor: this.page.locator(
        distributorSelectors.FIRST_ADDED_DISTRIBUTOR
      ),
      distributor_context_menu: this.page
        .locator(distributorSelectors.DISTRIBUTOR_CONTEXT_MENU)
        .first(),
      distributor_name: this.page
        .locator(distributorSelectors.DISTRIBUTOR_NAME)
        .nth(2),
      listbox: this.page.locator(distributorSelectors.LISTBOX)
    }
  }

  private getFieldLocatorMap() {
    const locators = this.getDistributorLocators()
    return {
      distributor: locators.general_distributor_name,
      shortName: locators.general_short_name,
      contact: locators.general_contact,
      address: locators.general_address,
      buildingName: locators.general_building_name,
      locality: locators.general_locality,
      landmark: locators.general_landmark,
      area: locators.general_area,
      city: locators.general_city,
      pincode: locators.general_pincode,
      region: locators.general_region,
      zone: locators.general_zone,
      country: locators.general_country,
      latitude: locators.general_lat_long,
      emailValid: locators.general_send_email,
      purchaseEmail: locators.general_purchase_email,
      calculationType: locators.general_calculation_type,
      dueDateType: locators.general_due_date_type,
      distributorType: locators.general_distributor_type,
      creditDays: locators.general_credit_days,
      manufacturer: locators.general_distributor_manufacturer
    }
  }

  async verify_get_Distributor(
    distributorName: string,
    lessThan3Char: boolean = false
  ) {
    await this.getDistributorLocators().distributor.click()
    if (lessThan3Char) {
      await this.getDistributorLocators().distributor.fill('ab')
      await expect(
        this.getDistributorLocators().distributor_context_menu
      ).not.toBeVisible()
    }
    await this.getDistributorLocators().distributor.fill('Ab')
    await expect(
      this.getDistributorLocators().distributor_context_menu
    ).not.toBeVisible()
    await this.getDistributorLocators().distributor.fill(distributorName)
    await expect(
      this.getDistributorLocators().distributor_context_menu
    ).toBeVisible()
  }

  async verify_delete_Distributor(
    purchaseBill: PurchaseBill,
    search: string,
    distributor: string
  ) {
    await this.page.locator('body').focus()
    await this.page.locator('body').press('ControlOrMeta+Space')
    await this.getDistributorLocators().search_here.fill(search)
    await this.page.getByText('Distributors', { exact: true }).click()
    await this.page.getByRole('gridcell', { name: distributor }).click()
    await this.page.keyboard.press('Delete')
    await this.page.getByText('Confirm').click()
    await purchaseBill.getFooterLocators().close_tab.nth(2).click()
    await this.page.getByText('Discard').click()
  }
  async add_distributor_with_general_details(
    purchaseBill: PurchaseBill,
    distributorDetails: Record<string, string | number>
  ) {
    const locators = this.getDistributorLocators()
    const fieldLocatorMap = this.getFieldLocatorMap()
    const fillField = async (field: Locator, value: string | number) => {
      await field.fill(String(value))
      await this.page.keyboard.press('Enter')
    }
    const selectDropdownOption = async (
      clickLocator: Locator,
      option: string
    ) => {
      await clickLocator.click()
      await this.page.getByRole('option', { name: option, exact: true }).click()
    }
    await this.page.keyboard.press('Alt+D')
    await locators.distributor.fill(distributorDetails.distributor as string)
    await locators.add_distributor_logo.waitFor({ state: 'visible' })
    await this.page.keyboard.press('Enter')

    await expect(locators.general_distributor_name).toBeFocused()
    await this.page.keyboard.press('Enter')

    for (const [key, value] of Object.entries(distributorDetails)) {
      if (['calculationType', 'dueDateType', 'distributorType'].includes(key)) {
        await selectDropdownOption(fieldLocatorMap[key], value as string)
      } else if (key === 'manufacturer') {
        await fieldLocatorMap[key].click()
        await fieldLocatorMap[key].fill(value as string)
        await selectRandomOptionFromDropdown(this.page, locators.listbox)
      } else if (key !== 'distributor') {
        await fillField(fieldLocatorMap[key], value)
      }
    }
    await this.page.keyboard.press('Control+s')
    await purchaseBill
      .getToastMessageLocators()
      .success_toast_message.waitFor({ state: 'hidden' })
  }

  async verify_added_distributor_details(
    purchaseBill: PurchaseBill,
    distributorDetails: Record<string, string | number>
  ) {
    const page = purchaseBill.page
    const locators = this.getDistributorLocators()
    const fieldLocatorMap = this.getFieldLocatorMap()
    await this.add_distributor_with_general_details(
      purchaseBill,
      distributorDetails
    )
    const expectFieldValue = async (
      field: Locator,
      expected: string | number
    ) => {
      await expect(field).toHaveValue(String(expected))
    }
    // Navigate to Distributor tab and open the distributor
    await page.locator('body').focus()
    await page.locator('body').press('ControlOrMeta+Space')
    await locators.search_here.fill('distributors')
    await page.getByText('Distributors', { exact: true }).click()
    await page
      .getByRole('gridcell', { name: distributorDetails.distributor as string })
      .click()
    await locators.distributor_id.click()
    // Assertions using loop
    for (const [key, value] of Object.entries(distributorDetails)) {
      const locator = fieldLocatorMap[key]
      if (locator) {
        await expectFieldValue(locator, value)
      }
    }
    // Close the tab and discard changes
    await purchaseBill.getFooterLocators().close_tab.nth(2).click()
    await page.getByText('Discard').click()
  }

  async verify_add_and_get_Distributor(
    purchaseBill: PurchaseBill,
    distributorName: string
  ) {
    //please add distributor without space eg: DistributorOne
    await this.page.waitForLoadState('load')
    await this.getDistributorLocators().distributor.click()
    await this.getDistributorLocators().distributor.fill(distributorName)
    const DistributorResponse = await this.page.waitForResponse(
      response =>
        response
          .url()
          .includes(
            `/service/protected/v0/distributor/search?query=${distributorName}`
          ) && response.status() === 200
    )
    const DistributorResponseData = await DistributorResponse.json()
    if (DistributorResponseData.result.count > 0) {
      await purchaseBill
        .getFooterLocators()
        .bill_details.waitFor({ state: 'visible' })
      await this.getDistributorLocators().first_added_distributor.click()
      await this.page.keyboard.press('Enter')
    } else if (DistributorResponseData.result.count === 0) {
      await this.getDistributorLocators().add_distributor_logo.waitFor({
        state: 'visible'
      })
      await this.page.keyboard.press('Enter')
      await this.getDistributorLocators().save_distributor_button.click()
      await purchaseBill
        .getToastMessageLocators()
        .success_toast_message.waitFor({ state: 'hidden' })
    }
  }

  async verify_distributor_and_invoiceNo(
    purchaseBill: PurchaseBill,
    distributor: string,
    distributor_error_message: string,
    invoice_error_message: string
  ) {
    await this.page.waitForLoadState('load')
    await this.page.keyboard.press('Control+s')
    await expect(
      purchaseBill.getToastMessageLocators().toast_error_message
    ).toHaveText(distributor_error_message)
    await this.verify_add_and_get_Distributor(purchaseBill, distributor)
    await this.getDistributorLocators().distributor_name.waitFor({
      state: 'hidden'
    })
    await this.page.keyboard.press('Control+s')
    await expect(
      purchaseBill.getToastMessageLocators().toast_error_message
    ).toHaveText(invoice_error_message)
  }
}
