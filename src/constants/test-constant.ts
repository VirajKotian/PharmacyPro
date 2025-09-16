export const gstValues = [0, 2.5, 6, 9, 14]
export const expiryAlertImage = '/static/media/ad1.f0c66cf83222a42e177b.jpg'

export const columns = {
  columnOptions: [
    'Sr.',
    'Source Product Name',
    'Product',
    'Batch',
    'Expiry',
    'HSN',
    'Rate',
    'MRP',
    'Margin',
    'Qty',
    'Free',
    'CGST',
    'SGST',
    'CESS %',
    'CD %',
    'CD ₹',
    'TCS ₹',
    'Sch ₹',
    'Sch %',
    'Net ₹',
    'Barcode',
    'Gross Total ₹'
  ],

  disabledButCheckedColumns: [
    'Sr.',
    'Product',
    'Batch',
    'Expiry',
    'Rate',
    'MRP',
    'Qty',
    'Net ₹'
  ],

  enabledAndCheckedColumns: [
    'Free',
    'CGST',
    'SGST',
    'CESS %',
    'CD %',
    'CD ₹',
    'Sch ₹',
    'Sch %'
  ],

  uncheckedColumns: [
    'Source Product Name',
    'HSN',
    'Margin',
    'TCS ₹',
    'Barcode',
    'Gross Total ₹'
  ],

  defaultColumns: [
    'Sr.',
    'Product',
    'Batch',
    'Expiry',
    'Rate',
    'MRP',
    'Qty',
    'Free',
    'CGST',
    'SGST',
    'CESS %',
    'CD %',
    'CD ₹',
    'Sch ₹',
    'Sch %',
    'Net ₹'
  ],
  salesColumns: [
    'Sr.',
    'Product',
    'Batch',
    'Expiry',
    'Rate',
    'MRP',
    'Qty',
    'Free'
  ]
}
export const salesColumns = {
  uncheckedColumns: [
    'Source Product Name',
    'HSN',
    'Margin',
    'TCS ₹',
    'Barcode',
    'Gross Total ₹'
  ],
  columnOptions: [
    'Sr.',
    'Product',
    'Batch',
    'Expiry',
    'Barcode',
    'Qty',
    'SP ₹',
    'MRP ₹',
    'CESS %',
    'Margin%',
    'Disc %',
    'Loose',
    'GST %',
    'Net GST ₹',
    'Total ₹'
  ],
  defaultColumns: [
    'Sr.',
    'Product',
    'Batch',
    'Expiry',
    'Barcode',
    'Qty',
    'SP ₹',
    'MRP ₹',
    'CESS %',
    'Margin%',
    'Disc %',
    'Loose',
    'Net GST ₹',
    'Total ₹'
  ],
  byDefaultColumns: [
    'Sr.',
    'Product',
    'Batch',
    'Expiry',
    'Barcode',
    'Qty',
    'Disc %',
    'Loose',
    'Total ₹'
  ]
}

export const multiPaymentModes = [
  'CASH',
  'UPI',
  'CARD',
  'CHEQUE',
  'CREDIT',
  'NEFT',
  'RTGS',
  'IMPS',
  'PAYTM',
  'PHONEPE',
  'GPAY',
  'MOBIKWIK'
]

export const billSummary = [
  'Bill Summary',
  'Outstanding',
  '₹0.00',
  'Items/Qty',
  '0/0',
  'Margin (%)',
  '0',
  'Bill Amount',
  '₹0.00',
  'Discount',
  '₹0.00',
  'Extra Discount',
  '₹0.00',
  'Service Item',
  '₹0.00',
  'Round-off',
  '₹0.00'
]

export const purchaseBillSummary = [
  'Bill Summary', 'Items/qty',
  '0/0',          'Gross Total',
  '₹0.00',        'Scheme Rs',
  '₹0.00',        'CD Rs',
  '₹0.00',        'Tax Total',
  '₹0.00',        'TCS Rs',
  '₹0.00',        'Net Total',
  '₹0.00',        'Round Off',
  '₹0.00',        'Cess',
  '₹0.00'
]

