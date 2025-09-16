import { faker } from "@faker-js/faker";
import { expect } from "@playwright/test";
import { Locator, Page } from "playwright";
import fs from "fs";
import { fakerUtils } from "./faker";

export const getExpiryDate = (monthsAhead: number): string => {
  const futureDate = new Date()
  futureDate.setMonth(futureDate.getMonth() + monthsAhead)

  const month = String(futureDate.getMonth() + 1).padStart(2, '0') // MM format
  const year = String(futureDate.getFullYear()).slice(-2) // YY format

  return `${month}/${year}`
}

export const scrollHorizontally = async (page: Page, scroll: number) => {
  await page.locator('body').hover()
  for (let i = 0; i < 5; i++) {
    // Adjust the number of iterations depending on the content width
    await page.mouse.wheel(scroll, 0) // Scroll horizontally by 2000 pixels
    await page.waitForTimeout(100)
  } // Small delay between scroll actions (if needed)
}

export const scrollcolumnsVeritcally = async (page: Page, scroll: number) => {
  await page.locator("body").hover();
  for (let i = 0; i < 5; i++) {
    // Adjust the number of iterations depending on the content width
    await page.mouse.wheel(0, scroll); // Scroll horizontally by 2000 pixels
    await page.waitForTimeout(100);
  } // Small delay between scroll actions (if needed)
};

export const NetCostPrice = (
  fakerData: any
): {
  formattedTotal_1: string
  total_1: string
  formattedTotal_2: string
  total_2: string
  formattedTotal_3: string
  total_3: string
} => {
  const roundToTwo = (num: number): number => Number(num.toFixed(2))
  const grossTotal = Number((fakerData.rate * fakerData.quantity).toFixed(2))
  let amountAfterScheme = Number((grossTotal - fakerData.schemeRs).toFixed(2))
  const discount = Number(
    ((fakerData.discountPercent / 100) * amountAfterScheme).toFixed(2)
  )

  let amountAfterDiscount = Number((amountAfterScheme - discount).toFixed(2))

  const taxRate = Number(((fakerData.gst * 2) / 100).toFixed(2))
  let taxValue = amountAfterDiscount * taxRate

  let taxTotal_1 = Math.floor(taxValue * 100) / 100
  let taxTotal_2 = Math.round(roundToTwo(taxValue) * 100) / 100
  let taxTotal_3 = taxTotal_2 + 0.01

  let netTotal_1 = amountAfterDiscount + taxTotal_1
  let netTotal_2 = amountAfterDiscount + taxTotal_2
  let netTotal_3 = amountAfterDiscount + taxTotal_3

  const roundOff_1 = Math.round(netTotal_1) - netTotal_1
  const roundOff_2 = Math.round(netTotal_2) - netTotal_2
  const roundOff_3 = Math.round(netTotal_3) - netTotal_3

  const total_1 = netTotal_1 + roundOff_1
  const total_2 = netTotal_2 + roundOff_2
  const total_3 = netTotal_3 + roundOff_3

  const finalResult_1 = netTotal_1.toFixed(2)
  const finalResult_2 = netTotal_2.toFixed(2)
  const finalResult_3 = netTotal_3.toFixed(2)
  const formattedTotal_1 = finalResult_1.endsWith('0')
    ? finalResult_1.slice(0, -1)
    : finalResult_1
  const formattedTotal_2 = finalResult_2.endsWith('0')
    ? finalResult_2.slice(0, -1)
    : finalResult_2
  const formattedTotal_3 = finalResult_3.endsWith('0')
    ? finalResult_3.slice(0, -1)
    : finalResult_3
  return {
    formattedTotal_1,
    formattedTotal_2,
    formattedTotal_3,
    total_1: `₹${total_1.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`,
    total_2: `₹${total_2.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`,
    total_3: `₹${total_3.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`
  }
}

export async function selectRandomOptionFromDropdown(
  page: Page,
  locator: Locator
) {
  await locator.first().waitFor()
  const options = await locator.all()
  await options[faker.number.int({ min: 0, max: options.length - 1 })].click()
}

export function getFormattedDate() {
  const today = new Date()
  const yesterday = new Date(today)
  const tomorrow = new Date(today)

  yesterday.setDate(today.getDate() - 1)
  tomorrow.setDate(today.getDate() + 1)

  const formatDate = date => {
    const dd = String(date.getDate()).padStart(2, '0')
    const mm = String(date.getMonth() + 1).padStart(2, '0')
    const yyyy = date.getFullYear()
    return `${dd}/${mm}/${yyyy}`
  }

  return {
    yesterday: formatDate(yesterday),
    today: formatDate(today),
    tomorrow: formatDate(tomorrow)
  }
}

let fakerData = fakerUtils()

