export const commonLocators = {
  modalContainer: 'modal-container',
}
export const footerLocators = {
  totalAmountLabel: 'sales-return-report-summary-total-amount-label',
  discountLabel: 'sales-return-report-summary-discount-label',
  totalAmountValue: 'sales-return-report-summary-total-amount-value',
  discountValue: 'sales-return-report-summary-discount-value',
  refreshButton: 'sales-return-report-refresh-button',
  exportDropdown: 'sales-return-export-report-dropdown'
};

export const autocompleteLocators = {
  invoiceAutocomplete: 'sales-return-invoice-autocomplete',
  printButton: 'sales-return-report-print-cta',
  deleteButton: 'sales-return-report-delete-cta',
  infoButton: 'sales-return-report-info-cta',
  editButton: 'sales-return-report-edit-cta',
  viewHistoryButton: 'sales-return-invoice-details-view-edit-history',
  viewHistorySlide: 'sales-return-edit-history-slide',
};


export const filterLocators = {
  filterButton: 'report-grid-filter-cta',
  filterContainer: 'filters-container',
  startDate: 'srr_filter_start_date',
  endDate: 'srr_filter_end_date',
  user: 'srr_filter_user',
  paymentModes: 'srr_filter_payment_modes',
  invoice: 'srr_filter_invoice',
  patient: 'srr_filter_patient',
  doctor: 'srr_filter_doctor',
  sortBy: 'srr_filter_sort_by',
  limit: 'srr_filter_limit',
  applyFilterButton: 'srr_apply_filter_button',
};

export const columnLocators = {
  columnButton: 'report-grid-column-cta',
  columnDrawer: 'report-grid-column-filter-drawer',
  cgstColumn: 'cgst-amount-cell',
  sgstColumn: 'sgst-amount-cell',
  igstColumn: 'igst-amount-cell',
  discountColumn: 'discount-amount-cell',
  totalColumn: 'total-amount-cell',
  taxableColumn: 'taxable-amount-cell',
  netGstColumn: 'net-gst-amount-cell',
};

export const apiAggregateTests = [
  {
    label: 'CGST amount',
    field: 'cgst_value',
    testId: columnLocators.cgstColumn,
  },
  {
    label: 'SGST amount',
    field: 'sgst_value',
    testId: columnLocators.sgstColumn,
  },
  {
    label: 'IGST amount',
    field: 'igst_value',
    testId: columnLocators.igstColumn,
  },
  {
    label: 'Net GST amount',
    field: 'net_gst_value',
    testId: columnLocators.netGstColumn,
  },
  {
    label: 'Discount amount',
    field: 'discount',
    testId: columnLocators.discountColumn,
  },
  {
    label: 'Taxable amount',
    field: 'taxable_amount',
    testId: columnLocators.taxableColumn,
  },
];
