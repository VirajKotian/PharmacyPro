export const commonLocator = {
  SEARCHED_MEDICINE_LIST: '//*[@id="autocomplete-overlay"]/div/div', //need data-testid for this
  NO_MEDICINE_FOUND_ICON: "no-medicine-found",
  AUTOCOMPLETE_CLOSE_ICON: "autocomplete-close-icon",
  SEARCH_INPUT_DIV: "sales-medicine-grid-search-input",
  TOAST_MESSAGE: "[class*=Toast_toast-title__]",
  TAB_NAME: "[class*=TabHeader_header-label__]", // __ this is required
  DISCARD_BUTTON: "DISCARD",
  MODAL_HEADER: '[class*="CommonModal_common-modal-title"]',
  MODAL_OK_BUTTON: 'modal_ok_button',
  AUTOCOMPLETE_OPEN: 'autocomplete-content',
  SETTINGS_ICON: 'SettingsIcon',
  MODAL_PASSWORD: 'configuration-password-model-textinput',
  SELECT_ALL_TEXT: 'Select All',
  SELECT_ALL_MODAL: '[class*="ColumnFilters_column-filters_"]',
  COLUMN_LIST: '[class*="ColumnFilters_column-filters-list-item__"]',
  DROPDOWN_OPTIONS: '[role="option"]',
  CANCEL_BUTTON: '#modal_cancel_button',
  CONFIGURATION_ICON_BUTTON: 'configuration-icon-button',
  CONFIGURATION_PASSWORD_MODEL_TEXTINPUT: 'configuration-password-model-textinput',
  CONFIGURATION_PASSWORD: 'PharmacyPr0@1',
  SPOTLIGHT_SEARCH_INPUT: 'spotlight-search-input',
  SPOTLIGHT_0_ITEM: 'spotlight-search-result-list-item-0',
  LOADER: '[class*="MuiCircularProgress-svg"]',
};
export const globalShortcutsModalLocator = {
  MODAL: 'global-shortcuts-modal',
  HEADER: 'global-shortcuts-modal-header-container'
}

export const distributorDetailsSelectors = {
  DISTRIBUTOR_DETAILS_HEADER: '//div[text()="Distributor Details"]',
  DISTRIBUTOR_DETAILS_FIELDS: '[class*="DistributorAdditionalDetails_distributor-details-label"]',
  DISTRIBUTOR_DETAILS_VALUES: '[class*="DistributorAdditionalDetails_distributor-details-values"]',
  BILLDETAILS: '//div[@id="bill-outstanding-table"]',
}

export const billOutstandingSelectors = {
  BILL_OUTSTANDING_HEADER: '//div[text()="Bill Outstanding"]',
  INVOICE_COLUMNS: '//div/span[text()="Invoice No"]',
  DUEDAYS_COLUMNS: '//div/span[text()="Due Days"]',
  AMOUNT_COLUMNS: '//div/span[text()="Amount ₹"]',
  INVOICE_ROWS: '[role="gridcell"][col-id="invoice"]',
  DUEDAYS_ROWS: '[role="gridcell"][col-id="dueDays"]',
  PENDING_AMOUNT_ROWS: '[role="gridcell"][col-id="pending"]',
}

export const creditNoteSelectors = {
  BILL_OUTSTANDING_HEADER: '//div[text()="Credit Note"]',
  CREDITNOTE_NUMBER_COLUMNS: '//div/span[text()="CN No"]',
  DUEDAYS_ROWS: '[role="gridcell"][col-id="dueDays"]',
  AMOUNT_ROWS: '[role="gridcell"][col-id="pending"]',
  CREDIT_AMOUNT: '#credit_note_amount',
  INVOICE_COLUMN: '[col-id="invoiceId"]',
  DATE_COLUMN: '[col-id="businessDate"]',
  AMOUNT_COLUMN: '[col-id="amount"]',
  PENDING_AMOUNT_COLUMN: '[col-id="pending"]',
  AMOUNT_CAPTURED_COLUMN: '[col-id="amntCaptured"]',
  RESOLVED_COLUMN: '[col-id="resolved"]',
}

export const paymentDetailsSelectors = {
  BILL_OUTSTANDING_HEADER: '//div[text()="Payment Details"]',
  TYPE_COLUMNS: '//div/span[text()="Type"]',
  DATE_COLUMNS: '//div/span[text()="Date"]',
  TRANSACTION_NO_COLUMNS: '//div/span[text()="Transaction No"]',
  PAYMENTTYPE_ROWS: '[role="gridcell"][col-id="paymentType"]',
  DATE_ROWS: '[role="gridcell"][col-id="date"]',
  CHEQUENUMBER_ROWS: '[role="gridcell"][col-id="chequeNumber"]',
  TOTAL_PAID_ROWS: '[role="gridcell"][col-id="totalPaid"]',
}

export const columnLocators = {
  COLUMN_BUTTON: 'report-grid-column-cta',
  COLUMN_DRAWER: 'report-grid-column-filter-drawer',
  COLUMN_DRAWER_SELECT_ALL_CHECKBOX: 'columns-select-all-checkbox',
};

export const configurationLocators = {
  REPORT_DATA: 'other-config-number-of-days-for-report-data',
}

export const filterLocators = {
  FILTER_BUTTON: 'report-grid-filter-cta',
  FILTER_CONTAINER: 'report-grid-filter-drawer',
};

export const reportGridBody = {
  AG_BODY_VIEWPORT: '.ag-body-viewport',
};
