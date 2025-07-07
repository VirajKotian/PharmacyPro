import { Page } from "@playwright/test"
import { CommonFieldPage } from "../../common/common-page"
import { footerLocators , commonLocators , autocompleteLocators , filterLocators , columnLocators } from "./locator"
import { expect } from "@playwright/test"
import { salesReturnOrderList, getUsers } from "../../../utils/medicine-api"
import path from 'path';
import { existsSync, unlinkSync } from 'fs';

export class SalesReturnOrderPage {
  readonly page: Page
  readonly commonFieldPage: CommonFieldPage

  constructor(page: Page) {
    this.page = page
    this.commonFieldPage = new CommonFieldPage(page)
  }

  getCommonLocators() {
    return {
      modalContainer: this.page.getByTestId(commonLocators.modalContainer),
    };
  }


  getFooterLocators() {
    return {
      totalAmountLabel: this.page.getByTestId(footerLocators.totalAmountLabel),
      discountLabel: this.page.getByTestId(footerLocators.discountLabel),
      totalAmountValue: this.page.getByTestId(footerLocators.totalAmountValue),
      discountValue: this.page.getByTestId(footerLocators.discountValue),
      refreshButton: this.page.getByTestId(footerLocators.refreshButton),
      exportDropdown: this.page.getByTestId(footerLocators.exportDropdown),
    };
  }

  getAutocompleteLocators() {
    return {
      invoiceAutocomplete: this.page.getByTestId(autocompleteLocators.invoiceAutocomplete),
      printButton: this.page.getByTestId(autocompleteLocators.printButton),
      deleteButton: this.page.getByTestId(autocompleteLocators.deleteButton),
      infoButton: this.page.getByTestId(autocompleteLocators.infoButton),
      editButton: this.page.getByTestId(autocompleteLocators.editButton),
    };
  }

  getFilterLocators() {
    return {
      filterButton: this.page.getByTestId(filterLocators.filterButton),
      filterContainer: this.page.getByTestId(filterLocators.filterContainer),
      startDate: this.page.getByTestId(filterLocators.startDate),
      endDate: this.page.getByTestId(filterLocators.endDate),
      user: this.page.getByTestId(filterLocators.user),
      paymentModes: this.page.getByTestId(filterLocators.paymentModes),
      invoice: this.page.getByTestId(filterLocators.invoice),
      patient: this.page.getByTestId(filterLocators.patient),
      doctor: this.page.getByTestId(filterLocators.doctor),
      sortBy: this.page.getByTestId(filterLocators.sortBy),
      limit: this.page.getByTestId(filterLocators.limit),
      applyFilterButton: this.page.getByTestId(filterLocators.applyFilterButton),
    };
  }

  getColumnLocators() {
    return {
      columnButton: this.page.getByTestId(columnLocators.columnButton),
      columnDrawer: this.page.getByTestId(columnLocators.columnDrawer),
      cgstColumn: this.page.getByTestId(columnLocators.cgstColumn),
      sgstColumn: this.page.getByTestId(columnLocators.sgstColumn),
      igstColumn: this.page.getByTestId(columnLocators.igstColumn),
      discountColumn: this.page.getByTestId(columnLocators.discountColumn),
      taxableColumn: this.page.getByTestId(columnLocators.taxableColumn),
      totalColumn: this.page.getByTestId(columnLocators.totalColumn),
      netGstColumn: this.page.getByTestId(columnLocators.netGstColumn),

    };
  }

  async verifyRowsDisplayedInDescendingOrderByDefault(rows) {
    for (let i = 0; i < rows.length - 1; i++) {
        const currentRow = rows[i];
        const nextRow = rows[i + 1];
            
        const currentDate = new Date(currentRow.business_date);
        const nextDate = new Date(nextRow.business_date);
    
        if (currentDate.getTime() === nextDate.getTime()) {
            expect(currentRow.total_amount >= nextRow.total_amount).toBe(true);
        } else {
            expect(currentDate >= nextDate).toBe(true);
        }
    }
  }

   async verifyRowsDisplayedInAscendingOrder(rows) {
    for (let i = 0; i < rows.length - 1; i++) {
    const currentRow = rows[i];
    const nextRow = rows[i + 1];
    
    const currentDate = new Date(currentRow.business_date);
    const nextDate = new Date(nextRow.business_date);

    if (currentDate.getTime() === nextDate.getTime()) {
      expect(currentRow.total_amount <= nextRow.total_amount).toBe(true);
    } else {
      expect(currentDate <= nextDate).toBe(true);
    }
    }
  }

