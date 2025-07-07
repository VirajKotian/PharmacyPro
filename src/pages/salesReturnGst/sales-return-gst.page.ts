import { expect,  Page } from '@playwright/test'
import { CommonFieldPage } from '../common/common-page'
import { footerLocators, columnLocators, filterLocators, } from './locator'
import { salesReturnGstList , getUsers } from '../../utils/medicine-api'
import path from 'path';
import { existsSync, unlinkSync } from 'fs';
export class SalesReturnGstPage {
  readonly page: Page
  readonly commonFieldPage: CommonFieldPage
  salesReturnGstPage: any

  constructor(page: Page) {
    this.page = page
    this.commonFieldPage = new CommonFieldPage(page)
  }


  getFooterLocators() {
    return {
      totalAmountLabel: this.page.getByTestId(footerLocators.totalAmountLabel),
      netGstLabel: this.page.getByTestId(footerLocators.netGstLabel),
      totalAmountValue: this.page.getByTestId(footerLocators.totalAmountValue),
      netGstValue: this.page.getByTestId(footerLocators.netGstValue),
      quickExportButton: this.page.getByTestId(footerLocators.quickExportButton),
      refreshButton: this.page.getByTestId(footerLocators.refreshButton),
      columnTotal: {
        netGst: this.page.getByTestId(footerLocators.columnTotal.netGst),
        totalAmount: this.page.getByTestId(footerLocators.columnTotal.totalAmount),
        cgst: this.page.getByTestId(footerLocators.columnTotal.cgst),
        sgst: this.page.getByTestId(footerLocators.columnTotal.sgst),
        igst: this.page.getByTestId(footerLocators.columnTotal.igst),
        taxableAmount: this.page.getByTestId(footerLocators.columnTotal.taxableAmount),
        gccess: this.page.getByTestId(footerLocators.columnTotal.gccess),
      },
    };
  }

  getFilterLocators() {
    return {
      filterButton: this.page.getByTestId(filterLocators.filterButton),
      filterContainer: this.page.getByTestId(filterLocators.filterContainer),
      startDate: this.page.getByTestId(filterLocators.startDate),
      endDate: this.page.getByTestId(filterLocators.endDate),
      user: this.page.getByTestId(filterLocators.user),
      patient: this.page.getByTestId(filterLocators.patient),
      terminal: this.page.getByTestId(filterLocators.terminal),
      sortBy: this.page.getByTestId(filterLocators.sortBy),
      limit: this.page.getByTestId(filterLocators.limit),
      applyFilterButton: this.page.getByTestId(filterLocators.applyFilterButton),
      patientName: this.page.getByTestId(filterLocators.patientName),
    };
  }

  getColumnLocators() {
    return {
      columnButton: this.page.getByTestId(columnLocators.columnButton),
      columnDrawer: this.page.getByTestId(columnLocators.columnDrawer),
    };
  }

  async verifyFooterTotalAmount(initialResponse: any) {
    const totalAmountLocator = this.getFooterLocators().totalAmountValue;
    await expect(totalAmountLocator).toBeVisible();
    const totalAmountFooter = await totalAmountLocator.textContent();
    if(!totalAmountFooter) return
    const totalAmountFooterWithoutSymbol = totalAmountFooter.replace('₹', '').replace(',', ''); 
    await expect(parseFloat(totalAmountFooterWithoutSymbol)).toBeCloseTo(initialResponse?.amount);
  }

  async verifyFooterNetGstTotal(initialResponse: any) {
    const netGstLocator = this.getFooterLocators().netGstValue;
    await expect(netGstLocator).toBeVisible();
    const netGstAmountFooter = await netGstLocator.textContent();
    if(!netGstAmountFooter) return
    const netGstAmountFooterWithoutSymbol = netGstAmountFooter.replace('₹', '').replace(',', ''); 
    await expect(parseFloat(netGstAmountFooterWithoutSymbol)).toBeCloseTo(initialResponse.tax);
  }

