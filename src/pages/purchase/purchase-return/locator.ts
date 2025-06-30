
export const purchaseReturnLocator = {
  PURCHASE_RETURN_DISTRIBUTOR_INPUT: 'purchase-return-distributor-input',
  DISTRIBUTOR_INPUT_TEXT: 'input[type="text"]',
  PURCHASE_RETURN_REASON: 'purchase-return-type-select',
  PURCHASE_RETURN_DEDUCTION_INPUT: 'purchase-return-deduction-input',
  PURCHASE_RETURN_DATE_PICKER: 'purchase-return-date-picker',
  PURCHASE_RETURN_REMARKS_INPUT: 'purchase-return-remarks-input',
  PURCHASE_RETURN_CD_SCHEME_SWITCH: 'purchase-return-cd-sch-switch',
  PURCHASE_RETURN_EDIT_TCS_SWITCH: 'purchase-return-tcs-switch',
  PURCHASE_RETURN_APPLY_GST_SWITCH: 'purchase-return-apply-gst-switch',
  PURCHASE_RETURN_PRINT_AND_RETURN_BUTTON: "purchase-return-print-and-return-button",
  PURCHASE_RETURN_SAVE_BILL_BUTTON: 'purchase-return-save-bill-button',
  PURCHASE_RETURN_EDIT_CD_CHECKBOX: 'purchase-return-edit-cd-checkbox',
  PURCHASE_RETURN_COLUMNS_DRAWER: 'purchase-return-product-grid-columns',
  PURCHASE_RETURN_DISTRIBUTOR_AUTOCOMPLETE: 'purchase-return-distributor-autocomplete',
  PURCHASE_RETURN_RETURN_TYPE_CHANGE_MODAL: 'purchase_return_return_type_change_modal',
  PURCHASE_RETURN_MODAL_CONFIRM_BUTTON: '[id="modal_ok_button"]',
  DISTRIBUTOR_SEARCH_GRID_ROW: '[col-id="distributorName"]',
  PURCHASE_RETURN_SAVE: '/service/private/v0/ims/return/save',
  PURCHASE_RETURN_SEARCH_FIELD: 'Search product you want to return',
  PRODUCT_NAME: 'purchase-return-product-name',
  PURCHASE_RETURN_REMARKS: '#purchase_return_remarks',
}

export const purchaseReturnSearchTableLocator = {
  PRODUCT_NAME: 'purchase-return-product-name',
  DISTRIBUTOR_SEARCH_GRID_ROW: '[col-id="distributorName"]'
}

export const purchaseReturnProductGridLocator = {
  PRODUCT_GRID_QUANTITY: 'purchase-return-quantity',
  COLUMN_DRAWER_SELECT_ALL_CHECKBOX: 'columns-select-all-checkbox',
  COLUMN_DRAWER_CHECKBOX: 'columns-select-checkbox-',
  PURCHASE_RETURN_CD_PERCENTAGE: 'purchase-return-cd-percentage',
  PURCHASE_RETURN_SCHEME: 'purchase-return-scheme',
  PURCHASE_RETURN_FOOTER_HSN: 'purchase-return-product-grid-footer-hsn',
  PURCHASE_RETURN_FOOTER_MFG: 'purchase-return-product-grid-footer-mfg',
  PURCHASE_RETURN_FOOTER_COMPOSITION: 'purchase-return-product-grid-footer-composition',
  PURCHASE_RETURN_ADD_BUTTON: 'purchase-return-product-grid-add-button',
  PURCHASE_RETURN_DELETE_BUTTON: 'purchase-return-product-grid-delete-button',
  PURCHASE_RETURN_TCS:'[col-id="tcs"]',
  PURCHASE_RETURN_FIRST_MEDICINE_CELL: '.ag-row[row-index="1"] .ag-cell[col-id="medicineNameDetailed"]',
  PURCHASE_RETURN_CHECKED_ITEMS_TOTAL:'purchase-return-checked-items-total',
  PURCHASE_RETURN_CHECKBOX_FIRST_ROW: 'purchase-return-checkbox-1',
  PURCHASE_RETURN_TOTAL_CELL:'[role="gridcell"][col-id="total"]',
  PURCHASE_RETURN_CHECKED_ITEMS_COUNT:'purchase-return-checked-items-count',
  PURCHASE_RETURN_QUANTITY_CELL:'[role="gridcell"][col-id="quantity"]'
}

