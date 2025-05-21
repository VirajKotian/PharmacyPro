import { expect, Locator, Page } from "@playwright/test";
import { commonLocator } from "./locator";
import { MODULE_NAME } from "../../constants/enums";

export class CommonFieldPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  getCommonLocators = () => {
    return {
      searchInputLocator: (textBoxName: string) =>
        this.page.getByRole("textbox", { name: `${textBoxName}` }), // we need data-testid for this
      crossIconLocator: (moduleName: MODULE_NAME) =>
        this.page.getByTitle(moduleName).getByRole("img"), // we need data-testid for this
      medicineNameInModal: (medicineName: string) =>
        this.page.getByRole("gridcell", { name: `${medicineName}` }),
      noMedicineFound: this.page.getByRole("img", {
        name: commonLocator.NO_MEDICINE_FOUND_ICON,
      }),
    };
  };

  async searchMedicine(
    textBoxName: string,
    medicineName: string,
    optionalParams?: {
      lessThan3Char?: boolean;
      invalidMedicineName?: string;
    }
  ) {
    await this.page.getByTestId(commonLocator.SEARCH_INPUT_DIV).click();
    const searchInputLocator =
      this.getCommonLocators().searchInputLocator(textBoxName);
    await expect(searchInputLocator).toBeVisible();
    await expect(searchInputLocator).toHaveAttribute(
      "placeholder",
      textBoxName
    );
    await searchInputLocator.fill(medicineName);
    await expect(
      this.getCommonLocators().medicineNameInModal(medicineName)
    ).toBeVisible();
    if (optionalParams?.lessThan3Char) {
      await expect(
        this.getCommonLocators().medicineNameInModal(medicineName)
      ).not.toBeVisible();
    }
    if (optionalParams?.invalidMedicineName) {
      await expect(this.getCommonLocators().noMedicineFound).toBeVisible();
    }
  }

  async closePurchaseTab(moduleName: MODULE_NAME) {
    await this.getCommonLocators().crossIconLocator(moduleName).click();
    await this.page.getByText("Discard", { exact: true }).click();
    await this.page.keyboard.press("Escape");
  }

  async searchPatient(patientName: string) {
    await this.page.getByTestId(commonLocator.SEARCH_INPUT_DIV).click();
    await this.page
      .getByRole("textbox", { name: "Search Patient" })
      .fill(patientName);
    await this.page.getByRole("gridcell", { name: patientName }).click();
  }
}