  async verifySortByOptions() {
    const filter = this.getFilterLocators();
    await this.page.waitForLoadState('networkidle');
    await filter.filterButton.click();
    await expect(filter.sortBy).toBeVisible();
    await filter.sortBy.click();
    const transactionDateOption = this.page.getByRole('option', { name: 'Transaction Date' });
    const createdDateOption = this.page.getByRole('option', { name: 'Created Date' });
    await expect(transactionDateOption).toHaveText('Transaction Date');
    await expect(createdDateOption).toHaveText('Created Date');
    await this.page.keyboard.press('Escape');
   }

   async verifyDefaultLimitValue() {
    const filter = this.getFilterLocators();
    await filter.filterButton.click();
    await filter.limit.click();
    const limitValue = await filter.limit.getAttribute('value');
    await expect(limitValue).toBe('100');
   }

   async verifyDefaultStartDate() {
    const filter = this.getFilterLocators();
    const today = new Date();
    today.setDate(today.getDate() - 7);
    const date = String(today.getDate()).padStart(2, '0');
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const year = today.getFullYear();
    const expectedDate = `${date}/${month}/${year}`;

    await this.page.keyboard.press('Alt+F');
    await filter.startDate.click();
    const startDateValue = await filter.startDate.getAttribute('value');
    await expect(startDateValue).toBe(expectedDate);
    await this.page.keyboard.press('Escape');
   }

    async verifyDefaultEndDate() {
      const filter = this.getFilterLocators();
        const today = new Date();
        const date = String(today.getDate()).padStart(2, '0');
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const year = today.getFullYear();
        const expectedDate = `${date}/${month}/${year}`;

        await this.page.keyboard.press('Alt+F');
        await filter.endDate.click();
        const endDateValue = await filter.endDate.getAttribute('value');
        await expect(endDateValue).toBe(expectedDate);
        await this.page.keyboard.press('Escape');
    }

    async verifyGccessTotalWithApiData(rows: any[]) {
        const footer = this.getFooterLocators();
        const gccessColumnTotal = await footer.columnTotal.gccess.textContent();
        const gccessTotal = parseFloat(
            rows.reduce((total, row) => total + row.gccess_value, 0)
        );
        if (!gccessColumnTotal) return;
        await expect(parseFloat(gccessColumnTotal)).toBe(gccessTotal);
    }

    async verifyCgstTotalWithApiData(rows: any[]) {
        const cgstColumnTotal = await this.getFooterLocators().columnTotal.cgst.textContent();
        const cgstTotal = parseFloat(rows.reduce((sum, row) => sum + row.cgst_value, 0));
        if (!cgstColumnTotal) return;
        await expect(parseFloat(cgstColumnTotal)).toBe(cgstTotal);
    }

    async verifySgstTotalWithApiData(rows: any[]) {
        const sgstColumnTotal = await this.getFooterLocators().columnTotal.sgst.textContent();
        const sgstTotal = parseFloat(rows.reduce((sum, row) => sum + row.sgst_value, 0));
        if (!sgstColumnTotal) return;
        await expect(parseFloat(sgstColumnTotal)).toBe(sgstTotal);
    }

    async verifyIgstTotalWithApiData(rows: any[]) {
        const igstColumnTotal = await this.getFooterLocators().columnTotal.igst.textContent();
        const igstTotal = parseFloat(rows.reduce((sum, row) => sum + row.igst_value, 0));
        if (!igstColumnTotal) return;
        await expect(parseFloat(igstColumnTotal)).toBe(igstTotal);
    }

    async verifyTaxableAmountTotalWithApiData(rows: any[]) {
        const taxableColumnTotal = await this.getFooterLocators().columnTotal.taxableAmount.textContent();
        const taxableTotal = parseFloat(rows.reduce((sum, row) => sum + row.tax_amt, 0));
        if (!taxableColumnTotal) return;
        await expect(parseFloat(taxableColumnTotal)).toBe(taxableTotal);
    }

    async verifyNetGstColumnTotalWithApi(summary: any) {
        const netGstColumnTotal = await this.getFooterLocators().columnTotal.netGst.textContent();
        if (!netGstColumnTotal) return;
        await expect(parseFloat(netGstColumnTotal)).toBe(summary?.tax);
    }

