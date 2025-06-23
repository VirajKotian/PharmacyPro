import { Locator, expect, Page } from "@playwright/test";
import {
  distributorSelectors,
} from "./locator";
import { scrollcolumnsVeritcally, selectRandomOptionFromDropdown } from "../../../utils/user-data";
import { PurchaseBill } from "./purchase-bill-page";

export class PurchaseBillDistributorPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;

  }

  getDistributorLocators = () => {
    return {
      searchHere: this.page.getByRole("textbox", { name: distributorSelectors.SEARCH_HERE, }),
      generalDistributorName: this.page.locator(distributorSelectors.GENERAL_DISTRIBUTOR_NAME),
      generalShortName: this.page.locator(distributorSelectors.GENERAL_SHORT_NAME),
      generalContact: this.page.locator(distributorSelectors.GENERAL_CONTACT),
      generalAddress: this.page.locator(distributorSelectors.GENERAL_ADDRESS),
      generalSendEmail: this.page.locator(distributorSelectors.GENERAL_SEND_EMAIL),
      generalPurchaseEmail: this.page.locator(distributorSelectors.GENERAL_PURCHASE_EMAIL),
      generalCalculationType: this.page.locator(distributorSelectors.GENERAL_CALCULATION_TYPE),
      generalDistributorManufacturer: this.page.locator(distributorSelectors.GENERAL_DISTRIBUTOR_MANUFACTURER),
      distributor: this.page.getByPlaceholder(distributorSelectors.DISTRIBUTOR),
      addDistributorLogo: this.page.locator(distributorSelectors.ADD_DUSTRIBUTOR_LOGO),
      addDistributorText: this.page.locator(distributorSelectors.ADD_DUSTRIBUTOR_LOGO).locator('xpath=parent::div'),
      distributorId: this.page.locator(distributorSelectors.SELECTED_ROW).nth(1).locator(distributorSelectors.DISTRIBUTOR_ID),
      saveDistributorButton: this.page.locator(distributorSelectors.DISTRIBUTOR_SAVE_BUTTON),
      firstAddedDistributor: this.page.locator(distributorSelectors.FIRST_ADDED_DISTRIBUTOR),
      distributorContextMenu: this.page.locator(distributorSelectors.DISTRIBUTOR_CONTEXT_MENU).first(),
      distributorName: this.page.locator(distributorSelectors.DISTRIBUTOR_NAME).nth(2),
      listbox: this.page.locator(distributorSelectors.LISTBOX),
    };
  };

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
    await purchaseBill.getSearchAndAddMedicineLocator().search_field(1).press("ControlOrMeta+Space");
    await this.getDistributorLocators().searchHere.fill("distributors");
    await this.page.getByText("Distributors", { exact: true }).click();
    await scrollcolumnsVeritcally(this.page, 200);
    await this.page.getByRole("gridcell", { name: distributor }).click();
    await this.page.keyboard.press("Delete");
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
    await page.getByText("Distributors", { exact: true }).click();
    await scrollcolumnsVeritcally(page, 200);
    await page.getByRole("gridcell", { name: distributorDetails.distributor as string }).click();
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

}