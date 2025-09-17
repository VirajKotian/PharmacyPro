export const columnSelectors = {
    COLUMN_HEADER: ".ag-header-cell-label",
    COLUMN_CHECKBOX_DRAWER: "undefined-column-filters",
    CHECKBOX: '[type="checkbox"]',
    SELECT_ALL_CHECKBOX: 'Select All',
}

export const filterModalSelector = {
    FILTER_MODAL: 'autocomplete-content',
    CLOSE_FILTER_ICON: 'autocomplete-close-icon',
    ENTER_MANUALLY_IMG: 'Enter Manually',
    UPLOAD_CSV_IMG: 'Upload CSV',
    ENTER_MANUALLY_BUTTON: 'Enter Manually',
    UPLOAD_CSV_BUTTON: 'Upload CSV',
    NEXT_BUTTON: 'Next',
    PREVIOUS_BUTTON: 'Previous',
    APPLY_FILTER_BUTTON: 'Apply Filter',
    RESET_BUTTON: 'Reset',
    CANCEL_TAG: 'CancelIcon',
}

export const filterTransactionQtySelector = {
    SINCE_PAST_DAYS: '#apo_number_of_days',
    SALES: 'Sales',
    SHORT_BOOK: 'Short Book',
    PROMISE_ORDER: 'Promise Order',
    TRANSACTION_TYPE: 'Transaction Type',
    BEST_SUPPLIER: 'Best Supplier',
    DEDUCT_ORDERED_QTY: 'Deduct Ordered Qty',
    SKIP_ORDERED_PRODUCTS: 'Skip Ordered Products',
    SINCE_PAST_DAYS_LABEL: 'Since past (days)',
    SELECT_PRODUCTS_STOCK: 'Select products where Stock',
    FILTERSTOCK_QUANTITY_LESSTHAN: '#apo_current_qty',
    UPLOAD_CSV_FILE_INPUT: 'input[type="file"]',
}

export const filterProductCriteria = {
    BEST_SUPPLIER: 'Best Supplier',
    LAST_SUPPLIER: 'Last Supplier',
    SET_DISTRIBUTOR: 'Set Distributor',
    DISTRIBUTOR: 'Distributor',
    CATEGORY: 'Category',
    MANUFACTURER: 'Manufacturer',
    CATEGORY_OPTIONS: '[role="option"]',
}

export const filterSetOrderQty = {
    ORDER_COVERAGE_DAYS: '#apo_order_coverage_days',
    SET_ORDER_QTY_TO: '#apo_ordered_qty_to',
    IGNORED_ZERO_ORDER_QTY: '#apo_ignored_zero_order_qty',
    SET_ORDER_QTY_BY: '#apo_ordered_qty_by',
    MANUAL_OPTION: 'Manual',
    MAX_CURR_OPTION: 'Max-Curr',
    MIN_CURR_OPTION: 'Min-Curr',
    SET_ORDER_QTY_BY_LABEL: 'Set Order Qty By',
    ORDER_COVERAGE_DAYS_LABEL: 'Order Coverage Days',
    IGNORE_ZERO_ORDER_QTY_LABEL: 'Ignore Zero Order Qty Products',
    PREVIOUS_BUTTON: 'Previous',
    APPLY_FILTER_BUTTON: 'Apply Filter',
}

export const modalSelectors = {
    MODAL: '[id="common-modal"]',
    CONFIRM_BUTTON: 'button[id="modal_ok_button"]',
    CANCEL_BUTTON: 'button[id="modal_cancel_button"]',
    COMMENT_INPUT: '[id="modal_comment"]',
    CLOSE_TAB: '//img[@alt="close"]',
    DISCARD_BUTTON: 'Discard',
    CONFIRMATION_LABEL: 'undefined-header',
}


export const toastMessageSelector = {
    TOAST_ERROR_MESSAGE: 'img[alt="error"]',
    TOAST_WARN_MESSAGE: 'img[alt="warning"]',
    TOAST_SUCCESS_MESSAGE: 'img[alt="success"]',
    TOAST_INFO_MESSAGE: 'img[alt="info"]'
}


export const searchAndAddProductSelectors = {
    SEARCH_TO_ADD_PRODUCT: 'Search to add product',
    MEDICINE_LIST: 'autocomplete-content',
}

