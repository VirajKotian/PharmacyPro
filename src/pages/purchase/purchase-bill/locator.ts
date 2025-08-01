export const searchAndAddMedicine = {
  SEARCH_PRODUCT: '//div[@col-id="productNameDetailed"]//input',
  SOURCE_PRODUCT_SEARCH: 'Search to add product',
  SEARCH_FIELD: '//div[@col-id="productNameDetailed"]',
  SEARCHED_MEDICINE_LIST: '//div[@id="autocomplete-overlay"]/div',
  FIRST_HIGHLIGHTED_MEDICINE:
    "//div[@aria-selected='true']/div[@col-id='medicineNameDetailed']/parent::div[1]",
  FIRST_MEDICINE_DETAIL:
    '//div[@aria-selected="true"]/div[@col-id="medicineNameDetailed"]',
  ADDED_PRODUCT:
    '//div[@aria-selected="true"]//div[@col-id="productNameDetailed"]',
  ADDED_PRODUCT_NAME:
    '//div[@col-id="productNameDetailed"]//input[@type ="text"]',
  NEW_PRODUCT_LOGO: '//img[@alt="emptyMedicine"]',
  BATCH: '//div[@col-id="batchNumber"]',
  EXPIRY: '//div[@col-id="batchExpiry"]',
  RATE: '//div[@col-id="costPrice"]',
  MRP: '//div[@col-id="mrp"]',
  QUANTITY: '//div[@col-id="quantity"]',
  CGST: '//div[@col-id="cgstPer"]',
  CD_PERCENT: '//div[@col-id="cdPer"]',
  CD_VALUE: '//div[@col-id="cashDiscountValue"]',
  CESS: '//div[@col-id="gccessPer"]',
  FREE: '//div[@col-id="free"]',
  SCHEME_VALUE: '//div[@col-id="schemeValueINR"]',
  SCHEME_PERCENT: '//div[@col-id="schemePer"]',
  EXPIRY_RED_BACKGROUND:
    '//div[@col-id="batchExpiry" and @role = "gridcell"]/div',
  NET_CP: '//div[@role="presentation"]//div[@col-id="netTotal"]',
  COLUMN_BUTTON: 'Alt O Columns',
  COLUMN_SR_NO: '//div[@col-id="custom_sr_no"]',
  COLUMN_OPTIONS: '//input[@type="checkbox"]/parent::span/parent::label',
  COLUMN_CHECKBOX: '//input[@type="checkbox"]',
  COLUMNS: '//div[@col-id="custom_sr_no"]/parent::div[1]',
  COLUMN_HEADER: '.ag-header-cell-label',
  PRODUCT_CHECKBOX: '//div[@col-id="checked"]//input[@type="checkbox"]',
  GROSS_TOTAL_CHECKBOX: 'Gross Total ₹',
  MARGIN_FIELD: '//div[@col-id="margin"]',
  TAB_HEADER_NAME: '[title="PURCHASE"]',
  TAB_HEADER_NAME_1: '[title="SALES"]',
  MANUFACTURER_NAME: '[class*="PurchaseProductGrid_medicine-grid-infobar-inner-container__s5Yi5 PurchaseProductGrid_mfg"]',
  NEW_MEDICINE_SEARCH: '//input[@id="add_product_name"]',
  CURRENT_STOCK: '//input[@name="addProductCurrentStock"]',
  ROWLOCATOR: `//div[@class='ag-center-cols-container']`,
  BARCODE: '[col-id="barcode"]',
  SOURCE_PRODUCT_FIELD: '[col-id="medicineNameSrc"]'
}

export const batchSelectors = {
  BATCHES_IN_CONTEXT: '//div[@role="presentation"]//div[@col-id="batchNumber"]',
  EXPIRY_IN_CONTEXT: '//div[@role="presentation"]//div[@col-id="batchExpiry"]',
  STOCK_IN_CONTEXT: '//div[@role="presentation"]//div[@col-id="currQuantity"]',
  LOOSE_IN_CONTEXT: '//div[@role="presentation"]//div[@col-id="currLoose"]',
  RACK_IN_CONTEXT: '//div[@role="presentation"]//div[@col-id="rack"]',
  MRP_IN_CONTEXT: '//div[@role="presentation"]//div[@col-id="mrp"]',
  AGING_IN_CONTEXT: '//div[@role="presentation"]//div[@col-id="1"]',
  LANDING_IN_CONTEXT:
    '//div[@role="presentation"]//div[@col-id="effectiveCostPrice"]'
}

