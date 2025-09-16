import { faker } from "@faker-js/faker";

export const purchaseReturnRequestBody = (
  purchaseMedicineResponse: any,
  medicineResponse: any,
  distributorId: string
) => {
  const businessDate = new Date();
  const createdAt = Date.now();

  const inventoryMedicine = purchaseMedicineResponse.inventoryMedicines[0];
  const batchId = inventoryMedicine.batchId;
  const medicineId = inventoryMedicine.medicineId;
  const mrp = inventoryMedicine.mrp;
  const costPrice = inventoryMedicine.costPrice;
  const quantity = Math.floor(inventoryMedicine.quantity / 2);
  const cgstPer = inventoryMedicine.cgstPer;
  const sgstPer = inventoryMedicine.sgstPer;
  const cgstValue = (costPrice * quantity * cgstPer) / 100;
  const sgstValue = (costPrice * quantity * sgstPer) / 100;
  const netGstValue = cgstValue + sgstValue;
  const totalPrice = (costPrice * quantity) + netGstValue;
  const roff = parseFloat((totalPrice * 0.005).toFixed(2)); 
  const finalAmount = totalPrice - roff;

  return {
    businessDate: businessDate.toISOString(),
    returnType: "damage return",
    createdAt: createdAt,
    isAccounting: true,
    remarks: `Return for damaged goods - ${faker.lorem.sentence()}`,
    returnOrderItems: [
      {
        mrp: mrp,
        costPrice: costPrice,
        medicineId: medicineId,
        batchId: batchId,
        quantity: quantity,
        loose: "0",
        free: 0,
        perSKU: mrp,
        tcsPer: 0.1,
        igstValue: 0,
        cgstValue: cgstValue,
        sgstValue: sgstValue,
        igstPer: 0,
        cgstPer: cgstPer,
        sgstPer: sgstPer,
        netGstValue: netGstValue.toString(),
        totalPrice: totalPrice.toString(),
        schemeValue: "0.00",
        cdValue: 0,
        tcsAmount: 0
      }
    ],
    invoiceId: null,
    status: "OPEN",
    tcsAmount: 0,
    amount: finalAmount,
    returnOrderType: "PURCHASE",
    distributorId: distributorId,
    ignoreGst: false,
    ignoreCd: false,
    netGstValue: netGstValue,
    roff: roff,
    cgstValue: cgstValue,
    sgstValue: sgstValue,
    igstValue: 0
  };
}; 