export const errorMessageList = () => {
  return {
    getGSTErrorMessage: (getRandomMedicineName: string) =>
      `Please enter a valid GST for ${getRandomMedicineName}.`,
    getExpiryErrorMessage: `Expiry cannot be less than`,
    getMarginErrorMessage: (getRandomMedicineName: string) =>
      `Margin of ${getRandomMedicineName} cannot be negative.`,
    getDistributorErrorMessage: 'Please select a distributor',
    getInvoiceErrorMessage: 'Please enter a valid invoice.',
    getBatchErrorMessage: (getRandomMedicineName: string) =>
      `Please enter the batch number for ${getRandomMedicineName}`,
    getBatchExpiryMessage: (getRandomMedicineName: string) =>
      `Please enter a valid batch expiry for ${getRandomMedicineName}`,
    getRateErrorMessage: (getRandomMedicineName: string) =>
      `Please enter a valid Rate for ${getRandomMedicineName}`,
    getMRPErrorMessage: (getRandomMedicineName: string) =>
      `Please enter a valid MRP for ${getRandomMedicineName}`,
    getQuantityErrorMessage: (getRandomMedicineName: string) =>
      `Please enter a valid quantity for ${getRandomMedicineName}`,
    getGstErrorMessage: (getRandomMedicineName: string) =>
      `Please enter a valid GST for ${getRandomMedicineName}.`,
    getFutureDateErrorMessage: "Future date is not allowed",
    getDeleteProductMessage: "Please select a product to delete",
    getPatientNameErrorMessage: "Please enter a valid patient name",
    getPatientPhoneNumberErrorMessage:
      "Please enter a valid 10 digit mobile number.",
    getFatherHusbandNameErrorMessage: "Please enter a father/husband name",
    getRegistrationNoErrorMessage: "Please enter a valid registration number",
    getDiagnosedOnErrorMessage: "Please enter a valid diagnosis on date",
    getTreatmentFromErrorMessage: "Please enter a valid treatment from date",
    getPrescriptionDateErrorMessage: "Please enter a valid prescription date",
    getDispensingMediumErrorMessage: "Please enter the dispensing medium",
    getDispensingDaysErrorMessage: "Please enter the dispensing days",
    getTreatingMedicalErrorMessage: "Please enter a treating medical",
    medicineIDNotMatch: "Both medicine IDs are the same, skipping assertion.",
    getInvalidGstinErrorMessage: "Please enter a valid GSTIN",
    getDoctorMobileErrorMessage: 'Please enter a valid 10 digit mobile number.',
    getPatientNameOnReturnErrorMessage: 'Patient name is mandatory for return',
    getinvalidFileFormatMessage: 'Only .xlsx, .xls, and .csv files are allowed',
    getDistributorNameErrorMessage: "Please enter a distributor name",
    getInvalidPasswordMessage: 'Invalid Password',
    getPurchaseReturnDeleteErrorMessage: 'Please select a product to delete',
    getPurchaseReturnFutureDateErrorMessage: 'Future date is not allowed',
    // New APO error messages
    getTransactionTypeErrorMessage: 'Please select Transaction Type.',
    getSincePastDaysErrorMessage: 'Please enter a valid number of past days',
    getAssignDistributorErrorMessage: 'Please assign a distributor for placing the order for this product',
    getNoSuchInvoiceErrorMessage: 'No such invoice present in the current financial year',
  };
};


export const warnMessageList = () => {
  return {
    getSubstituteErrorMessage: 'Please add a product to view Substitutes',

    getReturnModeErrorMessage: 'Return Mode is ON',
    getPatientRequiredErrorMessage: 'Please enter a Patient.',
    getPatientAddressRequiredErrorMessage: 'Please enter patient address.',
    getProductNotAvailableErrorMessage: 'Product is not available',
    getDeleteProductErrorMessage: 'Please select a product to delete',
    getBackDateNotAllowedErrorMessage: 'Future or Past dates are not allowed',
    getRemarksRequiredErrorMessage: 'Please add remarks',
    getReturnProductNotAvailableErrorMessage: 'Cannot return as the products highlighted are already returned or not sold to the patient.',
    getExtraDiscountToastMessage: 'Extra discount given at the time of sales will not be applied for the below invoices:',
    getReturnPatientRequiredErrorMessage: 'Please select a patient',
    getinvalidFileFormatMessage: 'Only .xlsx, .xls, and .csv files are allowed',
    getDistributorNameErrorMessage: "Please enter a distributor name",
    getFutureDateErrorMessage: 'Future date is not allowed',
    getDeleteProductMessage: 'Please select a product to delete',
    getPatientNameErrorMessage: 'Please enter a valid patient name',
    getPatientPhoneNumberErrorMessage:
      'Please enter a valid 10 digit mobile number.',
    getFatherHusbandNameErrorMessage: 'Please enter a father/husband name',
    getRegistrationNoErrorMessage: 'Please enter a valid registration number',
    getDiagnosedOnErrorMessage: 'Please enter a valid diagnosis on date',
    getTreatmentFromErrorMessage: 'Please enter a valid treatment from date',
    getPrescriptionDateErrorMessage: 'Please enter a valid prescription date',
    getDispensingMediumErrorMessage: 'Please enter the dispensing medium',
    getDispensingDaysErrorMessage: 'Please enter the dispensing days',
    getTreatingMedicalErrorMessage: 'Please enter a treating medical',
    medicineIDNotMatch: 'Both medicine IDs are the same, skipping assertion.',
    getInvalidGstinErrorMessage: "Please enter a valid GSTIN",
    getDoctorMobileErrorMessage: 'Please enter a valid 10 digit mobile number.',
    getPatientNameOnReturnErrorMessage: 'Patient name is mandatory for return',
    getPurchaseReturnDistributorErrorMessage: 'Please select a distributor',
    getPurchaseReturnDeleteErrorMessage: 'Please select a product to delete',
    getPurchaseReturnFutureDateErrorMessage: 'Future date is not allowed',
    getPurchaseReturnMaxReturnableQuantityErrorMessage: 'Quantity cannot be greater than 10',
    getPurchaseReturnDistributorValidationMessage: (distributorName: string) => `This batch was not purchased from ${distributorName}`,
    getPleaseSelectProductsMessage: 'Please select products.',
    getSelectAtLeastOneProductMessage: 'Please select at least one product to save the order.'

  }
}

