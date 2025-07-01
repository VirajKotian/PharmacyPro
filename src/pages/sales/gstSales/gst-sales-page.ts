import { Page } from "@playwright/test"
import { CommonFieldPage } from "../../common/common-page"
import { columnLocators } from "./locators"

export class GstSalesPage {
    readonly page: Page
    readonly commonFieldPage: CommonFieldPage
  
    constructor(page: Page) {
      this.page = page
      this.commonFieldPage = new CommonFieldPage(page)
    }

    getColumnLocators = () => {
        return {
            columnDropdownButton: this.page.getByTestId(columnLocators.COLUMN_DROPDOWN_BUTTON),
            columnDropdownModal: this.page.getByTestId(columnLocators.COLUMN_DROPDOWN_MODAL),
            columnSelectAllCheckbox: this.page.getByTestId(columnLocators.COLUMN_SELECT_ALL_CHECKBOX)
        }
    }
}