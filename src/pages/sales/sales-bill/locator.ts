export const searchAndAddMedicine = {
  SEARCH_FIELD: '[col-id="medicineNameDetailed"]',
  SEARCH_PRODUCT: "Search products you want to sell",
  SEARCHED_MEDICINE_LIST: '//div[@id="autocomplete-overlay"]/div',
  FIRST_HIGHLIGHTED_PRODUCT:
    '[aria-selected="true"] > [col-id="medicineNameDetailed"]', // then .locator('..') in code
  // FIRST_MEDICINE_DETAIL: '[aria-selected="true"] > [col-id="medicineNameDetailed"]',
  ADD_NEW_BATCH: "medicine-add-batch-container",
  ADD_BUTTON: "sales-medicine-grid-add-button",
  SALES_MEDICINE_CONTAINER: "sales-medicine-grid-container",
  ADDED_PRODUCT: '[aria-selected="true"] [col-id="medicineNameDetailed"]',
  ADDED_PRODUCT_NAME: '[col-id="medicineNameDetailed"] input[type="text"]',
  BATCH_SEARCH_Field: "sales-batch-select-search-table",
  BATCH: '[col-id="batchNumber"]',
  QUANTITY: '[col-id="quantity"]',
  MRP: '[col-id="mrp"]',
  BARCODE: '[col-id="barcode"]',
  EXPIRY: '[col-id="batchExpiry"]',
  DISCOUNT_PERCENT: '[col-id="discPer"]',
  GST: '[col-id="gstPer"]',
  SELLING_PRICE: '[col-id="discountedSellingRate"]',
  LOOSE: '[col-id="loose"]',
  COLUMN_HEADER: '.ag-header-cell-label',
  COLUMN_CHECKBOX: '[type="checkbox"]',
  COLUMN_BUTTON: 'Alt O Columns',
  SEARCH_SUBSTITUTE_MEDICINE: 'Search Substitute Here...',
  NEW_MEDICINE_SEARCH: '//input[@id="add_product_name"]',
  CURRENT_STOCK: '//input[@name="addProductCurrentStock"]',
  MARGIN_FIELD: (i: number) =>
    `[col-id="marginPer"] [data-testid="sales-medicine-grid-cell-${i}"]`,
  FIRST_HIGHLIGHTED_MEDICINE: 'div.ag-row[row-id="0"]',
  FIRST_MEDICINE_DETAIL: 'medicine-product-0',
  DELETE_BUTTON: 'sales-medicine-grid-delete-button',
  BATCH_SEARCH_TABLE: 'sales-batch-search-table',
  RETURN_MODE_TOAST: 'sales-medicine-grid-return-toast',
  RETURN_MODE_TOAST_MESSAGE: 'sales-medicine-grid-return-toast-title-container',
  RETURN_ARROW_SYMBOL: 'sales-medicine-grid-return-icon-1',
  SELECTED_MEDICINE_FIRST_ROW: 'sales-medicine-grid-row-2',
  SALES_MEDICINE_AUTOCOMPLETE: 'sales-medicine-autocomplete',
  CHECKBOX: '[col-id="checked"] input[type = "checkbox"]',
  SR_NO: '[col-id="custom_sr_no"]',
  ORDER_LIST: '[class="ag-center-cols-container"] [role="row"]',
  ORDER_LIST_COLUMN: (columnName: string) => `[col-id=${columnName}]`,
  QUANTITY_INPUT: "[col-id='quantity']",
  LOOSE_INPUT: "[col-id='loose']",
  LISTBOX: 'ul[role="listbox"] li[role="option"]',
  PRODUCT_TOTAL: "sales-medicine-grid-cell-1",

}

export const addBatchAutoComplete = {
  ADD_BATCH_AUTOCOMPLETE: 'medicine-add-batch-container',
  BATCH_NUMBER: 'medicine-add-batch-product-name',
  BATCH_SAVE_BUTTON: 'medicine-add-batch-save-button'
}