export const successMessageList = () => {
  return {
    getPurchasedMessage: `Successfully purchased`,
    getFileDownloadedMessage: `File will be downloaded shortly`,
    getdistributorUpdatedMessage: 'Distributor updated successfully',
    getDeleteSuccessMessage: 'Successfully deleted',
    getBillPrintedSuccessMessage: 'Bill printed successfully',
    getDoctorUpdatedSuccessMessage: 'Doctor updated successfully',
    getBillSavedSuccessfully: "Bill saved successfully",
    getPatientUpdatedMessage: "Patient updated successfully",
    getPurchaseReturnBillSavedSuccessfullyMessage: 'Bill Saved Successfully',
    getSalesReturnSuccessMessage: 'Product(s) returned successfully',
    getPOSuccessfullyPlacedMessage: (distributorName: string) => `PO successfully placed to ${distributorName}`,
    getProductAddedToShortBookMessage: 'Product added to short book',
    getPromiseOrderSavedMessage: 'Promise Order Saved.',
  };
};

export const infoMessageList = () => {
  return {
    getBillAlreadyOpenMessage: 'Requested bill is already open in one tab'
  }
}

export const DeleteConfirmLabel = 'Are you sure you want to delete the record?'
export const RemoveSelectedMedicineConfirmLabel = 'Are you sure you want to remove selected medicine?'

export const searchMessage = () => {
  return {
    getDoctorMessage: "Seems like a new Doctor",
    getNoPrescriptionMessage: "NO FREQUENTLY PRESCRIBED MEDICINE",
    getPatientUpdatedMessage: "Patient updated successfully",
    getBillSavedSuccessfully: "Bill saved successfully",
    getDoctorUpdatedSuccessMessage: "Doctor updated successfully",
    getSalesReturnSuccessMessage: 'Product(s) returned successfully',
    getKeyboardShortcutsMessage: 'Keyboard Shortcuts'
  }
}

export const salesErrorToastMsgList = () => {
  return {
    getDiscountPercentErrorMessage: "Discount cannot be greater than 99",
    getNoMedicineSaveBillErrorMessage: 'Please add product',
    getZeroQuantityErrorMessage: (getMedicineName: string) => `Please enter quantity for ${getMedicineName}.`,
    getSalesRateErrorMessage: (getMedicineName: string) => `Sell Rate cannot be less than Landing Price for ${getMedicineName}`,
    getQuantityGreaterThanStockErrorMessage: (getMedicineName: string) => `Quantity greater than total stock for ${getMedicineName}`,
    getPatientRequiredCreditErrorMessage: 'Patient name is mandatory for CREDIT sales.',
    getCreditErrorMessage: 'Please add credit limit first.',
    getQuantityMoreThanStockErrorMessage: (getMedicineName: string) => `Entered quantity for ${getMedicineName} cannot be more than total stock`,
    getMultiPaymentAmounttErrorMessage: 'Insufficient amount entered.',
    getMultipaymentRefIdErrorMessage: 'Please enter a valid payment reference id.',


  };
};

export const searchConstants = () => {
  return {
    SALES_BILL_SEARCH_FIELD: 'Search products you want to sell',
    SALES_RETURN_SEARCH_FIELD: 'Search product the customer wants to return or type # to search invoice',
    PURCHASE_RETURN_SEARCH_FIELD: 'Search product you want to return',
    PURCHASE_BILL_SEARCH_FIELD: 'Search products you want to buy'
  }
}

