import { test, expect } from "@playwright/test";

test("test login", async ({ page }) => {
  await page.goto("http://localhost:3000/terminal/asd");
  await page.goto("http://localhost:3000/login");
  await page.getByLabel("Open").click();
  await page.getByRole("option", { name: "admin" }).click();
  await page.getByPlaceholder("Password").click();
  await page.getByPlaceholder("Password").fill("pharmapro");
  await page.getByPlaceholder("Retailer Code").click();
  await page.getByPlaceholder("Retailer Code").fill("MAHESH");
  await page.getByRole("button", { name: "Login Enter" }).click();
  await expect(page.getByText("Start a new shift")).toBeVisible();
});