export const appliedFilterProductsSelectors = {
    MEDICINES: '[col-id="medicine_name_detailed"]',
    HIGHLIGHTED_MEDICINE: '[aria-selected="true"] [col-id="medicine_name_detailed"]',
    HIGHLIGHTED_PRODUCT_TAG: '[aria-selected="true"] [col-id="tags"]',
    CHECKBOX: '[col-id="checked"] [type="checkbox"]',
    HIGHLIGHTED_MEDICINE_CHECKBOX: '[aria-selected="true"] [type="checkbox"]',
    HIGHLIGHTED_ROW: '[aria-selected="true"]',
    ORDER_QTY: '[col-id="order_qty"]',
    SALES_QTY: '[col-id="sales_quantity"]',
    MAX_STOCK: '[col-id="max_stock"]',
    MIN_STOCK: '[col-id="min_stock"]',
    CURR_QTY: '[col-id="quantity"]',
    DISTRIBUTOR_NAME: '[col-id="distributor_name"]',
    MANUFACTURER_NAME: '[col-id="manufacturer_name"]',
    CATEGORY_NAME: '[col-id="category_name"]',
    REMARKS_FIELD: '[col-id="remarks"]',
    CATEGORY_CHECKBOX: 'Category',
    SALES_QUANTITY_CHECKBOX: 'Sales Quantity',
    ROW: (rowId: number) => `[row-id="${rowId}"]`,
    CURRENT_QTY: '[id="apo_current_qty"]',
}

export const footerSelectors = {
    ADD_BUTTON: '+ ADD',
    DELETE_BUTTON: 'Ctrl Del Delete',
    DELETE_SELECTED_BUTTON: 'Del Delete Selected',
    EXPORT_BUTTON: 'Export Alt E',
    PLACE_ORDER_BUTTON: 'Place Order Ctrl S',
    MORE_FILTER_BUTTON: 'More Filter Alt F',
    COLUMNS_BUTTON: 'Alt O Columns',
}

export const orderSummarySelectors = {
    ORDER_SUMMARY_MODAL: 'autocomplete-content',
    SELECTED_MEDICINE: '[col-id="medicine_name_detailed"]',
    PLACE_ORDER_BUTTON: 'Place Order Ctrl S',
    ORDER_QTY: '[col-id="order_qty"]',
    REMARK: 'Remark',
    PRODUCT_REMARK: '[col-id="remarks"]',
    EMAIL: 'Email',
}

export const distributorSelectors = {
    DISTRIBUTOR_MODAL: 'autocomplete-content',
    DISTRIBUTOR_NAME: '[col-id="distributor_name"]',
    APPLY_TO_CURRENT_RECORD: 'Apply to current record Enter',
    APPLY_TO_ALL: 'Apply to All Ctrl Enter',
    REMOVE_FROM_ALL: 'Remove from All Delete',
    APPLY_WHERE_NO_DISTRIBUTOR: 'Apply where No Distributor',
}

export const homeSelectors = {
    SEARCH_TEXTBOX: 'Search here...',
    NEW_APO_ICON: `[alt="New Auto Purchase (APO)"]`
}

export const editMedicineDetailsSelectors = {
    PRODUCT_NAME_COMBOBOX: 'Product Name',
    STOCK_PRICES_TAB: 'STOCK / PRICES',
    CURRENT_STOCK: 'Current Stock',
    MIN_STOCK_TEXTBOX: 'Min Stock',
    MAX_STOCK_TEXTBOX: 'Max Stock',
    GENERAL_TAB: 'GENERAL',
    SCHEDULE_TYPE_COMBOBOX: 'Schedule Type',
    GST_COMBOBOX: 'GST',
    SAVE_PRODUCT_BUTTON: 'Save Product Ctrl S'
}

export const salesSelectors = {

    //PATIENT_INPUT: 'sales-patient-input',
    PATIENT_INPUT: '#sales_patient',
    MEDICINE_GRID_CONTAINER: 'sales-medicine-grid-sales-bill-container',
    PROMISE_ORDER_ADD_BUTTON: 'sales-promise-order-add-button',
    PROMISE_ORDER_SAVE_BUTTON: 'sales-promise-order-save-button',
    PRODUCT_TEXTBOX: 'Product',
    PROMISE_ORDER_QUANTITY: '[col-id="enteredQty"]',
    MODAL_OK_BUTTON: 'modal_ok_button',
    AUTOCOMPLETE_CLOSE_ICON: 'autocomplete-close-icon'
}