export const testUtils = {
  footerlabels: [
    'Purchase Amt',
    'Credit',
    'Bill Amt',
    'Tax',
    'Round off',
    'Total Pending'
  ],
  shortcutkeys: [
    'AltO',
    'CtrlE',
    'Del',
    'Enter/Ctrli',
    'AltP',
    'CtrlK',
    'AltF'
  ],
  exportasoptions: ['CSV', 'PDF'],
  allColumns: [
    'Id',
    'Distributor',
    'Date',
    'Invoice',
    'Amount ₹',
    'Pending ₹',
    'Due Days',
    'CD ₹',
    'Tax ₹',
    'User',
    'Distributor Id',
    'Challan Number',
    'User Full Name',
    'Pay Status',
    'MRP ₹',
    'Ex. Disc ₹',
    'Status',
    'Credit Note Amount ₹',
    'Amt w/o Disc ₹',
    'R. Off ₹',
    'Terminal',
    'Shift Id'
  ],
  defaultColumns: [
    'Id',
    'Distributor',
    'Date',
    'Invoice',
    'Amount ₹',
    'Pending ₹',
    'Due Days',
    'CD ₹',
    'Tax ₹',
    'User',
    'Pay Status',
    'MRP ₹',
    'Ex. Disc ₹',
    'Status',
    'Credit Note Amount ₹',
    'Amt w/o Disc ₹',
    'R. Off ₹',
    'Terminal'
  ],
  orderstatusoptions: ['ALL', 'PUBLISHED', 'CHALLAN'],
  paymentstatusoption: ['ALL', 'PAID', 'UNPAID'],
  limit: '100',
  invoiceDetailColumns: [
    'Product',
    'Batch',
    'Exp',
    'MRP ₹',
    'CP ₹',
    'Disc ₹',
    'Qty',
    'Scheme ₹',
    'Scheme %',
    'Free',
    'Net GST ₹'
  ],
  printBarcodeColumns: [
    '',
    'Product',
    'Qty',
    'Free',
    'Manufacturer',
    'Batch',
    'MRP',
    'Print(Max of Purc & Print Qty)'
  ],
  purchaseOrderColumnsList: [
    'Id',
    'Distributor Id',
    'Distributor',
    'Date',
    'Invoice',
    'Challan Number',
    'Amount ₹',
    'Pending ₹',
    'Due Days',
    'CD ₹',
    'Tax ₹',
    'User',
    'User Full Name',
    'Pay Status',
    'MRP ₹',
    'Ex. Disc ₹',
    'Status',
    'Credit Note Amount ₹',
    'Amt w/o Disc ₹',
    'R. Off ₹',
    'Terminal',
    'Shift Id'
  ],
  paymentModeOptions: [
    'CASH',
    'UPI',
    'CARD',
    'CHEQUE',
    'CREDIT',
    'NEFT',
    'RTGS',
    'IMPS',
    'PAYTM',
    'PHONEPE',
    'GPAY',
    'MOBIKWIK',
    'MULTI'
  ],
  additionalShortcutText: [
    'Shortcut List',
    'Search',
    'Add Batch',
    'Patient/Doctor/Product Info',
    'Promise Order',
    'Add to Short Book'
  ],
  addServiceItemLabels: ['Add Service Items', 'Services Total', 'Bill Total'],
  patientProfileSectionLabels: [
    'Order Details',
    'Frequently Bought Product',
    'Active Promise Order',
    'Scheduled Order'
  ],
  orderDetailColumns: [
    'Invoice No',
    'Doctor',
    'Round Off ₹',
    'Ex. Disc ₹',
    'Disc ₹',
    'Order Date',
    'Payment Mode',
    'Total',
    'Remarks'
  ],
  shortcutLabels: ['To view Details', 'To go back'],
  uploadPrescriptionLabels: [
    'No Prescriptions Uploaded',
    'You can upload or capture image to proceed'
  ],
  frequentlyBoughtProductColumns: [
    'Product',
    'Sold Quantity',
    'Last Purchase Date',
    'Frequency',
    'Last 5 Invoices'
  ],
  scheduleOrderColumns: [
    'Id',
    'Title',
    'Scheduled Start Date',
    'Scheduled End Date',
    'Products'
  ],
  promiseOrderColumns: ['Product', 'Promised On', 'Quantity', 'Loose', 'Status'],
  newDistributorLabels: ['Quick Add', 'Add New Distributor'],
  newDistributorColumns: ['Name', 'Address', 'Identifier'],
  calculationType: ['Landing Price is inclusive of discount', 'Landing Price is before discount'],
  gstType: ['GST Regular', 'GST Composition', 'GST Unregistered'],
  stateCode: ['01 - JAMMU & KASHMIR', '02 - HIMACHAL PRADESH', '03 - PUNJAB', '04 - CHANDIGARH', '05 - UTTARAKHAND', '06 - HARYANA', '07 - DELHI', '08 - RAJASTHAN', '09 - UTTAR PRADESH PRADESH', '10 - BIHAR', '11 - SIKKIM', '12 - ARUNACHAL PRADESH', '13 - NAGALAND', '14 - MANIPUR', '15 - MIZORAM', '16 - TRIPURA', '17 - MEGHLAYA', '18 - ASSAM', '19 - WEST BENGAL', '20 - JHARKHAND', '21 - ODISHA', '22 - CHATTISGARH', '23 - MADHYA PRADESH', '24 - GUJARAT', '25 - DAMAN AND DIU', '26 - DADRA AND NAGAR HAVELI', '27 - MAHARASHTRA', '28 - ANDHRA PRADESH (BEFORE DIVISION)', '29 - KARNATAKA', '30 - GOA', '31 - LAKSHWADEEP', '32 - KERALA', '33 - TAMIL NADU', '34 - PUDUCHERRY', '35 - ANDAMAN AND NICOBAR ISLANDS', '36 - TELANGANA', '37 - ANDHRA PRADESH (NEW)'],
  paymentType: ['Debit', 'Credit'],
  distributorDetailsLabels: ['Pending Amount', 'Pending Invoice', 'Credit Cycle in Days', 'Average Invoice Amt', 'Last Payment Amt', 'Last Payment Date', 'Last Invoice Amt', 'Total CN Amt'],
  billOutstandingColumns: ['Invoice No', 'Due Days', 'Amount ₹'],
  paymentDetailsColumns: ['Type', 'Date', 'Transaction No', 'Amount ₹'],
  creditNoteColumns: ['CN No', 'Amount ₹'],
  purchaseCreditNoteColumns: ['Invoice', 'Date', 'Total Amount ₹', 'Pending Amount ₹', 'Amount Captured ₹', 'Resolved'],
  purchaseReturninvoiceColumns: ['Product', 'Manufacturer', 'Batch', 'Qty', 'Expiry', 'CP₹', 'MRP₹'],
  distributorPaymentInvoiceColumn: ['Invoice', 'Date', 'Total ₹', 'Pending ₹', 'Remark'],
  substitutesColumns: ['Product', 'Manufacturer', 'Pack', 'Category', 'Rack', 'MRP ₹', 'Expiry', 'Stock', 'Product'],
  transactionColumns: ['Distributor', 'Landing Price ₹', 'MRP ₹', 'Invoice'],
  setDetailsColumns: ['Product', 'Manufacturer', 'Category', 'CP ₹', 'Eff. CP ₹', 'MRP', 'Disc %', 'Selling Rate', 'Force SR', 'Markup %', 'Rack 1', 'Rack 2'],
  distributorPaymentColumns: ['Invoice', 'Date', 'Invoice Amt', 'Pending Amt', 'Remarks', 'Payment ₹', 'Disc ₹', 'Fine ₹', 'Total Payable', 'Full Payment'],
  purchaseInvoiceColumns: ['Product', 'Batch', 'Exp', 'MRP ₹', 'CP ₹', 'Disc ₹', 'Qty', 'Scheme ₹', 'Scheme %', 'Free', 'Net GST ₹'],
  stockAuditColumnHeaders: ['Sr.', 'Product', 'Batch', 'Barcode', 'Expiry', 'Rate', 'Rack 1', 'Rack 2', 'Pack Qty.', 'Scanned Qty', 'Scanned Loose', 'Remarks'],
}


