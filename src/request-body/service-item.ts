import { faker } from "@faker-js/faker";

const productName = faker.string.alpha(8)
export const addServiceRequestBody = {
  gst: 12,
  hsnCode: faker.string.numeric(8),
  mrp: faker.number.int({ min: 10, max: 20 }),
  productName: productName,
  productNameNospace: productName,
  remarks:"qa"
};  