export const footerSelectors = {
  EXIT_BUTTON: '//img[@alt="exit"]',
  BILLDETAILS: '//div[@id="bill-outstanding-table"]',
  INVOICE_NO: "Enter Invoice No",
  BILLING_MODE: "#payment-modes-select",
  BILLING_MODE_OPTION: '#payment-modes-select-listbox li',
  UPLOAD_CSV: '//label[@id = "purchase_upload_csv" ]',
  FIRST_ROW: '//div[@row-id="1"]//input[1]',
  LAST_ROW: '//div[@row-id="52"]//input[1]',
  DATE: 'DD/MM/YYYY',
  DATE_PICKER: 'CalendarIcon',
  DISABLED_DATE: '//button[@aria-current="date"]/following-sibling::button',
  ROUNDED_TOTAL: "//div[text() = 'Total']/following-sibling::div",
  DELETE_BUTTON: "//button[text()='Delete']",
  BILL_SUMMARY_DETAILS: '//div[text()="Bill Summary"]/parent::div',
  EXTRA_DISCOUNT: '//input[@id="purchase_extradiscount"]',
  BILL_LEVEL_DISCOUNT: '//input[@id="purchase_cdPercent"]',
  NO_BUTTON: '//button[text()="No"]',
  YES_BUTTON: '//button[text()="Yes"]',
  ADD_BUTTON: '+ ADD',
  TCS_FIELD: '//div[@col-id="tcs"]',
  TCS_TOGGLE: '//input[@id="purchase_tcs"]',
  REMARKS: 'Enter Remarks',
  PURCHASE_ORDER_ID: 'Enter Order ID',
  CLOSE_TAB: '//img[@alt="close"]',
  CREDIT_NOTE: '//input[@id="purchase_creditnote"]',
  SAVE_AND_GENERATE_BARCODE: '//button[@id="purchase_save_barcode"]',
  ITEM_LEVEL_DISCOUNT: '//div[@col-id="discPer"]//input',
  SELLING_PRICE: '//div[@col-id="selling_price"]',
  FORCE_SP_CHECKBOX: '//div[@col-id="rateItemwise"]//input',
  SET_DETAILS_BUTTON: '//button[@id="save_set_rack"]',
  EDIT_DISTRIBUTOR_ICON: '[alt="edit distributor"]',
  CREDIT_NOTE_PLUS_ICON: '[alt="credit note"]',
  INVOICE_NO_INPUT: "purchase_invoiceno-text-input",
}

export const salesTabSelectors = {
  SALES_TAB: '//div[@title="SALES"]',
  SEARCH_SALE_MEDICINE: '//div[@col-id="medicineNameDetailed"]//input',
  FIRST_HIGHLIGHTED_SALE_MEDICINE:
    '//div[@aria-selected="true"]/div[@col-id="medicineNameDetailed"]',
  SALES_SP: '//div[@col-id="discountedSellingRate"]',
  SALES_LEVEL_DISCOUNT: '//div[@col-id="discPer"]'
}

export const footerLabelSelectors = {
  DISTRIBUTOR_LABEL: '//label[@id="purchase_distributor-label"]',
  INVOICE_NO_LABEL: '//label[@id="purchase_invoiceno-label"]',
  EXTRA_DISCOUNT_LABEL: '//label[@id="purchase_extradiscount-label"]',
  CD_PERCENT_LABEL: '//label[@id="purchase_cdPercent-label"]',
  REMARKS_LABEL: '//label[@id="purchase_remarks-label"]',
  UPLOAD_CSV_LABEL: '//label[@id="purchase_upload_csv"]//div',
  PO_ID_LABEL: '//label[@id="purchase_orderid-label"]'
}

export const toastMessageSelector = {
  TOAST_ERROR_MESSAGE: '//img[@alt="error"]//parent::div',
  TOAST_WARN_MESSAGE: "//img[@alt='warning']//parent::div",
  TOAST_SUCCESS_MESSAGE: "//img[@alt='success']//parent::div"
}

export const billSummarySelectors = {
  BILL_SUMMARY_CONTAINER: '//div[text()="Bill Summary"]/parent::div',
  EXPIRY_ALERT_IMAGE: 'img[alt = ad1]',
  //BILL_DETAIL_BUTTON: 'sales-medicine-grid-show-details-button',
  MORE_DETAILS_BUTTON: 'Alt F More Details',
  LESS_DETAILS_BUTTON: 'Alt F Less Details'

}