export const salesBatchSelect = {
  BATCH_SELECT_CONTAINER: 'sales-batch-select-container',
  BATCH_SELECT_SEARCH_TABLE: 'sales-batch-select-search-table',
  SUBSTITUTE_BATCH_SEARCH: 'Search Batch Here...'
}
export const salesGridLocator = {
  SALES_MEDICINE_GRID: "sales-medicine-grid",
  SELECTED_ITEMS_CHECKBOX:
    '//*[@id="grid_sales_medicine"]/div/div/div[1]/div[2]/div[3]/div[2]/div/div/div[2]/div[2]/label/span[1]/input',
  SELECTED_ITEMS_QUANTITY:
    'sales-medicine-grid-infobar-checked-details-inner-value-for-selected-items-qty',
  SELECTED_ITEMS_TOTAL:
    'sales-medicine-grid-infobar-checked-details-inner-value-for-checked-items-total',
  SELECTED_MEDICINE_NAME:
    '//*[@id="grid_sales_medicine"]/div/div/div[1]/div[2]/div[3]/div[2]/div/div/div[2]/div[3]',
  SELECTED_MEDICINE_STOCK:
    '//*[@id="grid_sales_medicine"]/div/div/div[1]/div[2]/div[3]/div[2]/div/div/div[2]/div[3]/div/span',
  BATCH_NUMBER: '[data-testid^="sales-medicine-grid-batch-number-"]',
  BATCH_EXPIRY: '[data-testid^="sales-medicine-grid-batch-expiry-"]',
  MEDICINE_STOCK: '/sales-medicineAutocomplete-medicine-stock-d+/',
  MEDICINE_QUANTITY: '/sales-medicine-grid-quantity-span-d+/',
  MEDICINE_ROW: 'sales-medicine-grid-row-3',
  MEDICINE_SEARCH_INPUT: 'sales-medicine-grid-search-input',
  SELLING_PRICE: "sales-medicine-grid-sp-input",
  SALES_MEDICINE_GRID_CELL: "sales-medicine-grid-cell-1"
}

export const getMedicineStockSelector = (stockNumber: string): string =>
  `sales-medicineAutocomplete-medicine-stock-${stockNumber}`

export const salesBillToastLocator = {
  PATIENT_REQUIRED_TOAST: "sales-promise-order-patient-required-toast",
  ADD_TO_SHORT_BOOK_SUCCESS: "sales-add-to-short-book-success-toast",
  ADD_TO_SHORT_BOOK_MESSAGE: "Product added to short book",
  PLEASE_ADD_PRODUCT_ERROR_TOAST: "sales-please-add-product-error-toast",
  PLEASE_ADD_PRODUCT_ERROR_MESSAGE: "Please add product",
  PRINT_AND_SAVE_BUTTON: "sales-print-and-save-button",
  PROMISE_ORDER_DELETE_ERROR: "sales-promise-order-delete-error",
  PROMISE_ORDER_DELETE_ERROR_MESSAGE: "Please select a product to delete",
  PROMISE_ORDER_SAVE_PRODUCT_ERROR_MESSAGE: "Please enter the product",
  PROMISE_ORDER_SAVE_SUCCESS: "sales-promise-order-save-success",
  PROMISE_ORDER_SAVE_SUCCESS_MESSAGE:
    "Promise Order Saved.It can viewed in Reports and Patient Profile",
};

export const patientAutocompleteLocator = {
  PATIENT_AUTOCOMPLETE: "sales-patient-autocomplete",
  PATIENT_AUTOCOMPLETE_OPTION: "sales-patient-autocomplete-option",
  NO_PATIENT_DETAILS_CONTAINER: "no-patient-details-container",
  NEW_PATIENT_IMAGE: "new-patient-image",
  NEW_PATIENT_TEXT: "new-patient-text",
  PATIENT_REQUIRED_TOAST: 'sales-promise-order-patient-required-toast',
  ADD_TO_SHORT_BOOK_SUCCESS: 'sales-add-to-short-book-success-toast',
  ADD_TO_SHORT_BOOK_MESSAGE: 'Product added to short book',
  PLEASE_ADD_PRODUCT_ERROR_TOAST: 'sales-please-add-product-error-toast',
  PLEASE_ADD_PRODUCT_ERROR_MESSAGE: 'Please add product',
  PRINT_AND_SAVE_BUTTON: 'sales-print-and-save-button',
  PROMISE_ORDER_DELETE_ERROR: 'sales-promise-order-delete-error',
  PROMISE_ORDER_DELETE_ERROR_MESSAGE: 'Please select a product to delete',
  PROMISE_ORDER_SAVE_PRODUCT_ERROR_MESSAGE: 'Please enter the product',
  PROMISE_ORDER_SAVE_SUCCESS: 'sales-promise-order-save-success',
  PROMISE_ORDER_SAVE_SUCCESS_MESSAGE:
    'Promise Order Saved.It can viewed in Reports and Patient Profile',
    HIGHLIGHTED_PATIENT: '[row-id="1"]',
  PATIENT_PARTIAL_DETAILS_VALUE_ADDRESS: 'patient-partial-details-value-patientAddress',
  PATIENT_PARTIAL_DETAILS_VALUE_EMAIL: 'patient-partial-details-value-patientEmail',
  PATIENT_PARTIAL_DETAILS_VALUE_GENDER: 'patient-partial-details-value-gender',
  PATIENT_PARTIAL_DETAILS_VALUE_DOB: 'patient-partial-details-value-dob',

}