export function distributorDetails() {
  const fakerData = fakerUtils();
  return {
    distributor: fakerData.distributor,
    shortName: fakerData.shortName,
    contact: fakerData.contact,
    address: fakerData.address,
    emailValid: fakerData.emailValid,
    purchaseEmail: fakerData.purchaseEmail,
    calculationType: fakerData.calculationType,
    // manufacturer: fakerData.manufacturer,
  };
}

export function expectRoundedTextMatch(
  actualValue: number | string | null | undefined,
  expected: string | number,
  options?: {
    removeTrailingZeros?: boolean;
    roundTo?: number;
  }
) {
  if (!actualValue) throw new Error("Actual value is null or undefined");
  const roundTo = options?.roundTo ?? 2;
  // Convert to float and round
  const parsedValue = parseFloat(actualValue.toString());
  let rounded = parsedValue.toFixed(roundTo); // e.g., "41.80"
  // Remove trailing zeros (e.g., "41.80" -> "41.8", "42.00" -> "42")
  if (options?.removeTrailingZeros) {
    rounded = parseFloat(rounded).toString();
  }
  expect(rounded).toBe(expected.toString());
}

export const getUserData = (keyName: string[]) => {
  const filePath = './src/session/token.json'
  if (!fs.existsSync(filePath)) {
    throw new Error(`token.json file not found at ${filePath}`)
  }
  const fileContent = fs.readFileSync(filePath, 'utf8')
  let fileData: any
  try {
    fileData = JSON.parse(fileContent)
  } catch (e) {
    throw new Error('token.json file contains invalid JSON')
  }
  const result: Record<string, any> = {}
  for (const key of keyName) {
    result[key] = fileData[key]
  }
  return fileData
}

export const setUserSessionData = async (page: Page, { token, _u, _z }) => {
  await page.evaluate(
    ({ token, _u, _z }) => {
      window.sessionStorage.setItem('token', token)
      window.sessionStorage.setItem('_u', _u)
      window.sessionStorage.setItem('_z', _z)
    },
    { token, _u, _z }
  )
  await page.reload()
}

export function getCurrentDate() {
  const today = new Date()
  const date = String(today.getDate()).padStart(2, '0')
  const month = String(today.getMonth() + 1).padStart(2, '0') // Months are 0-based
  const year = today.getFullYear()
  return `${date}/${month}/${year}`
}

export function addScheduleDaysToCurrentDate(
  dateStr: string,
  daysToAdd: number
): string {
  const [day, month, year] = dateStr.split('/').map(Number)
  const date = new Date(year, month - 1, day)
  date.setDate(date.getDate() + daysToAdd)

  const dd = String(date.getDate()).padStart(2, '0')
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const yyyy = date.getFullYear()

  return `${dd}/${mm}/${yyyy}`
}

export function formatDateForAPI(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const doctorDetails = {
  name: faker.person.fullName(),
  speciality: faker.helpers.arrayElement([
    'General',
    'Cardiology',
    'Neurology',
    'Pediatrics'
  ]),
  address: faker.location.streetAddress(),
  doctorHospital: faker.company.name(),
  licenceNumber: faker.string.alphanumeric(
    faker.number.int({ min: 6, max: 8 })
  ),
  pincode: faker.location.zipCode('######'),
  qualification: faker.helpers.arrayElement(['MBBS', 'MD', 'MS', 'MDS', 'MCH']),
  phone: faker.helpers.arrayElement(['7', '8', '9']) + faker.string.numeric(9),
}

// Generate random PAN
function generateFakePAN() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const digits = '0123456789';

  return (
    faker.string.alpha({ length: 5, casing: 'upper' }) + // 5 letters
    faker.string.numeric(4) +                            // 4 digits
    faker.string.alpha({ length: 1, casing: 'upper' })   // 1 letter
  );
}

export function generateFakeGST() {
  const stateCode = faker.helpers.arrayElement(['27', '29', '07', '19', '09']); // Use valid state codes (e.g., 27 = Maharashtra)
  const pan = generateFakePAN();
  const entityCode = '1';
  const checksum = faker.string.alpha({ length: 1, casing: 'upper' });

  return `${stateCode}${pan}${entityCode}Z${checksum}`;
}

export function generateFakeDL() {
  const stateCode = faker.helpers.arrayElement(['MH', 'DL', 'KA', 'GJ', 'TN', 'RJ', 'UP']);
  const rtoCode = faker.string.numeric(2);
  const year = faker.date.between({ from: '2000-01-01', to: '2023-12-31' }).getFullYear();
  const serialNumber = faker.string.numeric(7);
  return `${stateCode}${rtoCode}${year}${serialNumber}`;
}

export function generateFakeCSTVAT() {
  const stateCode = faker.helpers.arrayElement(['27', '29', '07', '19', '09']);
  const uniqueNumber = faker.string.numeric(9);
  return `${stateCode}${uniqueNumber}`;
}

