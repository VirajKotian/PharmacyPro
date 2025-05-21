import { expect, Page } from "@playwright/test";
import { commonLocator } from "../../common/locator";
import {
  addBatchAutoComplete,
  salesGridLocator,
  searchAndAddMedicine,
  salesBatchSelect,
  getMedicineStockSelector,
  salesActorLocator,
  editPatientLocator,
  patientAutocompleteLocator,
} from "./locator";
import {
  errorMessageList,
  searchConstants,
} from "../../../constants/test-constant";
import { CommonFieldPage } from "../../common/common-page";
import { fakerUtils } from "../../../utils/faker";
export class SalesBillPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  getCommonLocator = () => {
    return {
      toastOverlay: this.page.locator("#toast-overlay"),
      batchSearchField: this.page.getByPlaceholder("Search Batch here..."),
      homeDeliveryOption: this.page.getByRole("option", {
        name: "Home Delivery",
      }),
      autocompleteCloseIcon: this.page.getByTestId(
        commonLocator.AUTOCOMPLETE_CLOSE_ICON
      ),
    };
  };

  getSearchAndAddMedicineLocator = () => {
    return {
      source_product_search: this.page.getByPlaceholder(
        searchConstants().SALES_BILL_SEARCH_FIELD
      ),
      medicine_details: this.page.getByTestId(
        searchAndAddMedicine.FIRST_MEDICINE_DETAIL
      ),
      first_highlighted_medicine: this.page
        .locator(searchAndAddMedicine.FIRST_HIGHLIGHTED_MEDICINE)
        .first(),
      add_new_batch: this.page.getByTestId(searchAndAddMedicine.ADD_NEW_BATCH),
      add_button: this.page.getByTestId(searchAndAddMedicine.ADD_BUTTON),
      batch_search_table: this.page.getByTestId(
        searchAndAddMedicine.BATCH_SEARCH_TABLE
      ),
      return_mode_toast: this.page.getByTestId(
        searchAndAddMedicine.RETURN_MODE_TOAST
      ),
      return_mode_toast_message: this.page.getByTestId(
        searchAndAddMedicine.RETURN_MODE_TOAST_MESSAGE
      ),
      selected_items_checkbox: this.page.locator(
        salesGridLocator.SELECTED_ITEMS_CHECKBOX
      ),
      searched_field_row_id: this.page.getByTestId(
        searchAndAddMedicine.SEARCHED_FIELD_ROW_ID
      ),
      selected_medicine_first_row: this.page.getByTestId(
        searchAndAddMedicine.SELECTED_MEDICINE_FIRST_ROW
      ),
      return_arrow_symbol: this.page.getByTestId(
        searchAndAddMedicine.RETURN_ARROW_SYMBOL
      ),
      sales_medicine_autocomplete: this.page.getByTestId(
        searchAndAddMedicine.SALES_MEDICINE_AUTOCOMPLETE
      ),
    };
  };

  getSalesMedicineGridLocator = () => {
    return {
      editable_medicine_name_field: this.page.getByPlaceholder(
        "Search products you want to"
      ),
    };
  };

  getSalesBatchSelectLocator = () => {
    return {
      batch_select_container: this.page.getByTestId(
        salesBatchSelect.BATCH_SELECT_CONTAINER
      ),
      batch_select_search_table: this.page.getByTestId(
        salesBatchSelect.BATCH_SELECT_SEARCH_TABLE
      ),
      batch_select_search_table_grid: this.page
        .getByTestId(salesBatchSelect.BATCH_SELECT_SEARCH_TABLE)
        .getByRole("grid"),
    };
  };

  getAddBatchAutoCompleteLocator = () => {
    return {
      add_batch_autocomplete: this.page.getByTestId(
        addBatchAutoComplete.ADD_BATCH_AUTOCOMPLETE
      ),
    };
  };

  getSalesActorLocator = () => {
    return {
      fulfillment_method_input: this.page.getByTestId(
        salesActorLocator.FULFILLMENT_METHOD_INPUT
      ),
      delivery_agent_input: this.page.getByTestId(
        salesActorLocator.DELIVERY_AGENT_INPUT
      ),
      patient_input: this.page.getByTestId(salesActorLocator.PATIENT_INPUT),
      save_bill_button: this.page.getByTestId(
        salesActorLocator.SAVE_BILL_BUTTON
      ),
    };
  };

  getPatientEditLocator = () => {
    return {
      edit_patient_name_input: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_NAME_INPUT
      ),
      edit_patient_number_input: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_NUMBER_INPUT
      ),
      edit_patient_save_button: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_SAVE_BUTTON
      ),
    };
  };

  getPatientAutocompleteLocator = (patientName?: string) => {
    return {
      patient_autocomplete: this.page.getByTestId(
        patientAutocompleteLocator.PATIENT_AUTOCOMPLETE
      ),
      patient_search_table_add_option: this.page.getByRole("gridcell", {
        name: `+Add ${patientName}`,
      }),
    };
  };

  async verifyAddNewBatchOption(medicineName: string) {
    await this.getSearchAndAddMedicineLocator().sales_medicine_autocomplete.waitFor();
    await expect(
      this.getSearchAndAddMedicineLocator().medicine_details
    ).toHaveText(medicineName);
    await this.getSearchAndAddMedicineLocator().medicine_details.click();
    await expect(
      this.getSearchAndAddMedicineLocator().first_highlighted_medicine
    ).toHaveCSS("background-color", "rgb(253, 206, 87)");
    await this.page.keyboard.press("ControlOrMeta+b");
    await expect(
      this.getSearchAndAddMedicineLocator().add_new_batch
    ).toBeVisible();
  }

  async verifyAddButton() {
    await this.getSearchAndAddMedicineLocator().add_button.click();
    await expect(
      this.getSearchAndAddMedicineLocator().source_product_search
    ).toBeFocused();
  }

  async batchSearchField(
    batch_name: string,
    expiry_date: string,
    margin_percentage: string,
    stock: string,
    loose: string,
    rack: string,
    mrp: string,
    landing_price: string
  ) {
    await this.getSearchAndAddMedicineLocator().medicine_details.click();
    await this.page.keyboard.press("ArrowRight");
    const fieldsToCheck = [
      batch_name,
      expiry_date,
      margin_percentage,
      stock,
      loose,
      rack,
      mrp,
      landing_price,
    ];
    for (const field of fieldsToCheck) {
      await expect(
        this.getSearchAndAddMedicineLocator().batch_search_table.getByText(
          field
        )
      ).toBeVisible();
    }
    await this.page.keyboard.press("Escape");
    await this.page.keyboard.press("Escape");
  }

  async verifyReturnModeOn() {
    await this.getSearchAndAddMedicineLocator().source_product_search.click();
    await expect(
      this.getSearchAndAddMedicineLocator().source_product_search
    ).toBeFocused();
    await this.page.keyboard.press("ControlOrMeta+r");
    await expect(
      this.getSearchAndAddMedicineLocator().return_mode_toast
    ).toBeVisible();
    await expect(
      this.getSearchAndAddMedicineLocator().return_mode_toast_message
    ).toHaveText(errorMessageList().getReturnModeErrorMessage);
  }

  async verifyAddBatchAutoCompleteMedicineAutoPopulated(medicineName?: string) {
    const batchInput = this.page.getByTestId(addBatchAutoComplete.BATCH_NUMBER);
    await this.page.waitForLoadState("networkidle");
    await this.page.keyboard.press("Control+b");
    await expect(
      this.getAddBatchAutoCompleteLocator().add_batch_autocomplete
    ).toBeVisible();
    if (medicineName) {
      await expect(batchInput).toHaveValue(medicineName);
    } else {
      await expect(batchInput).toHaveValue("");
    }
  }

  async verifyToastMessage(message: string) {
    await expect(this.getCommonLocator().toastOverlay).toContainText(message);
  }

  private async verifyFieldValidation(
    fieldId: string,
    expectedMessage: string | null,
    needsDivLocator = false
  ) {
    const field = this.page.getByTestId(fieldId);
    const targetElement = needsDivLocator ? field.locator("div") : field;
    await targetElement.click();
    await targetElement.press("Tab");
    if (expectedMessage) {
      await this.verifyToastMessage(expectedMessage);
    }
  }

  async verifyAddBatchAutoCompleteErrorToastMessage() {
    await this.page.waitForLoadState("networkidle");
    await this.page.keyboard.press("Control+b");
    const fieldValidations = [
      {
        id: "medicine-add-batch-product-name",
        message: "Please enter product name",
        needsDiv: false,
      },
      {
        id: "medicine-add-batch-number",
        message: "Please enter batch number",
        needsDiv: true,
      },
      {
        id: "medicine-add-batch-quantity",
        message: "Please enter batch quantity",
        needsDiv: true,
      },
      {
        id: "medicine-add-batch-loose",
        message: null,
        needsDiv: true,
      },
      {
        id: "medicine-add-batch-mrp",
        message: "Please enter mrp",
        needsDiv: true,
      },
      {
        id: "medicine-add-batch-cost-price",
        message: "Please enter cost price",
        needsDiv: true,
      },
      {
        id: "medicine-add-batch-expiry",
        message: "Please enter batch expiry",
        needsDiv: true,
      },
      {
        id: "medicine-add-batch-gst",
        message: "Please enter gst",
        needsDiv: false,
      },
    ];

    for (const validation of fieldValidations) {
      await this.verifyFieldValidation(
        validation.id,
        validation.message,
        validation.needsDiv
      );
    }
    await this.page.keyboard.press("Escape");
  }

  async verifyBatchSelectModalAppearsOnEnter(medicineName: string) {
    await this.page.getByText(medicineName).click();
    await this.getSalesMedicineGridLocator().editable_medicine_name_field.press(
      "Enter"
    );
    await this.page.waitForLoadState("networkidle");
    await expect(
      this.getSalesBatchSelectLocator().batch_select_container
    ).toBeVisible();
  }

  async verifyBatchSelectModalCloseOnCrossIconClick(medicineName: string) {
    await this.verifyBatchSelectModalAppearsOnEnter(medicineName);
    await this.getCommonLocator().autocompleteCloseIcon.click();
    await expect(
      this.getSalesBatchSelectLocator().batch_select_container
    ).toBeHidden();
  }

  async verifyBatchDetailsByBatchNumber(batchNumber: string) {
    await this.page.waitForLoadState("networkidle");
    await this.getCommonLocator().batchSearchField.click();
    await this.getCommonLocator().batchSearchField.fill(batchNumber);
    await expect(
      this.getSalesBatchSelectLocator().batch_select_search_table_grid
    ).toContainText(batchNumber);
    await this.getCommonLocator().autocompleteCloseIcon.click();
  }

  async verify_selected_items_checkbox() {
    await this.getSearchAndAddMedicineLocator().selected_items_checkbox.check();
    await this.page.locator(salesGridLocator.SELECTED_ITEMS_CHECKBOX).check();
    await expect(
      this.page.getByTestId(salesGridLocator.SELECTED_ITEMS_QUANTITY)
    ).toBeVisible();
    await expect(
      this.page.getByTestId(salesGridLocator.SELECTED_ITEMS_TOTAL)
    ).toBeVisible();
  }

  async verifyColurAndReturnArrowSymbol() {
    await expect(
      this.getSearchAndAddMedicineLocator().selected_medicine_first_row
    ).toHaveCSS("background-color", "rgb(67, 77, 249)");
    await this.page.keyboard.press("ArrowUp");
    await this.page.waitForLoadState("domcontentloaded");
    const row =
      this.getSearchAndAddMedicineLocator().selected_medicine_first_row;
    const bgColor = await row.evaluate(
      (el) => getComputedStyle(el).backgroundColor
    );

    expect([
      "rgb(67, 77, 249)",
      "rgb(227, 129, 58)",
      "rgb(228, 131, 59)",
      "rgb(227, 130, 58)",
    ]).toContain(bgColor);
    await expect(
      this.getSearchAndAddMedicineLocator().return_arrow_symbol
    ).toBeVisible();
  }

  async addMedicineReturnMode() {
    const autoComplete =
      this.getSearchAndAddMedicineLocator().sales_medicine_autocomplete;
    await autoComplete.waitFor({ state: "visible" });
    await this.getSearchAndAddMedicineLocator().medicine_details.click();
    await this.page.keyboard.press("Enter");
    await this.getSearchAndAddMedicineLocator().selected_medicine_first_row.click();
    await expect(
      this.getSearchAndAddMedicineLocator().selected_medicine_first_row
    ).toHaveCSS("background-color", "rgb(253, 206, 87)");
    await this.page.keyboard.press("Control+r");
    await expect(
      this.page.getByTestId("sales-medicine-grid-row-3")
    ).toBeVisible();
  }
  async testDeleteToast(expectedMessage: string) {
    await this.page.waitForLoadState("domcontentloaded");
    await this.page.getByTestId(searchAndAddMedicine.DELETE_BUTTON).click();
    await expect(this.page.locator("#toast-overlay")).toContainText(
      expectedMessage
    );
  }

  async testDeleteLabel() {
    await this.getSearchAndAddMedicineLocator().medicine_details.click();
    await this.page.keyboard.press("Enter");
    await expect(this.page.getByLabel("", { exact: true })).toBeVisible();
    await this.page.getByLabel("", { exact: true }).check();
    await expect(
      this.page.getByRole("button", { name: "Del Delete Selected" })
    ).toBeVisible();
  }

  async testSpecificProductDelete() {
    await this.getSearchAndAddMedicineLocator().medicine_details.click();
    await this.page.keyboard.press("Enter");
    await expect(this.page.getByLabel("", { exact: true })).toBeVisible();
    await this.page.getByLabel("", { exact: true }).check();
    await this.page.getByTestId(searchAndAddMedicine.DELETE_BUTTON).click();
    await expect(
      this.getSearchAndAddMedicineLocator().source_product_search
    ).toBeFocused();
  }

  async testDeleteProductButton() {
    await this.getSearchAndAddMedicineLocator().medicine_details.click();
    await this.page.keyboard.press("Enter");
    await expect(
      this.getSearchAndAddMedicineLocator().first_highlighted_medicine
    ).toHaveCSS("background-color", "rgb(253, 206, 87)");
    await this.page.getByTestId(searchAndAddMedicine.DELETE_BUTTON).click();
    await expect(
      this.getSearchAndAddMedicineLocator().source_product_search
    ).toBeFocused();
  }

  async testDeleteProductKeyboard() {
    await this.getSearchAndAddMedicineLocator().medicine_details.click();
    await this.page.keyboard.press("Enter");
    await expect(
      this.getSearchAndAddMedicineLocator().first_highlighted_medicine
    ).toHaveCSS("background-color", "rgb(253, 206, 87)");
    await this.page
      .getByRole("gridcell", { name: "searchSearch products you" })
      .locator("div")
      .first()
      .click();
    await this.page.keyboard.press("ArrowDown");
    await this.page.keyboard.press("Delete");
    await expect(
      this.getSearchAndAddMedicineLocator().source_product_search
    ).toBeFocused();
  }

  async testBillSummaryVisible() {
    await this.page
      .getByTestId("sales-medicine-grid-show-details-button")
      .click();
    await this.page
      .getByTestId("sales-medicine-grid-show-details-button")
      .click();
    await this.page.waitForTimeout(1000);
    await expect(
      this.page.getByTestId("sales-medicine-grid-sales-bill")
    ).toBeVisible();
  }

  async verifyBatchDetailsOnMedicineGrid() {
    // ----- Batch Number -----
    const batchLocator = this.page.locator(salesGridLocator.BATCH_NUMBER);
    await batchLocator.first().waitFor({ state: "attached" });
    await expect(batchLocator).toHaveCount(1);
    const batchValue = (await batchLocator.first().textContent())!.trim();
    expect(batchValue).toMatch(/^[A-Z0-9]+$/);

    // ----- Expiry Date -----
    const expiryLocator = this.page.locator(salesGridLocator.BATCH_EXPIRY);
    await expiryLocator.first().waitFor({ state: "attached" });
    await expect(expiryLocator).toHaveCount(1);
    const expiryValue = (await expiryLocator.first().textContent())!.trim();
    expect(expiryValue).toMatch(/^(0[1-9]|1[0-2])\/\d{2}$/);
  }

  async verifyStockCountDecrement() {
    const stockElement = await this.page
      .getByTestId(salesGridLocator.MEDICINE_STOCK)
      .first();
    const stockId = await stockElement.getAttribute("data-testid");
    const stockNumber = stockId?.match(/\d+/)?.[0] || "0";

    const initialStockText = await stockElement.textContent();
    const initialStock = parseInt(initialStockText || "0", 10);

    await this.page.getByTestId(getMedicineStockSelector(stockNumber)).click();
    await this.page.keyboard.press("Enter");

    const quantityElement = await this.page
      .getByTestId(salesGridLocator.MEDICINE_QUANTITY)
      .first();
    const quantityId = await quantityElement.getAttribute("data-testid");
    const quantityNumber = quantityId?.match(/\d+/)?.[0] || "0";

    const quantityText = await quantityElement.textContent();
    const quantity = parseInt(quantityText || "0", 10);

    expect(initialStock - quantity).toBe(1);
  }

  async verifyDeliveryAgentField() {
    await this.getSalesActorLocator().fulfillment_method_input.click();
    await this.getCommonLocator().homeDeliveryOption.click();
    await expect(
      this.getSalesActorLocator().delivery_agent_input
    ).toBeVisible();
  }

  async verifyPatientNameAutoPopulated() {
    const patientName = fakerUtils().patientName;
    await this.getSalesActorLocator().patient_input.click();
    await this.getSalesActorLocator().patient_input.fill(patientName);
    await this.getPatientAutocompleteLocator(
      patientName
    ).patient_search_table_add_option.press("Enter");
    await expect(
      this.getPatientEditLocator().edit_patient_name_input
    ).toBeVisible();
    await expect(
      this.getPatientEditLocator().edit_patient_name_input
    ).toHaveValue(patientName);
  }

  async verifyToastMessageWithoutPatientAndHomeDelivery() {
    await this.page.waitForLoadState("networkidle");
    await this.verifyDeliveryAgentField();
    await this.getSalesActorLocator().save_bill_button.click();
    await this.verifyToastMessage(
      errorMessageList().getPatientRequiredErrorMessage
    );
  }

  async verifyToastMessageWithPatientWhoseContactNumberIsNotPresentAndHomeDelivery() {
    await this.page.waitForLoadState("networkidle");
    await this.verifyDeliveryAgentField();
    await this.verifyPatientNameAutoPopulated();
    await this.getPatientEditLocator().edit_patient_save_button.click();
    await this.page.waitForLoadState("networkidle");
    await this.getSalesActorLocator().save_bill_button.click();
    await expect(
      this.page.getByText("Please enter patient phone number.")
    ).toBeVisible();
  }

  async verifyToastMessageWithPatientWhoseAddressIsNotPresentAndHomeDelivery() {
    await this.page.waitForLoadState("networkidle");
    await this.verifyDeliveryAgentField();
    await this.verifyPatientNameAutoPopulated();
    await this.getPatientEditLocator().edit_patient_number_input.click();
    await this.getPatientEditLocator().edit_patient_number_input.fill(
      fakerUtils().patientContact
    );
    await this.getPatientEditLocator().edit_patient_save_button.click();
    await this.page.waitForLoadState("networkidle");
    await this.getSalesActorLocator().save_bill_button.click();
    await this.verifyToastMessage(
      errorMessageList().getPatientAddressRequiredErrorMessage
    );
  }

  async verifyPatientAutocompleteOpens(patientName?: string) {
    if (!patientName) {
      patientName = fakerUtils().threeLetterName;
    }
    await this.getSalesActorLocator().patient_input.click();
    await this.getSalesActorLocator().patient_input.fill(patientName);
    await expect(
      this.getPatientAutocompleteLocator().patient_autocomplete
    ).toBeVisible();
  }

  async verifyAddPatientOptionAvailableOnPatientSearchTable() {
    const patientName = fakerUtils().patientName;
    await this.verifyPatientAutocompleteOpens(patientName);
    await expect(
      this.getPatientAutocompleteLocator(patientName)
        .patient_search_table_add_option
    ).toBeVisible();
  }
}
