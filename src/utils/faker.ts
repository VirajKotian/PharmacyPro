import { Faker, faker } from "@faker-js/faker";

export const fakerUtils = () => {
  return {
    batch: faker.string.alphanumeric(5).toUpperCase(),
    rate: faker.number.int({ min: 50, max: 200 }),
    mrp: faker.number.int({ min: 300, max: 900 }),
    quantity: faker.number.int({ min: 10, max: 200 }),
    gst: faker.helpers.arrayElement([0, 1.5, 2.5, 6, 9, 14]),
    discountPercent: faker.number.int({ min: 1, max: 50 }),
    discount: faker.number.int({ min: 1, max: 75 }),
    free: faker.number.int({ min: 1, max: 20 }),
    index: faker.helpers.arrayElement([1, 2, 3, 4]),
    schemeRs: faker.number.int({ min: 0, max: 30 }),
    schemePercent: faker.number.int({ min: 0, max: 50 }),
    invoiceNo: faker.string.alphanumeric(8).toUpperCase(),
    billingMode: faker.helpers.arrayElement(["CASH", "CREDIT"]),
    extraDiscount: faker.number.int({ min: 50, max: 100 }),
    distributor: faker.string.alphanumeric(10).toUpperCase(),
    remark: faker.string.alphanumeric(20).toUpperCase(),
    purchaseorderid: faker.string.alphanumeric(8).toUpperCase(),
    shortName: faker.company.name().slice(0, 10).toUpperCase(),
    contact: faker.number.int({ min: 9000000000, max: 9999999999 }),
    address: faker.location.streetAddress(),
    buildingName: faker.location.buildingNumber(),
    locality: faker.location.street(),
    landmark: faker.word.words(2),
    pincode: faker.number.int({ min: 100000, max: 999999 }).toString(),
    city: faker.location.city(),
    area: faker.location.street(),
    region: faker.helpers.arrayElement(["West", "South", "East", "North"]),
    zone: faker.helpers.arrayElement(["Zone 1", "Zone 2", "Zone 3"]),
    country: faker.location.country(),
    latitude: faker.location.latitude(),
    longitude: faker.location.longitude(),
    emailValid: faker.internet.email(),
    emailInvalid: `${faker.word.words(1)}@invalid`, // Simple invalid format
    purchaseEmail: faker.internet.email(),
    calculationType: faker.helpers.arrayElement([
      "Landing Price is inclusive of discount",
      "Landing Price is before discount",
    ]), // Dropdown 2 options
    dueDateType: faker.helpers.arrayElement([
      "Bill Date",
      "Entry Date",
      "Received Date",
    ]), // Dropdown 3 options
    distributorType: faker.helpers.arrayElement(["Trading", "Non Trading"]), // Dropdown 2 options
    manufacturer: faker.helpers.arrayElement(["ABC", "XYZ", "MNO"]), // Dropdown 3-letter
    lockPurchase: faker.datatype.boolean(), // Checkbox
    creditDays: faker.number.int({ min: 0, max: 90 }),
    newProduct: faker.string.alphanumeric(16).toUpperCase(),
    threeLetterName: faker.person.fullName().slice(0, 3),
    patientName: faker.person.fullName(),
    patientContact: faker.number
      .int({ min: 9000000000, max: 9999999999 })
      .toString(),
    patientCity: faker.location.city(),
  };
};
