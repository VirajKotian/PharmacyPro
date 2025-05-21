export const searchAndAddMedicine = {
  FIRST_HIGHLIGHTED_MEDICINE: 'div.ag-row[row-id="0"]',
  FIRST_MEDICINE_DETAIL: "medicine-product-0",
  ADD_NEW_BATCH: "medicine-add-batch-container",
  ADD_BUTTON: "sales-medicine-grid-add-button",
  DELETE_BUTTON: "sales-medicine-grid-delete-button",
  BATCH_SEARCH_TABLE: "sales-batch-search-table",
  RETURN_MODE_TOAST: "sales-medicine-grid-return-toast",
  RETURN_MODE_TOAST_MESSAGE: "sales-medicine-grid-return-toast-title-container",
  RETURN_ARROW_SYMBOL: "sales-medicine-grid-return-icon-1",
  SEARCHED_FIELD_ROW_ID: "sales-medicine-grid-search-field",
  SELECTED_MEDICINE_FIRST_ROW: "sales-medicine-grid-row-2",
  SALES_MEDICINE_AUTOCOMPLETE: "sales-medicine-autocomplete",
};

export const addBatchAutoComplete = {
  ADD_BATCH_AUTOCOMPLETE: "medicine-add-batch-container",
  BATCH_NUMBER: "medicine-add-batch-product-name",
  BATCH_SAVE_BUTTON: "medicine-add-batch-save-button",
};

export const salesBatchSelect = {
  BATCH_SELECT_CONTAINER: "sales-batch-select-container",
  BATCH_SELECT_SEARCH_TABLE: "sales-batch-select-search-table",
};
export const salesGridLocator = {
  SELECTED_ITEMS_CHECKBOX:
    '//*[@id="grid_sales_medicine"]/div/div/div[1]/div[2]/div[3]/div[2]/div/div/div[2]/div[2]/label/span[1]/input',
  SELECTED_ITEMS_QUANTITY:
    "sales-medicine-grid-infobar-checked-details-inner-value-for-selected-items-qty",
  SELECTED_ITEMS_TOTAL:
    "sales-medicine-grid-infobar-checked-details-inner-value-for-checked-items-total",
  SELECTED_MEDICINE_NAME:
    '//*[@id="grid_sales_medicine"]/div/div/div[1]/div[2]/div[3]/div[2]/div/div/div[2]/div[3]',
  SELECTED_MEDICINE_STOCK:
    '//*[@id="grid_sales_medicine"]/div/div/div[1]/div[2]/div[3]/div[2]/div/div/div[2]/div[3]/div/span',
  BATCH_NUMBER: '[data-testid^="sales-medicine-grid-batch-number-"]',
  BATCH_EXPIRY: '[data-testid^="sales-medicine-grid-batch-expiry-"]',
  MEDICINE_STOCK: /sales-medicineAutocomplete-medicine-stock-\d+/,
  MEDICINE_QUANTITY: /sales-medicine-grid-quantity-span-\d+/,
};

export const getMedicineStockSelector = (stockNumber: string): string =>
  `sales-medicineAutocomplete-medicine-stock-${stockNumber}`;

export const salesBillToastLocator = {
  PATIENT_REQUIRED_TOAST: "sales-promise-order-patient-required-toast",
};

export const salesActorLocator = {
  PATIENT_INPUT: "sales-patient-input",
  FULFILLMENT_METHOD_INPUT: "sales-fulfillment-input",
  DELIVERY_AGENT_INPUT: "sales-delivery-agent-input",
  SAVE_BILL_BUTTON: "sales-save-bill-button",
};

export const editPatientLocator = {
  EDIT_PATIENT_NAME_INPUT: "sales-edit-patient-name",
  EDIT_PATIENT_NUMBER_INPUT: "sales-edit-patient-number-input",
  EDIT_PATIENT_ADDRESS_INPUT: "sales-edit-patient-address-input",
  EDIT_PATIENT_SAVE_BUTTON: "sales-edit-patient-save-button",
};

export const patientAutocompleteLocator = {
  PATIENT_AUTOCOMPLETE: "sales-patient-autocomplete",
  PATIENT_AUTOCOMPLETE_OPTION: "sales-patient-autocomplete-option",
};
