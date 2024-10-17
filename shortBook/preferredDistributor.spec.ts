import { test, expect } from '@playwright/test';
import { login } from '../utils/helpers';

test('test', async ({ page }) => {
  await login({ page });
  await expect(page.getByLabel('Spotlight')).toBeVisible();
  await page.getByRole('img', { name: 'spotlight' }).click();
  await expect(page.locator('div').filter({ hasText: /^Reports$/ }).first()).toBeVisible();
  await page.getByRole('img', { name: 'Reports' }).click();
  await expect(page.locator('div').filter({ hasText: /^Short Book$/ }).first()).toBeVisible();
  await page.locator('div').filter({ hasText: /^Short Book$/ }).first().click();
  await expect(page.locator('div:nth-child(4) > .ag-cell-label-container > .ag-header-cell-label')).toBeVisible();
  await page.getByRole('button', { name: 'Alt F Filter' }).click();
  // await page.getByLabel('Start Date').click();
  await page.getByLabel('Start Date').fill('09/01/2023');
  await expect(page.locator('div').filter({ hasText: /^Preferred Purchased Distributor$/ })).toBeVisible();
  await page.getByLabel('Preferred Purchased').fill('s');
  await page.getByLabel('Preferred Purchased').press('ArrowDown');
  await page.getByLabel('Preferred Purchased').press('ArrowDown');
  await page.waitForTimeout(2000);
  await page.getByLabel('Preferred Purchased').press('Enter');
  await page.getByLabel('Start Date').press('ControlOrMeta+Enter');
  // await page.close();
});