export const salesPromiseOrderLocator = {
  PROMISE_ORDER_WRAPPER: 'sales-promise-order-wrapper',
  PROMISE_ORDER_HEADER_CONTAINER: 'sales-promise-order-header-container',
  PROMISE_ORDER_HEADER: 'sales-promise-order-header',
  AUTOCOMPLETE_CLOSE_ICON: 'autocomplete-close-icon',
  PROMISE_ORDER_PRODUCT_INPUT: 'sales-promise-order-product-input',
  PROMISE_ORDER_PATIENT_NAME: 'sales-promise-order-patient-input',
  PROMISE_ORDER_DELETE_BUTTON: 'sales-promise-order-delete-button',
  PROMISE_ORDER_ADD_BUTTON: 'sales-promise-order-add-button',
  PROMISE_ORDER_REMARK: 'sales-promise-order-remark-input',
  PROMISE_ORDER_SAVE_BUTTON: 'sales-promise-order-save-button',
  PROMISE_ORDER_CONTAINER: 'sales-promise-order-main-container',
  PROMISE_ORDER_SAVE_PRODUCT_ERROR: 'sales-promise-order-save-product-error',
  PROMISE_ORDER_PRODUCT_GRID_FIRST_ROW:
    'sales-promise-order-gridPopper-product-0',
  PROMISE_ORDER_MEDICINE_GRID_FIRST_ROW: 'sales-promise-order-medicine-0',
  ADD_TO_SHORT_BOOK_SUCCESS: 'sales-add-to-short-book-success-toast',
  ADD_TO_SHORT_BOOK_MESSAGE: 'Product added to short book',
  PLEASE_ADD_PRODUCT_ERROR_TOAST: 'sales-please-add-product-error-toast',
  PLEASE_ADD_PRODUCT_ERROR_MESSAGE: 'Please add product',
  PRINT_AND_SAVE_BUTTON: 'sales-print-and-save-button',
  PROMISE_ORDER_DELETE_ERROR: 'sales-promise-order-delete-error',
  PROMISE_ORDER_DELETE_ERROR_MESSAGE: 'Please select a product to delete',
  PROMISE_ORDER_SAVE_PRODUCT_ERROR_MESSAGE: 'Please enter the product',
  PROMISE_ORDER_SAVE_SUCCESS: 'sales-promise-order-save-success',
  PROMISE_ORDER_SAVE_SUCCESS_MESSAGE:
    'Promise Order Saved.It can viewed in Reports and Patient Profile'
}

export const salesActorLocator = {
  PATIENT_INPUT: 'sales-patient-input',
  EDIT_PATIENT_ICON: 'sales-edit-patient-icon',
  DISCOUNT_INPUT: 'sales-discount-input',
  FULFILLMENT_METHOD_INPUT: 'sales-fulfillment-input',
  DELIVERY_AGENT_INPUT: 'sales-delivery-agent-input',
  SAVE_BILL_BUTTON: 'sales-save-bill-button',
  INVOICE_INPUT: "sales-invoice-input",
}