  async verfiyInvoiceRemarks(initialInvoice){
    await this.page.getByRole('gridcell', { name: initialInvoice[0].invoice_id }).click();
    const invoiceAutocompleteLocator = this.getAutocompleteLocators().invoiceAutocomplete;
    await expect(invoiceAutocompleteLocator.isVisible()).toBeTruthy();
    const RemarksElement = await this.page.getByTestId(`invoice-details-summary-value-${initialInvoice[0].remarks}`);
    await expect(RemarksElement).toBeVisible();
    const Remarks =  await RemarksElement.innerText();
    expect(Remarks).toBe(initialInvoice[0].remarks);
  }

  async verfiyTotalAmount(initialInvoice){
     await this.page.getByRole('gridcell', { name: initialInvoice[0].invoice_id }).click();
     const invoiceAutocompleteLocator = this.getAutocompleteLocators().invoiceAutocomplete;
     await expect(invoiceAutocompleteLocator.isVisible()).toBeTruthy();
      const totalAmount = await this.page.getByTestId(`invoice-details-summary-value-${initialInvoice[0].total_amount}`);
      await expect(totalAmount).toBeVisible();
      const invoiceNo =  parseFloat(await totalAmount.innerText());
      expect(invoiceNo).toBe(initialInvoice[0].total_amount);
  }

  async verfiyPaymentMode(initialInvoice){
    await this.page.getByRole('gridcell', { name: initialInvoice[0].invoice_id }).click();
    const invoiceAutocompleteLocator = this.getAutocompleteLocators().invoiceAutocomplete;
     await expect(invoiceAutocompleteLocator.isVisible()).toBeTruthy();
    const invoiceElement = await this.page.getByTestId(`invoice-details-summary-value-${initialInvoice[0].payment_medium}`);
    await expect(invoiceElement).toBeVisible();
    const invoiceNo = await invoiceElement.innerText();
    expect(invoiceNo).toBe(initialInvoice[0].payment_medium);
  }

  async verifyPatientName(initialInvoice){
    await this.page.getByRole('gridcell', { name: initialInvoice[0].invoice_id }).click();
    const invoiceAutocompleteLocator = this.getAutocompleteLocators().invoiceAutocomplete;
     await expect(invoiceAutocompleteLocator.isVisible()).toBeTruthy();
    const invoiceElement = await this.page.getByTestId(`invoice-details-summary-value-${initialInvoice[0].patient_name}`);
    await expect(invoiceElement).toBeVisible();
    const invoiceNo = await invoiceElement.innerText();
    expect(invoiceNo).toBe(initialInvoice[0].patient_name);
  }

  async verifyInvoiceNumber(initialInvoice){
    await this.page.getByRole('gridcell', { name: initialInvoice }).click();
    const invoiceAutocompleteLocator = this.getAutocompleteLocators().invoiceAutocomplete;
    await expect(invoiceAutocompleteLocator.isVisible()).toBeTruthy();
    const invoiceElement = await this.page.getByTestId(`invoice-details-summary-value-${initialInvoice}`);
    await expect(invoiceElement).toBeVisible();
    const invoiceNo = await invoiceElement.innerText();
    expect(invoiceNo).toBe(initialInvoice);
  }

  async verifyDefaultStartDate(){
    const today = new Date()
    today.setDate(today.getDate() - 7)
    const date = String(today.getDate()).padStart(2, '0')
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const year = today.getFullYear()
    const expectedDate = `${date}/${month}/${year}`
    await this.page.waitForLoadState('networkidle')
    await this.page.keyboard.press('Alt+F')
    const startDateInputLocator = this.getFilterLocators().startDate;
    await startDateInputLocator.click();
    const startDateInput = await startDateInputLocator.getAttribute('value');
    expect(startDateInput).toBe(expectedDate)
    await this.page.keyboard.press('Escape')
  }

  async verifyDefaultEndDate(){
    const today = new Date()
    const date = String(today.getDate()).padStart(2, '0')
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const year = today.getFullYear()
    const expectedDate = `${date}/${month}/${year}`
    await this.page.waitForLoadState('networkidle')
    await this.page.keyboard.press('Alt+F');
    const endDateInputLocator = this.getFilterLocators().endDate;
    await endDateInputLocator.click();
    const endDateInput = await endDateInputLocator.getAttribute('value');
    expect(endDateInput).toBe(expectedDate)
    await this.page.keyboard.press('Escape')
  }

