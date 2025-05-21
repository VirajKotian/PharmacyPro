export const gstValues = [0, 2.5, 6, 9, 14];

export const columns = {
  columnOptions: [
    "Sr.",
    "Source Product Name",
    "Product",
    "Batch",
    "Expiry",
    "HSN",
    "Rate",
    "MRP",
    "Margin",
    "Qty",
    "Free",
    "CGST",
    "SGST",
    "CESS %",
    "CD %",
    "CD ₹",
    "TCS ₹",
    "Sch ₹",
    "Sch %",
    "Net ₹",
    "Barcode",
    "Gross Total ₹",
  ],

  disabledButCheckedColumns: [
    "Sr.",
    "Product",
    "Batch",
    "Expiry",
    "Rate",
    "MRP",
    "Qty",
    "Net ₹",
  ],

  enabledAndCheckedColumns: [
    "Free",
    "CGST",
    "SGST",
    "CESS %",
    "CD %",
    "CD ₹",
    "Sch ₹",
    "Sch %",
  ],

  uncheckedColumns: [
    "Source Product Name",
    "HSN",
    "Margin",
    "TCS ₹",
    "Barcode",
    "Gross Total ₹",
  ],

  defaultColumns: [
    "Sr.",
    "Product",
    "Batch",
    "Expiry",
    "Rate",
    "MRP",
    "Qty",
    "Free",
    "CGST",
    "SGST",
    "CESS %",
    "CD %",
    "CD ₹",
    "Sch ₹",
    "Sch %",
    "Net ₹",
  ],
};

export const errorMessageList = () => {
  return {
    getGSTErrorMessage: (getRandomMedicineName: string) =>
      `Please enter a valid GST for ${getRandomMedicineName}.`,
    getExpiryErrorMessage: `Expiry cannot be less than 90 days`,
    getMarginErrorMessage: (getRandomMedicineName: string) =>
      `Margin of ${getRandomMedicineName} cannot be negative.`,
    getDistributorErrorMessage: "Please select a distributor",
    getInvoiceErrorMessage: "Please enter a valid invoice",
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
    getReturnModeErrorMessage: "Return Mode is ON",
    getPatientRequiredErrorMessage: "Please enter a Patient.",
    getPatientAddressRequiredErrorMessage: "Please enter patient address.",
  };
};

export const successMessageList = () => {
  return {
    getPurchasedMessage: `Successfully purchased`,
    getFileDownloadedMessage: `File will be downloaded shortly`,
    getdistributorUpdatedMessage: "Distributor updated successfully",
    getDeleteSuccessMessage: "Successfully deleted",
  };
};

export const searchConstants = () => {
  return {
    SALES_BILL_SEARCH_FIELD: "Search products you want to sell",
  };
};