export const editPatientLocator = {
  EDIT_PATIENT_CONTAINER: 'sales-edit-patient-container',
  EDIT_PATIENT_GENERAL_TAB: 'sales-edit-patient-general-tab',
  EDIT_PATIENT_NAME_INPUT: 'sales-edit-patient-name-input',
  EDIT_PATIENT_NUMBER_INPUT: 'sales-edit-patient-number-input',
  EDIT_PATIENT_ADDRESS_INPUT: 'sales-edit-patient-address-input',
  EDIT_PATIENT_IDENTIFIER_INPUT: "sales-edit-patient-identifier-input",
  EDIT_PATIENT_DISCOUNT_INPUT: "sales-edit-patient-discount-input",
  EDIT_PATIENT_GENDER_INPUT: "sales-edit-patient-gender-input",
  EDIT_PATIENT_DOB_INPUT: "sales-edit-patient-dob-input",
  EDIT_PATIENT_AGE_INPUT: "sales-edit-patient-age-input",
  EDIT_PATIENT_EMAIL_INPUT: "sales-edit-patient-email-input",
  EDIT_PATIENT_GSTIN_INPUT: "sales-edit-patient-gstin-input",
  EDIT_PATIENT_CREDIT_LIMIT_INPUT: "sales-edit-patient-credit-limit-input",
  EDIT_PATIENT_SAVE_BUTTON: "sales-edit-patient-save-button",
  EDIT_PATIENT_TB_DETAILS_CHECKBOX: 'sales-edit-patient-tb-details-checkbox',
  EDIT_PATIENT_TB_DETAILS_TAB: 'sales-edit-patient-tb-details-tab',
  EDIT_PATIENT_FATHER_HUSBAND_INPUT: 'sales-edit-patient-father-husband-input',
  EDIT_PATIENT_REGISTRATION_NO_INPUT:
    'sales-edit-patient-registration-no-input',
  EDIT_PATIENT_DIAGNOSED_ON_INPUT: 'sales-edit-patient-diagnosed-on-input',
  EDIT_PATIENT_TREATMENT_FROM_INPUT: 'sales-edit-patient-treatment-from-input',
  EDIT_PATIENT_PRESCRIPTION_DATE_INPUT:
    'sales-edit-patient-prescription-date-input',
  EDIT_PATIENT_DISPENSING_MEDIUM_INPUT:
    'sales-edit-patient-dispensing-medium-input',
  EDIT_PATIENT_DISPENSING_DAYS_INPUT:
    'sales-edit-patient-dispensing-days-input',
  EDIT_PATIENT_TREATING_MEDICAL_INPUT:
    'sales-edit-patient-treating-medical-input',
    CREDIT_LIMIT_INPUT: "sales-edit-patient-credit-limit-input",
}

export const salesBillFooterSelectors = {
  PATIENT_NAME: '#sales_patient',
  DOCTOR_NAME: '#sales_doctor',
  DISCOUNT_PERCENT: '#sales_discount',
  EXTRA_DISCOUNT: '#sales_additional_discount',
  INVOICE_NUMBER: '#sales_invoice',
  DATE: '#pp_date_picker_sales_date',
  FULLFILLMENT_METHOD: '#sales_fulfillment',
  REMARKS: '#sales_remarks',
  NEXT_ORDER_DAYS: '#sales_next_order',
  PAYMENT_MODE: '#payment-modes-select',
  PAYMENT_MODE_OPTIONS: '[role="option"]',
  PRESCRIPTION: '#sales_prescription',
  SCHEDULE_ORDER: '#sales_schedule',
  ADDITIONAL_SHORTCUT_LABELS: '#[class*="Shortcut_shortcut-label"]',
  PATIENT_PROFILE: '//button[text()="Patient Profile"]',
  LAST_SAVED_BILL: '//div[text()="Last Saved Bill:"]//span',
  DATE_PICKER: 'CalendarIcon',
  DISABLED_DATE: '//button[@aria-current="date"]/following-sibling::button',
  SMS_BALANCE: "sales-footer-sms-balance",
  SERVICE_ITEM_ADD_BUTTON: 'sales-add-service-items-button',
  SAVE_BILL_BUTTON: "sales-save-bill-button",
  PATIENT_EDIT_ICON: '[alt="edit patient"]',
}

export const patientSelectors = {
  NEW_PATIENT_TEXT: 'Seems like a new patient',
  PATIENTSEARCH: '[id="sales_patient"]',
  PATIENT_CONTEXT_MENU: '//div[@id="autocomplete-overlay"]//div[1]',
  PROGRESS_BAR: '[id="autocomplete-overlay"] [role="progressbar"]',
  FIRST_ADDED_PATIENT: '[aria-selected="true"] > [col-id="patientName"]',
  ADD_PATIENT_LOGO: 'img[alt="newPatient"]',
  PATIENT_SAVE_BUTTON: 'button[id="sales_edit_patient_save_button"]',
  SALES_ORDER_PAYEE_NAME: '[col-id="payee_name"]',
  SALES_ORDER_BANK_NAME: '[col-id="payee_bank_name"]',
  SALES_ORDER_NET_TOTAL: '[col-id="net_amount"]',
  PATIENT_DETAIL_VALUES: '[class*="PatientDetails_patient-details-value"]',
}

