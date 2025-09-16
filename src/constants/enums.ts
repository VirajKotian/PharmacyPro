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
  PURCHASE_RETURN_GST = 'GST GRN (Purchase) Return',
  CHALLAN_ORDERS = 'Challan Orders',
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

export enum TooltipFormulas {
  TOTAL_SALES_VALUE = 'Total Sales Value = Sales from Products (MRP) + Sales from Service Items - Total Returns in Sales Bill (H)',
  NET_SALES = 'Total Sales Value = Sales from Products (MRP) + Sales from Service Items - Total Returns in Sales Bill (H)',
  NET_SALES_RETURN = 'Total Returns in Sales Bill (H) + Total Sales Return (I)',
  NET_SALES_INCLUSIVE_OF_RETURNS = 'Net Sales (B) - Total Sales Return (I)',
  AVERAGE_SALES_VALUE = 'Net Sales (B) / No. of Sales Bill (J)',
  MARGIN = '[Net Sales(Inclusive of returns)] (D) - Net Cost Price (P)',
  MARGIN_PERCENTAGE = '[Margin Rs. (M) / [Net Sales(Inclusive of returns) ](D)]*100',
  CASH = 'Cash received from sales-Cash return from returns(F3)'
}

export enum BANKNAME{
  AXIS_BANK = 'Axis Bank',
}
export enum GstSales {
  BILL = 'BILL',
  OTC = 'OTC',
  STAGE = 'STAGE',
  REGISTER = 'REGISTER',
  PENDING = 'PENDING',
  NET_PROFIT = 'NET PROFIT ₹',
}

export enum ChallanOrderStatus {
  CHALLAN = 'CHALLAN',
  CLOSED = 'CLOSED'
}

export enum ChallanOrderPaymentStatus {
  PAID = 'PAID',
  UNPAID = 'UNPAID'
}