  async verifyLimitFilter(initialRowCount ,request , token){
    const limit = Math.floor(Math.random() * (initialRowCount-1)) +1;
    await this.page.keyboard.press('Alt+F');
    const limitInputLocator = this.getFilterLocators().limit;
    const applyFilterButtonLocator = this.getFilterLocators().applyFilterButton;
    await limitInputLocator.click();
    await limitInputLocator.clear();
    await limitInputLocator.fill(limit.toString());
    await applyFilterButtonLocator.click();
    await this.page.waitForLoadState('networkidle');
    const newResponse = await salesReturnOrderList(request , token , limit);
    expect(newResponse?.result?.rows?.length).toBe(limit);
  }
  

  async verifySortByOptions (){
    const filterButtonLocator = this.getFilterLocators().filterButton;
    const sortByLocator = this.getFilterLocators().sortBy;
    await filterButtonLocator.click();
    await sortByLocator.click();
    const transOption = this.page.getByRole('option', { name: 'Transaction Date' });
    const createdOption  = this.page.getByRole('option', { name: 'Created Date' })
    await expect(transOption).toHaveText('Transaction Date');
    await expect(createdOption).toHaveText('Created Date');
  }

  async verifyExportOptionsDropdown() {
    const exportDropdownLocator = this.page.getByTestId('sales-return-export-report-dropdown');
    const dropDownIconLocator = this.page.getByTestId('ArrowDropDownIcon');
    await expect(exportDropdownLocator).toBeVisible();
    await dropDownIconLocator.click();
    const pdfOption = this.page.getByRole('option', { name: 'PDF' });
    const csvOption = this.page.getByRole('option', { name: 'CSV' });
    await expect(pdfOption).toHaveText('PDF');
    await expect(csvOption).toHaveText('CSV');
    await expect(pdfOption).toBeVisible();
    await expect(csvOption).toBeVisible();
   }

   async verifyPaymentModesOptions() {
    const filterButtonLocator = this.getFilterLocators().filterButton;
    const paymentModeComboboxLocator = this.getFilterLocators().paymentModes;
    await filterButtonLocator.click();
    await paymentModeComboboxLocator.click();
    const options = await this.page.getByRole('option').all();
    const optionValues = await Promise.all(options.map((option) => option.textContent()));
    expect(optionValues).toEqual(expect.arrayContaining(['CASH', 'CREDIT']));
  }

  async verifyUsersInDropdown(request, token) {
    const response = await getUsers(request, token);
    const filterButtonLocator = this.getFilterLocators().filterButton;
    const userDropdownLocator = this.getFilterLocators().user;
    await filterButtonLocator.click();
    await userDropdownLocator.click();
    const listboxOptions = await this.page.getByRole('option').all();
    const optionTexts = await Promise.all(listboxOptions.map(option => option.textContent()));
    expect(optionTexts).toEqual(response.map(user => `${user.firstName} ${user.lastName}`));
  }

  async verifyDeleteOrderFunctionalityusingcta() {
    const deleteButtonLocator = this.getAutocompleteLocators().deleteButton;
    await deleteButtonLocator.click();
    const modalContainerLocator = this.getCommonLocators().modalContainer;
    await expect(modalContainerLocator).toBeVisible();
    await this.page.getByText('Confirm').click();
    await expect(this.page.locator('div').filter({ hasText: 'Successfully deleted' }).nth(2)).toBeVisible();
  }

  async verifyTotalAmountWithApiData(salesReturnOrderListResponse) {
    const footerTotalAmountLocator = this.getFooterLocators().totalAmountValue;
    const footerTotalAmount = await footerTotalAmountLocator.textContent();
    if (!footerTotalAmount) {
        throw new Error('Total amount not found');
    }
    const formattedTotAmount = typeof salesReturnOrderListResponse?.result?.summary.total_amount === 'number' 
        ? salesReturnOrderListResponse?.result?.summary.total_amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
        : salesReturnOrderListResponse?.summary.total_amount.replace(/₹/, '');
    expect(formattedTotAmount).toEqual(footerTotalAmount.replace(/₹/, ''));
   }