export const patientConstants = {
  NEW_PATIENT_TEXT: 'Seems like a new patient'
}

export const maximumDiscount = 99;


export const salesOrderFilterPaymentModes = [
  'CASH',
  'UPI',
  'CARD',
  'CHEQUE',
  'CREDIT',
  'NEFT',
  'RTGS',
  'IMPS',
  'PAYTM',
  'PHONEPE',
  'GPAY',
  'MOBIKWIK'
];

export const salesOrderColumns = {
  defaultColumns: [
    'Invoice',
    'Patient',
    'Doctor',
    'Invoice Date',
    'Payment',
    'Status',
    'Sales Amt ₹',
    'Disc ₹',
    'Ex. Disc ₹',
    'R. Off ₹',
    'Net Profit ₹',
    'Total Amt ₹',
    'Total Service Amt ₹',
    'T. Return ₹',
    'User Full Name',
    'Terminal'
  ],

  allColumns: [
    "Created Date",
    "Delivery Status",
    "Disc ₹",
    "Doctor",
    "Ex. Disc ₹",
    "Fulfillment Method",
    "Invoice",
    "Invoice Date",
    "Net Profit ₹",
    "Online Order Id",
    "Order Type",
    "Patient",
    "Payment",
    "R. Off ₹",
    "Remarks",
    "Sales Amt ₹",
    "Shift Id",
    "Order Id",
    "Status",
    "T. Return ₹",
    "Terminal",
    "Total Amt ₹",
    "Total Service Amt ₹",
    "User",
    "User Full Name",
  ],

  EnabledColumns: [
    "Doctor",
    "Invoice",
    "Invoice Date",
    "Net Profit ₹",
    "Patient",
    "Payment",
    "Sales Amt ₹",
    "Status",
    "Total Amt ₹",
  ]

}

export const SalesOrderfooterValues = [
  'salesAmountValue',
  'itemDiscountValue',
  'extraDiscountValue',
  'roundOffValue',
  'totalTaxValue',
  'totalReturnValue',
  'totalAmountValue',
  'netProfitValue'
];

export const columnFilterOptions = [
  'Contains',
  'Not contains',
  'Equals',
  'Not equal',
  'Starts with',
  'Ends with'
];

