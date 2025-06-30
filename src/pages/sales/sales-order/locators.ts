export const columnSelectors = {
  COLUMN_HEADER: ".ag-header-cell-label",
  HIGHLIGHTED_ROW: (i) => `[row-id="${i}"][aria-selected="true"]`,
  ROW_LIMIT: (i) => `[row-id="${i}"]`,
  INVOICE_DATE: '[col-id="business_date"]',
  INVOICE_NO: '[col-id="invoice"]',
  EXTRA_DISCOUNT: '[col-id="extra_discount"]',
  ORDER_STATUS: '[col-id="order_status"]',
  PATIENT_NAME: '[col-id="patient_name"]',
  DOCTOR_NAME: '[col-id="doctor_name"]',
  TERMINAL: '[col-id="terminal"]',
  PAYMENT_MEDIUM: '[col-id="payment_medium"]',
  SALES_AMOUNT: '[col-id="sales_amt"]',
  DISCOUNT_RS: '[col-id="discount"]',
  SALES_AMOUNT_VALUE: 'sales-order-report-sales-amount-value',
  ITEM_DISCOUNT_VALUE: 'sales-order-report-item-discount-value',
  EXTRA_DISCOUNT_VALUE: 'sales-order-report-extra-discount-value',
  ROUND_OFF_VALUE: 'sales-order-report-round-off-value',
  TOTAL_TAX_VALUE: 'sales-order-report-total-tax-value',
  TOTAL_RETURN_VALUE: 'sales-order-report-total-return-value',
  TOTAL_AMOUNT_VALUE: 'sales-order-report-total-amount-value',
  NET_PROFIT_VALUE: 'sales-order-report-net-profit-value',
  COLUMN_CHECKBOX: '[col-id="checkbox"]',
  ORDER_ID: '[col-id="order_id"]',
  TOTAL_AMOUNT: '[col-id="total_amt"]',
  REMARKS_FIELD: '[col-id="order_remarks"]',
  REMARKS_CHECKBOX: 'Remarks',
  CREATED_TIME: '[col-id="created_time"]'
}

export const salesInfoPaymentSelectors = {
  PAYMENT_MODE: '[col-id="payment_mode"]',
  PAYMENT_REF_ID: '[col-id="payment_ref_id"]',
  PAYMENT_DATE: '[col-id="payment_date"]',
  PAYMENT_ID: '[col-id="payment_id"]',
  PAYMENT_AMOUNT: '[col-id="payment_mode_amount"]',
  MACHINE_TYPE: '[col-id="txn_machine_type"]',
  PAYEE_NAME: '[col-id="payee_name"]'
}

export const salesInfoSelectors = {
  SALES_DETAIL: 'autocomplete-content',
  PAYMENT_DETAILS: 'Payment Details',
  CLOSE_ICON: 'autocomplete-close-icon',
  VIEW_PAYMENT_MODES: 'View Payment Modes Alt Q',
  EDIT_HISTORY: 'View Edit History Alt E',
  EDIT_HISTORY_DETAILS: 'Edit History',
  COMMENTS: '[col-id="comments"]',
  MEDICINE_NAME: '[col-id="medicine_name_detailed"]',
  BATCH_NUMBER: '[col-id="batch_number"]',
  QUANTITY: '[col-id="quantity"]',
  LOOSE: '[col-id="loose"]',
  MRP: '[col-id="mrp"]',
  SELLING_PRICE: '[col-id="per_sku"]',
  EXTRA_DISCOUNT: (value) => `[aria-label="₹${value}.00"]`,
  DISCOUNT_PERCENT: '[col-id="disc_per"]',
  NET_GST_VALUE: '[col-id="net_gst_value"]',
  NET_AMOUNT: '[col-id="net_amount"]',
  CREATED_BY: '[col-id="createdBy"]',
  CREATED_TIME: '[col-id="createdTime"]',
  TERMINAL_DETAILS: '[col-id="terminal"]',
  GCESS_VALUE: '[col-id="gccess_value"]'
}

export const footerSelectors = {
  INFO_BUTTON: 'sales-order-report-info',
  EDIT_BUTTON: 'sales-order-report-edit',
  REFRESH_BUTTON: 'sales-order-report-refresh',
  FILTER_BUTTON: 'Alt F Filter',
  EXPORT_AS_BUTTON: 'sales-order-report-export',
  DELETE_BUTTON: 'sales-order-report-delete',
  PRINT_BUTTON: 'sales-order-report-print',
  SALES_AMOUNT_VALUE: 'sales-order-report-sales-amount-value',
  ITEM_DISCOUNT_VALUE: 'sales-order-report-item-discount-value',
  EXTRA_DISCOUNT_VALUE: 'sales-order-report-extra-discount-value',
  ROUND_OFF_VALUE: 'sales-order-report-round-off-value',
  TOTAL_TAX_VALUE: 'sales-order-report-total-tax-value',
  TOTAL_RETURN_VALUE: 'sales-order-report-total-return-value',
  TOTAL_AMOUNT_VALUE: 'sales-order-report-total-amount-value',
  NET_PROFIT_VALUE: 'sales-order-report-net-profit-value',
  COLUMN_BUTTON: 'Alt O Columns'
}