    async verifyTotalAmountColumnTotalWithApi(summary: any) {
        const totalAmountColumnTotal = await this.getFooterLocators().columnTotal.totalAmount.textContent();
        if (!totalAmountColumnTotal) return;
        await expect(parseFloat(totalAmountColumnTotal)).toBe(summary?.amount);
    }


    async verifyLimitFilter(initialRowCount, request, token) {
        const limit = Math.floor(Math.random() * (initialRowCount - 1)) + 1;
        await this.page.keyboard.press('Alt+F');
        const limitInputLocator = this.getFilterLocators().limit;
        const applyFilterButtonLocator = this.getFilterLocators().applyFilterButton;
        await limitInputLocator.click();
        await limitInputLocator.clear();
        await limitInputLocator.fill(limit.toString());
        await applyFilterButtonLocator.click();
        await this.page.waitForLoadState('networkidle');
        const newResponse = await salesReturnGstList(request, token, limit);
        expect(newResponse?.result?.rows?.length).toBe(limit);
   }

   
  async verifyPatientNameFilter(patientName, request, token) {
    const filterLocators = this.getFilterLocators();
    await this.page.keyboard.press('Alt+F');
    await filterLocators.patientName.fill(patientName);
    await filterLocators.filterContainer
        .getByRole('gridcell', { name: patientName, exact: true }).click();
    await this.page.keyboard.press('Enter');
    await filterLocators.applyFilterButton.click();
    await this.page.waitForLoadState('networkidle');
    const filters = [
        {
        fieldName: "patient_name",
        fieldType: {
            type: "string",
            operation: "like",
        },
        fieldValue: patientName,
        },
    ];
    const response = await salesReturnGstList(request, token, undefined, filters);
    for (const row of response.result.rows) {
        expect(row.patient_name).toBe(patientName);
    }
   }

   async verifyTerminalFilter(terminal, request, token) {
    const filterLocators = this.getFilterLocators();

    await this.page.keyboard.press('Alt+F');
    await filterLocators.terminal.fill(terminal);
    await filterLocators.applyFilterButton.click();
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

    const response = await salesReturnGstList(request, token, undefined, filters);
    for (const row of response?.result?.rows) {
        expect(row.terminal).toBe(terminal);
    }
  }

  async verifyStartDateFilter(formattedStartDate, request, token) {
    const filterLocators = this.getFilterLocators();
    const startDateLocator = filterLocators.startDate;
    await startDateLocator.click();
    await startDateLocator.clear();
    await startDateLocator.fill(formattedStartDate);
    await filterLocators.applyFilterButton.click();
    await this.page.waitForLoadState('networkidle');
    const startDateInput = await startDateLocator.getAttribute('value');
    if (!startDateInput) throw new Error('Start date not selected');
    const newResponse = await salesReturnGstList(request, token, undefined, undefined, startDateInput);
    const filterStartDate = new Date(startDateInput.split('/').reverse().join('-'));
    filterStartDate.setHours(0, 0, 0, 0);
    for (const row of newResponse.result.rows) {
        const businessDate = new Date(row.business_date.split('T')[0]);
        businessDate.setHours(0, 0, 0, 0);
        expect(businessDate >= filterStartDate).toBe(true);
    }
  }

  async verifyStartAndEndDateFilter(formattedStartDate,formattedEndDate,request,token) {
    const filterLocators = this.getFilterLocators();
    const startDateLocator = filterLocators.startDate;
    const endDateLocator = filterLocators.endDate;

    await startDateLocator.click();
    await startDateLocator.clear();
    await startDateLocator.fill(formattedStartDate);

    await endDateLocator.click();
    await endDateLocator.clear();
    await endDateLocator.fill(formattedEndDate);

    await filterLocators.applyFilterButton.click();
    await this.page.waitForLoadState('networkidle');

    if (!formattedStartDate || !formattedEndDate) {
        throw new Error('Start date or End date not provided');
    }

    const newResponse = await salesReturnGstList(request, token, undefined, undefined, formattedStartDate, formattedEndDate);

    const start = new Date(formattedStartDate.split('/').reverse().join('-'));
    const end = new Date(formattedEndDate.split('/').reverse().join('-'));
    start.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);

