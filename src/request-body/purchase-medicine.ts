import { faker } from "@faker-js/faker";
import { fakerUtils } from "../utils/faker";

const expiryDate = new Date();
expiryDate.setDate(expiryDate.getDate() + 30);
const fakerData = fakerUtils();

const costPrice=parseInt(faker.string.numeric(2));
const cdPer=parseInt(faker.string.numeric(2));

export const purchaseMedicineRequestBody = (
  medicineId: string,
  distributorId: string,
  isChallan?: boolean 
) => {
  const body: any = {
    distributorId: distributorId,
    invoice: fakerData.invoiceNo,
    credit: 0,
    roff: 0,
    remarks: `This is the remarks for ${faker.person.firstName()}`,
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
       // batch: faker.string.alphanumeric(8),
        batchExpiry: expiryDate,
        medicineId: medicineId,
        costPrice:fakerData.rate.toString(), 
        quantity: faker.number.int({ min: 5, max: 10 }),
        free: faker.string.numeric(1),
        mrp: fakerData.mrp.toString(),
        cgstPer: 6,
        sgstPer: 6,
        loose: 0,
        cgstValue: 9,
        sgstValue: 9,
        gccessPer: 0,
        gccessValue: 0,
        igstPer: 0,
        igstValue: 0,
        tcsPer: 0,
        tcsAmount: 0,
        schemePer:faker.string.numeric(1),
        schemeValue:faker.string.numeric(1),
        cdPer:cdPer,
        cashDiscountValue:costPrice*cdPer/100,
        extraDiscount:faker.string.numeric(1),
        schemeValueInr: "10",
        hsnCode: "30049039",
        totalTax: 10,
      },
    ],
  };

  if (typeof isChallan !== 'undefined') {
    body.isChallan = isChallan;
  }

  return body;
};
