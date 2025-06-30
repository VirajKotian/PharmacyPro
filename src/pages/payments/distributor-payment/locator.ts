export const distributorPaymentSelector = {
    COLUMNS_BUTTON: 'Columns',
    DELETE_BUTTON: 'Delete',
    FULL_PAYMENT_BUTTON: 'Full Payment',
    PARTIAL_PAYMENT_BUTTON: 'Partial Payment',
    TOTAL_VALUE: '[class*="DistributorPaymentGrid_product-grid-total-value"]',
    MORE_DETAILS_BUTTON: 'More Details',
    LESS_DETAILS_BUTTON: 'Less Details',

}

export const footerSelectors = {
    DISTRIBUTOR_NAME: '#dist_payment_distributor',
    START_DATE: '#pp_date_picker_dist_payment_start_date',
    END_DATE: '#pp_date_picker_dist_payment_end_date',
    PAYMENT_INVOICE: '#dist_payment_invoice',
    PAYMENT_DATE: '#pp_date_picker_dist_payment_payment_date',
    PAYMENT_REMARK: '#dist_payment_remarks',
    PAYMENT_MODE: '#payment-modes-select',
    PRINT_AND_SAVE_BUTTON: '#distributor_payment_print_and_save',
    SAVE_BUTTON: '#distributor_payment_save',
    PAYMENT_TXN_ID: '#payment-ref-id',
    PAYEE_NAME: '#payee-name',
    BANK_NAME: '#bank-name',
    CHEQUE_DATE: '#pp_date_picker_payment-date',
    ACCOUNT_NUMBER: '#account-number',
    IFSC_CODE: '#ifsc-code',
}

export const invoiceDrawerSelectors = {
    CHECKBOX_LIST: '[class*="PrivateSwitchBase-input css"]',
    INSERT_SELECTED_BUTTON: '//button[text()="Insert Selected"]',
    INVOICE_COLUMN: '[role=columnheader][col-id="invoice"]',
    DATE_COLUMN: '[role=columnheader][col-id="businessDate"]',
    TOTAL_COLUMN: '[role=columnheader][col-id="amount"]',
    PENDING_COLUMN: '[role=columnheader][col-id="pending"]',
    REMARK_COLUMN: '[role=columnheader][col-id="remarks"]',
    INVOICE_ROWS: '[role=gridcell][col-id="invoice"]',
    DATE_ROWS: '[role=gridcell][col-id="businessDate"]',
    TOTAL_ROWS: '[role=gridcell][col-id="amount"]',
    PENDING_ROWS: '[role=gridcell][col-id="pending"]',
    REMARK_ROWS: '[role=gridcell][col-id="remarks"]',
}

export const billSummarySelectors = {
    BILL_SUMMARY_CONTAINER: '[class="react-swipeable-view-container"]',

}