export const challanBillLocators = {
  DISTRIBUTOR_NOT_SELECTED_ERROR: "distributor-not-selected-error",
  CREATE_CHALLAN_SHORTCUT: "purchase-footer-create-challan-shortcut",
  USE_CHALLAN_SHORTCUT: "purchase-footer-use-challan-shortcut",
  CHALLAN_BILL_MODE_TOAST: "challan-bill-mode-toast",
  USE_CHALLAN_AUTOCOMPLETE: "challan-autocomplete-container",
  CHALLAN_AUTOCOMPLETE_TITLE: "challan-autocomplete-title",
  CHALLAN_PURCHASE_SUCCESS_TOAST: "challan-purchase-success-toast",
  PURCHASE_ACTORS_CONTAINER: "purchase-actors-container",
  USE_CHALLAN_ERROR_TOAST: "use-challan-error-toast",
  CHALLAN_MEDICINE_APPLY_BUTTON: "challan-medicine-apply-button",
  CHALLAN_MEDICINE_APPLY_ERROR_TOAST: "challan-medicine-apply-error-toast",
  EXTRA_DISCOUNT_INPUT: "purchase_extradiscount-number-input",
  CD_PERCENT_INPUT: "purchase_cdPercent-number-input",
  CREDIT_NOTE_INPUT: "purchase_creditnote-text-input",
  PAYMENT_MODES_CONTAINER: "purchase_payment_modes-container",
  ORDER_ID_INPUT: "purchase_orderid-text-input",
  CHALLAN_MODE_ON_ERROR_TOAST: "challan-mode-on-error-toast",
  CONFIGURATION_ICON_BUTTON: "configuration-icon-button",
  CONFIGURATION_PASSWORD_MODEL_TEXTINPUT:
    "configuration-password-model-textinput",
  MODAL_OK_BUTTON: "modal_ok_button",
  PURCHASE_CONFIG_ENABLE_CHALLAN_BILL_CHECKBOX:
    "purchase_config_enable_challan_bill-checkbox",
  CHALLAN_LIST_CELL: '[role="gridcell"][col-id="invoice"]',
};
export const challanBillMessages = {
  DISTRIBUTOR_NOT_SELECTED_ERROR_MESSAGE: "Please select distributor first.",
  CREATE_CHALLAN_SHORTCUT_MESSAGE: "CtrlHCreate Challan",
  USE_CHALLAN_SHORTCUT_MESSAGE: "CtrlJUse Challan",
  CHALLAN_ENABLE_MODE_TOAST: "Challan Mode is ON",
  CHALLAN_AUTOCOMPLETE_TITLE_MESSAGE: "Challan Details",
  INVOICE_NO_LABEL_MESSAGE: "Invoice No",
  CHALLAN_NO_LABEL_MESSAGE: "Challan No",
  INVOICE_NO_PLACEHOLDER_MESSAGE: "Enter Invoice No",
  CHALLAN_NO_PLACEHOLDER_MESSAGE: "Enter Challan No",
  USE_CHALLAN_ERROR_TOAST_MESSAGE:
    "Please turn off Challan mode to use Challan.",
  CHALLAN_MEDICINE_APPLY_ERROR_TOAST_MESSAGE:
    "Please select atleast one product to apply.",
  CHALLAN_MODE_ON_ERROR_TOAST_MESSAGE:
    "Cannot enable Challan Mode. Products from a previous challan already exist.",
};

export const purchaseLocators = {
  PURCHASE_PRODUCT_AUTOCOMPLETE_PRODUCT_NAME:
    "product-search-table-product-name",
  PURCHASE_PRODUCT_GRID_MEDICINE_CELL: "purchase-product-grid-editable-cell",
  PURCHASE_DISTRIBUTOR_INPUT: "purchase_distributor-text-input",
  PURCHASE_DISTRIBUTOR_NAME_CELL: '[col-id="distributorName"]',
  PURCHASE_EXTRA_DISCOUNT_INPUT: "purchase_extradiscount-number-input",
  PURCHASE_BILL_CDPURCENT_INPUT: "purchase_cdPercent-number-input",
};

