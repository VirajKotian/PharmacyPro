export const purchaseOrderSelectors = {
    SHORTCUT_KEYS_LIST: '[class*="MuiButton-icon MuiButton-startIcon MuiButton-iconSizeSmall"]',
    COLUMNS_LIST: '[class="ag-header-cell-text"]',
    TOTAL_VALUES_LIST: '//div[@class="ag-floating-bottom-container"]//div//div',
    ROWS_VALUES_LIST: '//div[@class="ag-center-cols-container"]//div',
    REFRESH_BUTTON: '//button[@type="button" and text()="Refresh"]',
    PURCHASE_TAB_CLOSE_ICON: '[title="GRN (PURCHASE) ORDERS"] [alt="close"]',
    DISCARD_BUTTON: '#modal_ok_button',
    COLUMNS_TEXT: 'Columns',
    EDIT_TEXT: '//button[text()="Edit"]',
    DELETE_TEXT: '//button[text()="Delete"]',
    INFO_TEXT: '//button[text()="Info"]',
    PRINT_BARCODE_TEXT: '//button[text()="Print Barcode"]',
    SET_DETAILS_TEXT: '//button[text()="Set Details"]',
    FILTER_TEXT: '//button[text()="Filter"]',
    COLUMNS_CONTAINER: '[class="ag-header-row ag-header-row-column"]',
    TOAST_MESSAGE: '[class*=Toast_toast-title__]',
    INVOICE_ID: '[col-id="invoice_id"]',
    DISTRIBUTOR: '[col-id="distributor"]',
    ORDER_LIST: '[class="ag-center-cols-container"] [role="row"]',
    ORDER_LIST_COLUMN: (columnName: string) => `[col-id=${columnName}]`,
    BOTTOM_VALUE: '[class="ag-floating-bottom-container"]',
    PURCHASE_REPORT: '[class*="PurchaseReport_purchase-report-container"]',
    PRODUCT_LIST: '[role=gridcell][col-id="medicine_name"]',
    DISCOUNT_PERCENT_LIST: '[role=gridcell][col-id="disc_per"]',
}

export const purchaseOrderFooterSelectors = {
    FOOTER_ELEMENTS_LABEL_LIST: '[class*="PurchaseReportSummary_summary-label"]',
    FOOTER_ELEMENTS_VALUES_LIST: '[class*="PurchaseReportSummary_summary-value"]',
    EXPORT_AS_DROPDOWN: '//input[@role="combobox" and @id="mui-36"]',
    EXPORT_AS_OPTIONS: '[role="option"]',
    REFRESH_BUTTON: '//button[text()="Refresh"]'
}

export const purchaseOrderFilterSelectors = {
    FILTER_HEADER: 'Filters',
    START_DATE: '#pp_date_picker_pr_filter_start_date',
    END_DATE: '#pp_date_picker_pr_filter_end_date',
    USER_DROPDOWN: '#pr_filter_user',
    DISTRIBUTOR_INPUTFIELD: '#pr_filter_distributor',
    PURCHASE_INVOICE_INPUTFIELD: '#pr_filter_invoice',
    ORDER_STATUS_DROPDOWN: '#pr_filter_order_status',
    PAYMENT_STATUS_DROPDOWN: '#pr_filter_payment_status',
    LIMIT_INPUTFIELD: '#pr_filter_limit',
    APPLY_TEXT: 'Apply',
    FILTER_DROPDOWN_OPTIONS: '[role="option"]',
    FILTER_MODAL: '[class*="Filters_filters__"]',
    PRODUCT_NAME_FILTER: '#psr_filter_product_name',
}

export const purchaseOrderSelectColumnsSelectors = {
    SELECT_ALL_TEXT: 'Select All',
    SELECT_ALL_MODAL: '[class*="ColumnFilters_column-filters_"]',
    COLUMN_LIST: '[class*="ColumnFilters_column-filters-list-item__"]',
}

