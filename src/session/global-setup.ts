import dotenv from "dotenv";
dotenv.config();
import fs from "fs";
import { chromium } from "playwright";
import { APiEndpoints } from "../constants/api-endpoints";

// This function contains the authentication flow.
const globalSetup = async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(`${process.env.PORTAL_URL!}/terminal/pharmacyPro}`);

  // Open dropdown and select username
  await page.locator('[title="Open"]').click();
  await page
    .locator("#login_username-listbox li")
    .filter({ hasText: "admin"})
    .first()
    .click();

  // Fill in the rest of the fields
  await page.locator("#login_password").fill(process.env.PASSWORD!);
  await page.locator("#login_retailer_code").fill(process.env.RETAILERCODE!);
  await page.locator("#login_signin_button").click();

  // Wait until the page load completes
  await page.waitForLoadState("load");

  // Wait for the login API response
  const response = await page.waitForResponse(
    (response) =>
      response.url().includes(APiEndpoints.LOGIN) && response.status() === 200
  );

  // Convert response body to Buffer and check for error conditions.
  const responseBody = await response.body();
  if (
    responseBody.includes('"status":"failed"') &&
    responseBody.includes('"result":"Credentials not matching"')
  ) {
    throw new Error(`Credentials not matching: ${responseBody}`);
  }

  // If success, parse JSON and store token.
  const responseJson = await response.json();
  if (responseJson.status === "success") {
    const loginResponse = responseJson.result;
    const userData = {
      token: loginResponse.token,
      _u: loginResponse._u,
      _z: loginResponse._z,
    };
    // Store the userData in a JSON file
    fs.writeFileSync(
      "./src/session/token.json",
      JSON.stringify(userData, null, 2),
      "utf8"
    );
  }
};

export default globalSetup;