   async verifyTotalDiscountWithApiData(salesReturnOrderListResponse) {
    const footerTotalDiscountLocator = this.getFooterLocators().discountValue;
    const footerTotalDiscount = await footerTotalDiscountLocator.textContent();
    if (!footerTotalDiscount) {
        throw new Error('Footer Total discount amount not found');
    }
    const formattedTotAmount = typeof salesReturnOrderListResponse?.result?.summary.discount === 'number' 
        ? salesReturnOrderListResponse?.result?.summary.discount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
        : salesReturnOrderListResponse?.summary.discount.replace(/₹/, '');
    console.log(formattedTotAmount);
    console.log(footerTotalDiscount.replace(/₹/, ''));
    expect(formattedTotAmount).toEqual(footerTotalDiscount.replace(/₹/, ''));
   }


   async verifyInvoiceFilter(initialInvoiceId,request, token) {
    const filterButtonLocator = this.getFilterLocators().filterButton;
    const invoiceFilterLocator = this.getFilterLocators().invoice;
    const applyFilterButtonLocator = this.getFilterLocators().applyFilterButton;
    await filterButtonLocator.click();
    await invoiceFilterLocator.click();
    await invoiceFilterLocator.clear();
    await invoiceFilterLocator.fill(initialInvoiceId.toString());
    await applyFilterButtonLocator.click();
    await this.page.waitForLoadState('networkidle');
    const newRows = await salesReturnOrderList(request, token, undefined, [
        {
            fieldName: "invoice_id",
            fieldType: {
                type: "string",
                operation: "like",
            },
            fieldValue: initialInvoiceId,
        },
    ]);
    expect(initialInvoiceId).toEqual(newRows.result.rows[0].invoice_id);
   }


   async verifyPatientFilter(patientName,patientId,request, token) {
    const filterButtonLocator = this.getFilterLocators().filterButton;
    const patientFilterLocator = this.getFilterLocators().patient;
    const applyFilterButtonLocator = this.getFilterLocators().applyFilterButton;
    await filterButtonLocator.click();
    await patientFilterLocator.click();
    await patientFilterLocator.clear();
    await patientFilterLocator.fill(patientName);
    await applyFilterButtonLocator.click();
    await this.page.waitForLoadState('networkidle');
    const filters = [
        {
            fieldName: "patient_id",
            fieldType: {
                type: "string",
                operation: "eq",
            },
            fieldValue: patientId,
        },
    ];
    const newRows = await salesReturnOrderList(request, token, undefined, filters);
    newRows.result.rows.forEach(row => {
        expect(row.patient_name).toBe(patientName); 
    });
   }

   async verifyPaymentModeFilter(paymentMedium, request, token) {
    const filterButtonLocator = this.getFilterLocators().filterButton;
    const paymentModeFilterLocator = this.getFilterLocators().paymentModes;
    const applyFilterButtonLocator = this.getFilterLocators().applyFilterButton;
    await filterButtonLocator.click();
    await paymentModeFilterLocator.click();
    const paymentModeOption = await this.page.getByRole('option', { name: paymentMedium });
    await paymentModeOption.click();
    await applyFilterButtonLocator.click();
    await this.page.waitForLoadState('networkidle');
    const filters = [
        {
            fieldName: "payment_medium",
            fieldType: {
                type: "string",
                operation: "eq",
            },
            fieldValue: paymentMedium
        }
    ];
    const newResponse = await salesReturnOrderList(request, token, 100, filters);
    newResponse.result.rows.forEach(row => {
        expect(row.payment_medium).toBe(paymentMedium);
    });
   }

   async verifyUserNameFilter(savedBy, request, token) {
    const response = await getUsers(request, token);
    const userName = response.find((user) => user.firstName.toLowerCase() === savedBy.toLowerCase())
    const filterButtonLocator = this.getFilterLocators().filterButton;
    const userFilterLocator = this.getFilterLocators().user;
    const applyFilterButtonLocator = this.getFilterLocators().applyFilterButton;
    await filterButtonLocator.click();
    await userFilterLocator.click();

    const userNameOption = await this.page.getByRole('option', { name: `${userName?.firstName} ${userName?.lastName}` });
    await userNameOption.click();
    await applyFilterButtonLocator.click();
    await this.page.waitForLoadState('networkidle');
    const filters = [
        {
            fieldName: "saved_by",
            fieldType: {
                type: "string",
                operation: "similar_to",
            },
            fieldValue: savedBy
        }
    ];
    const newResponse = await salesReturnOrderList(request, token, 100, filters);
    newResponse.result.rows.forEach(row => {
        expect(row.saved_by).toBe(savedBy);
    });
  }

