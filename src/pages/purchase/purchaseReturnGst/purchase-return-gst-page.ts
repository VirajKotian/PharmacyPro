import { expect,  Page, APIRequestContext, Download } from '@playwright/test'
import { CommonFieldPage } from '../../common/common-page'
import { columnLocators, configurationLocators, filterLocators, reportGridBody } from '../../common/locator'
import { filterReportLocators, footerLocators, gridLocators, } from './locator'
import { testData } from '../../../constants/enums'
import { PurchaseBill } from '../purchase-bill/purchase-bill-page'
import { getDistributorDetails, getUsers, purchaseReturnGstList } from '../../../utils/medicine-api'
import { constantData } from '../../../constants/test-constant'

export class PurchaseReturnGstPage {
  readonly page: Page
  readonly commonFieldPage: CommonFieldPage
  purchaseReturnGstPage: any
  purchaseBill: PurchaseBill
  constructor(page: Page) {
    this.page = page
    this.commonFieldPage = new CommonFieldPage(page)
    this.purchaseBill = new PurchaseBill(page)
  }

  getColumnLocators() {
    return {
      columnButton: this.page.getByTestId(columnLocators.COLUMN_BUTTON),
      columnDrawer: this.page.getByTestId(columnLocators.COLUMN_DRAWER),
      columnDrawerSelectAllCheckbox: this.page.getByTestId(columnLocators.COLUMN_DRAWER_SELECT_ALL_CHECKBOX),
    }
  }

  getFilterLocators() {
    return {
      filterButton: this.page.getByTestId(filterReportLocators.FILTER_BUTTON),
      filterContainer: this.page.getByTestId(filterReportLocators.FILTER_CONTAINER),
      startDate: this.page.getByTestId(filterReportLocators.START_DATE),
      endDate: this.page.getByTestId(filterReportLocators.END_DATE),
      user: this.page.getByTestId(filterReportLocators.USER),
      distributor: this.page.getByTestId(filterReportLocators.DISTRIBUTOR),
      terminal: this.page.getByTestId(filterReportLocators.TERMINAL),
      sortBy: this.page.getByTestId(filterReportLocators.SORT_BY),
      limit: this.page.getByTestId(filterReportLocators.LIMIT),
      applyFilterButton: this.page.getByTestId(filterReportLocators.APPLY_FILTER_BUTTON),
    }
  }

  getFooterLocators() {
    return {
      quickExportButton: this.page.getByTestId(footerLocators.QUICK_EXPORT_BUTTON),
      refreshButton: this.page.getByTestId(footerLocators.REFRESH_BUTTON),
      totalAmountLabel: this.page.getByTestId(footerLocators.TOTAL_AMOUNT_LABEL),
      totalAmountValue: this.page.getByTestId(footerLocators.TOTAL_AMOUNT_VALUE),
      netGstLabel: this.page.getByTestId(footerLocators.NET_GST_LABEL),
      netGstValue: this.page.getByTestId(footerLocators.NET_GST_VALUE),
    }
  }

