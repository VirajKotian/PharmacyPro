import { faker } from "@faker-js/faker";

const expiryDate = new Date();
expiryDate.setDate(expiryDate.getDate() + 30);

export const purchaseMedicineRequestBody = (
  medicineId: string,
  distributorId: string
) => {
  return {
    distributorId: distributorId,
    invoice: faker.string.numeric(6),
    credit: 0,
    roff: 0,
    remarks: "",
    invoiceDate: new Date(),
    poNumber: null,
    extraDiscount: 0,
    paidAsCash: false,
    tcsAmount: 0,
    inventoryMedicines: [
      {
        allInclusive: true,
        barcode: faker.string.numeric(7),
        batchNumber: faker.string.alphanumeric(6),
        batchExpiry: expiryDate,
        medicineId: medicineId,
        costPrice: faker.string.numeric(2),
        quantity: faker.string.numeric(1),
        loose: 0,
        free: 1,
        mrp: faker.string.numeric(3),
        cgstPer: 6,
        cgstValue: 20,
        sgstPer: 6,
        sgstValue: 20,
        gccessPer: 0,
        gccessValue: 0,
        igstPer: 0,
        igstValue: 0,
        tcsPer: 0,
        tcsAmount: 0,
        schemePer: "0",
        schemeValueInr: "10",
        schemeValue: 10,
        cashDiscountValue: 10,
        cdPer: "0",
        hsnCode: "30049039",
        totalTax: 50,
      },
    ],
  };
};