  async verifyStartDateFilter(formattedStartDate,request, token) {
    const startDateLocator = this.getFilterLocators().startDate;
    console.log(startDateLocator);
    const applyFilterButtonLocator = this.getFilterLocators().applyFilterButton;
    await startDateLocator.click();
    await startDateLocator.clear();
    await startDateLocator.fill(formattedStartDate);
    await applyFilterButtonLocator.click();
    await this.page.waitForLoadState('networkidle');
    const startDateInput = await startDateLocator.getAttribute('value');
    if (!startDateInput) {
        throw new Error('Start date not selected');
    }
    const newResponse = await salesReturnOrderList(request, token, undefined, undefined, startDateInput);
    const filterStartDate = new Date('2025-06-20');
    filterStartDate.setHours(0, 0, 0, 0);
    newResponse.result.rows.forEach(row => {
        const businessDate = row.business_date.split('T')[0];
        const businessDateObj = new Date(businessDate);
        businessDateObj.setHours(0, 0, 0, 0);
        const businessDateStr = businessDateObj.toISOString().split('T')[0];
        const filterStartDateStr = filterStartDate.toISOString().split('T')[0];
        expect(businessDateStr >= filterStartDateStr).toBe(true);
    });
   }

   async verifyStartAndEndDateFilter(formattedStartDate,formattedEndDate,request, token) {
    const startDateLocator = this.getFilterLocators().startDate;
    const endDateLocator = this.getFilterLocators().endDate;
    const applyFilterButtonLocator = this.getFilterLocators().applyFilterButton;
    await startDateLocator.click();
    await startDateLocator.clear();
    await startDateLocator.fill(formattedEndDate);
    await endDateLocator.click();
    await endDateLocator.clear();
    await endDateLocator.fill(formattedStartDate);
    await applyFilterButtonLocator.click();
    await this.page.waitForLoadState('networkidle');
    if (!formattedStartDate || !formattedEndDate) {
        throw new Error('Start date or End Date not selected');
    }
    const newResponse = await salesReturnOrderList(request, token, undefined, undefined);
    newResponse.result.rows.forEach(row => {
        const businessDate = row.business_date.split('T')[0];
        expect(businessDate >= formattedEndDate && businessDate <= formattedStartDate).toBe(true);
    });
}


  async downloadAndValidatePdfFile() {
    const exportDropdownLocator = this.getFooterLocators().exportDropdown;
    const expectedExtension = '.pdf';
    await exportDropdownLocator.click();
    const downloadPromise = this.page.waitForEvent('download');
    await this.page.getByRole('option', { name: 'PDF' }).click();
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

  async downloadAndValidateCsvFile() {
    const exportDropdownLocator = this.getFooterLocators().exportDropdown;
    const expectedExtension = '.csv';
    await exportDropdownLocator.click();
    const downloadPromise = this.page.waitForEvent('download');
    await this.page.getByRole('option', { name: 'CSV' }).click();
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

  async verifyTotalAmountWithFooterValue() {
    const totalAmountLocator = this.getColumnLocators().totalColumn;
    const totalAmount = await totalAmountLocator.textContent();
    if (!totalAmount) {
      throw new Error('Total amount not found');
    }
    const footerTotalAmountLocator = this.getFooterLocators().totalAmountValue;
    const footerTotalAmount = await footerTotalAmountLocator.textContent();
    if (!footerTotalAmount) {
      throw new Error('Total amount not found');
    }
    expect(parseFloat(totalAmount.replace(/[^\d\.]/g, ''))).toEqual(parseFloat(footerTotalAmount.replace(/[^\d\.]/g, '')));
  }

   async verifyTotalDiscountWithFooterValue() {
    const totalDiscountLocator = this.getColumnLocators().discountColumn;
    const totalDiscount = await totalDiscountLocator.textContent();
    if (!totalDiscount) {
      throw new Error('Total amount not found');
    }
    const footerTotalDiscountLocator = this.getFooterLocators().discountValue;
    const footerTotalDiscount = await footerTotalDiscountLocator.textContent();
    if (!footerTotalDiscount) {
      throw new Error('Total amount not found');
    }
    expect(parseFloat(totalDiscount.replace(/[^\d\.]/g, ''))).toEqual(parseFloat(footerTotalDiscount.replace(/[^\d\.]/g, '')));
  }
}