  async verifyStartDate(locator: string) {
    await this.page.waitForLoadState("networkidle");
    await this.purchaseBill.getChallanBillLocators().configurationIconButton.click();
    await expect(
      this.purchaseBill.getChallanBillLocators().configurationPasswordModelTextinput
    ).toBeVisible();
    await this.purchaseBill.getChallanBillLocators().configurationPasswordModelTextinput.locator("input").fill(testData.CONFIGURATION_PASSWORD);
    await this.purchaseBill.getChallanBillLocators().modalOkButton.click();
    await this.page.waitForLoadState("networkidle");
    await this.page.keyboard.press("Alt+9");
    await this.page.waitForLoadState("networkidle");
    const reportDataNumber = await this.page.getByTestId(configurationLocators.REPORT_DATA).locator('input').inputValue();
    const numberOfDays = parseInt(reportDataNumber || '7');
    await this.purchaseBill.closeTab(2);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - numberOfDays);
    const day = String(startDate.getDate()).padStart(2, '0');
    const month = String(startDate.getMonth() + 1).padStart(2, '0');
    const year = startDate.getFullYear();
    const formattedStartDate = `${day}/${month}/${year}`;
    await this.page.keyboard.press('Alt+F');
    await expect(this.page.getByTestId(locator)).toHaveValue(formattedStartDate);
    await this.page.keyboard.press('Escape');
    return formattedStartDate;
  }

 

  async verifyStartDateArrowUpKeyChange(locator: string) {
    await this.verifyFilterDrawerOpen();
    const startDateLocator = this.page.getByTestId(locator);
    await startDateLocator.waitFor({ state: 'visible' });
    const initialStartDate = await startDateLocator.inputValue();
    await startDateLocator.click();
    await startDateLocator.focus();
    await this.page.keyboard.press('ArrowUp');
    await this.page.waitForLoadState('networkidle');
    const newStartDate = await startDateLocator.inputValue();
    expect(newStartDate).not.toBe(initialStartDate);
    await this.page.keyboard.press('Escape');
  }

  async verifyEndDateArrowUpKeyChange(locator: string) {
    await this.verifyFilterDrawerOpen();
    const endDateLocator = this.page.getByTestId(locator);
    await endDateLocator.waitFor({ state: 'visible' });
    const initialEndDate = await endDateLocator.inputValue();
    await endDateLocator.click();
    await endDateLocator.focus();
    await this.page.keyboard.press('ArrowUp');
    await this.page.waitForLoadState('networkidle');
    const newEndDate = await endDateLocator.inputValue();
    expect(newEndDate).not.toBe(initialEndDate);
    await this.page.keyboard.press('Escape');
  }

  async verifyColumnValueWithApi(columnId: string, expectedValue: number, useRounding: boolean = false) {
    await this.page.waitForLoadState("networkidle");
    const cell = this.page.locator(`[role="gridcell"][col-id="${columnId}"]`).nth(0);
    await expect(cell).toBeVisible();
    
    let formattedValue: string;
    if (useRounding) {
      const roundedValue = Math.round(expectedValue || 0);
      formattedValue = roundedValue.toString();
    } else {
      formattedValue = (expectedValue || 0).toFixed(2);
    }
    await expect(cell).toHaveText(formattedValue);
  }


  async downloadAndValidateCsvFile(useKeyboardShortcut: boolean = false) {
    await this.page.locator(reportGridBody.AG_BODY_VIEWPORT).click();
    const downloadPromise = this.page.waitForEvent('download');
    if (useKeyboardShortcut) {
      await this.page.keyboard.press('Alt+E');
    } else {
      await this.page.getByTestId(footerLocators.QUICK_EXPORT_BUTTON).click();
    }
    const download = await downloadPromise;
    await this.commonFieldPage.quickExport(download);
  }

  async verifyFilterDrawerOpen() {
    await this.page.waitForLoadState('networkidle');  
    await this.page.waitForLoadState('load');  
    await this.page.locator(reportGridBody.AG_BODY_VIEWPORT).click();
    await this.page.keyboard.press('Alt+F');
    await this.getFilterLocators().filterContainer.waitFor({state: 'visible', timeout: 5000});
    await expect(this.getFilterLocators().filterContainer).toBeVisible();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async verifyFilterDrawerSortByField() {
    await this.verifyFilterDrawerOpen();
    await this.getFilterLocators().sortBy.waitFor({state: 'visible'});
    await this.getFilterLocators().sortBy.click();
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForLoadState('networkidle');
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('Enter');
    await expect(this.getFilterLocators().sortBy.locator('input')).toHaveValue(constantData.PURCHASE_RETURN_GST_SORT_BY_VALUE);
    await this.page.keyboard.press('Escape');
  }

  async verifyUsersInDropdownFilter(request: APIRequestContext, token: string) {
    const response = await getUsers(request, token);
    const userFilterLocator = this.getFilterLocators().user;
    await this.getFilterLocators().filterButton.click();
    await userFilterLocator.locator('input').click();
    await this.page.waitForLoadState('networkidle');
    await this.page.keyboard.press('Enter');
    const listboxOptions = await this.page.getByRole('option').all();
    const optionTexts = await Promise.all(listboxOptions.map(option => option.textContent()));
    const expectedUserNames = response.map(user => `${user.firstName} ${user.lastName}`);
    expect(optionTexts).toEqual(expectedUserNames);
    await this.page.keyboard.press('Escape');
    await this.page.keyboard.press('Escape');
  }

  async verifyDistributorDropdownFilterPlaceholderText() {
    await this.verifyFilterDrawerOpen();
    await expect(this.getFilterLocators().distributor).toHaveAttribute('placeholder', constantData.PURCHASE_RETURN_GST_FILTER_PLACEHOLDER_TEXT);
    await this.page.keyboard.press('Escape');
  }

  async verifyDistributorDropdownFilter(request: APIRequestContext, token: string) {
    const response = await getDistributorDetails(request, token);
    const distributorFilterLocator = this.getFilterLocators().distributor;
    await this.verifyFilterDrawerOpen();
    await distributorFilterLocator.click();
    await distributorFilterLocator.fill(response?.distributorName);
    await this.page.keyboard.press('Enter');
    await expect(distributorFilterLocator).toHaveValue(response?.distributorName);
    await this.page.keyboard.press('Escape');
    await this.page.keyboard.press('Escape'); 
    return response;
  }


  async verifyDistributorFilterFunctionality(request: APIRequestContext, token: string) {
    const distributorResponse = await getDistributorDetails(request, token);
    await this.verifyFilterDrawerOpen();
    const distributorFilterLocator = this.getFilterLocators().distributor;
    await distributorFilterLocator.click();
    await distributorFilterLocator.fill(distributorResponse.distributorName);
    await this.page.keyboard.press('Enter');
    await this.page.waitForLoadState('networkidle');
    const filters = [
      {
        fieldName: "distributor_name",
        fieldType: {
          type: "string",
          operation: "eq",
        },
        fieldValue: distributorResponse.distributorName,
      }
    ];
    await this.getFilterLocators().applyFilterButton.click();
    const filteredResponse = await purchaseReturnGstList(request, token, undefined, filters);

    if (filteredResponse?.result?.rows && filteredResponse.result.rows.length > 0) {
      for (const row of filteredResponse.result.rows) {
        expect(row.distributor_name).toBe(distributorResponse.distributorName);
      }
    }
    await this.page.keyboard.press('Escape');
  }

  async verifyTerminalFilter(terminal: string, request: APIRequestContext, token: string) {
    const filterLocators = this.getFilterLocators();
    await this.verifyFilterDrawerOpen();
    await filterLocators.terminal.click();
    await filterLocators.terminal.locator('input').fill(terminal);
    await this.page.waitForLoadState('networkidle');
    const filters = [
      {
        fieldName: "terminal",
        fieldType: {
          type: "string",
          operation: "like",
        },
        fieldValue: terminal,
      },
    ];
    await filterLocators.applyFilterButton.click();

    const response = await purchaseReturnGstList(request, token, undefined, filters);
    for (const row of response?.result?.rows) {
        expect(row.terminal).toBe(terminal);
    }
    await this.page.keyboard.press('Escape');
  }

  async verifyLimitFilterFunctionality(request: APIRequestContext, token: string, limit: number) {
    const filterLocators = this.getFilterLocators();
    await this.verifyFilterDrawerOpen();
    const limitField = filterLocators.limit;
    const limitInput = limitField.locator('input');
    await limitInput.click();
    await limitInput.clear();
    await limitInput.fill(limit.toString());
    await filterLocators.applyFilterButton.click();
    await this.page.waitForLoadState('networkidle');
    const response = await purchaseReturnGstList(request, token, limit);
    if (!response?.result?.rows || response.result.rows.length < limit) {
      await this.page.keyboard.press('Escape');
      return;
    }
    expect(response?.result?.rows?.length).toBe(limit);
    await expect(limitInput).toHaveValue(limit.toString());
    await this.page.keyboard.press('Escape');
  }

  async verifyUserNameFilter(request: APIRequestContext, token: string) {
    const usersResponse = await getUsers(request, token);
    if (!usersResponse || usersResponse.length === 0) {
      return;
    }
    const selectedUser = usersResponse[0];
    const userName = `${selectedUser.firstName} ${selectedUser.lastName}`;
    await this.verifyFilterDrawerOpen();
    await this.getFilterLocators().user.click();
    await this.getFilterLocators().user.fill(userName);
    await this.page.keyboard.press('Enter');
    await this.getFilterLocators().applyFilterButton.click();
    await this.page.waitForLoadState('networkidle');
    const filters = [
      {
        fieldName: "saved_by",
        fieldType: {
          type: "string", 
          operation: "similar_to",
        },
        fieldValue: selectedUser.firstName,
      }
    ];
    const newResponse = await purchaseReturnGstList(request, token, 100, filters);
    if (newResponse?.result?.rows && newResponse.result.rows.length > 0) {
      for (const row of newResponse.result.rows) {
        expect(row.saved_by.toLowerCase()).toBe(selectedUser.firstName.toLowerCase());
      }
    }
    
    await this.page.keyboard.press('Escape');
  }


}