export const distributorSelectors = {
  SEARCH_HERE: 'Search here...',
  DISTRIBUTOR: '#purchase_distributor',
  DISTRIBUTOR_NAME: '//div[@col-id="distributorName"]',
  ADD_DUSTRIBUTOR_LOGO: '//img[@alt="newDistributor"]',
  DISTRIBUTOR_SAVE_BUTTON:
    '#purchase_edit_distributor_save_button',
  FIRST_ADDED_DISTRIBUTOR:
    '//div[@aria-selected="true"]//div[@col-id="distributorName"]',
  DISTRIBUTOR_CONTEXT_MENU: '//div[@id="autocomplete-overlay"]//div[1]',
  DISTRIBUTOR_FILTER_INPUT: 'Distributor Filter Input',
  GENERAL_DISTRIBUTOR_NAME: '//input[@name="distributorName"]',
  GENERAL_SHORT_NAME: '//input[@name="srtCode"]',
  GENERAL_CONTACT: '//input[@name="contact"]',
  GENERAL_ADDRESS: '//input[@name="address"]',
  GENERAL_BUILDING_NAME: '//input[@name="buildingName"]',
  GENERAL_LOCALITY: '//input[@name="locality"]',
  GENERAL_LANDMARK: '//input[@name="landmark"]',
  GENERAL_AREA: '//input[@name="area"]',
  GENERAL_CITY: '//input[@name="city"]',
  GENERAL_PINCODE: '//input[@name="pincode"]',
  GENERAL_REGION: '//input[@name="region"]',
  GENERAL_ZONE: '//input[@name="zone"]',
  GENERAL_COUNTRY: '//input[@name="country"]',
  GENERAL_LAT_LONG: '//input[@name="latLong"]',
  GENERAL_SEND_EMAIL: '//input[@name="sendEmail"]',
  GENERAL_PURCHASE_EMAIL: '//input[@name="email"]',
  GENERAL_CALCULATION_TYPE: '//input[@name="calculationType"]',
  GENERAL_DUE_DATE_TYPE: '//input[@name="dueDateType"]',
  GENERAL_DISTRIBUTOR_TYPE: '//input[@name="distributorType"]',
  GENERAL_CREDIT_DAYS: '//input[@name="creditDays"]',
  GENERAL_DISTRIBUTOR_MANUFACTURER:
    '//input[@name="distributorManufacturerMappings"]',
  SELECTED_ROW: '//div[@aria-selected="true"]',
  DISTRIBUTOR_ID: '//div[@col-id="distributor_id"]',
  LISTBOX: '//ul[@role="listbox"]//li',
  DISTRIBUTOR_HEADER: '[class*="EditDistributor_edit-distributor-header__"]',
  DROPDOWN_OPTIONS: '[role="option"]',
}

export const DistributorTabFilter = {
  FILTER_CTA: 'report-grid-filter-cta',
  LIMIT_INPUT: 'Limit',
  APPLY_BUTTON: 'Apply Ctrl Enter',
}

export const BillSummarySelector = {
  BILL_SUMMARY_FIELDS_AND_VALUES:
    '[class*="MuiGrid-root MuiGrid-item MuiGrid-grid-xs-1 css-1osj8n"]'
}

export const licensesSelectors = {
  GST_NUMBER: '#purchase_edit_distributor_gstin',
  DL_NUMBER: '#purchase_edit_distributor_dl_number',
  VAT_NUMBER: '#purchase_edit_distributor_cstvat_number',
  GST_TYPE: '#purchase_edit_distributor_type',
  STATE_CODE: '#purchase_edit_distributor_state_code',

}

export const accountSelectors = {
  PAYEE_NAME: '#purchase_edit_distributor_payee_name',
  BANK_NAME: '#purchase_edit_distrubutor_bank_name',
  ACCOUNT_NUMBER: '#purchase_edit_distributor_account_no',
  IFSC_CODE: '#purchase_edit_distributor_ifsc',
  MICR_CODE: '#purchase_edit_distributor_micr',
  OPENING_BALANCE: '#purchase_edit_distributor_opening_balance',
  CREDIT_PERIOD: '#purchase_edit_distributor_credit_period',
  PAYMENT_TYPE: '#purchase_edit_distributor_payment_type',
  TCS_SWITCH: '#purchase_edit_distributor_tcs_applied',
}

export const visitSelectors = {
  VISITS_TAB: 'VISITS',
  SALESMAN_NAME: '#purchase_edit_distributor_visits_salesman_name',
  VISITOR_CONTACT: '#purchase_edit_distributor_visits_contact',
  MONDAY_VISIT_CHECKBOX: '#purchase_edit_distributor_visits_monday',
  TUESDAY_VISIT_CHECKBOX: '#purchase_edit_distributor_visits_tuesday',
  WEDNESDAY_VISIT_CHECKBOX: '#purchase_edit_distributor_visits_wednesday',
  THURSDAY_VISIT_CHECKBOX: '#purchase_edit_distributor_visits_thursday',
  FRIDAY_VISIT_CHECKBOX: '#purchase_edit_distributor_visits_friday',
  SATURDAY_VISIT_CHECKBOX: '#purchase_edit_distributor_visits_saturday',
  SUNDAY_VISIT_CHECKBOX: '#purchase_edit_distributor_visits_sunday',
}

