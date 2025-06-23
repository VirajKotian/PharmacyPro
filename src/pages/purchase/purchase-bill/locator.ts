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
  MANUFACTURER_NAME:
    '[class*="PurchaseProductGrid_medicine-grid-infobar-inner-container__s5Yi5 PurchaseProductGrid_mfg"]',
  NEW_MEDICINE_SEARCH: '//input[@id="add_product_name"]',
  CURRENT_STOCK: '//input[@name="addProductCurrentStock"]',
  ROWLOCATOR: `//div[@class='ag-center-cols-container']`,
  BARCODE: '[col-id="barcode"]',
  SOURCE_PRODUCT_FIELD:'[col-id="medicineNameSrc"]'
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
  INVOICE_NO: 'Enter Invoice No',
  BILLING_MODE: '#payment-modes-select',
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
  SET_DETAILS_BUTTON: '//button[@id="save_set_rack"]'
}

export const salesTabSelectors = {
  SALES_TAB: '//div[@title="SALES"]',
  SEARCH_SALE_MEDICINE: '//div[@col-id="medicineNameDetailed"]//input',
  FIRST_HIGHLIGHTED_SALE_MEDICINE:
    '//div[@aria-selected="true"]/div[@col-id="medicineNameDetailed"]',
  SALES_SP: '//div[@col-id="perSKU"]',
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

export const distributorSelectors = {
  SEARCH_HERE: 'Search here...',
  DISTRIBUTOR: 'Enter Distributor',
  DISTRIBUTOR_NAME: '//div[@col-id="distributorName"]',
  ADD_DUSTRIBUTOR_LOGO: '//img[@alt="newDistributor"]',
  DISTRIBUTOR_SAVE_BUTTON:
    '//button[@id="purchase_edit_distributor_save_button"]',
  FIRST_ADDED_DISTRIBUTOR:
    '//div[@aria-selected="true"]//div[@col-id="distributorName"]',
  DISTRIBUTOR_CONTEXT_MENU: '//div[@id="autocomplete-overlay"]//div[1]',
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
  LISTBOX: '//ul[@role="listbox"]//li'
}

export const BillSummarySelector = {
  BILL_SUMMARY_FIELDS_AND_VALUES:
    '[class*="MuiGrid-root MuiGrid-item MuiGrid-grid-xs-1 css-1osj8n"]'

}
