import { test, expect } from '@playwright/test';
import { login } from '../utils/helpers';

test('discountChange', async ({ page }) => {
  await login({ page });
  await page.getByPlaceholder('Search products you want to').click();
  await page.getByPlaceholder('Search products you want to').fill('dolo');
  await page.getByPlaceholder('Search products you want to').press('ArrowDown');
  await page.getByPlaceholder('Search products you want to').press('ArrowDown');
  await page.waitForTimeout(2000);
  await page.getByPlaceholder('Search products you want to').press('Enter');
  await expect(page.locator('[col-id="discPer"] .ag-editable-cell')).toHaveText('0.00');
  await expect(page.locator('[col-id="perSKU"][role="gridcell"]')).toHaveText('345.00');
  await expect(page.locator('[col-id="total"]').nth(1)).toHaveText('345.00');
  await expect(page.locator('.MedicineGrid_medicine-grid-total-value__3Emsn')).toHaveText('₹345.00');
  await page.getByLabel('Patient').fill('vaibhav');
  await page.waitForTimeout(2000);
  await page.getByLabel('Patient').press('Enter');
  await expect(page.getByLabel('Discount%')).toBeVisible();
  await expect(page.getByLabel('Discount%')).toHaveValue('20.00');
  // await expect(page.locator("(//div[@class='ag-editable-cell'])[2]")).toHaveValue('20.00');
  await expect(page.locator('[col-id="discPer"] .ag-editable-cell')).toHaveText('20.00');
  await expect(page.locator('[col-id="perSKU"][role="gridcell"]')).toHaveText('276.00');
  await expect(page.locator('[col-id="total"]').nth(1)).toHaveText('276.00');
  await expect(page.locator('.MedicineGrid_medicine-grid-total-value__3Emsn')).toHaveText('₹276.00');

});

test('patientDiscountChange', async ({ page }) => {
  await login({ page });
  await page.getByPlaceholder('Search products you want to').click();
  await page.getByPlaceholder('Search products you want to').fill('dolo');
  await page.getByPlaceholder('Search products you want to').press('ArrowDown');
  await page.getByPlaceholder('Search products you want to').press('ArrowDown');
  await page.waitForTimeout(2000);
  await page.getByPlaceholder('Search products you want to').press('Enter');
  await expect(page.locator('[col-id="discPer"] .ag-editable-cell')).toHaveText('0.00');
  await expect(page.locator('[col-id="perSKU"][role="gridcell"]')).toHaveText('345.00');
  await expect(page.locator('[col-id="total"]').nth(1)).toHaveText('345.00');
  await expect(page.locator('.MedicineGrid_medicine-grid-total-value__3Emsn')).toHaveText('₹345.00');
  await page.getByLabel('Patient').fill('mayur');
  await page.waitForTimeout(2000);
  await page.getByLabel('Patient').press('Enter');
  await expect(page.getByLabel('Discount%')).toBeVisible();
  await expect(page.getByLabel('Discount%')).toHaveValue('20.00');
  await expect(page.locator('[col-id="discPer"] .ag-editable-cell')).toHaveText('20.00');
  await expect(page.locator('[col-id="perSKU"][role="gridcell"]')).toHaveText('276.00');
  await expect(page.locator('[col-id="total"]').nth(1)).toHaveText('276.00');
  await expect(page.locator('.MedicineGrid_medicine-grid-total-value__3Emsn')).toHaveText('₹276.00');await page.getByRole('img', { name: 'edit patient' }).click();
  await page.getByLabel('Discount %').click();
  await page.getByLabel('Discount %').fill('10.00');
  await page.getByLabel('Discount %').press('ControlOrMeta+s');
  await expect(page.getByLabel('Discount%')).toBeVisible();
  await expect(page.getByLabel('Discount%')).toHaveValue('10.00');
  await expect(page.locator('[col-id="discPer"] .ag-editable-cell')).toHaveText('10.00');
  await expect(page.locator('[col-id="perSKU"][role="gridcell"]')).toHaveText('310.50');
  await expect(page.locator('[col-id="total"]').nth(1)).toHaveText('310.50');
  await expect(page.locator('.MedicineGrid_medicine-grid-total-value__3Emsn')).toHaveText('₹310.50');

});