export function generateRandomTxnId() {
  const timestamp = Date.now(); // Current time in milliseconds
  const randomStr = Math.random().toString(36).substring(2, 10).toUpperCase(); // Random 8-character string
  return `TXN-${timestamp}-${randomStr}`;
}

export function generateSixDigitChequeNumber() {
  let number = Math.floor(100000 + Math.random() * 900000);
  return number.toString();
}

export function generateRandomBankName() {
  const bankNames = [
    "State Bank of India",
    "HDFC Bank",
    "ICICI Bank",
    "Axis Bank",
    "Punjab National Bank",
    "Kotak Mahindra Bank",
    "Bank of Baroda",
    "Canara Bank",
    "Union Bank of India",
    "IndusInd Bank",
    "IDFC FIRST Bank",
    "Yes Bank",
    "Central Bank of India",
    "UCO Bank",
    "Bank of India"
  ];
  const randomIndex = Math.floor(Math.random() * bankNames.length);
  return bankNames[randomIndex];
}

export function generateTenDigitAccountNumber() {
  let accountNumber = Math.floor(1000000000 + Math.random() * 9000000000);
  return accountNumber.toString();
}

export function generateRandomIFSCCode() {
  const bankCode = generateRandomBankCode(); // 4 uppercase letters
  const branchCode = generateRandomBranchCode(); // 6 alphanumeric

  return `${bankCode}0${branchCode}`;
}

function generateRandomBankCode() {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += letters.charAt(Math.floor(Math.random() * letters.length));
  }
  return code;
}

function generateRandomBranchCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export function createBankAccount() {
  return {
    accountNo: generateTenDigitAccountNumber(),
    area: null,
    bankAddress: null,
    bankCode: null,
    bankEmail: null,
    bankName: generateRandomBankName(),
    city: null,
    country: null,
    discription: null,
    gstin: null,
    gstinType: null,
    ifsc: generateRandomIFSCCode(),
    locality: null,
    micrCode: null,
    note: null,
    pincode: null,
    provisionalGstin: null,
    region: null,
    shortName: null,
    zone: null
  };
}

// Cleans ₹, commas, and trims decimals if .00
export function cleanValue(value?: string | number | null): string {
  if (!value) return '';

  let cleaned = String(value).replace(/[₹,]/g, '').trim();

  if (cleaned.endsWith('.00')) {
    cleaned = cleaned.slice(0, -3);
  }

  return cleaned;
}

const extraDiscount = faker.number.int({ min: 0, max: 100 });


export function createStageOrderItems(purchaseMedicineResponse: any, medicineResponse: any) {
  const multiplier = 1
  const discPer = faker.number.int({ min: 0, max: 99 });
  const orderItems = [{
    timestamp: new Date().toISOString(),
    orderItemId: medicineResponse?.orderItemId || undefined,
    medicineId: medicineResponse.medicineId,
    isScan: false,
    batchId: purchaseMedicineResponse.inventoryMedicines[0].batch.batchId,
    isReturn: medicineResponse?.isReturn || false,
    quantity: 1,
    loose: 0,
    isDiscPer: true,
    discPer: discPer,
    perSKU: (medicineResponse?.mrp) - (medicineResponse?.mrp * discPer / 100),
    discPrice: medicineResponse?.mrp * (discPer / 100),
    totalPrice: ((medicineResponse?.mrp) - (medicineResponse?.mrp * discPer / 100) - extraDiscount) * 1,
    igstValue: 0,
    cgstValue: ((+medicineResponse?.netGstValue * multiplier) / 2).toFixed(2) || 0,
    sgstValue: ((+medicineResponse?.netGstValue * multiplier) / 2).toFixed(2) || 0,
    gccessValue: +medicineResponse?.gccessValue * multiplier,
    netGstValue: medicineResponse?.netGstValue * multiplier || 0,
  }]
  return orderItems;
}

export const createStageOrder = (purchaseMedicineResponse: any, medicineResponse: any, patientId: string) => {
  const orderItems = createStageOrderItems(purchaseMedicineResponse, medicineResponse);
  return {
    orderItems: orderItems,
    orderStatus: "STAGE",
    patientId: patientId
  }
}
export const salesBillRequestBody = (stageOrderResponse: any, patientResponse: any, doctorResponse: any) => {
  return {
    remarks: faker.lorem.sentence(),
    orderId: stageOrderResponse.orderId,
    patientId: patientResponse.patientId,
    addPatName: patientResponse.patientName,
    doctorId: doctorResponse.doctorId,
    addDocName: doctorResponse.doctorName,
    invoice: stageOrderResponse.invoiceNo || null,
    amount: stageOrderResponse.orderItems[0].totalPrice,
    discount: stageOrderResponse.orderItems[0].mrp * (stageOrderResponse.orderItems[0].discPer / 100),
    cgstValue: stageOrderResponse.orderItems[0].cgstValue,
    sgstValue: stageOrderResponse.orderItems[0].sgstValue,
    igstValue: stageOrderResponse.orderItems[0].igstValue,
    netGstValue: stageOrderResponse.orderItems[0].netGstValue,
    gccessValue: stageOrderResponse.orderItems[0].gccessValue,
    extraDiscount: extraDiscount,
    accountedFor: true,
    orderType: null,
    paymentEntries:
      [{
        "paymentModeId": "1SF",
        "amount": stageOrderResponse.orderItems[0].totalPrice
      }],
    businessDate: new Date().toISOString(),
    orderStatus: "BILL",
    prescriptions: [],
    serviceItemTotal: 0,
    serviceItems: [],
  }
}