export const paymentDetails = {
  CHEQUE_NUMBER: 'Cheque Number',
  PAYEE_NAME: 'Payee Name',
  BANK_NAME: 'Bank Name',
  CHEQUE_DATE: 'Cheque Date',
  ACCOUNT_NUMBER: 'Account Number',
  IFSC_CODE: 'IFSC',
  MULTI_PAYMENT_MODE: '#row_item_0_0',
  VIEW_PAYMENT_MODES: 'View Payment Modes Alt Q',
  PAYMENT_MODE_AMOUNT: '[col-id="payment_mode_amount"]',
  SALES_ORDER_PAYMENT_MODE: '[col-id="payment_mode"]',
  SALES_ORDER_REFERENCE_PAYMENT_ID: '[col-id="payment_ref_id"]',
  PATIENT_CONTACT_NUMBER: '#sales_edit_patient_number',
  AMOUNT_RECIEVED: 'Amount',
  CREDIT_LIMIT: 'Credit Lmt ₹',
  PROCESS_PAYMENT_SAVE_BUTTON: "Process Payments Ctrl S",
  MULTIPAYMENT_DELETE_BUTTON: (index) => `#row_item_delete_${index}`,
  ADD_PAYMENT_ROW_BUTTON: 'Add Payment Row +',

}

export const patientProfileSelector = {
  HEADER: '[class*="PatientProfileAutocomplete_patient-profile-header__"]', //__ is required
  HEADER_SECTIONS_LABELS:
    '[class*="PatientProfileAutocomplete_patient-profile-wrapper__"] [class*="TabHeader_header-label__"]', //__ is required
  SHORTCUT_LABELS:
    '[class*="PatientProfileAutocomplete_patient-profile-shortcut-container__"] [class*="Shortcut_shortcut-label__"]', //__ is required
  COLUMNS_LIST:
    '[class*="PatientProfileAutocomplete_patient-profile-wrapper"] [class="ag-header-cell-text"]',
  DOCTOR_LIST: '[role="gridcell"][col-id="doctorName"]',
  INVOICE_NUMBER_LIST: '[role="gridcell"][col-id="invoice"]',
  ROUND_OFF_LIST: '[role="gridcell"][col-id="roff"]',
  EXTRA_DISCOUNT_LIST: '[role="gridcell"][col-id="extraDiscount"]',
  DISCOUNT_LIST: '[role="gridcell"][col-id="discount"]',
  ORDER_DATE_LIST: '[role="gridcell"][col-id="businessDate"]',
  PAYMENT_MODE: '[role="gridcell"][col-id="paymentMedium"]',
  NET_AMOUNT: '[role="gridcell"][col-id="netAmount"]',
  REMARKS_LIST: '[role="gridcell"][col-id="remarks"]',
  PRODUCT_LIST: '[role="gridcell"][col-id="medicineName"]',
  SOLD_QUANTITY_LIST: '[role="gridcell"][col-id="soldQuantity"]',
  LAST_PURCHASE_DATE_LIST: '[role="gridcell"][col-id="tdate"]',
  FREQUENCY_LIST: '[role="gridcell"][col-id="frequency"]',
  LAST_5_INVOICE: '[role="gridcell"][col-id="last_invoices"]',
  SCHEDULE_ORDER_ID: '[role="gridcell"][col-id="scheduledOrderId"]',
  SCHEDULE_START_DATE: '[role="gridcell"][col-id="startDate"]',
  SCHEDULE_END_DATE: '[role="gridcell"][col-id="endDate"]',
  SCHEDULE_PRODUCTS: '[role="gridcell"][col-id="concat_products"]',
  QUANTITY: '[role="gridcell"][col-id="quantity"]',
  LOOSE: '[role="gridcell"][col-id="loose"]',
  STATUS: '[role="gridcell"][col-id="status"]',
  PROMISE_ORDER_DATE: '[role="gridcell"][col-id="business_date"]',
  PROMISE_ORDER_CHECKBOX: '[class*="PrivateSwitchBase-input"]',
  SALES_PATIENT_ADD_BUTTON: 'sales-patient-search-table-name-add-row',
}

export const doctorSelectors = {
  DOCTOR_SPECIALITY: '//div[text()="Speciality"]',
  FIRST_ADDED_DOCTOR: '[aria-selected="true"] > [col-id="doctorName"]',
  ADD_DOCTOR_LOGO: 'img[alt="New Doctor"]'
}