export const columnFilterDateOptions = [
  'Equals',
  'Greater than',
  'Less than',
  'Not equal',
  'In range'
];
export const salesReturnColumns = {
  columnOptions: [
    'Sr.',
    'Product',
    'Batch',
    'Barcode',
    'Invoice',
    'Disc %',
    'Quantity',
    'Loose',
    'MRP',
    'SP',
    'Net GST',
    'CESS',
    'Expiry',
    'Total',
  ],
  lockedColumns: [
    'Sr.',
    'Product',
    'Batch',
    'Invoice',
    'Quantity',
    'Total',
  ],
  unlockedColumns: [
    'Barcode',
    'Disc %',
    'Loose',
    'MRP',
    'SP',
    'Net GST',
    'CESS',
    'Expiry',
  ],
}

export enum constantData {
  STATUS = 200,
  RESPONSE_STATUS = 'success',
  HEADER_TEXT = 'Please enter password to proceed.',
  DELETE_HEADER_TEXT = 'Are you sure you want to delete the record?',
  DELETE_TOAST_MSG = 'Successfully deleted',
  INVALID_PASSWORD_TOAST_MSG = 'Invalid Password',
  PURCHASE_TAB_TITLE = 'PPurchase',
  PRINT_BARCODE_SUCCESS_TOAST_MSG = 'File will be downloaded shortly',
  MAXIMUM_DISCOUNT_WARNING_MSG = 'Maximum discount cannot be more than',
  FUTURE_DATE_WARNING_MSG = 'Future or Past dates are not allowed',
  SELECT_PATIENT_WARNING_MSG = 'Please select a patient first.',
  SUCCESSFULL_SALES_TOAST_MSG = 'Bill saved successfully',
  SUCCESSFULL_SCHEDULE_TOAST_MSG = 'Bill saved and order scheduled successfully',
  PRINT_SUCCESS_TOAST_MSG = 'Bill printed successfully',
  SCHEDULE_ORDER_WARNING_MSG = 'Patient phone number is required to schedule the order.',
  CAPTURE_SCREENSHOT_MODAL_HEADER_TEXT = 'Are you sure you want save this prescription?',
  PROMISE_ORDER_WARNING_MSG = 'Please select atleast one product to resolve',
  PROMISE_ORDER_RESOLVE_SUCCESS_MSG = 'Resolved Successfully',
  PROMISE_ORDER_DELETE_MSG = 'Deleted Successfully',
  DISTRIBUTOR_UPDATED_SUCCESS_MSG = 'Distributor updated successfully',
  DISTRIBUTOR_DETAILS_HEADER = 'Distributor Details',
  BILL_OUTSTANDING_HEADER = 'Bill Outstanding',
  PAYMENT_DETAILS_HEADER = 'Payment Details',
  CREDIT_NOTE_HEADER = 'Credit Note',
  DISTRIBUTOR_PAYMENT_INVOICE_WARNING_MSG = 'Please select invoice to delete.',
  DISTRIBUTOR_PAYMENT_SUCCESS_MSG = 'Successfully Paid',
  DUE_DAYS_TEXT = '0 days remaining',
  PURCHASE_RETURN_BILL_SAVED_SUCCESSFULLY = 'purchase-return-bill-saved-successfully',
  PURCHASE_RETURN_BILL_SAVED_SUCCESSFULLY_MESSAGE = 'Bill Saved Successfully',
  REMOVE_DISTRIBUTOR_MODAL_HEADER_TEXT = 'You are about to change distributor, any unsaved changes will be lost. Do you wish to proceed?',
  PRODUCT_UPDATE_SUCCESS_TOAST_MSG = 'Product updated successfully',
  MAXIMUM_STOCK_WARNING_MSG = 'Max stock should be greater than min stock',
  MERGE_PRODUCT_MODAL_TITLE = 'Merge Product',
  INVALID_PRESCRIPTION_TOAST_MSG = 'Filename cannot contain more than one dot',
  SHORT_BOOK_SUCCESS_TOAST_MSG = 'Product added to short book',
  SET_DETAILS_HEADER_TEXT = 'Set Details',
  SET_DETAILS_TOAST_MSG = 'Product details saved successfully',
  INVALID_DISTRIBUTOR_PAYMENT_TOAST_MSG = 'Please Enter a valid payment amount for invoice :',
  STOCK_AUDIT_PLACEHOLDER_TEXT = 'Scan or search products you want to audit',
  STOCK_AUDIT_DELETE_WARNING_MSG = 'Please select a product to delete',
  STOCK_AUDIT_ADD_PRODUCT_WARNING_MSG = 'Please add a product.',
  CHALLAN_ORDER_DELETE_SUCCESS_MSG = 'Successfully deleted.',
  CHALLAN_DISTRIBUTOR_FILTER_PLACEHOLDER_TEXT = 'Search distributor here',
  CHALLAN_ORDER_STATUS = 'ALL',
  CHALLAN_ORDER_PAYMENT_STATUS = 'ALL',
  CHALLAN_ORDER_STATUS_CHALLAN = 'CHALLAN',
  PURCHASE_RETURN_GST_SORT_BY_VALUE = 'Created Date',
  PURCHASE_RETURN_GST_SORT_BY_VALUE_DEFAULT = 'Transaction Date',
  PURCHASE_RETURN_GST_FILTER_PLACEHOLDER_TEXT = 'Search distributor here',
}