export const purchaseReturnToastLocator = {
  PURCHASE_RETURN_PRINT_AND_RETURN_ERROR:'purchase-return-distributor-error',
  PURCHASE_RETURN_DELETE_ERROR:'purchase-return-product-grid-delete-product-error',
  PURCHASE_RETURN_FUTURE_DATE_ERROR:'purchase-return-future-date-error',
  PURCHASE_RETURN_BILL_SAVED_SUCCESSFULLY:'purchase-return-bill-saved-successfully',
  PURCHASE_RETURN_MAX_RETURNABLE_QUANTITY_ERROR:'purchase-return-max-returnable-quantity-error',
  PURCHASE_RETURN_VALIDATE_DISTRIBUTOR_ERROR:'purchase-return-error-toast-validate-distributor'
}

export const purchaseReturnBillSummaryLocator = {
  PURCHASE_RETURN_BILL_SUMMARY_CONTAINER:'purchase-return-bill-summary-container',
  PURCHASE_RETURN_BILL_SUMMARY_CONTENT:'purchase-return-bill-summary-content',
  PURCHASE_RETURN_BILL_SUMMARY_HEADER:'purchase-return-bill-summary-header',
  PURCHASE_RETURN_BILL_SUMMARY_ITEMS_QTY_LABEL:'purchase-return-bill-summary-items-qty-label',
  PURCHASE_RETURN_BILL_SUMMARY_ITEMS_QTY_VALUE:'purchase-return-bill-summary-items-qty-value',
  PURCHASE_RETURN_BILL_SUMMARY_MRP_LABEL:'purchase-return-bill-summary-mrp-label',
  PURCHASE_RETURN_BILL_SUMMARY_MRP_VALUE:'purchase-return-bill-summary-mrp-value',
  PURCHASE_RETURN_BILL_SUMMARY_DEDUCTION_LABEL:'purchase-return-bill-summary-deduction-label',
  PURCHASE_RETURN_BILL_SUMMARY_DEDUCTION_VALUE:'purchase-return-bill-summary-deduction-value',
  PURCHASE_RETURN_BILL_SUMMARY_EFFECTIVE_CP_LABEL:'purchase-return-bill-summary-effective-cp-label',
  PURCHASE_RETURN_BILL_SUMMARY_EFFECTIVE_CP_VALUE:'purchase-return-bill-summary-effective-cp-value',
  PURCHASE_RETURN_BILL_SUMMARY_GST_LABEL:'purchase-return-bill-summary-gst-label',
  PURCHASE_RETURN_BILL_SUMMARY_GST_VALUE:'purchase-return-bill-summary-gst-value',
  PURCHASE_RETURN_BILL_SUMMARY_CESS_LABEL:'purchase-return-bill-summary-cess-label',
  PURCHASE_RETURN_BILL_SUMMARY_CESS_VALUE:'purchase-return-bill-summary-cess-value',
  PURCHASE_RETURN_BILL_SUMMARY_TCS_LABEL:'purchase-return-bill-summary-tcs-label',
  PURCHASE_RETURN_BILL_SUMMARY_TCS_VALUE:'purchase-return-bill-summary-tcs-value',
  PURCHASE_RETURN_BILL_SUMMARY_AVAILABLE_CN_LABEL:'purchase-return-bill-summary-available-cn-label',
  PURCHASE_RETURN_BILL_SUMMARY_AVAILABLE_CN_VALUE:'purchase-return-bill-summary-available-cn-value',
  PURCHASE_RETURN_BILL_SUMMARY_ROUNDOFF_LABEL:'purchase-return-bill-summary-roundoff-label',
  PURCHASE_RETURN_BILL_SUMMARY_ROUNDOFF_VALUE:'purchase-return-bill-summary-roundoff-value',
  PURCHASE_RETURN_BILL_SUMMARY_BILL_AMOUNT_LABEL:'purchase-return-bill-summary-bill-amount-label',
  PURCHASE_RETURN_BILL_SUMMARY_BILL_AMOUNT_VALUE:'purchase-return-bill-summary-bill-amount-value',
  PURCHASE_RETURN_TOTAL_VALUE:'purchase-return-total-value',
  PURCHASE_RETURN_BILL_SUMMARY_BUTTON:'purchase-return-bill-summary-button'
}

export const purchaseReturnColumnsLocator = {
  PURCHASE_RETURN_COLUMNS_CD_RS:'columns-select-checkbox-CD rs.',
  PURCHASE_RETURN_COLUMNS_CD_PERCENT:'columns-select-checkbox-CD %',
  PURCHASE_RETURN_COLUMNS_SCHEME:'columns-select-checkbox-Sch'
}