export const patientDetails = {
  patientName: faker.person.fullName(),
  patientPhone: faker.helpers.arrayElement(['6', '7', '8', '9']) + faker.string.numeric(9),
  patientIdentifier: faker.string.alphanumeric(
    faker.number.int({ min: 6, max: 8 })
  ),
  patientEmail: faker.internet.email(),
  patientAddress: faker.location.streetAddress(),
  gender: faker.helpers.arrayElement(["1", "2", "3"]),
  dob: faker.date.birthdate({ min: 18, max: 60, mode: "age" }).toISOString(),
  age: faker.number.int({ min: 18, max: 60 }),
  gstin: faker.helpers.arrayElement(['27', '29', '33', '36']) + // State codes
    faker.string.alpha(5).toUpperCase() + // 5 uppercase letters
    faker.string.numeric(4) + // 4 digits
    faker.string.alpha(1).toUpperCase() + // 1 uppercase letter
    faker.helpers.arrayElement(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9']) + // 1 alphanumeric
    'Z' + // 1 'Z' character
    faker.helpers.arrayElement(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9']), // 1 alphanumeric
  discPer: faker.number.int({ min: 0, max: 99 }),
  creditLimit: faker.number.int({ min: 0, max: 9999 }),
  patientType: "Walkin",
};




type GstSalesFiltersParams = {
  startDate: string;
  endDate: string;
  orderStatus?: string;
  savedBy?: string;
  patientName?: string;
  paymentMedium?: string;
  terminal?: string;
  limit?: number;
};

export const gstSalesFilters = ({
  startDate,
  endDate,
  orderStatus,
  savedBy,
  patientName,
  paymentMedium,
  terminal,
  limit
}: GstSalesFiltersParams) => {
  const filters: any[] = [
    {
      fieldName: "business_date",
      fieldType: { type: "date", operation: "between" },
      start: startDate,
      end: endDate,
    }
  ];

  if (orderStatus) {
    filters.push({
      fieldName: "order_status",
      fieldType: { type: "string", operation: "similar_to" },
      fieldValue: orderStatus,
    });
  }

  if (savedBy) {
    filters.push({
      fieldName: "saved_by",
      fieldType: { type: "string", operation: "similar_to" },
      fieldValue: savedBy,
    });
  }

  if (patientName) {
    filters.push({
      fieldName: "patient_name",
      fieldType: { type: "string", operation: "like" },
      fieldValue: patientName,
    });
  }

  if (paymentMedium) {
    filters.push({
      fieldName: "payment_medium",
      fieldType: { type: "string", operation: "eq" },
      fieldValue: paymentMedium,
    });
  }

  if (terminal) {
    filters.push({
      fieldName: "terminal",
      fieldType: { type: "string", operation: "like" },
      fieldValue: terminal,
    });
  }

  return {
    identifier: "gst_sales",
    filters,
    isFilterChanged: true,
    orderBy: [
      {
        fieldName: "created_time",
        orderType: "desc",
      }
    ],
    limit: limit ?? 100,
  };
};

export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${day}/${month}/${year}`;
}

export function getDateRangeForAPI(daysBack: number){
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - daysBack);

  return {
    startDateApi: formatDateForAPI(startDate),
    endDateApi: formatDateForAPI(endDate)
  };
}

export function getDateRangeForTesting(daysBack: number){
  const endDate = new Date();
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - daysBack);

  return {
    startDate: formatDate(startDate),
    endDate: formatDate(endDate)
  };
}


export const gstPurchaseReturnFilters = (startDate: string, endDate: string) => {
  return {
    identifier: "gst_purchase_return",
    filters: [
      {
        fieldName: "business_date",
        fieldType: {
          type: "date",
          operation: "between"
        },
        start: startDate,
        end: endDate
      }
    ],
    isFilterChanged: true,
    orderBy: [
      {
        fieldName: "business_date",
        orderType: "desc"
      }
    ],
    limit: 100
  }
}