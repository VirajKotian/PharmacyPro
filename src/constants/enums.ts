export enum MODULE_NAME {
    PURCHASE = 'PURCHASE',
    SALES = 'SALES',
    SCHEDULE_ORDER = 'Schedule Order',
    SALES_RETURN = 'SALES RETURN',
    PURCHASE_RETURN = 'Purchase Return'
}


export const testData = {
    EDIT_PASSWORD: 'pro',
}

export enum Password {
    VALID = 'pro',
    INVALID = 'pharmacy'
}

export enum PaymentMode {
    CASH = 'CASH',
    UPI = 'UPI',
    CARD = 'CARD',
    CHEQUE = 'CHEQUE',
    CREDIT = 'CREDIT',
    NEFT = 'NEFT',
    RTGS = 'RTGS',
    IMPS = 'IMPS',
    PAYTM = 'PAYTM',
    PHONEPE = 'PHONEPE',
    GPAY = 'GPAY',
    MOBIKWIK = 'MOBIKWIK'
}

export enum FilterSortBy {
    TRANSACTION_DATE = 'Transaction Date',
    CREATED_DATE = 'Created Date'
}

export enum FilterStatus {
    ALL = 'ALL',
    STAGE = 'STAGE',
    BILL = 'BILL'
}

export enum ExportFormat {
    CSV = 'CSV',
    PDF = 'PDF'
}

export enum UserFilter {
    ADMIN_PHARMACY_PRO = 'Admin PharmacyPro',
    SYSTEM_PHARMA_PRO = 'SYSTEM PharmaPro'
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
    INVALID_PRESCRIPTION_TOAST_MSG = 'Filename cannot contain more than one dot',
    SHORT_BOOK_SUCCESS_TOAST_MSG = 'Product added to short book',
    PRODUCT_UPDATE_SUCCESS_TOAST_MSG = 'Product updated successfully',
    MERGE_PRODUCT_MODAL_TITLE = 'Merge Product',
    MAXIMUM_STOCK_WARNING_MSG = 'Max stock should be greater than min stock',
}

export enum ExportType {
    CSV = 'CSV',
    PDF = 'PDF'
}

export enum BillingMode {
    CREDIT = 'Credit',
    CASH = 'Cash'
}

export enum PaymentStatus {
    UNPAID = 'UNPAID',
}

export enum GSTVALUE {
    NETGST = 18.00
}

export enum PROMISEORDERSTATUS {
    STATUS = "PENDING"
}

export enum DefaultPatient {
    COUNTER_SALES = 'COUNTER SALES'
}