export const salesReturnOrdersReportColumns = {
  columnOptions: [
    'Locked',
    'Invoice',
    'Patient',
    'Pat Identifier',
    'Bill Acc',
    'Date',
    'Payment',
    'CGST ₹',
    'SGST ₹',
    'IGST ₹',
    'CESS ₹',
    'Total Amt ₹',
    'Net GST ₹',
    '0 GST ₹',
    '5 GST ₹',
    '12 GST ₹',
    '18 GST ₹',
    '28 GST ₹',
    'Oth GST ₹',
    'Taxable Amt ₹',
    'Discount ₹',
    'R. Off ₹',
    'User',
    'User Full Name',
    'Remarks',
    'Sales Invoice',
    'Sales Payment Mode',
    'Patient Id',
    'Entity Id',
    'Doctor',
    'Terminal',
    'Shift Id'
  ],
  defaultColumns: [
    'Invoice',
    'Patient',
    'Date',
    'Payment',
    'CGST ₹',
    'SGST ₹',
    'IGST ₹',
    'Total Amt ₹',
    'Net GST ₹',
    'Taxable Amt ₹',
    'Discount ₹',
    'R. Off ₹',
    'Remarks',
    'Terminal'
  ],
  lockedColumns: [
    'Invoice',
    'Patient',
    'Date',
    'Total Amt ₹',
  ],
  unlockedColumns: [
    'Locked',
    'Pat Identifier',
    'Bill Acc',
    'Payment',
    'CGST ₹',
    'SGST ₹',
    'IGST ₹',
    'CESS ₹',
    'Net GST ₹',
    '0 GST ₹',
    '5 GST ₹',
    '12 GST ₹',
    '18 GST ₹',
    '28 GST ₹',
    'Oth GST ₹',
    'Taxable Amt ₹',
    'Discount ₹',
    'R. Off ₹',
    'User',
    'User Full Name',
    'Remarks',
    'Sales Invoice',
    'Sales Payment Mode',
    'Patient Id',
    'Entity Id',
    'Doctor',
    'Terminal',
    'Shift Id'
  ]
}

export const salesReturnGstReportColumns = {
  columnOptions: [
    'Invoice',
    'Return Order Id',
    'Patient',
    'Date',
    'CGST ₹',
    'SGST ₹',
    'IGST ₹',
    'CESS ₹',
    'NET GST ₹',
    'Amount ₹',
    '0 GST ₹',
    '0 AMT ₹',
    '5 GST ₹',
    '5 AMT ₹',
    '12 GST ₹',
    '12 AMT ₹',
    '18 GST ₹',
    '18 AMT ₹',
    '28 GST ₹',
    '28 AMT ₹',
    'OTH GST ₹',
    'OTH AMT ₹',
    'TAXABLE AMT ₹',
    'Discount ₹',
    'Remarks',
    'Roff',
    'Points',
    'Terminal',
    'Shift Id'
  ],
  defaultColumns: [
    'Invoice',
    'Patient',
    'Date',
    'CGST ₹',
    'SGST ₹',
    'IGST ₹',
    'Amount ₹',
    'NET GST ₹',
    'TAXABLE AMT ₹',
    'Discount ₹',
    'Roff',
    'Terminal'
  ],
  lockedColumns: [
    'Invoice',
  ],
  unlockedColumns: [
    'Return Order Id',
    '0 GST ₹',
    '0 AMT ₹',
    '5 GST ₹',
    '5 AMT ₹',
    '12 GST ₹',
    '12 AMT ₹',
    '18 GST ₹',
    '18 AMT ₹',
    '28 GST ₹',
    '28 AMT ₹',
    'OTH GST ₹',
    'OTH AMT ₹',
    'Discount ₹',
    'Remarks',
    'Shift Id'
  ]
}

export const purchaseReturnGstColumns = {
  columnOptions: [
    'Invoice',
    'Return Order Id',
    'Distributor Id',
    'Distributor',
    'Date',
    'CGST ₹',
    'SGST ₹',
    'IGST ₹',
    'CESS ₹',
    'NET GST ₹',
    'Amount ₹',
    '0 GST ₹',
    '0 AMT ₹',
    '5 GST ₹',
    '5 AMT ₹',
    '12 GST ₹',
    '12 AMT ₹',
    '18 GST ₹',
    '18 AMT ₹',
    '28 GST ₹',
    '28 AMT ₹',
    'OTH GST ₹',
    'OTH AMT',
    'TAXABLE AMT',
    'Terminal',
    'Shift Id'
  ],
  lockedColumns: [
    'Invoice',
  ],
  unlockedColumns: [
    'Return Order Id',
    'Distributor Id',
    '0 GST ₹',
    '0 AMT ₹',
    '5 GST ₹',
    '5 AMT ₹',
    '12 GST ₹',
    '12 AMT ₹',
    '18 GST ₹',
    '18 AMT ₹',
    '28 GST ₹',
    '28 AMT ₹',
    'OTH GST ₹',
    'OTH AMT',
    'Shift Id'
  ]
}