export const prescriptionSelectors = {
  STATIC_PRESCRIPTION: '[alt="noprescriptions"]',
  NO_PRESCRIPTION_TITLE:
    '[class*="PrescriptionsAutocomplete_no-prescriptions-title"]',
  NO_PRESCRIPTION_SUB_TITLE:
    '[class*="PrescriptionsAutocomplete_no-prescriptions-sub-title"]',
  UPLOAD_PRESCRIPTION_BUTTON: '#upload_prescriptions',
  CAPTURE_SNAPSHOT_BUTTON: '//button[text()="Capture Snapshot"]',
  FILE_INPUT: 'input[type="file"]',
  ADD_SELECTED_BUTTON: '//button[text()="Add Selected"]',
  PRESCRIPTION_COUNT:
    '[class*="MuiBadge-badge MuiBadge-standard MuiBadge-anchor"]',
  PRESCRIPTION_PREVIEW:
    '[class*="PrescriptionsAutocomplete_prescriptions-preview"]',
  SELECTED_CHECKBOX: 'CheckBoxIcon',
}

export const footerSelectors = {

  EXTRA_DISCOUNT: "#sales_additional_discount",
  DISCOUNT_PERCENT: "#sales_discount",
  EXIT_BUTTON: '//img[@alt="exit"]',
  BATCH_HASH_IMAGE: '[alt="hash-no-batch"]',
  SUBSTITUTE_BUTTON: 'sales-medicine-grid-substitutes-button',
  RETURN_BUTTON: 'sales-medicine-grid-return-button',
  DELETE_BUTTON: "//button[text()='Delete']",
  CLOSE_TAB: '//img[@alt="close"]',
  PAYMENT_MODE: '[id="payment-modes-select"]',
  SAVEBILL: 'sales-save-bill-button',
  REFERENCE_PAYMENT_ID: '[id="payment-ref-id"]',
  LISTBOX: '[role="listbox"] [role = "option"]',
  ROUNDED_TOTAL: "//div[text()='Total']/following-sibling::div",
  PRODUCT_ID: 'sales-medicine-grid-product-id',
  HSN_CODE: 'sales-medicine-grid-hsn',
  MFG_NAME: 'sales-medicine-grid-mfg',
  INFOBAR_SELECTED_ITEM_QTY: 'sales-medicine-grid-infobar-checked-details-inner-container-for-selected-items-qty',
  INFOBAR_MARGIN: 'sales-medicine-grid-checked-margin',
  INFOBAR_TOTAL: 'sales-medicine-grid-infobar-checked-details-inner-container-for-checked-items-total',

}

export const doctorLocator = {
  SEARCH_DOCTOR_FIELD: 'sales-doctor-input',
  SEARCH_DOCTOR_AUTOCOMPLETE: 'sales-doctor-autocomplete',
  DOCTOR_DETAILS: 'sales-doctor-additional-details',
  NEW_DOCTOR_MESSAGE: 'sales-new-doctor-text',
  FIRST_HIGHLIGHTED_DOCTOR: 'sales-doctor-search-table-row-1',
  EDIT_DOCTOR_BUTTON: 'edit-doctor-icon',
  DOCTOR_HOSPITAL: 'doctor-hospital-value',
  DOCTOR_SPECIALITY: 'doctor-speciality-value',
  DOCTOR_QUALIFICATION: 'doctor-qualification-value',
  DOCTOR_LICENCE_NO: 'doctor-licence-value',
  DOCTOR_ADDRESS: 'doctor-address-value',
  TOTAL_BILL_AMOUNT: 'doctor-total-bill-value',
  AVERAGE_BILL_AMOUNT: 'doctor-avg-bill-value',
  NO_PRESCRIPTION_MESSAGE: 'doctor-details-no-freq-prescribed-data',
  HIGHLIGHTED_DOCTOR: '[row-id="1"]',
  DISCOUNT_INPUT: 'sales-discount-input',
  ADD_DOCTOR_AUTOCOMPLETE: 'sales-add-doctor',
  ADD_DOCTOR_BUTTON: 'sales-add-doctor-button',
  DOCTOR_NAME_INPUT: 'edit-doctor-name',
  DOCTOR_SPECIALITY_INPUT: 'edit-doctor-speciality',
  DOCTOR_QUALIFICATION_INPUT: 'edit-doctor-qualification',
  DOCTOR_LICENCE_NO_INPUT: 'edit-doctor-license-no',
  DOCTOR_ADDRESS_INPUT: 'edit-doctor-address',
  DOCTOR_HOSPITAL_INPUT: 'edit-doctor-hospital',
  DOCTOR_PINCODE_INPUT: 'edit-doctor-pincode',
  DOCTOR_MOBILE_INPUT: 'edit-doctor-mobile',
  SAVE_DOCTOR_BUTTON: 'edit-doctor-save-button',
  DOCTOR_UPDATE_SUCCESS_TOAST: 'edit-doctor-success-toast',
  EDIT_DOCTOR_SAVE_BUTTON: 'edit-doctor-save-button',
  EDIT_DOCTOR_MOBILE_INPUT: 'edit-doctor-mobile',
}

