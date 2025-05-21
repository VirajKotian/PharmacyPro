import { faker } from "@faker-js/faker";
import { Locator, Page } from "playwright";
import fs from "fs";
import { fakerUtils } from "./faker";

export const getExpiryDate = (monthsAhead: number): string => {
  const futureDate = new Date();
  futureDate.setMonth(futureDate.getMonth() + monthsAhead);

  const month = String(futureDate.getMonth() + 1).padStart(2, "0"); // MM format
  const year = String(futureDate.getFullYear()).slice(-2); // YY format

  return `${month}/${year}`;
};

export const scrollHorizontally = async (page: Page, scroll: number) => {
  await page.locator("body").hover();
  for (let i = 0; i < 5; i++) {
    // Adjust the number of iterations depending on the content width
    await page.mouse.wheel(scroll, 0); // Scroll horizontally by 2000 pixels
    await page.waitForTimeout(100);
  } // Small delay between scroll actions (if needed)
};

// export const scrollcolumnsVeritcally = async (page: Page, scroll: number) => {
//     await page.locator('body').hover();
//     for (let i = 0; i < 5; i++) { // Adjust the number of iterations depending on the content width
//       await page.mouse.wheel(0, scroll); // Scroll horizontally by 2000 pixels
//       await page.waitForTimeout(100); }// Small delay between scroll actions (if needed)
// }

export const NetCostPrice = (
  fakerData: any
): {
  formattedTotal_1: string;
  total_1: string;
  formattedTotal_2: string;
  total_2: string;
  formattedTotal_3: string;
  total_3: string;
} => {
  const roundToTwo = (num: number): number => Number(num.toFixed(2));
  const grossTotal = Number((fakerData.rate * fakerData.quantity).toFixed(2));
  let amountAfterScheme = Number((grossTotal - fakerData.schemeRs).toFixed(2));
  const discount = Number(
    ((fakerData.discountPercent / 100) * amountAfterScheme).toFixed(2)
  );

  let amountAfterDiscount = Number((amountAfterScheme - discount).toFixed(2));

  const taxRate = Number(((fakerData.gst * 2) / 100).toFixed(2));
  let taxValue = amountAfterDiscount * taxRate;

  let taxTotal_1 = Math.floor(taxValue * 100) / 100;
  let taxTotal_2 = Math.round(roundToTwo(taxValue) * 100) / 100;
  let taxTotal_3 = taxTotal_2 + 0.01;

  let netTotal_1 = amountAfterDiscount + taxTotal_1;
  let netTotal_2 = amountAfterDiscount + taxTotal_2;
  let netTotal_3 = amountAfterDiscount + taxTotal_3;

  const roundOff_1 = Math.round(netTotal_1) - netTotal_1;
  const roundOff_2 = Math.round(netTotal_2) - netTotal_2;
  const roundOff_3 = Math.round(netTotal_3) - netTotal_3;

  const total_1 = netTotal_1 + roundOff_1;
  const total_2 = netTotal_2 + roundOff_2;
  const total_3 = netTotal_3 + roundOff_3;

  const finalResult_1 = netTotal_1.toFixed(2);
  const finalResult_2 = netTotal_2.toFixed(2);
  const finalResult_3 = netTotal_3.toFixed(2);
  const formattedTotal_1 = finalResult_1.endsWith("0")
    ? finalResult_1.slice(0, -1)
    : finalResult_1;
  const formattedTotal_2 = finalResult_2.endsWith("0")
    ? finalResult_2.slice(0, -1)
    : finalResult_2;
  const formattedTotal_3 = finalResult_3.endsWith("0")
    ? finalResult_3.slice(0, -1)
    : finalResult_3;
  return {
    formattedTotal_1,
    formattedTotal_2,
    formattedTotal_3,
    total_1: `₹${total_1.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`,
    total_2: `₹${total_2.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`,
    total_3: `₹${total_3.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`,
  };
};

export async function selectRandomOptionFromDropdown(
  page: Page,
  locator: Locator
) {
  await locator.first().waitFor();
  const options = await locator.all();
  await options[faker.number.int({ min: 0, max: options.length - 1 })].click();
}

export function getFormattedDate() {
  const today = new Date();
  const yesterday = new Date(today);
  const tomorrow = new Date(today);

  yesterday.setDate(today.getDate() - 1);
  tomorrow.setDate(today.getDate() + 1);

  const formatDate = (date) => {
    const dd = String(date.getDate()).padStart(2, "0");
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const yyyy = date.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  };

  return {
    yesterday: formatDate(yesterday),
    today: formatDate(today),
    tomorrow: formatDate(tomorrow),
  };
}

const fakerData = fakerUtils();
export const distributorDetails = {
  distributor: fakerData.distributor,
  shortName: fakerData.shortName,
  contact: fakerData.contact,
  address: fakerData.address,
  buildingName: fakerData.buildingName,
  locality: fakerData.locality,
  landmark: fakerData.landmark,
  area: fakerData.area,
  city: fakerData.city,
  pincode: fakerData.pincode,
  region: fakerData.region,
  zone: fakerData.zone,
  country: fakerData.country,
  latitude: fakerData.latitude,
  emailValid: fakerData.emailValid,
  purchaseEmail: fakerData.purchaseEmail,
  calculationType: fakerData.calculationType,
  dueDateType: fakerData.dueDateType,
  distributorType: fakerData.distributorType,
  creditDays: fakerData.creditDays,
  manufacturer: fakerData.manufacturer,
};

export const getUserData = (keyName: string[]) => {
  const filePath = "./src/session/token.json";
  if (!fs.existsSync(filePath)) {
    throw new Error(`token.json file not found at ${filePath}`);
  }
  const fileContent = fs.readFileSync(filePath, "utf8");
  let fileData: any;
  try {
    fileData = JSON.parse(fileContent);
  } catch (e) {
    throw new Error("token.json file contains invalid JSON");
  }
  const result: Record<string, any> = {};
  for (const key of keyName) {
    result[key] = fileData[key];
  }
  return fileData;
};

export const setUserSessionData = async (page: Page, { token, _u, _z }) => {
  await page.evaluate(
    ({ token, _u, _z }) => {
      window.sessionStorage.setItem("token", token);
      window.sessionStorage.setItem("_u", _u);
      window.sessionStorage.setItem("_z", _z);
    },
    { token, _u, _z }
  );
  await page.reload();
};
