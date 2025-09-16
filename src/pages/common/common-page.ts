import { Download, expect, Locator, Page } from '@playwright/test'
import { commonLocator, globalShortcutsModalLocator } from './locator'
import { MODULE_NAME } from '../../constants/enums'
import path from 'path'
import { existsSync } from 'fs'

export class CommonFieldPage {
  readonly page: Page

  constructor(page: Page) {
    this.page = page
  }

  getCommonLocators = () => {
    return {
      searchInputLocator: (textBoxName: string) =>
        this.page.getByRole('textbox', { name: `${textBoxName}` }), // we need data-testid for this
      crossIconLocator: (moduleName: MODULE_NAME) =>
        this.page.getByTitle(moduleName).getByRole('img'), // we need data-testid for this
      medicineNameInModal: (medicineName: string) =>
        this.page.getByRole('gridcell', { name: `${medicineName}` }),
      noMedicineFound: this.page.getByRole('img', {
        name: commonLocator.NO_MEDICINE_FOUND_ICON
      }),
      discardButton: this.page.getByText(commonLocator.DISCARD_BUTTON),
      toastMsg: this.page.locator(commonLocator.TOAST_MESSAGE),
      searchField: this.page.getByTestId(commonLocator.SEARCH_INPUT_DIV),
      tabName: this.page.locator(commonLocator.TAB_NAME),
      modal_header: this.page.locator(commonLocator.MODAL_HEADER),
      modalOKButton: this.page.getByTestId(commonLocator.MODAL_OK_BUTTON),
      settingsIcon: this.page.getByTestId(commonLocator.SETTINGS_ICON),
      modalPassword: this.page.getByTestId(commonLocator.MODAL_PASSWORD),
      selectAllText: this.page.getByText(commonLocator.SELECT_ALL_TEXT),
      selectAllModal: this.page.locator(commonLocator.SELECT_ALL_MODAL),
      columnList: this.page.locator(commonLocator.COLUMN_LIST),
      autocompleteOpen: this.page.getByTestId(commonLocator.AUTOCOMPLETE_OPEN),
      dropdownOptions: this.page.locator(commonLocator.DROPDOWN_OPTIONS),
      cancelButton: this.page.locator(commonLocator.CANCEL_BUTTON),
      autocompleteCloseIcon: this.page.getByTestId(commonLocator.AUTOCOMPLETE_CLOSE_ICON),
      autocomplete_open: this.page.locator(commonLocator.AUTOCOMPLETE_OPEN),
      spotlightSearchInput: this.page.getByTestId(commonLocator.SPOTLIGHT_SEARCH_INPUT),
      spotlight0Item: this.page.getByTestId(commonLocator.SPOTLIGHT_0_ITEM),
      loader: this.page.locator(commonLocator.LOADER).first(),

    }
  }

  async searchMedicine(
    textBoxName: string,
    medicineName: string,
    optionalParams?: {
      lessThan3Char?: boolean
      invalidMedicineName?: string
    }
  ) {
    await this.page.getByTestId(commonLocator.SEARCH_INPUT_DIV).click()
    const searchInputLocator =
      this.getCommonLocators().searchInputLocator(textBoxName)
    await expect(searchInputLocator).toBeVisible()
    await expect(searchInputLocator).toHaveAttribute('placeholder', textBoxName)
    await searchInputLocator.fill(medicineName)
    await expect(
      this.getCommonLocators().medicineNameInModal(medicineName)
    ).toBeVisible()
    if (optionalParams?.lessThan3Char) {
      await expect(
        this.getCommonLocators().medicineNameInModal(medicineName)
      ).not.toBeVisible()
    }
    if (optionalParams?.invalidMedicineName) {
      await expect(this.getCommonLocators().noMedicineFound).toBeVisible()
    }
  }

  async closeByTabName(moduleName: MODULE_NAME) {
    await this.getCommonLocators().crossIconLocator(moduleName).click()
    await this.page.getByText('Discard', { exact: true }).click()
    await this.page.keyboard.press('Escape')
  }

  async searchPatient(personName: string) {
    await this.page.getByTestId(commonLocator.SEARCH_INPUT_DIV).click();
    await this.page
      .getByRole("textbox", { name: "Search Patient" })
      .fill(personName);
    await this.page.getByRole("gridcell", { name: personName }).click();
  }

  async openGlobalKeyboardShortcuts() {
    await this.page.keyboard.press("Control+l");
    const shortcutModal = this.page.getByTestId(
      globalShortcutsModalLocator.MODAL
    );
    await expect(shortcutModal).toBeVisible();
    const header = this.page.getByTestId(globalShortcutsModalLocator.HEADER);
    await expect(header).toContainText("Keyboard Shortcuts");
    await this.page.keyboard.press("Escape");
  }
  async openConfigurationTab(tabNumber: number) {
    await this.getCommonLocators().settingsIcon.click()
    await this.getCommonLocators().modalPassword.fill('PharmacyPr0@1')
    await this.page.keyboard.press('Enter')
    await this.page.keyboard.press(`Alt+${tabNumber}`)
  }

  async closeTab(tab: number) {
    await this.page.locator('//img[@alt="close"]').nth(tab).click()
    await this.page.getByText('Discard', { exact: true }).click()
  }

  async searchModule(moduleName: string) {
    await this.page.locator('body').press('ControlOrMeta+ ');
    await this.getCommonLocators().spotlightSearchInput.click();
    await this.getCommonLocators().spotlightSearchInput.locator('input').fill(moduleName);
    await expect(this.getCommonLocators().spotlight0Item).toBeVisible();
    await this.page.waitForLoadState('load')
    await this.page.keyboard.press('Enter')
  }

  async getUniqueFileName(dir: string, fileName: string): Promise<string> {
    const ext = path.extname(fileName);
    const base = path.basename(fileName, ext);
    let uniqueName = fileName;
    let counter = 1;
    while (existsSync(path.join(dir, uniqueName))) {
      uniqueName = `${base}(${counter})${ext}`;
      counter++;
    }
    return uniqueName;
  }

  async quickExport(download: Download) {
    const downloadsDir = './downloads';
    const fileName = download.suggestedFilename();
    const uniqueFileName =  await this.getUniqueFileName(downloadsDir, fileName);
    await download.saveAs(path.join(downloadsDir, uniqueFileName));
  }
}