export const configLocator = {
  CONFIG_SALES_MAX_SALES_QUANTITY: 'config_sales_max_sales_quantity',
  CONFIG_SALES_ENABLE_MULTI_PAYMENT_CHECKBOX:
    'config_sales_enable_multi_payment_checkbox',
  CONFIG_SALES_ALLOW_RETURN_CHECKBOX: 'config_sales_allow_return_checkbox',
  CONFIG_SALES_ALLOW_PROMISE_ORDER_CHECKBOX:
    'config_sales_allow_promise_order_checkbox',
  PROMISE_ORDER_SHORTCUT: 'sales-promise-order-shortcut',
  SALES_BILL_PAYMENT_MODE: 'sales-payment-modes-select',
  CONFIG_SALES_DISCOUNT_SETTINGS: 'config_sales_discount_settings',
  CONFIG_SALES_EDIT_ADDITIONAL_DISCOUNT:
    'config_sales_edit_additional_discount',
  SALES_ADDITIONAL_DISCOUNT_INPUT: 'sales-additional-discount-input',
  SALES_BILL_ADDITIONAL_DISCOUNT: 'sales-bill-additional-discount',
  CONFIG_SALES_DISCOUNT_SETTINGS_MODAL: 'config_sales_discount_settings_modal',
  CONFIG_SALES_ENABLE_ONLINE_ORDERS_CHECKBOX:
    'config_sales_enable_online_orders_checkbox',
  CONFIG_SALES_ENABLE_HOME_DELIVERY_CHECKBOX:
    'config_sales_enable_home_delivery_checkbox',
  SALES_MEDICINE_GRID_BARCODE_AUTOCOMPLETE:
    'sales-medicine-grid-barcode-autocomplete',
  SALES_MEDICINE_GRID_ROW_3: 'sales-medicine-grid-row-3',
  PASSWORD_ON_SALES_BILL: 'other-config-password-on-saving-sales-bill',
  FORCE_PATIENT_NAME : 'config_sales_force_patient_name',
  CONFIG_SALES_ENABLE_SERVICE_ITEMS: 'config_sales_enable_service_items',
  STRICT_VALIDATION_PHONE_NUMBER: 'other-config-strict-validation-phone-number',
  SALES_IN_LOOSE_QUANTITY: 'config_sales_sell_in_loose',
  SALES_FORCE_PATIENT_ON_RETURN: 'config_sales_force_patient_name_on_returns',
  SALES_FORCE_PRINT_BILL: 'config_sales_force_bill_print',
  SALES_CREDIT_ALLOW_CHECKBOX: 'config_sales_allow_credit_sales_checkbox',
}

export const searchSubstitueAutoComplete = {
  SEARCH_SUBSTITUTE_AUTOCOMPLETE: "sales-substitute-search-table",
};

export const addServiceItemSelectors = {
  ADD_SERVICE_ITEM_LABELS: '[class*="addServiceItemAutoComplete_label"]',
  ADD_SERVICE_ITEM_VALUES: '[class*="addServiceItemAutoComplete_value"]',
  SERVICE_ITEM_DROPDOWN: "#add_new_service_item_product_name_0",
  ADD_ROW_BUTTON: '//button[text()="Add Row"]',
  SAVE_BUTTON: '//button[text()="Save"]',
  MRP: '//span[text()="MRP"]',
  GST: '//span[text()="GST"]',
  SERVICE_ITEM_OPTIONS: '[role="option"]',
};

export const toastMessageSelector = {
  TOAST_ERROR_MESSAGE: 'img[alt="error"]', // then .locator('..')
  TOAST_WARN_MESSAGE: 'img[alt="warning"]', // then .locator('..')
  TOAST_SUCCESS_MESSAGE: 'img[alt="success"]', // then .locator('..')
};