export const addDistributorSelector = {
  QUICK_ADD: '//div[text()="Quick Add"]',
  ADD_NEW_DISTRIBUTOR: '//div[text()="Add New Distributor"]',
  NAME_COLUMN: '//span[@class="ag-header-cell-text" and text()="Name"]',
  ADDRESS_COLUMN: '//span[@class="ag-header-cell-text" and text()="Address"]',
  IDENTIFIER_COLUMN: '//span[@class="ag-header-cell-text" and text()="Identifier"]',
  ADD_DISTRIBUTOR_TEXT: '[col-id="distributorName"]',
  ADDRESS_ROW: '[col-id="address"]',
}

export const generalSelectors = {
  EDIT_DISTRIBUTOR_AUTOCOMPLETE: '[class*="DistributorAutocomplete_add-distributor"]',
  DISTRIBUTOR_NAME: '#purchase_edit_distributor_name',
  SHORT_NAME: '#purchase_edit_distributor_short_name',
  CONTACT: '#purchase_edit_distributor_contact',
  ADDRESS: '#purchase_edit_distributor_address',
  SALES_EMAIL: '#purchase_edit_distributor_sales_email',
  PURCHASE_EMAIL: '#purchase_edit_distributor_purchase_email',
  CALCULATION_TYPE: '#purchase_edit_distributor_calculation_type',
  MANUFACTURER: '#purchase_edit_distributor_manufacturers',
  SAVE_DISTRIBUTOR_BUTTON: '#purchase_edit_distributor_save_button',
}

export const creditNoteSelectors = {
  CREDIT_AMOUNT: '#credit_note_amount',
  AMOUNT_CAPTURED_COLUMN: '[role="columnheader"][col-id="amntCaptured"]',
  INVOICE_COLUMN: '[role="columnheader"][col-id="invoiceId"]',
  DATE_COLUMN: '[role="columnheader"][col-id="businessDate"]',
  AMOUNT_COLUMN: '[role="columnheader"][col-id="amount"]',
  PENDING_AMOUNT_COLUMN: '[role="columnheader"][col-id="pending"]',
  RESOLVED_COLUMN: '[role="columnheader"][col-id="resolved"]',
  INVOICE_ROWS: '[role="gridcell"][col-id="invoiceId"]',
  DATE_ROWS: '[role="gridcell"][col-id="businessDate"]',
  AMOUNT_ROWS: '[role="gridcell"][col-id="amount"]',
  PENDING_AMOUNT_ROWS: '[role="gridcell"][col-id="pending"]',
  AMOUNT_CAPTURED_ROWS: '[role="gridcell"][col-id="amntCaptured"]',
  RESOLVED_SWITCH: '[aria-selected="true"] [type = "checkbox"]',
  CREDIT_NOTE_REMARK: '#credit_note_remarks',
  APPLY_SELECTED_BUTTON: '//button[text()="Apply Selected"]',
  TOTAL_AMOUNT_TEXT: 'Total Amount',
  TOTAL_AMOUNT_VALUE: '[class*="CreditNoteAutocomplete_footer-total-value"]',
}

export const invoiceInfoDrawerSelectors = {
  INVOICE_INFO_CONTAINER: '[class*="InvoiceDetails_invoice-container__"]',
  DISTRIBUTOR_NAME: 'Distributor Name',
  TYPE: 'Type',
  REMARKS: 'Remarks',
  INVOICE_DETAILS_VALUES: '[class*="InvoiceDetails_summary-value"]',
  PRODUCT_COLUMN: '[role="columnheader"][col-id="productNameDetailed"]',
  MANUFACTURER_COLUMN: '[role="columnheader"][col-id="manufacturer"]',
  BATCHNUMBER_COLUMN: '[role="columnheader"][col-id="batchNumber"]',
  QUANTITY_COLUMN: '[role="columnheader"][col-id="quantity"]',
  EXPIRY_COLUMN: '[role="columnheader"][col-id="expiry"]',
  COSTPRICE_COLUMN: '[role="columnheader"][col-id="costPrice"]',
  MRP_COLUMN: '[role="columnheader"][col-id="perSku"]',
  PRODUCT_ROW: '[aria-selected="true"] [col-id="productNameDetailed"]',
  MANUFACTURER_ROW: '[role="gridcell"][col-id="manufacturer"]',
  BATCHNUMBER_ROW: '[role="gridcell"][col-id="batchNumber"]',
  QUANTITY_ROW: '[role="gridcell"][col-id="quantity"]',
  EXPIRY_ROW: '[role="gridcell"][col-id="expiry"]',
  COSTPRICE_ROW: '[role="gridcell"][col-id="costPrice"]',
  MRP_ROW: '[role="gridcell"][col-id="perSku"]',
}




