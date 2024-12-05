import { test, expect } from '@playwright/test';
import { login } from '../utils/helpers';

test('test', async ({ page }) => {
  await login({ page });
  await page.getByText('AltPPatient').click();
  await page.getByLabel('Patient').fill('8907654321');
  await page.getByRole('gridcell', { name: 'vaibhav' }).click();
  await page.getByRole('gridcell', { name: 'vaibhav' }).press('Enter');
  await page.getByLabel('Doctor').press('Alt+m');
  await expect(page.locator('div').filter({ hasText: /^Product$/ })).toBeVisible();
  await page.getByPlaceholder('Search to add product').click();
  await page.getByPlaceholder('Search to add product').fill('s');
  await page.getByPlaceholder('Search to add product').press('ArrowDown');
  await page.getByPlaceholder('Search to add product').press('ArrowDown');
  await page.waitForTimeout(2000);
  await page.getByPlaceholder('Search to add product').press('Enter');
  await expect(page.locator('div').filter({ hasText: /^Remarks$/ })).toBeVisible();
  await page.locator('#remarks').click();
  await page.locator('#remarks').fill('sorry');
  await page.locator('#remarks').press('Tab');
  await page.waitForTimeout(2000);
  await page.getByRole('button', { name: 'Promise Order Ctrl S' }).press('Enter');
  // await page.close();
});