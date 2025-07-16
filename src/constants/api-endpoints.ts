import dotenv from 'dotenv'
dotenv.config()

export const APiEndpoints = {
  BASE_URL: process.env.BASE_URL,
  LOGIN: '/service/public/v0/login',
  MEDICINE_SEARCH: '/service/protected/v0/medicine/search/v1',
  GET_DISTRIBUTOR: '/service/protected/v0/distributor/search',
  ADD_DISTRIBUTOR: '/service/private/v0/distributor/save',
  PURCHASE_MEDICINE: '/service/private/v0/inventory/save',
  PURCHASE_ORDER_LIST_ENDPOINT: '/service/protected/v0/report/list',
  SUBSTITUTE_DETAILS: '/service/protected/v0/medicine/get/detail',
  BATCH_ID_DETAILS: '/service/protected/v0/batch/view/id',
  BATCH_SEARCH: "/service/protected/v0/batch/view/id",
  CREATE_PATIENT: "/service/private/v0/patient/save",
  SAVE_DOCTOR: "/service/private/v0/doctor/save",
  GET_DOCTOR: "/service/protected/v0/doctor/search",
  ADD_SERVICE_ITEM: "/service/private/v0/service/products/save",
  MEDICINE_DETAILS: "/service/protected/v0/medicine/get/detail",
  MEDICINE_DETAILS_BY_ID: "/service/protected/v0/medicine/get/by/id?medicineId",
  SEARCH_INVOICE: (invoice) =>
    `/service/protected/v0/oms/check/invoice/in/fin/year?invoice=${invoice}`,
  SEARCH_DISTRIBUTOR_BY_ID: '/service/protected/v0/distributor/detail/get/id?distributorId',
  ADD_BANK: '/service/private/v0/bank/save',
  STAGE_ORDER: '/service/private/v0/oms/stage',
  SAVE_SALES_BILL: '/service/private/v0/oms/save/v1',
  SAVE_PATIENT: "/service/private/v0/patient/save",
  FILTER_LIST: '/service/protected/v0/report/list',
  SAVE_SALES_RETURN: '/service/private/v0/oms/return/save',
  GET_USERS: '/service/public/v0/user/find',
  SALES_RETURN_ORDER_LIST: '/service/protected/v0/report/list',
  SALES_RETURN_GST_LIST: '/service/protected/v0/report/list',
  PURCHASE_RETURN_SAVE: '/service/private/v0/ims/return/save',
  APO_FILTER_RESPONSE: '/service/protected/v0/purchase/order/predict/data',
  REPORT_LIST_ENDPOINT: '/service/protected/v0/report/list',
  DASHBOARD_SALES_SUMMARY: '/service/protected/v0/dashboard/sales/summary',
  DASHBOARD_PAYMENT_SUMMARY: '/service/protected/v0/dashboard/payment/summary'
};