export const purchaseOrderPrintBarcodeSelectors = {
    COLUMNS_LIST: '[class="ag-header-container"] [class*="ag-header-cell ag-focus-managed"]',
    MANUFACTURER_NAME_LIST: '[col-id="medicine.manufacturerName"]',
    PRINT_COUNT: '[col-id="printQuantity"]',
    PRINT_QUANTITY: '#barcode_print',
    REMARKS_TEXT: 'Remarks:',
    REMARKS_VALUE: '[class*="PurchaseBarcodePrintAutocomplete_footer-total-value"]',
    PRINT_BARCODE_TEXT: '[col-id="//button[text()="Print Barcode"]"',
    PRINT_BARCODE_MODAL: 'autocomplete-content',
}

export const purchaseOrderEditModalSelectors = {
    MODAL_HEADER: '[class*=CommonModal_common-modal-header__]',
    PASSWORD_INPUTFIELD: '#modal_password',
    PASSWORD_VISIBILITY_ICON: '[alt=password]',
    CANCEL_BUTTON: '#modal_cancel_button',
    CONFIRM_BUTTON: '#modal_ok_button'
}

export const purchaseOrderBillInfoSelectors = {
    COLUMN_LIST: '[class*="InvoiceDetails_invoice-data"] [class*="ag-header-cell "]',
    MEDICINE_LIST: '[col-id="medicine.medicineNameDetailed"]',
    BATCH_LIST: '[col-id="batch.batchNumber"]',
    BATCH_EXPIRY_LIST: '[col-id="batch.batchExpiry"]',
    MRP_lIST: '[col-id="mrp"]',
    CP_LIST: '[col-id="costPrice"]',
    DISCOUNT_LIST: '[col-id="cashDiscountValue"]',
    QUANTITY_LIST: '[col-id="quantity"]',
    SCHEMEVALUE_LIST: '[col-id="schemeValueInr"]',
    SCHEME_PERCENTAGE_LIST: '[col-id="schemePer"]',
    FREE_LIST: '[col-id="free"]',
    NET_GST_LIST: '[col-id="netGstValue"]',
    INVOICE_INFO: '[class*="InvoiceDetail"] [class*="FilterGroup_filter-group"]',
    INVOICE_INFO_MODAL: 'autocomplete-content',
}

export const setDetailsSelectors = {

    SET_DETAILS_HEADER: '//div[text()="Set Details"]',
    GO_BACK_LABEL: '//div[text()="Go Back"]',
    SET_DETAILS_BUTTON: '#save_set_rack',
    UNASSIGNED_RACKS: '//div[text()="Unassigned Racks:"]',
    UNASSIGNED_RACKS_VALUE: '[class*="PurchaseSetRackAutocomplete_footer-total-"]',
    COLUMNS_LIST: '[class*="PurchaseSetRackAutocomplete_purchase-set-rack-ac-container"] [class="ag-header-cell-label"]',
    PRODUCT_LIST: '[role="gridcell"][col-id="medicineNameDetailed"]',
    MANUFACTURER_LIST: '[role="gridcell"][col-id="manufacturerName"]',
    CATEGORY_LIST: '[role="gridcell"][col-id="categoryName"]',
    COST_PRICE_LIST: '[role="gridcell"][col-id="costPrice"]',
    EFFECTIVE_COST_PRICE_LIST: '[role="gridcell"][col-id="effectiveCostPrice"]',
    MRP: '[role="gridcell"][col-id="mrp"]',
    DISCPER: '[role="gridcell"][col-id="discPer"]',
    SELLING_PRICE: '[role="gridcell"][col-id="selling_price"]',
    FORCE_SELLING_PRICE: '[role="gridcell"][col-id="rateItemwise"]',
    MARKUP: '[role="gridcell"][col-id="markup"]',
    RACK1: '[role="gridcell"][col-id="rack"]',
    RACK2: '[role="gridcell"][col-id="rack1"]',
}


