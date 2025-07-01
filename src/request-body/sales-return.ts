import { faker } from "@faker-js/faker";

export const salesReturnRequestBody = (
  salesBillResponse : any,
) => {
   const now = new Date();
   const isoNow = now.toISOString();
   const returnOrderItems = salesBillResponse.orderItems?.map((item: any) => ({
    businessDate: salesBillResponse.businessDate.split("T")[0],
    medicineId: item.medicineId,
    batchId: item.batchId,
    perSKU: item.perSKU,
    quantity: item.quantity.toString(),
    loose: item.loose?.toString() || "0",
    isDiscPer: item.isDiscPer,
    discPer: item.discPer?.toString() || "0",
    totalPrice: item.totalPrice?.toString(),
    vatValue: item.vatValue || 0,
    cgstValue: item.cgstValue || 0,
    sgstValue: item.sgstValue || 0,
    igstValue: item.igstValue || 0,
    cgstPer: item.cgstPer || 0,
    sgstPer: item.sgstPer || 0,
    igstPer: item.igstPer || 0,
    gccessValue: item.gccessValue || 0,
    netGstValue: item.netGstValue || 0,
    invoice: salesBillResponse.invoice,
    invoicePk: salesBillResponse.orderId,
    invDt: now,
  }));

  return {
    enableLoyaltyProgram: true,
    businessDate: isoNow,
    patientId: salesBillResponse.patientId,
    paymentEntries: [
      {
        paymentModeId: "1SF",
        amount: salesBillResponse.amount,
      },
    ],
    discount: salesBillResponse.discount,
    roff: salesBillResponse.roff,
    amount: salesBillResponse.amount,
    status: salesBillResponse.createdByUser.status,
    returnOrderType: "SALES",
    totalPrice: 338,
    points: salesBillResponse.redeemedPointValue,
    remarks: "Defective",
    netGstValue: salesBillResponse.netGstValue,
    sgstValue: salesBillResponse.sgstValue,
    cgstValue: salesBillResponse.cgstValue,
    igstValue: salesBillResponse.igstValue,
    gccessValue: salesBillResponse.gcessValue,
    returnOrderItems,
  };
};

