export enum MODULE_NAME {
  PURCHASE = 'PURCHASE',
  SALES = 'SALES',
  SCHEDULE_ORDER = 'Schedule Order',
  DISTRIBUTOR_PAYMENT = 'Distributor Payment',
  PURCHASE_RETURN = 'Return',
  HOME_TAB = 'Home',
  SALES_RETURN = 'SALES RETURN',
  PURCHASE_ORDER="GRN (Purchase) Orders",
  SALES_RETURN_ORDER = 'Sales Return Orders',
  SALES_RETURN_GST = 'GST SALES RETURN',
  GST_SALES = 'GST SALES',
  STOCK_AUDIT = 'Stock Audit',
}

export enum DISTRIBUTOR_NAME {
  DISTRIBUTOR = 'WORLDWIDEDISTRIBUTOR',

}

export const testData = {
  EDIT_PASSWORD: 'pro',
  CONFIGURATION_PASSWORD: 'PharmacyPr0@1'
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
  UNPAID = 'UNPAID'
}

export enum GSTVALUE {
  NETGST = 18.0
}

export enum PROMISEORDERSTATUS {
  STATUS = 'PENDING'
}

export enum DEFAULTVALUE {
  DEFAULT_VALUE = '0.00'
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

export enum DefaultPatient {
  COUNTER_SALES = 'COUNTER SALES'
}

export enum SetOrderQtyBy {
  SALES_QTY = 'Sales Qty',
  MANUAL = 'Manual',
  MAX_CURR = 'Max-Curr',
  MIN_CURR = 'Min-Curr'
}

export enum OrderSummaryText {
  ORDER_SUMMARY = 'Order Summary'
}

export enum Category {
  AYURVEDIC = 'AYURVEDIC'
}

export enum ScheduleType {
  NON_SCHEDULED = 'NON SCHEDULED'
}

export enum GstPercent {
  ZERO_PERCENT = '0%'
}

export enum SCANNEDITEMSQUANTITYVALUE{
  VALUE=`1/1`,
  DEFAULT_VALUE=`0/0`
}