export const billSummarySelectors = {
  BILL_SUMMARY_CONTAINER: "sales-medicine-grid-sales-bill",
  EXPIRY_ALERT_IMAGE: "img[alt = ad1]",
  BILL_DETAIL_BUTTON: "sales-medicine-grid-show-details-button",
  BILL_SUMMARY_FIELDS_AND_VALUES:
    '[class*="MuiGrid-root MuiGrid-item MuiGrid-grid-xs-1 css-1osj8n"]',
  OUTSTANDING_AMOUNT: "[class*=SalesBill_sales-bill-card-value]",
  TOTAL_BILL_AMOUNT: "sales-medicine-grid-total",
};

export const patientselectors = {
  PATIENTSEARCH: '[id="sales_patient"]',
  PATIENT_CONTEXT_MENU: '//div[@id="autocomplete-overlay"]//div[1]',
  PROGRESS_BAR: '[id="autocomplete-overlay"] [role="progressbar"]',
  FIRST_ADDED_PATIENT: '[aria-selected="true"] > [col-id="patientName"]',
  ADD_PATIENT_LOGO: 'img[alt="newPatient"]',
  PATIENT_SAVE_BUTTON: 'button[id="sales_edit_patient_save_button"]',
  SALES_ORDER_PAYEE_NAME: '[col-id="payee_name"]',
  SALES_ORDER_BANK_NAME: '[col-id="payee_bank_name"]',
  SALES_ORDER_NET_TOTAL: '[col-id="net_amount"]',
  PATIENT_DETAIL_VALUES: '[class*="PatientDetails_patient-details-value"]',
};

export const productInfoSelectors = {
  PRODUCT_INFO_HEADER: '[class*="EditProduct_edit-product-header-title"]',
  MERGE_PRODUCT_HEADER: '//div[text()="Merge Product"]',
  COLUMN_LIST: '[class*="EditProduct_edit-product-content__"] [ref="eText"]',
  MEDICINE_MAX_DISCOUNT: '#edit_product_max_discount',
  MEDICINE_HSN_CODE: '#edit_product_hsn_code',
  MEDICINE_MARKUP_PRICE: '#edit_product_markup_price',
  MEDICINE_SELLING_PRICE: '#edit_product_selling_price',
  MEDICINE_DISCOUNT: '#edit_product_discount',
  PRODUCT_ITEM_TYPE: '#edit_product_item_type',
  PRODUCT_PACKING_QUANTITY: '#edit_product_divisor',
  PRODUCT_SHORT_CODE: '#edit_product_short_code',
  PRODUCT_GST: '#edit_product_gst',
  PRODUCT_CESS: '#edit_product_cess',
  PRODUCT_DEDUCTION: '#edit_product_deduction',
  PRODUCT_RACK: '#edit_product_rack',
  PRODUCT_MIN_STOCK: '#edit_product_min_stock',
  PRODUCT_MAX_STOCK: '#edit_product_max_stock',
  PRODUCT_SALES_INCENTIVE: '#edit_product_sales_incentive',
  PRODUCT_IS_LOOSE_CHECKBOX: 'label:has([id="edit_product_is_loose"])',
  MERGE_SOURCE_MEDICINE: '#merge_source_medicine',
  MERGE_TARGET_MEDICINE: '#merge_target_product',
  MERGE_PRODUCT_BUTTON: '#merge_product_apply',
  DISTRIBUTOR_COLUMN: '//span[text()="Distributor"]',
  LANDING_PRICE_COLUMN: '//span[text()="Landing Price ₹"]',
  MRP_COLUMN: '//span[text()="MRP ₹"]',
  INVOICE_COLUMN: '//span[text()="Invoice"]',
  DISTRIBUTOR_ROWS: '[role="gridcell"][col-id="distributorName"]',
  LANDING_PRICE_ROWS: '[role="gridcell"][col-id="effectiveCostPrice"]',
  MRP_ROWS: '[role="gridcell"][col-id="mrp"]',
  INVOICE_ROWS: '[role="gridcell"][col-id="invData"]',
  PRODUCT_ROWS: '[role="gridcell"][col-id="medicineNameDetailed"]',
  MANUFACTURER_ROWS: '[role="gridcell"][col-id="manufacturer"]',
  PACK_ROWS: '[role="gridcell"][col-id="packing"]',
  CATEGORY_ROWS: '[role="gridcell"][col-id="categoryName"]',
  RACK_ROWS: '[role="gridcell"][col-id="rack"]',
  EXPIRY_ROWS: '[role="gridcell"][col-id="batchExpiry"]',
  STOCK_ROWS: '[role="gridcell"][col-id="currQuantity"]',

}