    for (const row of newResponse.result.rows) {
        const businessDate = new Date(row.business_date.split('T')[0]);
        businessDate.setHours(0, 0, 0, 0);
        expect(businessDate >= start && businessDate <= end).toBe(true);
    }
 }


  async verifyUsersInDropdownFilter(request, token) {
    const response = await getUsers(request, token);
    const userFilterLocator = this.getFilterLocators().user;

    await this.getFilterLocators().filterButton.click();
    await userFilterLocator.click();
    const listboxOptions = await this.page.getByRole('option').all();
    const optionTexts = await Promise.all(listboxOptions.map(option => option.textContent()));
    const expectedUserNames = response.map(user => `${user.firstName} ${user.lastName}`);
    expect(optionTexts).toEqual(expectedUserNames);
    await this.page.keyboard.press('Escape');
    await this.page.keyboard.press('Escape');
  }

  async verifyUserNameFilter(salesReturnGstListResponse, request, token) {
    const savedBy = salesReturnGstListResponse?.result?.rows[0].saved_by;
    const response = await getUsers(request, token);
    const userName = response.find(user => user.firstName.toLowerCase() === savedBy.toLowerCase());

    const filterLocators = this.getFilterLocators();

    await filterLocators.filterButton.click();
    await filterLocators.user.click();

    const userNameOption = await this.page.getByRole('option', { name: `${userName?.firstName} ${userName?.lastName}` });
    await userNameOption.click();

    await filterLocators.applyFilterButton.click();
    await this.page.waitForLoadState('networkidle');

    const filters = [
      {
        fieldName: "saved_by",
        fieldType: {
          type: "string",
          operation: "similar_to",
        },
        fieldValue: savedBy,
      }
    ];

    const newResponse = await salesReturnGstList(request, token, 100, filters);
    newResponse.result.rows.forEach(row => {
      expect(row.saved_by.toLowerCase()).toBe(savedBy.toLowerCase());
    });
  }

   async downloadAndValidateCsvFile() {
      const exportDropdownLocator = this.getFooterLocators().quickExportButton;
      const expectedExtension = '.csv';
      const downloadPromise = this.page.waitForEvent('download');
      await exportDropdownLocator.click();
      const download = await downloadPromise;
      const fileName = download.suggestedFilename();
      if (!fileName.toLowerCase().endsWith(expectedExtension)) {
        throw new Error(`Expected a ${expectedExtension} file, but got: ${fileName}`);
      }
      const filePath = path.resolve(`./src/test-data/downloads/${fileName}`);
      await download.saveAs(filePath);
      if (!existsSync(filePath)) {
        throw new Error(`File was not saved: ${filePath}`);
      }
      try {
        unlinkSync(filePath);
        console.log(`Deleted file: ${filePath}`);
      } catch (err) {
        console.error(`Failed to delete file: ${filePath}`, err);
      }
    }

    async downloadAndValidateCsvFileusingKeyboardShortcut() {
      const expectedExtension = '.csv';
      const downloadPromise = this.page.waitForEvent('download');
      await this.page.keyboard.press('Alt+E');
      const download = await downloadPromise;
      const fileName = download.suggestedFilename();
      if (!fileName.toLowerCase().endsWith(expectedExtension)) {
        throw new Error(`Expected a ${expectedExtension} file, but got: ${fileName}`);
      }
      const filePath = path.resolve(`./src/test-data/downloads/${fileName}`);
      await download.saveAs(filePath);
      if (!existsSync(filePath)) {
        throw new Error(`File was not saved: ${filePath}`);
      }
      try {
        unlinkSync(filePath);
        console.log(`Deleted file: ${filePath}`);
      } catch (err) {
        console.error(`Failed to delete file: ${filePath}`, err);
      }
    }

}
