export const searchAndAddMedicine = {
    SEARCH_FIELD: '[col-id="medicineNameDetailed"]',
    SEARCH_PRODUCT: "Search products you want to sell",
    SEARCHED_MEDICINE_LIST: '//div[@id="autocomplete-overlay"]/div',
    HIGHLIGHTED_ROW: '[aria-selected="true"][row-id="0"]',
    DELETE_SELECTED_BUTTON: 'Del Delete Selected',
    SALES_TAB: 'SALES'
}

export const homeSelectors = {
    SEARCH_TEXTBOX: 'Search here...',
    DASHBOARD_ICON: `[alt="Dashboard"]`
}

export const dashboardFilterSelectors = {
    USER_FILTER: '#dashboard_filter_user',
    START_DATE_PICKER: '#pp_date_picker_dashboard_filter_start_date',
    END_DATE_PICKER: '#pp_date_picker_dashboard_filter_end_date',
    GET_DATA_BUTTON: '#dashboard_get_data',
    REFRESH_BUTTON: 'Refresh Alt R',
    SALES_TITLE: 'SALES',
    DASHBOARD_TAB: 'DASHBOARD',
    CANCEL_ICON: 'CancelIcon'
}

export const salesByProductSelectors = {
    SALES_BY_PRODUCT: 'Sales by Product',
    SALES_AMT: 'sales-amt',
    TOTAL_AMT: 'total-amt',
    TOTAL_RETURN: 'total-return',
    ITEM_DISCOUNT: 'item-disc',
    MARGIN: 'margin',
    ROUND_OFF: 'round-off',
    PAYMENT_MODE_COMBOBOX: 'Payment Mode'
}

export const salesOrderSelectors = {
    SALES_ORDER: 'Sales Orders (B2C) [Ctrl+F1]',
    TOTAL_RETURN: 'total-return',
    ITEM_DISCOUNT: 'item-disc',
    ROUND_OFF: 'round-off',
    TOTAL_AMT: 'total-amt',
    SALES_AMT: 'sales-amt',
    SERVICE_ITEM: 'service-item'
}

export const salesReturnOrderSelectors = {
    SALES_RETURN_ORDERS: 'Sales Return Orders[Ctrl+F3]',
    TOTAL_AMOUNT: 'total-amount',
    ROW_ID: (i: number) => `[row-id="${i}"]`
}

export const commonFilterSelectors = {
    ALT_F_FILTER_BUTTON: 'Alt F Filter',
    START_DATE_TEXTBOX: 'Start Date',
    END_DATE_TEXTBOX: 'End Date',
    LIMIT_TEXTBOX: 'Limit',
    APPLY_FILTER: 'Apply Ctrl Enter'
}

export const columnSelectors = {
    COLUMN_SELECTOR_BUTTON: 'Alt O Columns',
    SELECT_ALL_CHECKBOX: 'Select All'
}

export const salesSummarySelectors = {
    TOTAL_SALES_VALUE: "total-sales-value",
    NET_SALES: "net-sales",
    NET_SALES_RETURN: "net-sales-return",
    NET_SALES_INCLUSIVE_OF_RETURNS: "net-sales-inclusive-of-returns",
    EARLIER_CREDIT_RECEIVED: "earlier-credit-received",
    CREDIT_SALES: "credit-sales"
}

export const salesDetailsSelectors = {
    DISCOUNT: "discount",
    EXTRA_DISCOUNT: "extra-discount",
    ROUND_OFF: "round-off",
    MARGIN: "margin",
    NET_COST_PRICE: "net-cost-price",
    MARGIN_PERCENTAGE: "margin-percentage",
    NO_OF_SALES_BILL: "no-of-sales-bill",
    SALES_DETAIL_STAGE_ORDER_TEXT: "[class*='SalesDashBoard_sales-dashboard-sales-detail-stage-order-text']"
}

export const returnDetailsSelectors = {
    TOTAL_RETURNS_IN_SALES_BILL: "total-returns-in-sales-bill",
    TOTAL_SALES_RETURN: "total-sales-return",
    NO_OF_BILLS_RETURNED: "no-of-bills-returned"
}

export const tooltipSelectors = {
    AVERAGE_SALES_VALUE_TOOLTIP: 'average-sales-value-tooltip',
    MARGIN_TOOLTIP: 'margin-tooltip',
    MARGIN_PERCENTAGE_TOOLTIP: 'margin-percentage-tooltip',
    CASH_TOOLTIP: 'CASH',
    NET_SALES_INCLUSIVE_OF_RETURNS_TOOLTIP: 'net-sales-inclusive-of-returns-tooltip',
    NET_SALES_RETURN_TOOLTIP: 'net-sales-return-tooltip',
    NET_SALES_TOOLTIP: 'net-sales-tooltip',
    TOTAL_SALES_VALUE_TOOLTIP: 'total-sales-value-tooltip',
    TOOLTIP_ICON: 'InfoOutlinedIcon',
    TOOLTIP: 'tooltip'
}

export const moneyReceivedSelectors = {
    CASH_AMOUNT: '//div[text()="CASH"]/following-sibling::div', //need data-testid
    CASH: 'CASH',
    EARLIER_CREDIT: '//div[text()="CASH"]/following-sibling::div' //need data-testid
}

export const grnPurchaseSelectors = {
    PURCHASE_INSIGHTS: 'Purchase Insights',
    PURCHASE_DETAILS: 'Purchase Details',
    RETURN_DETAILS: 'Return details',
    BILL_SUMMARY: 'Bill Summary',
    GRN_PURCHASE_TAB: 'GRN (PURCHASE)'
}

export const stockSelectors = {
    OTHER_STOCK_DETAILS: 'Other Stock Details',
    STOCK_VALUES: 'Stock Values',
    EXPIRED_STOCK: 'Expired Stock',
    STOCK_ADJUSTMENTS: 'Stock Adjustments',
    STOCK_TAB: 'STOCK'
}

export const paymentSelectors = {
    PAYMENT_SUMMARY: 'Payment Summary',
    AMOUNT_PAYABLE_TO_DISTRIBUTORS: 'Amount Payable to Distributors',
    RECEIVABLE_SUMMARY: 'Receivable Summary',
    AMOUNT_RECEIVABLE_FROM: 'Amount Receivable from',
    PAYMENTS_TAB: 'PAYMENTS'
}

export const modalSelectors = {
    CLOSE_TAB: '//img[@alt="close"]',
    DISCARD_BUTTON: '#modal_ok_button'
}
