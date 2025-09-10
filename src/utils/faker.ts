import { Faker, faker } from '@faker-js/faker'

export const fakerUtils = () => {
  return {
    batch: faker.string.alphanumeric(5).toUpperCase(),
    rate: faker.number.int({ min: 50, max: 200 }),
    mrp: faker.number.int({ min: 300, max: 900 }),
    quantity: faker.number.int({ min: 10, max: 200 }),
    loose: faker.number.int({ min: 0, max: 5 }),
    gst: faker.helpers.arrayElement([0, 1.5, 2.5, 6, 9, 14]),
    discountPercent: faker.number.int({ min: 1, max: 50 }),
    discount: faker.number.int({ min: 1, max: 75 }),
    free: faker.number.int({ min: 1, max: 20 }),
    index: faker.helpers.arrayElement([1, 2, 3, 4]),
    schemeRs: faker.number.int({ min: 0, max: 30 }),
    schemePercent: faker.number.int({ min: 0, max: 50 }),
    invoiceNo: faker.string.alphanumeric(8).toUpperCase(),
    billingMode: faker.helpers.arrayElement(["CASH", "CREDIT", "CHEQUE"]),
    extraDiscount: faker.number.int({ min: 50, max: 100 }),
    distributor: faker.string.alphanumeric(10).toUpperCase(),
    remark: faker.string.alphanumeric(20).toUpperCase(),
    barcode: faker.string.numeric(8),
    purchaseorderid: faker.string.alphanumeric(8).toUpperCase(),
    shortName: faker.company.name().slice(0, 10).toUpperCase(),
    contact: `${faker.helpers.arrayElement(['6', '7', '8', '9'])}${faker.string.numeric(9)}`,
    address: faker.location.streetAddress(),
    buildingName: faker.location.buildingNumber(),
    locality: faker.location.street(),
    landmark: faker.word.words(2),
    pincode: faker.number.int({ min: 100000, max: 999999 }).toString(),
    city: faker.location.city(),
    area: faker.location.street(),
    region: faker.helpers.arrayElement(['West', 'South', 'East', 'North']),
    zone: faker.helpers.arrayElement(['Zone 1', 'Zone 2', 'Zone 3']),
    country: faker.location.country(),
    latitude: faker.location.latitude(),
    longitude: faker.location.longitude(),
    emailValid: faker.internet.email(),
    emailInvalid: `${faker.word.words(1)}@invalid`, // Simple invalid format
    purchaseEmail: faker.internet.email(),
    calculationType: faker.helpers.arrayElement([
      'Landing Price is inclusive of discount',
      'Landing Price is before discount'
    ]), // Dropdown 2 options
    dueDateType: faker.helpers.arrayElement([
      'Bill Date',
      'Entry Date',
      'Received Date'
    ]), // Dropdown 3 options
    distributorType: faker.helpers.arrayElement(['Trading', 'Non Trading']), // Dropdown 2 options
    manufacturer: faker.helpers.arrayElement(['ABC', 'XYZ', 'MNO']), // Dropdown 3-letter
    lockPurchase: faker.datatype.boolean(), // Checkbox
    creditDays: faker.number.int({ min: 0, max: 90 }),
    newProduct: faker.string.alphanumeric(16).toUpperCase(),
    paymentRefId: faker.string.alpha(10).toUpperCase(),
    chequeNumber: faker.string.numeric(16),
    payeeName: faker.string.alpha(8).toUpperCase(),
    bankName: faker.string.alpha(8).toUpperCase(),
    ifscCode: faker.string.alpha(11).toUpperCase(),
    threeLetterName: faker.person.fullName().slice(0, 3),
    patient: faker.person.firstName(),
    patientName: faker.person.fullName(),
    patientContact: faker.number
      .int({ min: 9000000000, max: 9999999999 })
      .toString(),
    patientCity: faker.location.city(),
    doctorName: `Dr. ${faker.person.firstName()}`,
    nextOrderDays: faker.number.int({ min: 1, max: 25 }),
    saleDiscount: faker.number.int({ min: 1, max: 10 }),
    personName: faker.person.fullName(),
    personContact:
      faker.helpers.arrayElement(["7", "8", "9"]) +
      faker.string.numeric(9).toString(),
    speciality: faker.helpers.arrayElement([
      "General",
      "Cardiology",
      "Neurology",
      "Pediatrics",
    ]),
    companyName: faker.company.name(),
    licenseNo: faker.string.alphanumeric(10),
    doctorQualification: faker.helpers.arrayElement([
      'MBBS',
      'MD',
      'MS',
      'MDS',
      'MCH'
    ]),
    invalidContact: faker.number.int({ min: 10000000, max: 99999999 }),
    todayDate: new Date()
      .toLocaleDateString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      })
      .replace(/\//g, '/'),
    accountNumber: faker.string.numeric(16),
    micrCode: faker.string.numeric(16),
    openingBalance: faker.number.int({ min: 0, max: 1000000 }),
    creditPeriod: faker.number.int({ min: 0, max: 30 }),
    getRecentDate: (Number) => faker.date.recent({ days: Number }),
    comment: faker.helpers.arrayElement([
      "Very useful tool",
      "Love this feature",
      "Fast and smooth",
    ]),
    patientIdentifier: faker.string.alphanumeric(5).toUpperCase(),
    invalidGstin: faker.helpers.arrayElement([
      // Too short
      faker.string.alphanumeric(10).toUpperCase(),
      // Too long
      faker.string.alphanumeric(20).toUpperCase(),
      // Missing Z
      `${faker.string.numeric(2)}${faker.string.alpha(5).toUpperCase()}${faker.string.numeric(4)}${faker.string.alpha(1).toUpperCase()}${faker.string.alphanumeric(1).toUpperCase()}${faker.string.alphanumeric(1).toUpperCase()}`,
      // Wrong format (all numbers)
      faker.string.numeric(15),
      // Wrong format (all letters)
      faker.string.alpha(15).toUpperCase(),
      // Wrong state code (not 2 digits)
      `${faker.string.alpha(2).toUpperCase()}${faker.string.alpha(5).toUpperCase()}${faker.string.numeric(4)}${faker.string.alpha(1).toUpperCase()}${faker.string.alphanumeric(1).toUpperCase()}Z${faker.string.alphanumeric(1).toUpperCase()}`,
      // Missing check digit
      `${faker.string.numeric(2)}${faker.string.alpha(5).toUpperCase()}${faker.string.numeric(4)}${faker.string.alpha(1).toUpperCase()}Z${faker.string.alphanumeric(1).toUpperCase()}`
    ]),
    minimumStock: faker.number.int({ min: 1, max: 5 }),
    maximumStock: faker.number.int({ min: 6, max: 10 }),
    rack: faker.string.alphanumeric(5).toUpperCase(),
    sincePastDays: faker.number.int({ min: 1, max: 180 }),
    currentStock: faker.number.int({ min: 50, max: 100 }),
    batchExpiry: faker.date
    .future()
    .toLocaleDateString("en-IN", {
      month: "2-digit",
      year: "2-digit",
    })
    .replace("/", "/"),
    limit: faker.number.int({ min: 1, max: 100 }),
  }
}
