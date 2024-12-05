import { test, expect } from '@playwright/test';
import { login } from '../utils/helpers';

test('test', async ({ page }) => {
  await login({ page });
  await page.getByRole('img', { name: 'spotlight' }).click();
  await page.locator('div').filter({ hasText: /^GRN \(Purchase\)$/ }).first().click();
  await page.locator('div').filter({ hasText: /^New GRN \(Purchase\) Bill \[F2\]$/ }).first().click();
  await page.getByPlaceholder('Search products you want to').fill('VIM');
  await page.waitForTimeout(2000);
  await page.getByPlaceholder('Search products you want to').press('Enter');
  await page.locator('#mui-11').fill('5678');
  await page.waitForTimeout(2000);
  await page.locator('#mui-11').press('Tab');
  await page.getByPlaceholder('MM/YY', { exact: true }).fill('12/34');
  await page.getByPlaceholder('MM/YY', { exact: true }).press('Tab');
  await page.locator('#mui-14').fill('897.00');
  await page.locator('#mui-14').fill('897.00');
  await page.locator('#mui-14').press('Tab');
  await page.locator('#mui-15').fill('1000.00');
  await page.locator('#mui-15').press('Tab');
  await page.locator('#mui-16').fill('1');
 await page.locator('#mui-16').press('Tab');
 await page.locator('#mui-18').press('Tab');
//  await page.waitForSelector('#mui-18'); // Wait for the selector to be available
//  await page.locator('#mui-18').fill('1.50');  
//  await page.locator('#mui-18').press('Tab');
  await page.getByPlaceholder('Enter Distributor').click();
  await page.getByPlaceholder('Enter Distributor').fill('DUMM');
  await page.waitForTimeout(2000);
  await page.getByPlaceholder('Enter Distributor').press('Enter');
  await page.getByPlaceholder('Enter Invoice No').fill('123456');
  await page.getByRole('button', { name: 'Save & Generate Barcode Ctrl S' }).click();
  await expect(page.locator('div').filter({ hasText: 'Successfully purchased' }).nth(2)).toBeVisible();
  await page.getByText('No', { exact: true }).click();
  

});