export const modalSelectors = {
  MODAL: '[id="common-modal"]',
  PASSWORD_INPUT: '[id="modal_password"]',
  CONFIRM_BUTTON: 'button[id="modal_ok_button"]',
  CANCEL_BUTTON: 'button[id="modal_cancel_button"]',
  COMMENT_INPUT: '[id="modal_comment"]',
  CLOSE_TAB: '//img[@alt="close"]',
  DISCARD_BUTTON: 'Discard',
  CONFIRM_DELETE_LABEL: 'undefined-title'
}

export const toastMessageSelector = {
  TOAST_ERROR_MESSAGE: 'img[alt="error"]',
  TOAST_WARN_MESSAGE: 'img[alt="warning"]',
  TOAST_SUCCESS_MESSAGE: 'img[alt="success"]',
  TOAST_INFO_MESSAGE: 'img[alt="info"]'
}

export const salesSelectors = {
  EXTRA_DISCOUNT: 'sales-additional-discount-input',
  SAVE_BILL: 'sales-save-bill-button',
  SALES_TITLE: 'SALES',
  QUANTITY: '[col-id="quantity"]',
  SEARCH_FIELD: '[col-id="medicineNameDetailed"]',
  SEARCH_PRODUCT: 'Search products you want to sell',
  SEARCHED_MEDICINE_LIST: '//div[@id="autocomplete-overlay"]/div',
  FIRST_HIGHLIGHTED_PRODUCT: '[aria-selected="true"] > [col-id="medicineNameDetailed"]',
  FIRST_MEDICINE_DETAIL: 'medicine-product-0',
  ADDED_PRODUCT: '[aria-selected="true"] [col-id="medicineNameDetailed"]',
  ADDED_PRODUCT_NAME: '[col-id="medicineNameDetailed"] input[type="text"]',
  ADDED_MEDICINE_INPUT: 'sales-medicine-grid-search-input',
  QTY_INPUT: 'sales-quantity-input',
  PAYMENT_MODE_COMBOBOX: 'Payment Mode',
  PAYMENT_MODE_OPTION: (mode: string) => mode,
  TRANSACTION_ID_INPUT: 'Txn Id',
  BATCH: '[col-id="batchNumber"]',
  BATCH_SEARCH_Field: 'sales-batch-select-search-table',
  BATCH_SELECT_CONTAINER: 'sales-batch-select-container',
  MEDICINE_GRIDCELL: 'searchSearch products you',
  SEARCH_TEXTBOX: 'Search products you want to sell',
  RETURN_BUTTON: 'sales-medicine-grid-return-button',
  RETURN_ICON: 'sales-medicine-grid-return-icon-1'
}

export const filterSelectors = {
  // START_DATE: 'sales-order-report-start-date',
  // END_DATE: 'sales-order-report-end-date',
  START_DATE: 'DD/MM/YYYY',
  END_DATE: 'DD/MM/YYYY',
  APPLY_FILTER: 'sales-order-report-apply-filter-button',
  FILTER_ICON: '[alt="filter"]',
  USER_FIELD: 'sales-order-report-user',
  STATUS_FIELD: 'sales-order-report-status',
  PATIENT_FIELD: 'sales-order-report-patient',
  PATIENT_TOOLTIP: '[role="tooltip"]',
  DOCTOR_FIELD: 'sales-order-report-doctor',
  SALES_INVOICE: 'sales-order-report-sales-invoice',
  PATIENT_IDENTIFIER: 'sales-order-report-patient-identifier',
  TERMINAL_FIELD: 'sales-order-report-terminal',
  SORT_BY: 'sales-order-report-sort-by',
  LIMIT: 'sales-order-report-limit',
  DELIVERED_STATUS_CHECK: 'sales-order-report-delivered-status-check',
  PAYMENT_MODES_SELECT: 'sales-order-report-payment-modes-select',
  USER_CANCEL_ICON: 'CancelIcon'
}

export const columnSearchSelectors = { //Need to Add Data-Test-Id for all these
  INVOICE_FILTER_INPUT: '[aria-label="Invoice Filter Input"]',
  PATIENT_FILTER_INPUT: '[aria-label="Patient Filter Input"]',
  DOCTOR_FILTER_INPUT: '[aria-label="Doctor Filter Input"]',
  PAYMENT_FILTER_INPUT: '[aria-label="Payment Filter Input"]',
  STATUS_FILTER_INPUT: '[aria-label="Status Filter Input"]',
  SALES_AMT_FILTER_INPUT: '[aria-label="Sales Amt ₹ Filter Input"]',
  DISC_RS_FILTER_INPUT: '[aria-label="Disc ₹ Filter Input"]',
  EX_DISC_FILTER_INPUT: '[aria-label="Ex. Disc ₹ Filter Input"]',
  USER_FULL_NAME_FILTER_INPUT: '[aria-label="User Full Name Filter Input"]',
  DATE_FILTER_INPUT: '[type="date"]',
  COLUMN_FILTER_MENU: '[aria-label="Open Filter Menu"]',
  COLUMN_MENU_DIALOG: '[role="dialog"][name="Column Menu"]',
  FILTER_OPTIONS_DIALOG: '[role="dialog"]',
  COLUMN_MENU_TEXT: 'Column Menu'
}

export const tabsSelectors = {
  SALES_ORDER_TAB: 'SALES ORDER'
}
