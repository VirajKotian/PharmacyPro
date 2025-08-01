import { Locator, expect, Page } from '@playwright/test'
import { accountSelectors, addDistributorSelector, distributorSelectors, generalSelectors, licensesSelectors, visitSelectors, DistributorTabFilter } from './locator'
import { cleanValue, scrollcolumnsVeritcally, selectRandomOptionFromDropdown } from '../../../utils/user-data'
import { PurchaseBill } from './purchase-bill-page'
import { constantData, testUtils } from '../../../constants/test-constant'
import { billOutstandingSelectors, commonLocator, creditNoteSelectors, distributorDetailsSelectors, paymentDetailsSelectors } from '../../common/locator'
import { CommonFieldPage } from '../../common/common-page'
import { DEFAULTVALUE } from '../../../constants/enums'

export class PurchaseBillDistributorPage {
  readonly page: Page
  readonly purchaseBill: PurchaseBill
  readonly commonFieldPage: CommonFieldPage

  constructor(page: Page) {
    this.page = page
    this.purchaseBill = new PurchaseBill(page);
    this.commonFieldPage = new CommonFieldPage(page);
  }

  getDistributorLocators = () => {
    return {
      search_here: this.page.getByRole('textbox', {
        name: distributorSelectors.SEARCH_HERE
      }),
      distributor_filter_input: this.page.getByRole('textbox', {
        name: distributorSelectors.DISTRIBUTOR_FILTER_INPUT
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
      distributor: this.page.locator(distributorSelectors.DISTRIBUTOR),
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
      listbox: this.page.locator(distributorSelectors.LISTBOX),
      distributorHeader: this.page.locator(distributorSelectors.DISTRIBUTOR_HEADER),
      dropdownOptions: this.page.locator(distributorSelectors.DROPDOWN_OPTIONS),
      searchHere: this.page.getByRole("textbox", { name: distributorSelectors.SEARCH_HERE, }),
      generalDistributorName: this.page.locator(distributorSelectors.GENERAL_DISTRIBUTOR_NAME),
      generalShortName: this.page.locator(distributorSelectors.GENERAL_SHORT_NAME),
      generalContact: this.page.locator(distributorSelectors.GENERAL_CONTACT),
      generalAddress: this.page.locator(distributorSelectors.GENERAL_ADDRESS),
      generalSendEmail: this.page.locator(distributorSelectors.GENERAL_SEND_EMAIL),
      generalPurchaseEmail: this.page.locator(distributorSelectors.GENERAL_PURCHASE_EMAIL),
      generalCalculationType: this.page.locator(distributorSelectors.GENERAL_CALCULATION_TYPE),
      generalDistributorManufacturer: this.page.locator(distributorSelectors.GENERAL_DISTRIBUTOR_MANUFACTURER),
      addDistributorLogo: this.page.locator(distributorSelectors.ADD_DUSTRIBUTOR_LOGO),
      addDistributorText: this.page.locator(distributorSelectors.ADD_DUSTRIBUTOR_LOGO).locator('xpath=parent::div'),
      distributorId: this.page.locator(distributorSelectors.SELECTED_ROW).nth(1).locator(distributorSelectors.DISTRIBUTOR_ID),
      saveDistributorButton: this.page.locator(distributorSelectors.DISTRIBUTOR_SAVE_BUTTON),
      firstAddedDistributor: this.page.locator(distributorSelectors.FIRST_ADDED_DISTRIBUTOR),
      distributorContextMenu: this.page.locator(distributorSelectors.DISTRIBUTOR_CONTEXT_MENU).first(),
      distributorName: this.page.locator(distributorSelectors.DISTRIBUTOR_NAME).nth(2),
    }
  }

  private getFieldLocatorMap() {
    const locators = this.getDistributorLocators();
    return {
      distributor: locators.generalDistributorName,
      shortName: locators.generalShortName,
      contact: locators.generalContact,
      address: locators.generalAddress,
      emailValid: locators.generalSendEmail,
      purchaseEmail: locators.generalPurchaseEmail,
      calculationType: locators.generalCalculationType,
      //manufacturer: locators.generalDistributorManufacturer,
    };
  }

  getLicensesLocators = () => {
    return {
      gstNumber: this.page.locator(licensesSelectors.GST_NUMBER),
      dlNumber: this.page.locator(licensesSelectors.DL_NUMBER),
      vatNumber: this.page.locator(licensesSelectors.VAT_NUMBER),
      gstType: this.page.locator(licensesSelectors.GST_TYPE),
      stateCode: this.page.locator(licensesSelectors.STATE_CODE),
    }
  }

  getAccountLocators = () => {
    return {
      payeeName: this.page.locator(accountSelectors.PAYEE_NAME),
      bankName: this.page.locator(accountSelectors.BANK_NAME),
      accountNumber: this.page.locator(accountSelectors.ACCOUNT_NUMBER),
      ifscCode: this.page.locator(accountSelectors.IFSC_CODE),
      micrCode: this.page.locator(accountSelectors.MICR_CODE),
      openingBalance: this.page.locator(accountSelectors.OPENING_BALANCE),
      creditPeriod: this.page.locator(accountSelectors.CREDIT_PERIOD),
      paymentType: this.page.locator(accountSelectors.PAYMENT_TYPE),
      tcsSwitch: this.page.locator(accountSelectors.TCS_SWITCH),

    }
  }

  getVisitLocators = () => {
    return {
      visitsTab: this.page.getByTitle(visitSelectors.VISITS_TAB),
      salesmanName: this.page.locator(visitSelectors.SALESMAN_NAME),
      visiterContact: this.page.locator(visitSelectors.VISITOR_CONTACT),
      mondayVisit: this.page.locator(visitSelectors.MONDAY_VISIT_CHECKBOX),
      tuesdayVisit: this.page.locator(visitSelectors.TUESDAY_VISIT_CHECKBOX),
      wednesdayVisit: this.page.locator(visitSelectors.WEDNESDAY_VISIT_CHECKBOX),
      thursdayVisit: this.page.locator(visitSelectors.THURSDAY_VISIT_CHECKBOX),
      fridayVisit: this.page.locator(visitSelectors.FRIDAY_VISIT_CHECKBOX),
      saturdayVisit: this.page.locator(visitSelectors.SATURDAY_VISIT_CHECKBOX),
      sundayVisit: this.page.locator(visitSelectors.SUNDAY_VISIT_CHECKBOX),
    }
  }

  getNewDistributorSelector = () => {
    return {
      quickAdd: this.page.locator(addDistributorSelector.QUICK_ADD),
      addNewDistributor: this.page.locator(addDistributorSelector.ADD_NEW_DISTRIBUTOR),
      nameColumn: this.page.locator(addDistributorSelector.NAME_COLUMN),
      addressColumn: this.page.locator(addDistributorSelector.ADDRESS_COLUMN),
      identifierColumn: this.page.locator(addDistributorSelector.IDENTIFIER_COLUMN),
      addDistributorText: this.page.locator(addDistributorSelector.ADD_DISTRIBUTOR_TEXT),
      addressRow: this.page.locator(addDistributorSelector.ADDRESS_ROW),
    }
  }

  getGeneralLocators = () => {
    return {
      editDistributorAutocomplete: this.page.locator(generalSelectors.EDIT_DISTRIBUTOR_AUTOCOMPLETE),
      distributorName: this.page.locator(generalSelectors.DISTRIBUTOR_NAME),
      shortName: this.page.locator(generalSelectors.SHORT_NAME),
      contact: this.page.locator(generalSelectors.CONTACT),
      address: this.page.locator(generalSelectors.ADDRESS),
      salesEmail: this.page.locator(generalSelectors.SALES_EMAIL),
      purchaseEmail: this.page.locator(generalSelectors.PURCHASE_EMAIL),
      calculationType: this.page.locator(generalSelectors.CALCULATION_TYPE),
      manufacturer: this.page.locator(generalSelectors.MANUFACTURER),
      saveDistributorButton: this.page.locator(generalSelectors.SAVE_DISTRIBUTOR_BUTTON),
    }
  }

  getDistributorDetailsLocators = () => {
    return {
      distributorDetailsHeader: this.page.locator(distributorDetailsSelectors.DISTRIBUTOR_DETAILS_HEADER),
      distributorDetailsFields: this.page.locator(distributorDetailsSelectors.DISTRIBUTOR_DETAILS_FIELDS),
      distributorDetailsValues: this.page.locator(distributorDetailsSelectors.DISTRIBUTOR_DETAILS_VALUES),
    }
  }

  getBillOutstandingLocators = () => {
    return {
      billOutstandingHeader: this.page.locator(billOutstandingSelectors.BILL_OUTSTANDING_HEADER),
      invoiceColumn: this.page.locator(billOutstandingSelectors.INVOICE_COLUMNS),
      dueDaysColumn: this.page.locator(billOutstandingSelectors.DUEDAYS_COLUMNS),
      amountColumn: this.page.locator(billOutstandingSelectors.AMOUNT_COLUMNS),
      invoiceRows: this.page.locator(billOutstandingSelectors.INVOICE_ROWS),
      dueDaysRows: this.page.locator(billOutstandingSelectors.DUEDAYS_ROWS),
      amountRows: this.page.locator(billOutstandingSelectors.PENDING_AMOUNT_ROWS),
    }
  }

  getCreditNoteLocators = () => {
    return {
      creditNoteHeader: this.page.locator(creditNoteSelectors.BILL_OUTSTANDING_HEADER),
      creditNoteNoColumn: this.page.locator(creditNoteSelectors.CREDITNOTE_NUMBER_COLUMNS),
      dueDaysRows: this.page.locator(creditNoteSelectors.DUEDAYS_ROWS),
      invoiceRows: this.page.locator(creditNoteSelectors.INVOICE_COLUMN),
      amountRows: this.page.locator(creditNoteSelectors.AMOUNT_COLUMN),
    }
  }

  getPaymentDetailsLocators = () => {
    return {
      paymentDetailsHeader: this.page.locator(paymentDetailsSelectors.BILL_OUTSTANDING_HEADER),
      typeColumn: this.page.locator(paymentDetailsSelectors.TYPE_COLUMNS),
      dateColumn: this.page.locator(paymentDetailsSelectors.DATE_COLUMNS),
      transactionNoColumn: this.page.locator(paymentDetailsSelectors.TRANSACTION_NO_COLUMNS),
      paymentTypeRows: this.page.locator(paymentDetailsSelectors.PAYMENTTYPE_ROWS),
      dateRows: this.page.locator(paymentDetailsSelectors.DATE_ROWS),
      chequeNumberRows: this.page.locator(paymentDetailsSelectors.CHEQUENUMBER_ROWS),
      totalPaidRows: this.page.locator(paymentDetailsSelectors.TOTAL_PAID_ROWS),
    }
  }

  getDistributorTabFilterLocators = () => {
    return {
      filter_cta: this.page.getByTestId(DistributorTabFilter.FILTER_CTA),
      limit_input: this.page.getByRole('textbox', { name: DistributorTabFilter.LIMIT_INPUT }),
      apply_button: this.page.getByRole('button', { name: DistributorTabFilter.APPLY_BUTTON }),
    }
  }


  async verifyGetDistributor(distributorName: string, lessThan3Char: boolean = false) {
    await this.getDistributorLocators().distributor.click();
    if (lessThan3Char) {
      await this.getDistributorLocators().distributor.fill('ab');
      await expect(this.getDistributorLocators().distributorContextMenu).not.toBeVisible();
    }
    await this.getDistributorLocators().distributor.fill('Ab');
    await expect(this.getDistributorLocators().distributorContextMenu).not.toBeVisible();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await expect(this.getDistributorLocators().distributorContextMenu).toBeVisible();

  }

  async verifyDeleteDistributor(purchaseBill: PurchaseBill, distributor: string, successToast: string) {
    await purchaseBill.getSearchAndAddMedicineLocator().search_field(1).click();
    await purchaseBill.getSearchAndAddMedicineLocator().search_field(1).press("Control+Space");
    await this.getDistributorLocators().searchHere.fill("distributors");
    await this.page.getByText("Distributors", { exact: true }).first().click();
    await expect(this.getDistributorLocators().distributorId).toBeVisible();
    await this.getDistributorTabFilterLocators().filter_cta.click();
    await this.getDistributorTabFilterLocators().limit_input.click();
    await this.getDistributorTabFilterLocators().limit_input.press('Backspace')
    await this.getDistributorTabFilterLocators().apply_button.click();
    await expect(this.getDistributorLocators().distributorId).toBeVisible();
    await this.getDistributorLocators().distributor_filter_input.click();
    await this.getDistributorLocators().distributor_filter_input.pressSequentially(distributor as string);
    await expect(this.page.getByRole("gridcell", { name: distributor as string }).nth(0)).toBeVisible();
    await scrollcolumnsVeritcally(purchaseBill.page, 50);
    await expect(this.getDistributorLocators().distributorId).toBeVisible();
    await this.page.getByRole("gridcell", { name: distributor }).nth(0).press("Delete");
    await this.page.getByText("Confirm").click();
    await expect(purchaseBill.getToastMessageLocators().success_toast_message).toHaveText(successToast);
    await purchaseBill.getFooterLocators().close_tab.nth(2).click();
    await this.page.getByText("Discard").click();
  }
  async addDistributorWithGeneralDetails(
    purchaseBill: PurchaseBill,
    distributorDetails: Record<string, string | number>
  ) {
    const locators = this.getDistributorLocators();
    const fieldLocatorMap = this.getFieldLocatorMap();
    const fillField = async (field: Locator, value: string | number) => {
      await field.fill(String(value));
      await this.page.keyboard.press("Enter");
    };
    const selectDropdownOption = async (clickLocator: Locator, option: string) => {
      await clickLocator.click();
      await this.page.getByRole("option", { name: option, exact: true }).click();
    };
    await this.page.keyboard.press("Alt+D");
    await locators.distributor.fill(distributorDetails.distributor as string);
    await locators.addDistributorLogo.waitFor({ state: 'visible' });
    await this.page.keyboard.press("Enter");

    await expect(locators.generalDistributorName).toBeFocused();
    await this.page.keyboard.press("Enter");

    for (const [key, value] of Object.entries(distributorDetails)) {
      if (["calculationType", "dueDateType", "distributorType"].includes(key)) {
        await selectDropdownOption(fieldLocatorMap[key], value as string);
      } else if (key === "manufacturer") {
        await fieldLocatorMap[key].click();
        await fieldLocatorMap[key].fill(value as string);
        await selectRandomOptionFromDropdown(this.page, locators.listbox);
      } else if (key !== "distributor") {
        await fillField(fieldLocatorMap[key], value);
      }
    }
    await this.page.keyboard.press("Control+s");
    await purchaseBill.getToastMessageLocators().success_toast_message.waitFor({ state: "hidden" });
  }

  async verifyAddedDistributorDetails(
    purchaseBill: PurchaseBill,
    distributorDetails: Record<string, string | number>,

  ) {
    const page = purchaseBill.page;
    const locators = this.getDistributorLocators();
    const fieldLocatorMap = this.getFieldLocatorMap();
    await this.addDistributorWithGeneralDetails(purchaseBill, distributorDetails);
    const expectFieldValue = async (field: Locator, expected: string | number) => {
      await expect(field).toHaveValue(String(expected));
    };
    // Navigate to Distributor tab and open the distributor
    await purchaseBill.getToastMessageLocators().success_toast_message.waitFor({ state: "detached" });
    await purchaseBill.getSearchAndAddMedicineLocator().search_field(1).click();
    await purchaseBill.getSearchAndAddMedicineLocator().search_field(1).press("ControlOrMeta+Space");
    await locators.searchHere.fill("distributors");
    await page.getByText("Distributors", { exact: true }).first().click();
    await expect(locators.distributorId).toBeVisible();
    await this.getDistributorTabFilterLocators().filter_cta.click();
    await this.getDistributorTabFilterLocators().limit_input.click();
    await this.getDistributorTabFilterLocators().limit_input.press('Backspace')
    await this.getDistributorTabFilterLocators().apply_button.click();
    await expect(locators.distributorId).toBeVisible();
    await this.getDistributorLocators().distributor_filter_input.click();
    await this.getDistributorLocators().distributor_filter_input.pressSequentially(distributorDetails.distributor as string);
    await expect(page.getByRole("gridcell", { name: distributorDetails.distributor as string }).nth(0)).toBeVisible();
    await scrollcolumnsVeritcally(page, 50);
    await locators.distributorId.waitFor({ state: "visible" });
    await expect(locators.distributorId).toBeVisible();
    await locators.distributorId.click();
    // Assertions using loop
    for (const [key, value] of Object.entries(distributorDetails)) {
      const locator = fieldLocatorMap[key];
      if (locator) {
        await expectFieldValue(locator, value);
      }
    }
    await purchaseBill.getFooterLocators().exit_button.click();
    // Close the tab and discard changes
    await purchaseBill.getFooterLocators().close_tab.nth(2).click();
    await page.getByText("Discard").click();
    return distributorDetails.distributor;
  }

  async verifyAddAndGetDistributor(purchaseBill: PurchaseBill, distributorName: string) { //please add distributor without space eg: DistributorOne
    await this.page.waitForLoadState('load')
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    const DistributorResponse = await this.page.waitForResponse((response) =>
      response.url().includes(`/service/protected/v0/distributor/search?query=${distributorName}`) && response.status() === 200
    );
    const DistributorResponseData = await DistributorResponse.json();
    if (DistributorResponseData.result.count > 0) {
      await purchaseBill.getFooterLocators().bill_details.waitFor({ state: "visible" });
      await this.getDistributorLocators().firstAddedDistributor.click();
      await this.page.keyboard.press("Enter");
    }
    else if (DistributorResponseData.result.count === 0) {
      await this.getDistributorLocators().addDistributorLogo.waitFor({ state: 'visible' });
      await this.page.keyboard.press("Enter");
      await this.getDistributorLocators().saveDistributorButton.click();
      await purchaseBill.getToastMessageLocators().success_toast_message.waitFor({ state: "hidden" });
    }
  }

  async verifyDistributorAndInvoiceNo(
    purchaseBill: PurchaseBill,
    distributor: string,
    distributorErrorMessage: string,
    invoiceErrorMessage: string
  ) {
    await this.page.waitForLoadState("load");
    await this.page.keyboard.press("Control+s");
    await expect(purchaseBill.getToastMessageLocators().toast_error_message).toHaveText(distributorErrorMessage)
    await this.verifyAddAndGetDistributor(purchaseBill, distributor);
    await this.getDistributorLocators().distributorName.waitFor({ state: "hidden" });
    await this.page.keyboard.press("Control+s");
    await expect(purchaseBill.getToastMessageLocators().toast_error_message).toHaveText(invoiceErrorMessage);
  }

  async validateAltPlusTwoOpensLicenseSection(distributorName: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click()
    await this.getDistributorLocators().distributor.fill(distributorName)
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getGeneralLocators().address.click();
    await this.page.keyboard.press('Alt+2');
    await expect(this.getLicensesLocators().gstNumber).toBeVisible();
    await this.page.keyboard.press('Escape');
    await this.page.keyboard.press('Escape');
  }

  async validateAltPlusThreeOpensAccountSection(distributorName: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getGeneralLocators().address.click();
    await this.page.keyboard.press('Alt+3');
    await expect(this.getAccountLocators().payeeName).toBeVisible();
    await this.page.keyboard.press('Escape');
    await this.page.keyboard.press('Escape');
  }

  async validateAltPlusFourOpensVisitsSection(distributorName: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getGeneralLocators().address.click();
    await this.page.keyboard.press('Alt+4');
    await expect(this.getVisitLocators().salesmanName).toBeVisible();
    await this.page.keyboard.press('Escape');
    await this.page.keyboard.press('Escape');
  }

  async verifyLabelsAndColumnsOnNewDistributor(distributorName: string, labels: string[], columns: string[]) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await expect(this.getNewDistributorSelector().quickAdd).toBeVisible();
    await expect(this.getNewDistributorSelector().addNewDistributor).toBeVisible();
    await expect(this.getNewDistributorSelector().quickAdd).toHaveText(labels[0]);
    await expect(this.getNewDistributorSelector().addNewDistributor).toHaveText(labels[1]);
    await expect(this.getNewDistributorSelector().nameColumn).toBeVisible();
    await expect(this.getNewDistributorSelector().nameColumn).toHaveText(columns[0]);
    await expect(this.getNewDistributorSelector().addressColumn).toBeVisible();
    await expect(this.getNewDistributorSelector().addressColumn).toHaveText(columns[1]);
    await expect(this.getNewDistributorSelector().identifierColumn).toBeVisible();
    await expect(this.getNewDistributorSelector().identifierColumn).toHaveText(columns[2]);
    await this.page.keyboard.press('Escape');
  }

  async verifyFocusOnAddTextOnAltD(distributorName: string, purchaseBill) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await purchaseBill.getFooterLocators().bill_details.waitFor({ state: "visible" });
    await this.page.locator('[aria-selected="true"]').nth(1).press('Alt+D');
    await expect(this.page.locator('[aria-selected="true"]').nth(1)).toHaveText(`+Add ${distributorName}`);
  }