export const challanOrderColumns = {
  columnOptions: [
    'Id',
    'Distributor Id',
    'Distributor',
    'Date',
    'Challan Number',
    'Invoice Number',
    'Amount ₹',
    'CD ₹',
    'Tax ₹',
    'User',
    'User Full Name',
    'MRP ₹',
    'Status',
    'Amt w/o Disc ₹',
    'R. Off ₹',
    'Terminal',
    'Shift Id'
  ],
  lockedColumns: [
    'Id',
    'Date'
  ],
  unlockedColumns: [
    'Distributor Id',
    'Distributor',
    'Challan Number',
    'Invoice Number',
    'Amount ₹',
    'CD ₹',
    'Tax ₹',
    'User',
    'User Full Name',
    'MRP ₹',
    'Status',
    'Amt w/o Disc ₹',
    'R. Off ₹',
    'Terminal',
    'Shift Id'
  ]
};

export const gstSalesColumns = {
  columnOptions: [
    'Invoice',
    'Patient',
    'Date',
    'Created Date',
    'CGST ₹',
    'SGST ₹',
    'IGST ₹',
    'CESS ₹',
    'NET GST ₹',
    'Gross Profit ₹',
    'Net Profit ₹',
    'Discount ₹',
    'Amount ₹',
    '0 GST ₹',
    '0 AMT ₹',
    '5 GST ₹',
    '5 AMT ₹',
    '12 GST ₹',
    '12 AMT ₹',
    '18 GST ₹',
    '18 AMT ₹',
    '28 GST ₹',
    '28 AMT ₹',
    'OTH GST ₹',
    'OTH AMT ₹',
    'TAXABLE AMT ₹',
    'Payment',
    'Redeem Value',
    'Round Off',
    'Remarks',
    'Card',
    'Cash',
    'Cheque',
    'Credit',
    'UPI',
    'NEFT',
    'RTGS',
    'IMPS',
    'MOBIKWIK',
    'PAYTM',
    'GPAY',
    'PHONEPE',
    'Retailer Code',
    'Extra Disc',
    'Patient Id',
    'Identifier',
    'Doctor',
    'Patient Phone',
    'Patient Address',
    'Doctor Address',
    'Patient GSTIN',
    'Terminal',
    'Shift Id'
  ],
  lockedColumns: [
    'Invoice',
  ],

  defaultColumns: [
    'Invoice',
    'Patient',
    'Date',
    'CGST ₹',
    'SGST ₹',
    'IGST ₹',
    'CESS ₹',
    'NET GST ₹',
    'Gross Profit ₹',
    'Net Profit ₹',
    'Discount ₹',
    'Amount ₹',
    'TAXABLE AMT ₹',
    'Payment',
    'Redeem Value',
    'Round Off',
    'Terminal',
  ],

  checkedColumns: [
    'Invoice',
    'Patient',
    'Date',
    'CGST ₹',
    'SGST ₹',
    'IGST ₹',
    'CESS ₹',
    'NET GST ₹',
    'Gross Profit ₹',
    'Net Profit ₹',
    'Discount ₹',
    'Amount ₹',
    'TAXABLE AMT ₹',
    'Payment',
    'Redeem Value',
    'Round Off',
    'Terminal',
  ],

  uncheckedColumns: [
    'Created Date',
    '0 GST ₹',
    '0 AMT ₹',
    '5 GST ₹',
    '5 AMT ₹',
    '12 GST ₹',
    '12 AMT ₹',
    '18 GST ₹',
    '18 AMT ₹',
    '28 GST ₹',
    '28 AMT ₹',
    'OTH GST ₹',
    'OTH AMT ₹',
    'Remarks',
    'Card',
    'Cash',
    'Cheque',
    'Credit',
    'UPI',
    'NEFT',
    'RTGS',
    'IMPS',
    'MOBIKWIK',
    'PAYTM',
    'GPAY',
    'PHONEPE',
    'Retailer Code',
    'Extra Disc',
    'Patient Id',
    'Identifier',
    'Doctor',
    'Patient Phone',
    'Patient Address',
    'Doctor Address',
    'Patient GSTIN',
    'Shift Id'
  ]
}


export const apoDefaultEnabledColumns = [
  "Curr Loose",
  "Curr Stk",
  "Distributor",
  "Max Stk",
  "Min Stk",
  "Order Qty",
  "Placed Quantity",
  "Product",
  "Sales Quantity",
  "Sr. No.",
  "Tags",
]


export const STAGED_ORDER_TEXT = '* Figures include 1 Staged orders with 1 items'

export const searchModule = {
  SALES_BY_PRODUCT: 'Sales By Product',
  SALES_ORDER_B2C: 'Sales Order(B2C)',
  SALES_RETURN_ORDERS: 'Sales Return Orders[Ctrl+F3]',
  DASHBOARD: 'Dashboard'
}