  async validateDistributorDetailsDrawerOpenOnEnter(distributorName: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await expect(this.getDistributorLocators().distributorHeader).toBeVisible();
  }

  async verifyGeneralSectionDataIsRetainedOnEditDistributor(
    distributorName: string,
    shortName: string,
    contact: string,
    Address: string,
    salesEmail: string,
    purchaseEmail: string,
  ) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getGeneralLocators().shortName.fill(shortName);
    await this.getGeneralLocators().contact.fill(contact);
    await this.getGeneralLocators().address.fill(Address);
    await this.getGeneralLocators().salesEmail.fill(salesEmail);
    await this.getGeneralLocators().purchaseEmail.fill(purchaseEmail);
    await this.getGeneralLocators().calculationType.click();
    await this.getDistributorLocators().dropdownOptions.first().click();
    await this.getDistributorLocators().saveDistributorButton.click()
    await this.page.waitForLoadState('networkidle');
    await this.purchaseBill.getFooterLocators().editDistributorIcon.click();
    await this.page.getByRole('textbox', { name: 'Distributor Name' }).click();
    await expect(this.page.getByRole('textbox', { name: 'Distributor Name' })).toHaveValue(distributorName);
    await expect(this.getGeneralLocators().shortName).toHaveValue(shortName);
    await expect(this.getGeneralLocators().contact).toHaveValue(contact);
    await expect(this.getGeneralLocators().address).toHaveValue(Address);
    await expect(this.getGeneralLocators().salesEmail).toHaveValue(salesEmail);
    await expect(this.getGeneralLocators().purchaseEmail).toHaveValue(purchaseEmail);
    await expect(this.getGeneralLocators().calculationType).toHaveValue(testUtils.calculationType[0]);
  }

  async verifyLicensesSectionDataIsRetainedOnEditDistributor(
    distributorName: string,
    gstNumber: string,
    dlNumber: string,
    vatNumber: string,
  ) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    // await this.addDistributor(this.purchaseBill, distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getGeneralLocators().address.click();
    await this.page.keyboard.press('Alt+2');
    await this.getLicensesLocators().gstNumber.fill(gstNumber);
    await this.getLicensesLocators().dlNumber.fill(dlNumber);
    await this.getLicensesLocators().vatNumber.fill(vatNumber);
    await this.getLicensesLocators().gstType.click();
    await this.getDistributorLocators().dropdownOptions.first().click();
    await this.getLicensesLocators().stateCode.click();
    await this.getDistributorLocators().dropdownOptions.first().click();
    await this.getDistributorLocators().saveDistributorButton.click()
    await this.page.waitForLoadState('networkidle');
    await this.purchaseBill.getFooterLocators().editDistributorIcon.click();
    await this.page.getByRole('textbox', { name: 'Distributor Name' }).click();
    await expect(this.page.getByRole('textbox', { name: 'Distributor Name' })).toHaveValue(distributorName);
    await this.getGeneralLocators().address.click();
    await this.page.keyboard.press('Alt+2');
    await expect(this.getLicensesLocators().gstNumber).toHaveValue(gstNumber);
    await expect(this.getLicensesLocators().dlNumber).toHaveValue(dlNumber);
    await expect(this.getLicensesLocators().vatNumber).toHaveValue(vatNumber);
    await expect(this.getLicensesLocators().gstType).toHaveValue(testUtils.gstType[0]);
    await expect(this.getLicensesLocators().stateCode).toHaveValue(testUtils.stateCode[0]);
  }

  async validateCalculationTypeOptionsAndSelectedValue(distributorName: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getGeneralLocators().calculationType.click();
    await expect(this.getDistributorLocators().dropdownOptions).toHaveCount(2);
    await this.getDistributorLocators().dropdownOptions.first().click();
    await expect(this.getGeneralLocators().calculationType).toHaveValue(testUtils.calculationType[0]);
    await this.getGeneralLocators().calculationType.click();
    await this.getDistributorLocators().dropdownOptions.last().click();
    await expect(this.getGeneralLocators().calculationType).toHaveValue(testUtils.calculationType[1]);
  }

  async validateGSTTypeOptionsAndSelectedValue(distributorName: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getGeneralLocators().address.click();
    await this.page.keyboard.press('Alt+2');
    await this.getLicensesLocators().gstType.click();
    await expect(this.getDistributorLocators().dropdownOptions).toHaveCount(3);
    await this.getDistributorLocators().dropdownOptions.first().click();
    await expect(this.getLicensesLocators().gstType).toHaveValue(testUtils.gstType[0]);
    await this.getLicensesLocators().gstType.click();
    await this.getDistributorLocators().dropdownOptions.nth(1).click();
    await expect(this.getLicensesLocators().gstType).toHaveValue(testUtils.gstType[1]);
    await this.getLicensesLocators().gstType.click();
    await this.getDistributorLocators().dropdownOptions.last().click();
    await expect(this.getLicensesLocators().gstType).toHaveValue(testUtils.gstType[2]);
  }

  async validatePaymentTypeOptionsAndSelectedValue(distributorName: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getGeneralLocators().address.click();
    await this.page.keyboard.press('Alt+3');
    await this.getAccountLocators().paymentType.click();
    await expect(this.getDistributorLocators().dropdownOptions).toHaveCount(2);
    await this.getDistributorLocators().dropdownOptions.first().click();
    await expect(this.getAccountLocators().paymentType).toHaveValue(testUtils.paymentType[0]);
    await this.getAccountLocators().paymentType.click();
    await this.getDistributorLocators().dropdownOptions.last().click();
    await expect(this.getAccountLocators().paymentType).toHaveValue(testUtils.paymentType[1]);
  }

  async validateStateCodeOptions(distributorName: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getGeneralLocators().address.click();
    await this.page.keyboard.press('Alt+2');
    await this.getLicensesLocators().stateCode.click();
    const dropdownOptions = this.getDistributorLocators().dropdownOptions;
    await expect(dropdownOptions).toHaveCount(testUtils.stateCode.length);
    await expect(dropdownOptions).toHaveText(testUtils.stateCode);
    await this.page.keyboard.press('Escape');
  }

  async verifyAccountSectionDataIsRetainedOnEditDistributor(
    distributorName: string,
    payeeName: string,
    bankName: string,
    accountNumber: string,
    ifscCode: string,
    micrCode: string,
    openingBalance: string,
    creditPeriod: string,
  ) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getGeneralLocators().address.click();
    await this.page.keyboard.press('Alt+3');
    await this.getAccountLocators().payeeName.fill(payeeName);
    await this.getAccountLocators().bankName.fill(bankName);
    await this.getAccountLocators().accountNumber.fill(accountNumber);
    await this.getAccountLocators().ifscCode.fill(ifscCode);
    await this.getAccountLocators().micrCode.fill(micrCode);
    await this.getAccountLocators().openingBalance.fill(openingBalance);
    await this.getAccountLocators().paymentType.click();
    await this.getDistributorLocators().dropdownOptions.last().click();
    await this.getAccountLocators().creditPeriod.fill(creditPeriod);
    await this.page.keyboard.press('Tab');
    await expect(this.getAccountLocators().creditPeriod).toHaveValue(creditPeriod);
    await this.getDistributorLocators().saveDistributorButton.click()
    await this.page.waitForLoadState('networkidle');
    await this.purchaseBill.getFooterLocators().editDistributorIcon.click();
    await this.page.getByRole('textbox', { name: 'Distributor Name' }).click();
    await expect(this.page.getByRole('textbox', { name: 'Distributor Name' })).toHaveValue(distributorName);

    await this.getGeneralLocators().address.click();
    await this.page.keyboard.press('Alt+3');
    await expect(this.getAccountLocators().payeeName).toHaveValue(payeeName);
    await expect(this.getAccountLocators().bankName).toHaveValue(bankName);
    await expect(this.getAccountLocators().accountNumber).toHaveValue(accountNumber);
    await expect(this.getAccountLocators().ifscCode).toHaveValue(ifscCode);
    await expect(this.getAccountLocators().micrCode).toHaveValue(micrCode);
    await expect(this.getAccountLocators().openingBalance).toHaveValue(openingBalance);
    await expect(this.getAccountLocators().paymentType).toHaveValue(testUtils.paymentType[0]);
    await expect(this.getAccountLocators().creditPeriod).toHaveValue(creditPeriod);

  }

  async verifyVisitSectionDataIsRetainedOnEditDistributor(
    distributorName: string,
    salesmanName: string,
    visitorContact: string,
  ) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.page.keyboard.press('Tab');
    await this.getGeneralLocators().address.click();
    await this.page.keyboard.press('Alt+4');
    await this.getVisitLocators().salesmanName.fill(salesmanName);
    await this.getVisitLocators().visiterContact.fill(visitorContact);
    await this.getDistributorLocators().saveDistributorButton.click()
    await this.page.waitForLoadState('networkidle');

    await this.purchaseBill.getFooterLocators().editDistributorIcon.click();
    await this.page.getByRole('textbox', { name: 'Distributor Name' }).click();
    await expect(this.page.getByRole('textbox', { name: 'Distributor Name' })).toHaveValue(distributorName);
    await this.getGeneralLocators().address.click();
    await this.page.keyboard.press('Alt+4');
    await expect(this.getVisitLocators().salesmanName).toHaveValue(salesmanName);
    await expect(this.getVisitLocators().visiterContact).toHaveValue(visitorContact);
  }

  async selectAllVisitDaysAndValidate(distributorName: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getVisitLocators().visitsTab.click();
    const visits = this.getVisitLocators();
    const days = [visits.mondayVisit, visits.tuesdayVisit, visits.wednesdayVisit, visits.thursdayVisit, visits.fridayVisit, visits.saturdayVisit, visits.sundayVisit];
    for (const checkbox of days) {
      if (!(await checkbox.isChecked())) {
        await checkbox.check();
        await expect(checkbox).toBeChecked();
      }
    }
    await this.getDistributorLocators().saveDistributorButton.click()
    await this.page.waitForLoadState('networkidle');
    await this.purchaseBill.getFooterLocators().editDistributorIcon.click();
    await this.page.keyboard.press('Alt+4');
    for (const checkbox of days) {
      await expect(checkbox).toBeChecked();
    }
  }

  async verifyAddedAddressIsDisplayedOnNewDistributor(
    distributorName: string,
    address: string,
  ) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getGeneralLocators().address.click();
    await this.getGeneralLocators().address.fill(address);
    await this.getDistributorLocators().saveDistributorButton.click()
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'visible' });
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'hidden' });
    await this.getDistributorLocators().distributor.click();
    await this.page.keyboard.press('Backspace');
    await this.getDistributorLocators().distributor.fill(distributorName);
    await expect(this.getNewDistributorSelector().addressRow.last()).toHaveText(address);
  }

  async verifyDistributorUpdateOnCtrlS(
    distributorName: string,
    address: string,
  ) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getGeneralLocators().address.click();
    await this.getGeneralLocators().address.fill(address);
    await this.getDistributorLocators().saveDistributorButton.click()
    const commonField = new CommonFieldPage(this.page);
    await expect(commonField.getCommonLocators().toastMsg).toHaveText(constantData.DISTRIBUTOR_UPDATED_SUCCESS_MSG);
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'hidden' });
    await this.purchaseBill.getFooterLocators().editDistributorIcon.click();
    await this.page.waitForSelector(generalSelectors.DISTRIBUTOR_NAME, { state: 'visible' });
    await expect(this.getGeneralLocators().distributorName).toHaveValue(distributorName);
    await this.getDistributorLocators().saveDistributorButton.click()
    await expect(commonField.getCommonLocators().toastMsg).toHaveText(constantData.DISTRIBUTOR_UPDATED_SUCCESS_MSG);
  }

  async verifyEditDistributorDrawerClosesOnEscape(
    distributorName: string,
  ) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getDistributorLocators().saveDistributorButton.click()
    const commonField = new CommonFieldPage(this.page);
    await expect(commonField.getCommonLocators().toastMsg).toHaveText(constantData.DISTRIBUTOR_UPDATED_SUCCESS_MSG);
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'hidden' });
    await this.purchaseBill.getFooterLocators().editDistributorIcon.click();
    await this.page.waitForSelector(generalSelectors.DISTRIBUTOR_NAME, { state: 'visible' });
    await expect(this.getGeneralLocators().distributorName).toHaveValue(distributorName);
    await this.page.keyboard.press('Escape');
    await expect(this.getGeneralLocators().distributorName).not.toBeVisible();

  }

  async updateDistributorDetailsAndVerifyData(
    distributorName: string,
    address: string,
  ) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getGeneralLocators().address.click();
    await this.getGeneralLocators().address.fill(address);
    await this.getDistributorLocators().saveDistributorButton.click()
    const commonField = new CommonFieldPage(this.page);
    await expect(commonField.getCommonLocators().toastMsg).toHaveText(constantData.DISTRIBUTOR_UPDATED_SUCCESS_MSG);
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'hidden' });
    await this.purchaseBill.getFooterLocators().editDistributorIcon.click();
    await this.page.waitForSelector(generalSelectors.DISTRIBUTOR_NAME, { state: 'visible' });
    await expect(this.getGeneralLocators().distributorName).toHaveValue(distributorName);
    await this.getDistributorLocators().saveDistributorButton.click()
    await expect(commonField.getCommonLocators().toastMsg).toHaveText(constantData.DISTRIBUTOR_UPDATED_SUCCESS_MSG);

  }

  async verifyDistributorUpdateOnSaveClick(
    distributorName: string,
    address: string,
  ) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getDistributorLocators().saveDistributorButton.click()
    const commonField = new CommonFieldPage(this.page);
    await expect(commonField.getCommonLocators().toastMsg).toHaveText(constantData.DISTRIBUTOR_UPDATED_SUCCESS_MSG);
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'hidden' });
    await this.purchaseBill.getFooterLocators().editDistributorIcon.click();
    await this.page.waitForSelector(generalSelectors.DISTRIBUTOR_NAME, { state: 'visible' });
    await expect(this.getGeneralLocators().distributorName).toHaveValue(distributorName);
    await this.getDistributorLocators().save_distributor_button.click();
    await expect(commonField.getCommonLocators().toastMsg).toHaveText(constantData.DISTRIBUTOR_UPDATED_SUCCESS_MSG);
  }

  async validateGeneralInfoSavedInEditDistributor(
    distributorName: string,
    shortName: string,
    contact: string,
    Address: string,
    salesEmail: string,
    purchaseEmail: string,
  ) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getGeneralLocators().editDistributorAutocomplete.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Tab');
    await this.getGeneralLocators().address.click();
    await expect(this.getGeneralLocators().distributorName).toHaveValue(distributorName);
    await this.getDistributorLocators().saveDistributorButton.click()
    const commonField = new CommonFieldPage(this.page);
    await expect(commonField.getCommonLocators().toastMsg).toHaveText(constantData.DISTRIBUTOR_UPDATED_SUCCESS_MSG);
    await this.page.waitForLoadState('networkidle');
    await this.purchaseBill.getFooterLocators().editDistributorIcon.click();
    await this.page.waitForSelector(generalSelectors.DISTRIBUTOR_NAME, { state: 'visible' });
    await this.page.getByRole('textbox', { name: 'Distributor Name' }).click();
    await expect(this.page.getByRole('textbox', { name: 'Distributor Name' })).toHaveValue(distributorName);
    await this.getGeneralLocators().shortName.fill(shortName);
    await this.getGeneralLocators().contact.fill(contact);
    await this.getGeneralLocators().address.fill(Address);
    await this.getGeneralLocators().salesEmail.fill(salesEmail);
    await this.getGeneralLocators().purchaseEmail.fill(purchaseEmail);
    await this.getGeneralLocators().calculationType.click();
    await this.getDistributorLocators().dropdownOptions.first().click();
    await this.getDistributorLocators().saveDistributorButton.click();

    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'hidden' });

    await this.purchaseBill.getFooterLocators().invoice_no.click();
    await this.purchaseBill.getFooterLocators().editDistributorIcon.click();
    await expect(this.getGeneralLocators().shortName).toHaveValue(shortName);
    await expect(this.getGeneralLocators().contact).toHaveValue(contact);
    await expect(this.getGeneralLocators().address).toHaveValue(Address);
    await expect(this.getGeneralLocators().salesEmail).toHaveValue(salesEmail);
    await expect(this.getGeneralLocators().purchaseEmail).toHaveValue(purchaseEmail);
    await expect(this.getGeneralLocators().calculationType).toHaveValue(testUtils.calculationType[0]);
  }

  async validateLicensesInfoSavedInEditDistributor(
    distributorName: string,
    gstNumber: string,
    dlNumber: string,
    vatNumber: string,
  ) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getGeneralLocators().editDistributorAutocomplete.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Tab');
    await this.getGeneralLocators().address.click();
    await this.page.waitForSelector(generalSelectors.DISTRIBUTOR_NAME, { state: 'visible' });
    await this.getDistributorLocators().saveDistributorButton.click()
    const commonField = new CommonFieldPage(this.page);
    await expect(commonField.getCommonLocators().toastMsg).toHaveText(constantData.DISTRIBUTOR_UPDATED_SUCCESS_MSG);
    await this.page.waitForLoadState('networkidle');
    await this.purchaseBill.getFooterLocators().editDistributorIcon.click();
    await this.page.getByRole('textbox', { name: 'Distributor Name' }).click();
    await expect(this.page.getByRole('textbox', { name: 'Distributor Name' })).toHaveValue(distributorName);
    await this.page.waitForSelector(generalSelectors.DISTRIBUTOR_NAME, { state: 'visible' });
    await this.getGeneralLocators().address.click();
    //await this.page.getByTitle('LICENSES').click();
    await this.page.getByTitle('LICENSES').press('Alt+2');
    await this.getLicensesLocators().gstNumber.fill(gstNumber);
    await this.getLicensesLocators().dlNumber.fill(dlNumber);
    await this.getLicensesLocators().vatNumber.fill(vatNumber);
    await this.getLicensesLocators().gstType.click();
    await this.getDistributorLocators().dropdownOptions.first().click();
    await this.getLicensesLocators().stateCode.click();
    await this.getDistributorLocators().dropdownOptions.first().click();
    await this.getDistributorLocators().saveDistributorButton.click()
    await this.page.waitForLoadState('networkidle');
    await this.purchaseBill.getFooterLocators().invoice_no.click();
    await this.purchaseBill.getFooterLocators().editDistributorIcon.click();
    await this.page.getByRole('textbox', { name: 'Distributor Name' }).click();
    await expect(this.page.getByRole('textbox', { name: 'Distributor Name' })).toHaveValue(distributorName);
    await this.getGeneralLocators().address.click();
    await this.page.getByTitle('LICENSES').press('Alt+2');
    await expect(this.getLicensesLocators().gstNumber).toHaveValue(gstNumber);
    await expect(this.getLicensesLocators().dlNumber).toHaveValue(dlNumber);
    await expect(this.getLicensesLocators().vatNumber).toHaveValue(vatNumber);
    await expect(this.getLicensesLocators().gstType).toHaveValue(testUtils.gstType[0]);
    await expect(this.getLicensesLocators().stateCode).toHaveValue(testUtils.stateCode[0]);
  }

  async validateAccountInfoSavedInEditDistributor(
    distributorName: string,
    payeeName: string,
    bankName: string,
    accountNumber: string,
    ifscCode: string,
    micrCode: string,
    openingBalance: string,
    creditPeriod: string,
  ) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getGeneralLocators().editDistributorAutocomplete.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Tab');
    await this.getGeneralLocators().address.click();
    await this.page.waitForSelector(generalSelectors.DISTRIBUTOR_NAME, { state: 'visible' });
    await this.getDistributorLocators().saveDistributorButton.click()
    const commonField = new CommonFieldPage(this.page);
    await expect(commonField.getCommonLocators().toastMsg).toHaveText(constantData.DISTRIBUTOR_UPDATED_SUCCESS_MSG);
    await this.page.waitForLoadState('networkidle');
    await this.purchaseBill.getFooterLocators().editDistributorIcon.click();
    await this.page.getByRole('textbox', { name: 'Distributor Name' }).click();
    await expect(this.page.getByRole('textbox', { name: 'Distributor Name' })).toHaveValue(distributorName);
    await this.page.waitForSelector(generalSelectors.DISTRIBUTOR_NAME, { state: 'visible' });
    await this.getGeneralLocators().address.click();
    await this.page.keyboard.press('Alt+3');
    await this.getAccountLocators().payeeName.fill(payeeName);
    await expect(this.getAccountLocators().payeeName).toHaveValue(payeeName);
    await this.getAccountLocators().bankName.fill(bankName);
    await this.getAccountLocators().accountNumber.fill(accountNumber);
    await this.getAccountLocators().ifscCode.fill(ifscCode);
    await this.getAccountLocators().micrCode.fill(micrCode);
    await this.getAccountLocators().openingBalance.fill(openingBalance);
    await this.getAccountLocators().paymentType.click();
    await this.getDistributorLocators().dropdownOptions.last().click();
    await this.getAccountLocators().creditPeriod.fill(creditPeriod);
    await expect(this.getAccountLocators().creditPeriod).toHaveValue(creditPeriod);
    await this.getDistributorLocators().saveDistributorButton.click()
    await this.page.waitForLoadState('networkidle');
    await this.purchaseBill.getFooterLocators().invoice_no.click();
    await this.purchaseBill.getFooterLocators().editDistributorIcon.click();
    await this.page.getByRole('textbox', { name: 'Distributor Name' }).click();
    await expect(this.page.getByRole('textbox', { name: 'Distributor Name' })).toHaveValue(distributorName);
    await this.getGeneralLocators().address.click();
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.press('Alt+3');
    await expect(this.getAccountLocators().payeeName).toHaveValue(payeeName);
    await expect(this.getAccountLocators().bankName).toHaveValue(bankName);
    await expect(this.getAccountLocators().accountNumber).toHaveValue(accountNumber);
    await expect(this.getAccountLocators().ifscCode).toHaveValue(ifscCode);
    await expect(this.getAccountLocators().micrCode).toHaveValue(micrCode);
    await expect(this.getAccountLocators().openingBalance).toHaveValue(openingBalance);
    await expect(this.getAccountLocators().paymentType).toHaveValue(testUtils.paymentType[0]);
    await expect(this.getAccountLocators().creditPeriod).toHaveValue(creditPeriod);
  }

  async validateVisitInfoSavedInEditDistributor(
    distributorName: string,
    salesmanName: string,
    visitorContact: string,
  ) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.page.waitForSelector(generalSelectors.DISTRIBUTOR_NAME, { state: 'visible' });
    await this.getDistributorLocators().saveDistributorButton.click()
    const commonField = new CommonFieldPage(this.page);
    await expect(commonField.getCommonLocators().toastMsg).toHaveText(constantData.DISTRIBUTOR_UPDATED_SUCCESS_MSG);
    await this.page.waitForLoadState('networkidle');
    await this.purchaseBill.getFooterLocators().editDistributorIcon.click();
    await this.page.getByRole('textbox', { name: 'Distributor Name' }).click();
    await expect(this.page.getByRole('textbox', { name: 'Distributor Name' })).toHaveValue(distributorName);
    await this.page.waitForSelector(generalSelectors.DISTRIBUTOR_NAME, { state: 'visible' });
    await this.getGeneralLocators().address.click();
    await this.page.keyboard.press('Alt+4');
    await this.getVisitLocators().salesmanName.fill(salesmanName);
    await this.getVisitLocators().visiterContact.fill(visitorContact);
    const visits = this.getVisitLocators();
    const days = [visits.mondayVisit, visits.tuesdayVisit, visits.wednesdayVisit, visits.thursdayVisit, visits.fridayVisit, visits.saturdayVisit, visits.sundayVisit];
    for (const checkbox of days) {
      if (!(await checkbox.isChecked())) {
        await checkbox.check();
        await expect(checkbox).toBeChecked();
      }
    }
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().saveDistributorButton.click()
    await this.page.waitForLoadState('networkidle');
    await this.purchaseBill.getFooterLocators().invoice_no.click();
    await this.purchaseBill.getFooterLocators().editDistributorIcon.click();
    await this.page.getByRole('textbox', { name: 'Distributor Name' }).click();
    await expect(this.page.getByRole('textbox', { name: 'Distributor Name' })).toHaveValue(distributorName);
    await this.getGeneralLocators().address.click();
    await this.page.keyboard.press('Alt+4');
    await expect(this.getVisitLocators().salesmanName).toHaveValue(salesmanName);
    await expect(this.getVisitLocators().visiterContact).toHaveValue(visitorContact);
    for (const checkbox of days) {
      await expect(checkbox).toBeChecked();
    }
  }

  async verifyNewDistributorDrawerClosesOnEscape(
    distributorName: string,
  ) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await expect(this.getDistributorLocators().add_distributor_logo).toBeVisible();
    await this.page.keyboard.press('Escape');
    await expect(this.getDistributorLocators().add_distributor_logo).not.toBeVisible();

  }

  async verifyNewDistributorDrawerClosesOnMultipleEscape(
    distributorName: string,
  ) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await expect(this.getGeneralLocators().distributorName).toBeVisible();
    await this.page.keyboard.press('Escape');
    await expect(this.getGeneralLocators().distributorName).not.toBeVisible();
    await expect(this.getDistributorLocators().add_distributor_logo).toBeVisible();
    await this.page.keyboard.press('Escape');
    await expect(this.getDistributorLocators().add_distributor_logo).not.toBeVisible();
  }

  async verifyDistributorDetailsFieldsForExistingDistributor(distributorName: string, options: string[]) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorDetailsLocators().distributorDetailsHeader.waitFor({ state: 'visible' });
    expect(this.getDistributorDetailsLocators().distributorDetailsHeader).toBeVisible();
    expect(this.getDistributorDetailsLocators().distributorDetailsHeader).toHaveText(constantData.DISTRIBUTOR_DETAILS_HEADER);
    const distributorDetailsLabels = this.getDistributorDetailsLocators().distributorDetailsFields;
    const distributorDetailsLabelsCount = await distributorDetailsLabels.count();
    for (let i = 0; i < distributorDetailsLabelsCount; i++) {
      await expect(this.getDistributorDetailsLocators().distributorDetailsFields.nth(i)).toBeVisible();
      const labelText = await distributorDetailsLabels.nth(i).textContent();
      expect(labelText).toBe(options[i])
    }
  }

  async verifyBillOutstandingFieldsForExistingDistributor(distributorName: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getBillOutstandingLocators().billOutstandingHeader.waitFor({ state: 'visible' });
    await expect(this.getBillOutstandingLocators().billOutstandingHeader).toBeVisible();
    await expect(this.getBillOutstandingLocators().billOutstandingHeader).toHaveText(constantData.BILL_OUTSTANDING_HEADER);
    await expect(this.getBillOutstandingLocators().invoiceColumn).toBeVisible();
    await expect(this.getBillOutstandingLocators().dueDaysColumn).toBeVisible();
    await expect(this.getBillOutstandingLocators().amountColumn.first()).toBeVisible();
    await expect(this.getBillOutstandingLocators().invoiceColumn).toHaveText(testUtils.billOutstandingColumns[0]);
    await expect(this.getBillOutstandingLocators().dueDaysColumn).toHaveText(testUtils.billOutstandingColumns[1]);
    await expect(this.getBillOutstandingLocators().amountColumn.first()).toHaveText(testUtils.billOutstandingColumns[2]);
  }

  async verifyPaymentDetailsFieldsForExistingDistributor(distributorName: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getPaymentDetailsLocators().paymentDetailsHeader.waitFor({ state: 'visible' });
    await expect(this.getPaymentDetailsLocators().paymentDetailsHeader).toBeVisible();
    await expect(this.getPaymentDetailsLocators().paymentDetailsHeader).toHaveText(constantData.PAYMENT_DETAILS_HEADER);
    await expect(this.getPaymentDetailsLocators().typeColumn).toBeVisible();
    await expect(this.getPaymentDetailsLocators().dateColumn).toBeVisible();
    await expect(this.getPaymentDetailsLocators().transactionNoColumn.first()).toBeVisible();
    await expect(this.getBillOutstandingLocators().amountColumn.last()).toBeVisible();
    await expect(this.getPaymentDetailsLocators().typeColumn).toHaveText(testUtils.paymentDetailsColumns[0]);
    await expect(this.getPaymentDetailsLocators().dateColumn).toHaveText(testUtils.paymentDetailsColumns[1]);
    await expect(this.getPaymentDetailsLocators().transactionNoColumn).toHaveText(testUtils.paymentDetailsColumns[2]);
    await expect(this.getBillOutstandingLocators().amountColumn.last()).toHaveText(testUtils.paymentDetailsColumns[3]);
  }

  async verifyCreditNoteFieldsForExistingDistributor(distributorName: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getCreditNoteLocators().creditNoteHeader.waitFor({ state: 'visible' });
    await expect(this.getCreditNoteLocators().creditNoteHeader).toBeVisible();
    await expect(this.getCreditNoteLocators().creditNoteHeader).toHaveText(constantData.CREDIT_NOTE_HEADER);
    await expect(this.getCreditNoteLocators().creditNoteNoColumn).toBeVisible();
    await expect(this.getBillOutstandingLocators().amountColumn.nth(1)).toBeVisible();
    await expect(this.getCreditNoteLocators().creditNoteNoColumn).toHaveText(testUtils.creditNoteColumns[0]);
    await expect(this.getBillOutstandingLocators().amountColumn.nth(1)).toHaveText(testUtils.creditNoteColumns[1]);
  }

  async verifyDrawerClosesOnThirdLetterRemovalFromName(purchaseBill: PurchaseBill) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill('abc');
    const DistributorResponse = await this.page.waitForResponse((response) =>
      response.url().includes(`/service/protected/v0/distributor/search?query=abc`) && response.status() === 200
    );
    const DistributorResponseData = await DistributorResponse.json();
    if (DistributorResponseData.result.count > 0) {
      await purchaseBill.getFooterLocators().bill_details.waitFor({ state: "visible" });
      await this.page.keyboard.press('Backspace');
      await expect(this.getDistributorLocators().add_distributor_logo).not.toBeVisible();
    }
    else if (DistributorResponseData.result.count === 0) {
      await this.getDistributorLocators().addDistributorLogo.waitFor({ state: 'visible' });
      await this.page.keyboard.press('Backspace');
      await expect(this.getDistributorLocators().add_distributor_logo).not.toBeVisible();
    }
  }

  async verifyDefaultValuesOnDistributorDetails(
    distributorName: string,
  ) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getDistributorLocators().saveDistributorButton.click()
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'visible' });
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'hidden' });
    await this.getDistributorLocators().distributor.click();
    await this.page.keyboard.press('Backspace');
    await this.getDistributorLocators().distributor.fill(distributorName);
    const pendingAmount = await this.getDistributorDetailsLocators().distributorDetailsValues.first().textContent();
    let cleanedAmount = pendingAmount!.replace("₹", "");
    expect(cleanedAmount).toBe(DEFAULTVALUE.DEFAULT_VALUE);

    const creditCycleInDays = await this.getDistributorDetailsLocators().distributorDetailsValues.nth(2).textContent();
    expect(creditCycleInDays).toBe('0');

    const averageInvoiceAmount = await this.getDistributorDetailsLocators().distributorDetailsValues.nth(3).textContent();
    let AverageInvoiceAmount = averageInvoiceAmount!.replace("₹", "");
    expect(AverageInvoiceAmount).toBe(DEFAULTVALUE.DEFAULT_VALUE);

    const lastPaymentAmount = await this.getDistributorDetailsLocators().distributorDetailsValues.nth(4).textContent();
    let LastPaymentAmount = lastPaymentAmount!.replace("₹", "");
    expect(LastPaymentAmount).toBe(DEFAULTVALUE.DEFAULT_VALUE);

    const lastInvoiceAmount = await this.getDistributorDetailsLocators().distributorDetailsValues.nth(6).textContent();
    let LastInvoiceAmount = lastInvoiceAmount!.replace("₹", "");
    expect(LastInvoiceAmount).toBe(DEFAULTVALUE.DEFAULT_VALUE);

    const totalCNAmount = await this.getDistributorDetailsLocators().distributorDetailsValues.last().textContent();
    let CNAmount = totalCNAmount!.replace("₹", "");
    expect(CNAmount).toBe(DEFAULTVALUE.DEFAULT_VALUE);
  }

  async addDefaultDistributor(distributorName: string) {
    await this.page.waitForLoadState('networkidle');
    // Step 1: Start listening for either 'detail/get/id' OR 'search?query' API
    const [apiResponse] = await Promise.all([
      this.page.waitForResponse((res) => {
        const url = res.url();
        return (
          (url.includes('/service/protected/v0/distributor/detail/get/id') ||
            url.includes('/service/protected/v0/distributor/search?query=')) &&
          res.status() === 200
        );
      }),
      // Step 2: Trigger by entering distributor name
      (async () => {
        await this.getDistributorLocators().distributor.click();
        await this.getDistributorLocators().distributor.fill(distributorName);
      })(),
    ]);
    const responseData = await apiResponse.json();
    // Step 3: Check response type
    const url = apiResponse.url();
    if (url.includes('/distributor/detail/get/id') && responseData?.result?.distributorId) {
      console.log(`Distributor "${distributorName}" already exists. Skipping add.`);
      return;
    }
    // Step 4: Proceed to add new distributor
    await this.page.keyboard.press('Enter');
    await this.getDistributorLocators().saveDistributorButton.click()
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'visible' });
  }

  async verifyEditIconIsDisplayedAfterDistributorAdd(
    distributorName: string,
  ) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getDistributorLocators().saveDistributorButton.click()
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'visible' });
    await expect(this.purchaseBill.getFooterLocators().editDistributorIcon).toBeVisible();
  }

  async verifyEditDistributorDrawerOpensOnEditIconClick(distributorName: string,
  ) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getDistributorLocators().saveDistributorButton.click()
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'visible' });
    await expect(this.purchaseBill.getFooterLocators().editDistributorIcon).toBeVisible();
    await this.purchaseBill.getFooterLocators().editDistributorIcon.click();
    await expect(this.getDistributorDetailsLocators().distributorDetailsHeader).toBeVisible();
    await this.getGeneralLocators().address.click();
  }

  async verifyPaymentDetailsOnNewDistributorDrawer(distributorName: string,
    paymentType: string,
    paymentDate: string,
    paymentamount: string,) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    const paymentTypeValue = await this.getPaymentDetailsLocators().paymentTypeRows.nth(0).textContent();
    const paymentDateValue = await this.getPaymentDetailsLocators().dateRows.nth(0).textContent();
    await this.getPaymentDetailsLocators().chequeNumberRows.nth(0).textContent();
    const paymentAmountValue = await this.getPaymentDetailsLocators().totalPaidRows.nth(0).textContent();
    expect(paymentTypeValue).toBe(paymentType);
    expect(paymentDateValue).toBe(paymentDate);
    expect(paymentAmountValue).toBe(paymentamount);

  }

  async verifyBillOutstandingOnNewDistributorDrawer(distributorName: string,
    invoiceNo: string, pendingAmount: string,) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    const invoiceNumber = await this.getBillOutstandingLocators().invoiceRows.nth(0).textContent();
    const dueDaysText = await this.getBillOutstandingLocators().dueDaysRows.nth(0).textContent();
    const pendingAmountValue = await this.getBillOutstandingLocators().amountRows.nth(0).textContent();
    expect(invoiceNumber).toBe(invoiceNo);
    expect(dueDaysText).toBe(constantData.DUE_DAYS_TEXT);
    expect(pendingAmountValue).toBe(pendingAmount);

  }

  async verifyLastPaymentDateOnNewDistributorDrawer(distributorName: string,
    paymentDate: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    const lastPaymentDate = await this.getDistributorDetailsLocators().distributorDetailsValues.nth(5).textContent();
    expect(lastPaymentDate).toBe(paymentDate);
  }

  async verifyLastInvoiceAmountOnNewDistributorDrawer(distributorName: string,
    invoiceAmount: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    const lastInvoiceAmount = await this.getDistributorDetailsLocators().distributorDetailsValues.nth(6).textContent();
    expect(lastInvoiceAmount).toBe(invoiceAmount);
  }

  async verifyLastPaymentAmountOnNewDistributorDrawer(distributorName: string,
    invoiceAmount: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    const lastInvoiceAmount = await this.getDistributorDetailsLocators().distributorDetailsValues.nth(4).textContent();
    const cleanedValue = lastInvoiceAmount?.replace(/[₹,]/g, '') || '0.00';
    expect(cleanedValue).toBe(invoiceAmount);
  }

  async setCreditPeriodForNewDistributor(distributorName: string, creditPeriod: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.getDistributorLocators().add_distributor_logo.waitFor({ state: 'visible' });
    await this.page.keyboard.press('Enter');
    await this.getDistributorLocators().general_address.waitFor({ state: 'visible' });
    await this.getDistributorLocators().general_address.click();
    await this.page.keyboard.press('Alt+3');
    await this.getAccountLocators().creditPeriod.waitFor({ state: 'visible' });
    await this.getAccountLocators().creditPeriod.fill(creditPeriod);
    await this.page.keyboard.press('Tab');
    await expect(this.getAccountLocators().creditPeriod).toHaveValue(creditPeriod);
    await this.getDistributorLocators().saveDistributorButton.click()
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'visible' });
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'hidden' });
    await this.getDistributorLocators().distributor.click();
    await this.page.keyboard.press('Backspace');
    await this.purchaseBill.getSearchAndAddMedicineLocator().search_field(1).click();
  }
  async verifyCreditPeriodOnNewDistributorDrawer(distributorName: string,
    creditPeriod: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    const creditPeriodValue = await this.getDistributorDetailsLocators().distributorDetailsValues.nth(2).textContent();
    const integerPart = creditPeriodValue!.split('.')[0];
    expect(integerPart).toBe(creditPeriod);
  }

  async verifyDistributorPendingAndAverageInvoiceDetailsOnDrawer(
    distributorName: string,
    pendingAmount: string,
    averageInvoice: string,
    pendingInvoice: string
  ) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    await this.page.waitForResponse((resp) =>
      resp.url().includes('/service/protected/v0/ims/return/get/distributor/id') && resp.status() === 200
    );
    await this.getDistributorDetailsLocators().distributorDetailsValues.nth(0).waitFor({ state: 'visible' });

    const totalPendingValue = await this.getDistributorDetailsLocators().distributorDetailsValues.nth(0).textContent();
    const totalPendingInvoice = await this.getDistributorDetailsLocators().distributorDetailsValues.nth(1).textContent();
    const averageInvoiceValue = await this.getDistributorDetailsLocators().distributorDetailsValues.nth(3).textContent();

    expect(cleanValue(totalPendingValue!)).toBe(cleanValue(pendingAmount));
    expect(cleanValue(averageInvoiceValue!)).toBe(cleanValue(averageInvoice));
    expect(cleanValue(totalPendingInvoice!)).toBe(cleanValue(pendingInvoice));
  }

  async verifyCheckNumberOnNewDistributorDrawer(distributorName: string,
    paymentType: string,
    paymentDate: string,
    paymentamount: string,
    chequeNumber: string) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    const paymentTypeValue = await this.getPaymentDetailsLocators().paymentTypeRows.nth(0).textContent();
    const paymentDateValue = await this.getPaymentDetailsLocators().dateRows.nth(0).textContent();
    const checkNumber = await this.getPaymentDetailsLocators().chequeNumberRows.nth(0).textContent();
    const paymentAmountValue = await this.getPaymentDetailsLocators().totalPaidRows.nth(0).textContent();
    expect(paymentTypeValue).toBe(paymentType);
    expect(paymentDateValue).toBe(paymentDate);
    expect(paymentAmountValue).toBe(paymentamount);
    expect(checkNumber).toBe(chequeNumber);

  }

  async AddExistingDistributor(
    distributorName: string
  ) {
    //please add distributor without space eg: DistributorOne
    await this.page.waitForLoadState('load');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    const DistributorResponse = await this.page.waitForResponse(
      response =>
        response
          .url()
          .includes(
            `/service/protected/v0/distributor/search?query=${distributorName}`
          ) && response.status() === 200
    )
    const DistributorResponseData = await DistributorResponse.json();
    if (DistributorResponseData.result.count > 0) {
      await this.purchaseBill
        .getFooterLocators()
        .bill_details.waitFor({ state: 'visible' })
      await this.getDistributorLocators().first_added_distributor.click()
      await this.page.keyboard.press('Enter');
    }
  }

  async verifyCreditNoteDetailsOnNewDistributorDrawer(distributorName: string,
    cnNo: string,
    amount: string,) {
    await this.page.waitForLoadState('networkidle');
    await this.getDistributorLocators().distributor.click();
    await this.getDistributorLocators().distributor.fill(distributorName);
    const invoiceValue = await this.getCreditNoteLocators().invoiceRows.nth(1).textContent();
    const pendingAmount = await this.getCreditNoteLocators().amountRows.nth(1).textContent();
    const clean = (val?: string) => {
      if (!val) return '';
      let cleaned = val.replace(/[₹,]/g, '').trim();
      if (cleaned.endsWith('.00')) {
        cleaned = cleaned.slice(0, -3);
      }
      return cleaned;
    };
    expect(invoiceValue).toBe(cnNo);
    expect(clean(pendingAmount!)).toBe(amount.toString());
  }
}
