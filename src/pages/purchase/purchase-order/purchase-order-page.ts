import { expect, Page, request } from '@playwright/test'
import {
  purchaseOrderBillInfoSelectors,
  purchaseOrderEditModalSelectors,
  purchaseOrderFilterSelectors,
  purchaseOrderFooterSelectors,
  purchaseOrderPrintBarcodeSelectors,
  purchaseOrderSelectColumnsSelectors,
  purchaseOrderSelectors,
  setDetailsSelectors
} from './purchase-order-locators'
import { existsSync, unlinkSync } from 'fs'
import path from 'path'
import { PurchaseBill } from '../purchase-bill/purchase-bill-page'
import {
  expectRoundedTextMatch,
  scrollcolumnsVeritcally,
  scrollHorizontally
} from '../../../utils/user-data'
import { APiEndpoints } from '../../../constants/api-endpoints'
import { constantData, testUtils } from '../../../constants/test-constant'
import { ExportType, testData } from '../../../constants/enums'
import { commonLocator } from '../../common/locator'
import { CommonFieldPage } from '../../common/common-page'

export class PurchaseOrderPage {

    readonly page: Page;
    readonly purchaseBill: PurchaseBill;
    readonly commonFieldPage: CommonFieldPage 

    constructor(page: Page) {
        this.page = page;
        this.purchaseBill = new PurchaseBill(this.page);
        this.commonFieldPage = new CommonFieldPage(this.page);

    }
    purchaseOrderLocators() {
        return {
            shortcutKeysList: this.page.locator(purchaseOrderSelectors.SHORTCUT_KEYS_LIST),
            columnsList: this.page.locator(purchaseOrderSelectors.COLUMNS_LIST),
            totalValues_list: this.page.locator(purchaseOrderSelectors.TOTAL_VALUES_LIST),
            rowValuesList: this.page.locator(purchaseOrderSelectors.ROWS_VALUES_LIST),
            refreshButton: this.page.locator(purchaseOrderSelectors.REFRESH_BUTTON),
            purchaseOrderTabCloseIcon: this.page.locator(purchaseOrderSelectors.PURCHASE_TAB_CLOSE_ICON),
            discardButton: this.page.locator(purchaseOrderSelectors.DISCARD_BUTTON),
            columnsText: this.page.getByText(purchaseOrderSelectors.COLUMNS_TEXT),
            editText: this.page.locator(purchaseOrderSelectors.EDIT_TEXT),
            deleteText: this.page.locator(purchaseOrderSelectors.DELETE_TEXT),
            infoText: this.page.locator(purchaseOrderSelectors.INFO_TEXT),
            printBarcodeText: this.page.locator(purchaseOrderSelectors.PRINT_BARCODE_TEXT),
            setDetailsText: this.page.locator(purchaseOrderSelectors.SET_DETAILS_TEXT),
            filterText: this.page.locator(purchaseOrderSelectors.FILTER_TEXT),
            columnsContainer: this.page.locator(purchaseOrderSelectors.COLUMNS_CONTAINER),
            toastMessage: this.page.locator(purchaseOrderSelectors.TOAST_MESSAGE),
            invoiceId: this.page.locator(purchaseOrderSelectors.INVOICE_ID),
            distributor: this.page.locator(purchaseOrderSelectors.DISTRIBUTOR),
            purchaseOrderList: this.page.locator(purchaseOrderSelectors.ORDER_LIST),
            buttomValue: this.page.locator(purchaseOrderSelectors.BOTTOM_VALUE),
            productList: this.page.locator(purchaseOrderSelectors.PRODUCT_LIST),
            discountPercentList: this.page.locator(purchaseOrderSelectors.DISCOUNT_PERCENT_LIST),
        }
    }

    purchaseOrderFooterLocators() {
        return {
            footerElementsLabelList: this.page.locator(purchaseOrderFooterSelectors.FOOTER_ELEMENTS_LABEL_LIST),
            footerElementsValuesList: this.page.locator(purchaseOrderFooterSelectors.FOOTER_ELEMENTS_VALUES_LIST),
            exportAsDropdown: this.page.locator(purchaseOrderFooterSelectors.EXPORT_AS_DROPDOWN),
            exportAsOptions: this.page.locator(purchaseOrderFooterSelectors.EXPORT_AS_OPTIONS),
            refreshButton: this.page.locator(purchaseOrderFooterSelectors.REFRESH_BUTTON)
        }
    }

    purchaseOrderFilterLocators() {
        return {
            filterHeader: this.page.getByText(purchaseOrderFilterSelectors.FILTER_HEADER),
            startDate: this.page.locator(purchaseOrderFilterSelectors.START_DATE),
            endDate: this.page.locator(purchaseOrderFilterSelectors.END_DATE),
            userDropdown: this.page.locator(purchaseOrderFilterSelectors.USER_DROPDOWN),
            distributorInputfield: this.page.locator(purchaseOrderFilterSelectors.DISTRIBUTOR_INPUTFIELD),
            purchaseInvoiceInputfield: this.page.locator(purchaseOrderFilterSelectors.PURCHASE_INVOICE_INPUTFIELD),
            orderStatusDropdown: this.page.locator(purchaseOrderFilterSelectors.ORDER_STATUS_DROPDOWN),
            paymentStatusDropdown: this.page.locator(purchaseOrderFilterSelectors.PAYMENT_STATUS_DROPDOWN),
            limitInputfield: this.page.locator(purchaseOrderFilterSelectors.LIMIT_INPUTFIELD),
            applyText: this.page.getByText(purchaseOrderFilterSelectors.APPLY_TEXT),
            filterDropdownOptions: this.page.locator(purchaseOrderFilterSelectors.FILTER_DROPDOWN_OPTIONS),
            filterModal: this.page.locator(purchaseOrderFilterSelectors.FILTER_MODAL),
            productNameFilter: this.page.locator(purchaseOrderFilterSelectors.PRODUCT_NAME_FILTER),
        }
    }

    purchaseOrderSelectColumnsLocators() {
        return {
            selectAllText: this.page.getByText(purchaseOrderSelectColumnsSelectors.SELECT_ALL_TEXT),
            selectAllCheckbox: this.page.getByRole('checkbox', { name: 'Select All' }),
            selectAllModal: this.page.locator(purchaseOrderSelectColumnsSelectors.SELECT_ALL_MODAL),
            columnList: this.page.locator(purchaseOrderSelectColumnsSelectors.COLUMN_LIST),
        }
    }

    purchaseOrderEditModalLocators() {
        return {
            headerText: this.page.locator(purchaseOrderEditModalSelectors.MODAL_HEADER),
            passwordInputfield: this.page.locator(purchaseOrderEditModalSelectors.PASSWORD_INPUTFIELD),
            passwordVisibilityIcon: this.page.locator(purchaseOrderEditModalSelectors.PASSWORD_VISIBILITY_ICON),
            cancelButton: this.page.locator(purchaseOrderEditModalSelectors.CANCEL_BUTTON),
            confirmButton: this.page.locator(purchaseOrderEditModalSelectors.CONFIRM_BUTTON)
        }
    }

    purchaseOrderBillInfoLocators() {
        const invoiceDetail = this.page.locator(purchaseOrderBillInfoSelectors.INVOICE_INFO);
        return {

            columnList: this.page.locator(purchaseOrderBillInfoSelectors.COLUMN_LIST),
            medicineList: this.page.locator(purchaseOrderBillInfoSelectors.MEDICINE_LIST),
            batchList: this.page.locator(purchaseOrderBillInfoSelectors.BATCH_LIST),
            batchExpiryList: this.page.locator(purchaseOrderBillInfoSelectors.BATCH_EXPIRY_LIST),
            mrpList: this.page.locator(purchaseOrderBillInfoSelectors.MRP_lIST),
            cpList: this.page.locator(purchaseOrderBillInfoSelectors.CP_LIST),
            discountList: this.page.locator(purchaseOrderBillInfoSelectors.DISCOUNT_LIST),
            quantityList: this.page.locator(purchaseOrderBillInfoSelectors.QUANTITY_LIST),
            schemeValueList: this.page.locator(purchaseOrderBillInfoSelectors.SCHEMEVALUE_LIST),
            schemePercentList: this.page.locator(purchaseOrderBillInfoSelectors.SCHEME_PERCENTAGE_LIST),
            freeList: this.page.locator(purchaseOrderBillInfoSelectors.FREE_LIST),
            netGSTList: this.page.locator(purchaseOrderBillInfoSelectors.NET_GST_LIST),
            invoiceDetails: invoiceDetail,
            distributorName: invoiceDetail.locator('[class*="FilterItem_filter-item"]'),
            invoiceNo: invoiceDetail.locator('[class*="FilterItem_filter-item"]'),
            invoiceDate: invoiceDetail.locator('[class*="FilterItem_filter-item"]'),
            extraDiscount: invoiceDetail.locator('[class*="FilterItem_filter-item"]'),
            creditNote: invoiceDetail.locator('[class*="FilterItem_filter-item"]'),
            totalAmount: invoiceDetail.locator('[class*="FilterItem_filter-item"]'),
            remark: invoiceDetail.locator('[class*="FilterItem_filter-item"]'),
            invoiceInfoModal: this.page.getByTestId(purchaseOrderBillInfoSelectors.INVOICE_INFO_MODAL)
        }
    }

    purchaseOrderPrintBarcodeLocators() {
        return {

            columnList: this.page.locator(purchaseOrderPrintBarcodeSelectors.COLUMNS_LIST),
            printCount: this.page.locator(purchaseOrderPrintBarcodeSelectors.PRINT_COUNT),
            printBarcodeModal: this.page.getByTestId(purchaseOrderPrintBarcodeSelectors.PRINT_BARCODE_MODAL),
            remarkText: this.page.getByText(purchaseOrderPrintBarcodeSelectors.REMARKS_TEXT),
            remarkValue: this.page.locator(purchaseOrderPrintBarcodeSelectors.REMARKS_VALUE),
            printQuantity: this.page.locator(purchaseOrderPrintBarcodeSelectors.PRINT_QUANTITY),
            manufacturerName: this.page.locator(purchaseOrderPrintBarcodeSelectors.MANUFACTURER_NAME_LIST)
        }
    }

    setDetailsLocators() {
        return {
            setDetailsHeader: this.page.locator(setDetailsSelectors.SET_DETAILS_HEADER),
            goBackLabel: this.page.locator(setDetailsSelectors.GO_BACK_LABEL),
            setDetailsButton: this.page.locator(setDetailsSelectors.SET_DETAILS_BUTTON),
            unassignedRacks: this.page.locator(setDetailsSelectors.UNASSIGNED_RACKS),
            unassignedRacksValue: this.page.locator(setDetailsSelectors.UNASSIGNED_RACKS_VALUE),
            columnsList: this.page.locator(setDetailsSelectors.COLUMNS_LIST),
            productList: this.page.locator(setDetailsSelectors.PRODUCT_LIST),
            manufacturerList: this.page.locator(setDetailsSelectors.MANUFACTURER_LIST),
            categoryList: this.page.locator(setDetailsSelectors.CATEGORY_LIST),
            costPriceList: this.page.locator(setDetailsSelectors.COST_PRICE_LIST),
            effectiveCostPriceList: this.page.locator(setDetailsSelectors.EFFECTIVE_COST_PRICE_LIST),
            mrp: this.page.locator(setDetailsSelectors.MRP),
            discPer: this.page.locator(setDetailsSelectors.DISCPER).locator('input'),
            sellingPrice: this.page.locator(setDetailsSelectors.SELLING_PRICE),
            forceSellingPrice: this.page.locator(setDetailsSelectors.FORCE_SELLING_PRICE),
            markup: this.page.locator(setDetailsSelectors.MARKUP),
            rack1: this.page.locator(setDetailsSelectors.RACK1),
            rack2: this.page.locator(setDetailsSelectors.RACK2)
        };
    }




    async closePurchaseOrderTab() {

        await this.purchaseOrderLocators().purchaseOrderTabCloseIcon.click();
        await this.purchaseOrderLocators().discardButton.click();
    }

    async verifyFooterLabel(
        footerlabels: string[]
    ) {
        const footerlabellist = this.purchaseOrderFooterLocators().footerElementsLabelList;
        const footerCount = await footerlabellist.count();
        for (let i = 0; i < footerCount; i++) {
            const labelText = await footerlabellist.nth(i).textContent();
            const trimmedLabel = labelText?.trim() || '';
            expect(trimmedLabel).toBe(footerlabels[i]);
        }
    }

    async verifyShortcutKeysIsDisplayed(keys: string[]) {
        const footerlabellist = this.purchaseOrderLocators().shortcutKeysList;
        const footerCount = await footerlabellist.count();
        for (let i = 0; i < footerCount; i++) {
            const labelText = await footerlabellist.nth(i).textContent();
            const trimmedLabel = labelText?.trim() || '';
            expect(trimmedLabel).toBe(keys[i]);
        }
    }

    async verifyExportAsDropdownOptions(options: string[]) {
        const footerlabellist = this.purchaseOrderFooterLocators().exportAsOptions;
        await this.page.keyboard.press('Alt+E');
        const footerCount = await footerlabellist.count();
        for (let i = 0; i < footerCount; i++) {
            const labelText = await footerlabellist.nth(i).textContent();
            const trimmedLabel = labelText?.trim() || '';
            expect(trimmedLabel).toBe(options[i]);
        }
    }

    async verifyRefreshButtonIsDisplayed() {
        await this.purchaseOrderFooterLocators().refreshButton.isVisible();
    }

    async verifyShortcutButtonIsDisplayed() {
        await this.purchaseOrderLocators().columnsText.isVisible();
        await this.purchaseOrderLocators().filterText.isVisible();
    }

    async verifyColumnsShortcutKeysIsWorking() {
        await this.page.keyboard.press('Alt+O');
        await this.purchaseOrderSelectColumnsLocators().selectAllText.isVisible();
        await this.page.keyboard.press('Escape');
    }

    async verifyFilterFieldsIsDisplayed() {
        await this.page.keyboard.press('Alt+F');
        await this.purchaseOrderFilterLocators().filterHeader.isVisible();
        await this.purchaseOrderFilterLocators().startDate.isVisible();
        await this.purchaseOrderFilterLocators().endDate.isVisible();
        await this.purchaseOrderFilterLocators().userDropdown.isVisible();
        await this.purchaseOrderFilterLocators().distributorInputfield.isVisible();
        await this.purchaseOrderFilterLocators().purchaseInvoiceInputfield.isVisible();
        await this.purchaseOrderFilterLocators().orderStatusDropdown.isVisible();
        await this.purchaseOrderFilterLocators().filterModal.hover();
        await this.page.mouse.wheel(0, 200);
        await this.purchaseOrderFilterLocators().paymentStatusDropdown.isVisible();
        await this.purchaseOrderFilterLocators().limitInputfield.isVisible();
        await this.page.keyboard.press('Escape');
    }

    async verifyAllColumnsIsDisplayed() {
        await this.page.keyboard.press('Alt+O');
        await this.page.waitForLoadState('load');
        await this.purchaseOrderSelectColumnsLocators().selectAllModal.waitFor({ state: 'visible' });
        await this.purchaseOrderSelectColumnsLocators().selectAllModal.isVisible();
        await expect(this.purchaseOrderSelectColumnsLocators().selectAllCheckbox).not.toBeChecked();
        await this.purchaseOrderSelectColumnsLocators().selectAllCheckbox.check();
        await expect(this.purchaseOrderSelectColumnsLocators().selectAllCheckbox).toBeChecked();
        await this.page.keyboard.press('Escape');
        //Some column are not fetched so first click on refress button and wait for response
        await this.purchaseOrderFooterLocators().refreshButton.click();
        await this.page.waitForResponse(response =>
            response.url().includes('/protected/v0/report/list') && response.status() === 200
            && response.request().method() === 'POST'
        );
        await this.purchaseOrderLocators().distributor.nth(0).click();
        const beforeScroll = await this.purchaseOrderLocators().columnsList.allTextContents();
        await this.purchaseOrderLocators().columnsContainer.nth(1).isVisible();
        await scrollHorizontally(this.page, 2000);
        const afterScroll = await this.purchaseOrderLocators().columnsList.allTextContents();


        const clean = arr => arr.filter(Boolean).map(col => col.trim()).filter(Boolean);
        const allcolumns = [...beforeScroll!, ...afterScroll!];
        console.log(allcolumns);
        console.log(new Set(clean(allcolumns)));
        const columnslist = this.purchaseOrderLocators().columnsList;
        const columnCount = await columnslist.count();
        expect(columnCount).toBeGreaterThan(0);
        expect(new Set(clean(allcolumns))).toEqual(new Set(clean(testUtils.allColumns)));
    }

    async verifyOrderStatusDropdownOptions(options: string[]) {
        await this.page.keyboard.press('Alt+F');
        await this.purchaseOrderFilterLocators().filterModal.isVisible();
        await this.purchaseOrderFilterLocators().orderStatusDropdown.click();
        const orderStatuslist = this.purchaseOrderFilterLocators().filterDropdownOptions;
        const orderStatusCount = await orderStatuslist.count();
        expect(orderStatusCount).toBeGreaterThan(0);
        for (let i = 0; i < orderStatusCount; i++) {
            const orderStatus = await orderStatuslist.nth(i).textContent();
            const trimmedStatus = orderStatus?.trim() || '';
            expect(trimmedStatus).toBe(options[i]);
        }
        await this.page.keyboard.press('Alt+F');
    }

    async verifyPaymentStatusDropdownOptions(options: string[]) {
        await this.page.keyboard.press('Alt+F');
        await this.purchaseOrderFilterLocators().filterModal.isVisible();
        await this.purchaseOrderFilterLocators().paymentStatusDropdown.click();
        const orderStatuslist = this.purchaseOrderFilterLocators().filterDropdownOptions;
        const orderStatusCount = await orderStatuslist.count();
        expect(orderStatusCount).toBeGreaterThan(0);
        for (let i = 0; i < orderStatusCount; i++) {
            const orderStatus = await orderStatuslist.nth(i).textContent();
            const trimmedStatus = orderStatus?.trim() || '';
            expect(trimmedStatus).toBe(options[i]);
        }
        await this.page.keyboard.press('Alt+F');
    }

    async verifyLimitValueIsSet(value: string) {
        await this.page.keyboard.press('Alt+F');
        await this.purchaseOrderFilterLocators().filterModal.isVisible();
        await this.purchaseOrderFilterLocators().limitInputfield.scrollIntoViewIfNeeded();
        await this.purchaseOrderFilterLocators().limitInputfield.click();
        const limitvalue = await this.purchaseOrderFilterLocators().limitInputfield.getAttribute('value');
        expect(limitvalue).toBe(value);
        await this.page.keyboard.press('Alt+F');
    }

    async verifyCurrentDateIsSelected() {
        const today = new Date();
        const date = String(today.getDate()).padStart(2, '0');
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const year = today.getFullYear();
        const expectedDate = `${date}/${month}/${year}`;
        await this.page.keyboard.press('Alt+F');
        await this.purchaseOrderFilterLocators().filterHeader.isVisible();
        const currentdate = await this.purchaseOrderFilterLocators().endDate.getAttribute('value');
        expect(currentdate).toBe(expectedDate);
        await this.page.keyboard.press('Escape');
    }

    async verifyPastDateIsSelected() {
        const today = new Date();
        today.setDate(today.getDate() - 7);
        const date = String(today.getDate()).padStart(2, '0');
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const year = today.getFullYear();
        const expectedDate = `${date}/${month}/${year}`;
        await this.page.keyboard.press('Alt+F');
        await this.purchaseOrderFilterLocators().filterHeader.isVisible();
        const currentdate = await this.purchaseOrderFilterLocators().startDate.getAttribute('value');
        expect(currentdate).toBe(expectedDate);
        await this.page.keyboard.press('Escape');
    }

    async downloadAndValidateExportFile(exportFormat: ExportType) {
        const optionIndex = exportFormat === ExportType.CSV ? 0 : 1;
        const expectedExtension = `.${exportFormat}`;
        await this.purchaseOrderFooterLocators().exportAsDropdown.isVisible();
        await this.page.locator('body').focus();
        await this.page.keyboard.press('Alt+E');
        // Start waiting for download before clicking the option
        const downloadPromise = this.page.waitForEvent('download');
        await this.purchaseOrderFooterLocators().exportAsOptions.nth(optionIndex).click();
        const download = await downloadPromise;
        // Get the filename and validate the extension
        const fileName = download.suggestedFilename();
        if (!fileName.toLowerCase().endsWith(expectedExtension.toLowerCase())) {
            throw new Error(`Expected a ${expectedExtension.toLowerCase()} file, but got: ${fileName}`);
        }
        // Save the file
        const filePath = path.resolve(`./src/test-data/downloads/${fileName}`);
        await download.saveAs(filePath);
        // Ensure it was saved
        if (!existsSync(filePath)) {
            throw new Error(`File was not saved: ${filePath}`);
        }
        await this.page.keyboard.press('Escape');
        await this.purchaseOrderFooterLocators().refreshButton.click();
        // Delete the file
        try {
            unlinkSync(filePath);
            console.log(`Deleted file: ${filePath}`);
        } catch (err) {
            console.error(`Failed to delete file: ${filePath}`, err);
        }
    }
    async validateApiCallOnRefresh() {
        // Wait for the API response
        const responsePromise = this.page.waitForResponse((response) =>
            response.url().includes(`${APiEndpoints.BASE_URL}${APiEndpoints.PURCHASE_ORDER_LIST_ENDPOINT}`) && response.status() === constantData.STATUS
        );
        await this.page.keyboard.press('Alt+R');
        // Wait for the response
        const response = await responsePromise;
        if (!response) {
            throw new Error(`Expected API call to ${APiEndpoints.BASE_URL}${APiEndpoints.PURCHASE_ORDER_LIST_ENDPOINT} was not made.`);
        }
        if (response.status() !== constantData.STATUS) {
            throw new Error(`Expected status code ${constantData.STATUS}, but got ${response.status()}.`);
        }
        const responseBody = await response.json();
        if (responseBody.status !== constantData.RESPONSE_STATUS) {
            throw new Error(`Expected response status "${constantData.RESPONSE_STATUS}", but got "${responseBody.status}".`);
        }
    }

    async filterByPurchaseInvoice(purchaseInvoice: string) {
        await this.page.keyboard.press('Alt+F');
        await this.purchaseOrderFilterLocators().purchaseInvoiceInputfield.fill(purchaseInvoice);
        await this.page.keyboard.press('Control+Enter');
    }

    async verifyWarningMessageOnEditModal() {
        await expect(this.purchaseOrderLocators().editText).toBeVisible();
        await this.page.keyboard.press('Control+E');
        await this.page.waitForSelector('#common-modal', { state: 'visible' });
        await expect(this.purchaseOrderEditModalLocators().headerText).toBeVisible();
        await expect(this.purchaseOrderEditModalLocators().headerText).toHaveText(constantData.HEADER_TEXT);
        await expect(this.purchaseOrderEditModalLocators().passwordInputfield).toBeVisible();
        await this.purchaseOrderEditModalLocators().passwordInputfield.fill('fchgv');
        const inputTypePassword = await this.purchaseOrderEditModalLocators().passwordInputfield.getAttribute('type');
        expect(inputTypePassword).toBe('password');
        await this.purchaseOrderEditModalLocators().passwordVisibilityIcon.click();
        const inputTypeText = await this.purchaseOrderEditModalLocators().passwordInputfield.getAttribute('type');
        expect(inputTypeText).toBe('text');
        await expect(this.purchaseOrderEditModalLocators().cancelButton).toBeVisible();
        await expect(this.purchaseOrderEditModalLocators().confirmButton).toBeVisible();
        await expect(this.purchaseOrderEditModalLocators().confirmButton).toBeEnabled();
        await this.purchaseOrderEditModalLocators().confirmButton.click();
        await expect(this.purchaseOrderLocators().toastMessage).toHaveText(constantData.INVALID_PASSWORD_TOAST_MSG);
        await this.purchaseOrderEditModalLocators().cancelButton.click();
        await expect(this.purchaseOrderEditModalLocators().cancelButton).not.toBeVisible();
    }

    async verifyDataOnPurchaseBillAfterEdit(
        medicine: string,
        batch: string,
        nextYear: string,
        rate: number,
        mrp: number,
        quantity: number,
        gst: number,
        distributorName: string,
        purchaseInvoice: string,
        billingmode: string,
        remarks: string
    ) {

        await expect(this.purchaseOrderLocators().editText).toBeVisible();
        await this.page.keyboard.press('Control+E');
        await expect(this.purchaseOrderEditModalLocators().passwordInputfield).toBeVisible();
        await this.purchaseOrderEditModalLocators().passwordInputfield.fill(testData.EDIT_PASSWORD);
        await expect(this.purchaseOrderEditModalLocators().confirmButton).toBeVisible();
        await expect(this.purchaseOrderEditModalLocators().confirmButton).toBeEnabled();
        await this.purchaseOrderEditModalLocators().confirmButton.click();
        await expect(this.purchaseBill.getSearchAndAddMedicineLocator().tabHeaderName).toHaveText(constantData.PURCHASE_TAB_TITLE);
        await this.purchaseBill.getSearchAndAddMedicineLocator().column_header.nth(2).click();
        const allValues = await this.purchaseBill.getSearchAndAddMedicineLocator().column_header.nth(2).innerText();
        // split into lines
        // remove invisible characters + trim
        // remove empty lines
        const cleanedList = allValues.split('\n').map(item => item.replace(/[\u200B-\u200D\uFEFF]/g, '').trim()).filter(item => item !== '');
        expect(cleanedList[0]).toBe('1');
        expect(cleanedList[1]).toBe(medicine);
        expect(cleanedList[2]).toBe(batch);
        expect(cleanedList[3]).toBe(nextYear);
        expect(cleanedList[4]).toBe(rate.toString());
        expect(cleanedList[5]).toBe(mrp.toString());
        expect(cleanedList[6]).toBe(quantity.toString());
        expect(cleanedList[7]).toBe(gst.toString());
        await expect(this.purchaseBill.getFooterLocators().distributor).toHaveValue(distributorName);
        await expect(this.purchaseBill.getFooterLocators().invoice_no).toHaveValue(purchaseInvoice);
        await expect(this.purchaseBill.getFooterLocators().billing_mode).toHaveValue(billingmode);
        await expect(this.purchaseBill.getFooterLocators().remarks).toHaveValue(remarks);
    }

    async verifyDeleteButtonFunctionality() {
        await expect(this.purchaseOrderLocators().deleteText).toBeVisible();
        await this.page.keyboard.press('Delete');
        await expect(this.purchaseOrderEditModalLocators().passwordInputfield).toBeVisible();
        await this.purchaseOrderEditModalLocators().passwordInputfield.fill(testData.EDIT_PASSWORD);
        await expect(this.purchaseOrderEditModalLocators().confirmButton).toBeVisible();
        await expect(this.purchaseOrderEditModalLocators().confirmButton).toBeEnabled();
        await this.purchaseOrderEditModalLocators().confirmButton.click();
        await expect(this.purchaseOrderEditModalLocators().headerText).toBeVisible();
        await expect(this.purchaseOrderEditModalLocators().headerText).toHaveText(constantData.DELETE_HEADER_TEXT);
        await expect(this.purchaseOrderEditModalLocators().cancelButton).toBeVisible();
        await expect(this.purchaseOrderEditModalLocators().cancelButton).toBeEnabled();
        await expect(this.purchaseOrderEditModalLocators().confirmButton).toBeVisible();
        await expect(this.purchaseOrderEditModalLocators().confirmButton).toBeEnabled();
        await this.purchaseOrderEditModalLocators().confirmButton.click();
        await expect(this.purchaseOrderLocators().toastMessage).toHaveText(constantData.DELETE_TOAST_MSG);
    }

    async verifyDataOnBillInfo(
        distributorName: string,
        purchaseInvoice: string,
        extraDiscount: number,
        creditNote: string,
        // totalAmount: number,
        remark: string,
    ) {

        const today = new Date();
        const date = String(today.getDate()).padStart(2, '0');
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const year = today.getFullYear();
        const expectedDate = `${date}/${month}/${year}`;
        await this.purchaseOrderLocators().distributor.nth(1).click();
        await this.page.keyboard.press('Control+I');
        await this.purchaseOrderBillInfoLocators().invoiceInfoModal.waitFor({ state: 'visible' });
        await expect(this.purchaseOrderBillInfoLocators().distributorName.nth(1)).toHaveText(distributorName);
        await expect(this.purchaseOrderBillInfoLocators().invoiceNo.nth(3)).toHaveText(purchaseInvoice);
        await expect(this.purchaseOrderBillInfoLocators().invoiceDate.nth(5)).toHaveText(expectedDate);

        const elementText = await this.purchaseOrderBillInfoLocators().extraDiscount.nth(7).textContent();
        expectRoundedTextMatch(elementText, extraDiscount, {
            removeTrailingZeros: true,
            roundTo: 2,
        });
        await expect(this.purchaseOrderBillInfoLocators().creditNote.nth(9)).toHaveText(creditNote);
        //const rawText = await this.purchaseOrderBillInfoLocators().totalAmount.nth(11).textContent();
        //const numericOnly = rawText?.replace(/[₹,]/g, '').trim();
        //expectRoundedTextMatch(numericOnly, totalAmount, {
        //    removeTrailingZeros: true,
        //    roundTo: 2,
        //});
        await expect(this.purchaseOrderBillInfoLocators().remark.nth(13)).toHaveText(remark);
        await this.page.keyboard.press('Escape');
    }


    async verifyColumnNameOnBillInfo(options: string[]) {
        await this.page.waitForLoadState('load')
        await this.purchaseOrderLocators().distributor.nth(1).click();
        await this.page.keyboard.press('Control+I');
        await this.purchaseOrderBillInfoLocators().invoiceInfoModal.waitFor({ state: 'visible' });
         await this.purchaseOrderBillInfoLocators().columnList.nth(0).waitFor({ state: 'visible' });
        const columnList = this.purchaseOrderBillInfoLocators().columnList;
        const columnCount = await columnList.count();
        if (columnCount <= 0) {
            throw new Error(`Expected at least one column, but found ${columnCount}`);
        }

        for (let i = 0; i < columnCount; i++) {
            const columnOrder = await columnList.nth(i).textContent();
            const trimmedColumn = columnOrder?.trim() || '';
            expect(trimmedColumn).toBe(options[i]);
        }

    }

    async verifyColumnValueOnBillInfo(
        medicine: string,
        batch: string,
        nextYear: string,
        mrp: number,
        rate: number,
        discountAmount: number,
        quantity: number,
        schemeAmount: number,
        schemePercent: number,
        free: number,
        gst: number,
    ) {
        await expect(this.purchaseOrderBillInfoLocators().medicineList.last()).toHaveText(medicine);
        await expect(this.purchaseOrderBillInfoLocators().batchList.last()).toHaveText(batch);
        await expect(this.purchaseOrderBillInfoLocators().batchExpiryList.last()).toHaveText(nextYear);
        const MRP = await this.purchaseOrderBillInfoLocators().mrpList.last().textContent();
        expectRoundedTextMatch(MRP, mrp, {
            removeTrailingZeros: true,
            roundTo: 2,
        });
        const cp = await this.purchaseOrderBillInfoLocators().cpList.last().textContent();
        expectRoundedTextMatch(cp, rate, {
            removeTrailingZeros: true,
            roundTo: 2,
        });
        const totalDiscount = await this.purchaseOrderBillInfoLocators().discountList.last().textContent();
        expectRoundedTextMatch(totalDiscount, discountAmount, {
            removeTrailingZeros: true,
            roundTo: 2,
        });

        await expect(this.purchaseOrderBillInfoLocators().quantityList.last()).toHaveText(quantity.toString());
        const schemeValue = await this.purchaseOrderBillInfoLocators().schemeValueList.last().textContent();
        expectRoundedTextMatch(schemeValue, schemeAmount, {
            removeTrailingZeros: true,
            roundTo: 2,
        });
        const schemePer = await this.purchaseOrderBillInfoLocators().schemePercentList.last().textContent();
        expectRoundedTextMatch(schemePer, schemePercent, {
            removeTrailingZeros: true,
            roundTo: 2,
        });
        await expect(this.purchaseOrderBillInfoLocators().freeList.last()).toHaveText(free.toString());
        const netGst = await this.purchaseOrderBillInfoLocators().netGSTList.last().textContent();
        expectRoundedTextMatch(netGst, gst, {
            removeTrailingZeros: true,
            roundTo: 2,
        });

        await this.page.keyboard.press('Escape');
    }

    async verifyColumnNameOnPrintBarcode(options: string[]) {
        await this.purchaseOrderLocators().distributor.nth(1).click();
        await this.page.keyboard.press('Alt+P');
        await this.purchaseOrderPrintBarcodeLocators().printBarcodeModal.waitFor({ state: 'visible' });
        await this.purchaseOrderPrintBarcodeLocators().columnList.nth(0).waitFor({ state: 'visible' });
       
        const columnList = this.purchaseOrderPrintBarcodeLocators().columnList;
        const columnCount = await columnList.count();
        if (columnCount <= 0) {
            throw new Error(`Expected at least one column, but found ${columnCount}`);
        }
        for (let i = 0; i < columnCount; i++) {
            const columnOrder = await columnList.nth(i).textContent();
            const trimmedColumn = columnOrder?.trim() || '';
            expect(trimmedColumn).toBe(options[i]);
        }
    }
    async verifyDataOnPrintBarcode(
        medicine: string,
        batch: string,
        mrp: number,
        quantity: number,
        free: number,
        manufacturerName: string,
        printCount: number,
        remark: string,

    ) {
        await expect(this.purchaseOrderBillInfoLocators().medicineList.last()).toHaveText(medicine);
        await expect(this.purchaseOrderBillInfoLocators().batchList.last()).toHaveText(batch);
        const MRP = await this.purchaseOrderBillInfoLocators().mrpList.last().textContent();
        expectRoundedTextMatch(MRP, mrp, {
            removeTrailingZeros: true,
            roundTo: 2,
        });

        await expect(this.purchaseOrderBillInfoLocators().quantityList.last()).toHaveText(quantity.toString());
        await expect(this.purchaseOrderBillInfoLocators().freeList.last()).toHaveText(free.toString());
        await expect(this.purchaseOrderPrintBarcodeLocators().manufacturerName.last()).toHaveText(manufacturerName.toString());
        await expect(this.purchaseOrderPrintBarcodeLocators().printCount.last()).toHaveText(printCount.toString());
        await expect(this.purchaseOrderPrintBarcodeLocators().remarkValue).toBeVisible();
        await expect(this.purchaseOrderPrintBarcodeLocators().remarkValue).toHaveText(remark);
        await expect(this.purchaseOrderPrintBarcodeLocators().remarkText).toBeVisible();
        await expect(this.purchaseOrderPrintBarcodeLocators().printQuantity).toBeVisible();
        await expect(this.purchaseOrderPrintBarcodeLocators().printQuantity).toBeEnabled();
        await this.purchaseOrderPrintBarcodeLocators().printQuantity.fill('5');
        await this.page.keyboard.press('Control+S');
        await expect(this.purchaseOrderLocators().toastMessage).toHaveText(constantData.PRINT_BARCODE_SUCCESS_TOAST_MSG);
    }

    async applyFiltersAndValidate(
        params: {
            filterByStartDate?: string,
            filterByDistributor?: string,
            filterByPurchaseInvoice?: string,
            expectedDate?: string,
            expecteddistributorName?: string,
            purchaseInvoice?: string,
        }
    ) {

        if (params.filterByStartDate) {
            await this.page.keyboard.press('Alt+F');
            await this.purchaseOrderFilterLocators().startDate.fill(params.filterByStartDate);
            await this.purchaseOrderFilterLocators().endDate.fill(params.filterByStartDate);
            await this.page.keyboard.press('Control+Enter');
            const rowsList = this.purchaseOrderLocators().purchaseOrderList.locator(purchaseOrderSelectors.ORDER_LIST_COLUMN('business_date'))
            const rowsCount = await rowsList.count();
            for (let i = 0; i < rowsCount; i++) {
                const rowData = await rowsList.nth(i).textContent();
                const dateOnly = rowData?.split(' ')[0];
                expect(dateOnly).toBe(params.expectedDate);
            }
        }

        if (params.filterByDistributor) {
            await this.page.keyboard.press('Alt+F');
            await this.purchaseOrderFilterLocators().limitInputfield.fill('10');
            await this.page.keyboard.press('Control+Enter');
            const rowsList = this.purchaseOrderLocators().purchaseOrderList.locator(purchaseOrderSelectors.ORDER_LIST_COLUMN('distributor'))
            const rowsCount = await rowsList.count();
            for (let i = 0; i < rowsCount; i++) {
                const distributorData = await rowsList.nth(i).textContent();
                expect(distributorData).toBe(params.expecteddistributorName);
            }
        }

        if (params.filterByPurchaseInvoice) {
            await this.page.keyboard.press('Alt+F');
            await this.purchaseOrderFilterLocators().purchaseInvoiceInputfield.fill(params.filterByPurchaseInvoice);
            await this.page.keyboard.press('Control+Enter');
            const invoiceList = await this.purchaseOrderLocators().purchaseOrderList.locator(purchaseOrderSelectors.ORDER_LIST_COLUMN('invoice')).textContent();
            expect(invoiceList).toBe(params.purchaseInvoice);
        }
    }

    async verifyFooterValues(totalAmount: number, netGST: number, roundOff: number) {
        const purchaseAmountValue = await this.purchaseOrderFooterLocators().footerElementsValuesList.nth(0).textContent();
        const purchaseValue = purchaseAmountValue?.replace(/[₹,]/g, '').trim();
        expectRoundedTextMatch(purchaseValue, totalAmount, {
            removeTrailingZeros: true,
            roundTo: 2,
        });
        const billAmountValue = await this.purchaseOrderFooterLocators().footerElementsValuesList.nth(2).textContent();
        const billValue = billAmountValue?.replace(/[₹,]/g, '').trim();
        expectRoundedTextMatch(billValue, totalAmount, {
            removeTrailingZeros: true,
            roundTo: 2,
        });
        const totalGstValue = await this.purchaseOrderFooterLocators().footerElementsValuesList.nth(3).textContent();
        const gstValue = totalGstValue?.replace(/[₹,]/g, '').trim();
        expectRoundedTextMatch(gstValue, netGST, {
            removeTrailingZeros: true,
            roundTo: 2,
        });
        const roundOffValue = await this.purchaseOrderFooterLocators().footerElementsValuesList.nth(4).textContent();
        const roundoffValue = roundOffValue?.replace(/[₹,]/g, '').trim();
        expect(roundoffValue).toBe(roundOff.toString());

        const totalPendingValue = await this.purchaseOrderFooterLocators().footerElementsValuesList.nth(5).textContent();
        const totalpendingValue = totalPendingValue?.replace(/[₹,]/g, '').trim();
        expectRoundedTextMatch(totalpendingValue, totalAmount, {
            removeTrailingZeros: true,
            roundTo: 2,
        });
    }

    async verifyColumnOnAltO(options: string[]) {
        await this.page.keyboard.press('Alt+O');
        await this.purchaseOrderSelectColumnsLocators().selectAllModal.waitFor({ state: 'visible' });
        const columnList = this.purchaseOrderSelectColumnsLocators().columnList;
        const columnCount = await columnList.count();
        if (columnCount <= 0) {
            throw new Error(`Expected at least one column, but found ${columnCount}`);
        }
        for (let i = 0; i < columnCount; i++) {
            await columnList.nth(i).isVisible();
            const columnOrder = await columnList.nth(i).textContent();
            const trimmedColumn = columnOrder?.trim() || '';
            expect(trimmedColumn).toBe(options[i]);
        }
        await this.page.keyboard.press('Escape');
    }

    async verifyDefaultColumnsIsDisplayed() {
        await this.purchaseOrderLocators().columnsContainer.nth(0).isVisible();
        await this.purchaseOrderLocators().distributor.nth(1).click();
        const beforeScroll = await this.purchaseOrderLocators().columnsList.allTextContents();
        await scrollHorizontally(this.page, 2000);
        const afterScroll = await this.purchaseOrderLocators().columnsList.allTextContents();

        const clean = arr => arr.filter(Boolean).map(col => col.trim()).filter(Boolean);
        const allcolumns = [...beforeScroll!, ...afterScroll!];
        console.log(allcolumns);
        console.log(new Set(clean(allcolumns)));
        const columnslist = this.purchaseOrderLocators().columnsList;
        const columnCount = await columnslist.count();
        expect(columnCount).toBeGreaterThan(0);
        expect(new Set(clean(allcolumns))).toEqual(new Set(clean(testUtils.defaultColumns)));
    }

    async verifyTotalValueOfColumns(startDate: string) {
        await this.page.keyboard.press('Alt+O');
        await this.page.waitForLoadState('load');
        await this.purchaseOrderSelectColumnsLocators().selectAllModal.waitFor({ state: 'visible' });
        await this.purchaseOrderSelectColumnsLocators().selectAllModal.isVisible();
        await expect(this.purchaseOrderSelectColumnsLocators().selectAllCheckbox).not.toBeChecked();
        await this.purchaseOrderSelectColumnsLocators().selectAllCheckbox.check();
        await expect(this.purchaseOrderSelectColumnsLocators().selectAllCheckbox).toBeChecked();
        await this.page.keyboard.press('Escape');

        await this.page.keyboard.press('Alt+F');
        await this.purchaseOrderFilterLocators().startDate.fill(startDate);
        await this.purchaseOrderFilterLocators().endDate.fill(startDate);
        await this.purchaseOrderFilterLocators().limitInputfield.fill('10');
        await this.page.keyboard.press('Control+Enter');

        await this.page.waitForResponse(response =>
            response.url().includes('/protected/v0/report/list') && response.status() === 200
            && response.request().method() === 'POST'
        );
        const amountList = this.purchaseOrderLocators().purchaseOrderList.locator(purchaseOrderSelectors.ORDER_LIST_COLUMN('amount'));
        console.log('amountList', amountList);

        const amountCount = await amountList.count();
        console.log('Amount List', amountCount);
        let totalAmount = 0;

        for (let i = 0; i < amountCount; i++) {
            const rowData = await amountList.nth(i).textContent();
            const cleanedText = rowData?.replace(/[^\d.-]+/g, '') || '0';
            const value = parseFloat(cleanedText);
            if (!isNaN(value)) {
                totalAmount += value;
            }
        }
        const totalAmounts = await this.purchaseOrderLocators().buttomValue.locator(purchaseOrderSelectors.ORDER_LIST_COLUMN('amount')).textContent();
        expectRoundedTextMatch(totalAmounts, totalAmount, {
            removeTrailingZeros: true,
            roundTo: 2,
        });

        const pendingList = this.purchaseOrderLocators().purchaseOrderList.locator(purchaseOrderSelectors.ORDER_LIST_COLUMN('pending'));
        const pendingCount = await pendingList.count();
        let totalPendingAmount = 0;

        for (let i = 0; i < pendingCount; i++) {
            const rowData = await pendingList.nth(i).innerText();
            const cleanedText = rowData?.replace(/[^\d.-]+/g, '') || '0';
            const value = parseFloat(cleanedText);
            if (!isNaN(value)) {
                totalPendingAmount += value;
            }
        }
        const totalPendingAmounts = await this.purchaseOrderLocators().buttomValue.locator(purchaseOrderSelectors.ORDER_LIST_COLUMN('pending')).textContent();
        expectRoundedTextMatch(totalPendingAmounts, totalPendingAmount, {
            removeTrailingZeros: true,
            roundTo: 2,
        });

        await this.purchaseOrderLocators().distributor.nth(0).click();
        await scrollHorizontally(this.page, 2000);

        const cashDiscountList = this.purchaseOrderLocators().purchaseOrderList.locator(purchaseOrderSelectors.ORDER_LIST_COLUMN('cashdiscount'));
        const cashDiscountCount = await cashDiscountList.count();
        let totalCashDiscountAmount = 0;

        for (let i = 0; i < cashDiscountCount; i++) {
            const rowData = await cashDiscountList.nth(i).innerText();
            const cleanedText = rowData?.replace(/[^\d.-]+/g, '') || '0';
            const value = parseFloat(cleanedText);
            if (!isNaN(value)) {
                totalCashDiscountAmount += value;
            }
        }
        const totalCashDiscountAmounts = await this.purchaseOrderLocators().buttomValue.locator(purchaseOrderSelectors.ORDER_LIST_COLUMN('cashdiscount')).textContent();
        expectRoundedTextMatch(totalCashDiscountAmounts, totalCashDiscountAmount, {
            removeTrailingZeros: true,
            roundTo: 2,
        });

        const taxList = this.purchaseOrderLocators().purchaseOrderList.locator(purchaseOrderSelectors.ORDER_LIST_COLUMN('tax'));
        const taxCount = await taxList.count();
        let totalTaxAmount = 0;

        for (let i = 0; i < taxCount; i++) {
            const rowData = await taxList.nth(i).innerText();
            const cleanedText = rowData?.replace(/[^\d.-]+/g, '') || '0';
            const value = parseFloat(cleanedText);
            if (!isNaN(value)) {
                totalTaxAmount += value;
            }
        }
        const totalTaxAmounts = await this.purchaseOrderLocators().buttomValue.locator(purchaseOrderSelectors.ORDER_LIST_COLUMN('tax')).textContent();
        expectRoundedTextMatch(totalTaxAmounts, totalTaxAmount, {
            removeTrailingZeros: true,
            roundTo: 2,
        });

        const mrpList = this.purchaseOrderLocators().purchaseOrderList.locator(purchaseOrderSelectors.ORDER_LIST_COLUMN('mrp_value'));
        const mrpCount = await mrpList.count();
        let totalMrpAmount = 0;

        for (let i = 0; i < mrpCount; i++) {
            const rowData = await mrpList.nth(i).innerText();
            const cleanedText = rowData?.replace(/[^\d.-]+/g, '') || '0';
            const value = parseFloat(cleanedText);
            if (!isNaN(value)) {
                totalMrpAmount += value;
            }
        }
        const totalMrpAmounts = await this.purchaseOrderLocators().buttomValue.locator(purchaseOrderSelectors.ORDER_LIST_COLUMN('mrp_value')).textContent();
        expectRoundedTextMatch(totalMrpAmounts, totalMrpAmount, {
            removeTrailingZeros: true,
            roundTo: 2,
        });

        const extraDiscountList = this.purchaseOrderLocators().purchaseOrderList.locator(purchaseOrderSelectors.ORDER_LIST_COLUMN('extra_discount'));
        const extraDiscountCount = await mrpList.count();
        let totalextraDiscountAmount = 0;

        for (let i = 0; i < extraDiscountCount; i++) {
            const rowData = await extraDiscountList.nth(i).innerText();
            const cleanedText = rowData?.replace(/[^\d.-]+/g, '') || '0';
            const value = parseFloat(cleanedText);
            if (!isNaN(value)) {
                totalextraDiscountAmount += value;
            }
        }
        const totalextraDiscountAmounts = await this.purchaseOrderLocators().buttomValue.locator(purchaseOrderSelectors.ORDER_LIST_COLUMN('extra_discount')).textContent();
        expectRoundedTextMatch(totalextraDiscountAmounts, totalextraDiscountAmount, {
            removeTrailingZeros: true,
            roundTo: 2,
        });

        const creditNoteList = this.purchaseOrderLocators().purchaseOrderList.locator(purchaseOrderSelectors.ORDER_LIST_COLUMN('credit'));
        const creditNoteCount = await mrpList.count();
        let totalCreditNoteAmount = 0;

        for (let i = 0; i < creditNoteCount; i++) {
            const rowData = await creditNoteList.nth(i).innerText();
            const cleanedText = rowData?.replace(/[^\d.-]+/g, '') || '0';
            const value = parseFloat(cleanedText);
            if (!isNaN(value)) {
                totalCreditNoteAmount += value;
            }
        }
        const totalCreditNoteAmounts = await this.purchaseOrderLocators().buttomValue.locator(purchaseOrderSelectors.ORDER_LIST_COLUMN('credit')).textContent();
        expectRoundedTextMatch(totalCreditNoteAmounts, totalCreditNoteAmount, {
            removeTrailingZeros: true,
            roundTo: 2,
        });

        const amountWithoutDiscountList = this.purchaseOrderLocators().purchaseOrderList.locator(purchaseOrderSelectors.ORDER_LIST_COLUMN('amount_without_bill_level_discount_fine'));
        const amountWithoutDiscountCount = await mrpList.count();
        let totalAmountWithoutDiscountAmount = 0;

        for (let i = 0; i < amountWithoutDiscountCount; i++) {
            const rowData = await amountWithoutDiscountList.nth(i).innerText();
            const cleanedText = rowData?.replace(/[^\d.-]+/g, '') || '0';
            const value = parseFloat(cleanedText);
            if (!isNaN(value)) {
                totalAmountWithoutDiscountAmount += value;
            }
        }
        const totalAmountWithoutDiscountAmounts = await this.purchaseOrderLocators().buttomValue.locator(purchaseOrderSelectors.ORDER_LIST_COLUMN('amount_without_bill_level_discount_fine')).textContent();
        expectRoundedTextMatch(totalAmountWithoutDiscountAmounts, totalAmountWithoutDiscountAmount, {
            removeTrailingZeros: true,
            roundTo: 2,
        });

        const roundOffList = this.purchaseOrderLocators().purchaseOrderList.locator(purchaseOrderSelectors.ORDER_LIST_COLUMN('roff'));
        const roundOffCount = await roundOffList.count();
        let totalRoundOffAmount = 0;

        for (let i = 0; i < roundOffCount; i++) {
            const rowData = await roundOffList.nth(i).innerText();
            const cleanedText = rowData?.replace(/[^\d.-]+/g, '') || '0';
            const value = parseFloat(cleanedText);
            if (!isNaN(value)) {
                totalRoundOffAmount += value;
            }
        }
        const totalRoundOffAmounts = await this.purchaseOrderLocators().buttomValue.locator(purchaseOrderSelectors.ORDER_LIST_COLUMN('roff')).textContent();
        expectRoundedTextMatch(totalRoundOffAmounts, totalRoundOffAmount, {
            removeTrailingZeros: true,
            roundTo: 2,
        });
    }

    async verifyControlPlusKIsWorking() {
        await this.purchaseOrderLocators().distributor.nth(1).click();
        await this.page.keyboard.press('Control+K');
        await this.setDetailsLocators().setDetailsHeader.waitFor({ state: 'visible' });
        await expect(this.setDetailsLocators().setDetailsHeader).toBeVisible();
        await expect(this.setDetailsLocators().setDetailsHeader).toHaveText(constantData.SET_DETAILS_HEADER_TEXT);
        await expect(this.setDetailsLocators().goBackLabel).toBeVisible();
        await expect(this.setDetailsLocators().setDetailsButton).toBeVisible();
        await expect(this.setDetailsLocators().setDetailsButton).toBeEnabled();
        await expect(this.setDetailsLocators().unassignedRacks).toBeVisible();
        await this.setDetailsLocators().manufacturerList.nth(0).click();
    }

    async verifyDiscountPercentIsFocused() {
        await this.purchaseOrderLocators().distributor.nth(1).click();
        await this.page.keyboard.press('Control+K');
        await this.setDetailsLocators().discPer.nth(0).waitFor({ state: 'visible' });
        await expect(this.setDetailsLocators().discPer.nth(0)).toBeFocused();
        await this.setDetailsLocators().manufacturerList.nth(0).click();
    }

    async verifySetDetailsToastMessage(discount: string) {

        await this.purchaseOrderLocators().distributor.nth(1).click();
        await this.page.keyboard.press('Control+K');
        await this.setDetailsLocators().discPer.nth(0).waitFor({ state: 'visible' });
        await this.setDetailsLocators().discPer.nth(0).click();
        await this.setDetailsLocators().discPer.nth(0).fill(discount);
        await this.page.keyboard.press('Control+S');
        await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'visible' });
        await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.SET_DETAILS_TOAST_MSG);
    }

    async verifySetDetailsMaximumDiscountAlert(discount: number) {

        await this.purchaseOrderLocators().distributor.nth(1).click();
        await this.page.keyboard.press('Control+K');
        await this.setDetailsLocators().discPer.nth(0).waitFor({ state: 'visible' });
        await this.setDetailsLocators().discPer.nth(0).click();
        await this.setDetailsLocators().discPer.nth(0).fill(discount.toString());
        await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'visible' });
        await expect(this.commonFieldPage.getCommonLocators().toastMsg).toContainText(constantData.MAXIMUM_DISCOUNT_WARNING_MSG);
    }

    async checkUnassignedRackValueIsZero(rack: string) {

        await this.purchaseOrderLocators().distributor.nth(1).click();
        await this.page.keyboard.press('Control+K');
        await this.setDetailsLocators().discPer.nth(0).waitFor({ state: 'visible' });
        await this.setDetailsLocators().rack1.nth(0).click();
        await this.setDetailsLocators().rack1.nth(0).locator('input').fill(rack);
        await this.setDetailsLocators().manufacturerList.nth(0).click();
        await expect(this.setDetailsLocators().unassignedRacksValue).toHaveText('0');
    }

    async checkUnassignedRackValueIsOne() {

        await this.purchaseOrderLocators().distributor.nth(1).click();
        await this.page.keyboard.press('Control+K');
        await this.setDetailsLocators().discPer.nth(0).waitFor({ state: 'visible' });
        await this.setDetailsLocators().rack1.nth(0).click();
        await this.page.keyboard.press('Backspace');
        await this.setDetailsLocators().rack2.nth(0).click();
        await this.page.keyboard.press('Backspace');
        await this.setDetailsLocators().manufacturerList.nth(0).click();
        await expect(this.setDetailsLocators().unassignedRacksValue).toHaveText('1');
    }

    async verifyColumnsOnSetDetails(options: string[]) {
        await this.purchaseOrderLocators().distributor.nth(1).click();
        await this.page.keyboard.press('Control+K');
        await this.page.waitForSelector(setDetailsSelectors.COLUMNS_LIST, { state: "visible" });
        const columnHeaders = this.setDetailsLocators().columnsList;
        const columnHeadersCount = await columnHeaders.count();
        expect(columnHeadersCount).toBeGreaterThan(0);
        for (let i = 0; i < columnHeadersCount; i++) {
            const actualHeader = (await columnHeaders.nth(i).textContent())?.trim();
            const expectedHeader = options[i];
            expect(actualHeader).toBe(expectedHeader);
        }
    }

    async verifyValuesOnSetDetails(
        medicineName: string,
        manufacturerName: string,
        Category: string,
        costPrice: number,
        effectiveCostPrice: number,
        mrp: number,
        sellingRate: number,
        markupPercent: number,
        Rack1: string,
        Rack2: string,
    ) {
        const productName = await this.setDetailsLocators().productList.nth(0).textContent();
        expect((productName ?? "").trim()).toBe(medicineName.trim());
        const ManufacturerName = await this.setDetailsLocators().manufacturerList.nth(0).textContent();
        expect((ManufacturerName ?? "").trim()).toBe(manufacturerName.trim());
        const CategoryName = await this.setDetailsLocators().categoryList.nth(0).textContent();
        expect((CategoryName ?? "").trim()).toBe(Category.trim());
        const CostPrice = await this.setDetailsLocators().costPriceList.nth(0).textContent();
        expectRoundedTextMatch(CostPrice, costPrice, {
            removeTrailingZeros: true,
            roundTo: 2,
        });
        const EffectiveCostPrice = await this.setDetailsLocators().effectiveCostPriceList.nth(0).textContent();
        expectRoundedTextMatch(EffectiveCostPrice, effectiveCostPrice, {
            removeTrailingZeros: true,
            roundTo: 2,
        });
        const MRP = await this.setDetailsLocators().mrp.nth(0).textContent();
        expectRoundedTextMatch(MRP, mrp, {
            removeTrailingZeros: true,
            roundTo: 2,
        });
        const SellingRate = await this.setDetailsLocators().sellingPrice.nth(0).textContent();
        expectRoundedTextMatch(SellingRate, sellingRate, {
            removeTrailingZeros: true,
            roundTo: 2,
        });
        const MarkupPer = await this.setDetailsLocators().markup.nth(0).textContent();
        expectRoundedTextMatch(MarkupPer, markupPercent, {
            removeTrailingZeros: true,
            roundTo: 2,
        });
        const RackOne = await this.setDetailsLocators().rack1.nth(0).textContent();
        expect(RackOne).toBe((Rack1 ?? "").trim());
        const RackTwo = await this.setDetailsLocators().rack2.nth(0).textContent();
        expect(RackTwo).toBe((Rack2 ?? "").trim());
    }

    async selectAllColumns() {
        await this.page.keyboard.press('Alt+O');
        await this.page.waitForLoadState('load');
        await this.purchaseOrderSelectColumnsLocators().selectAllModal.waitFor({ state: 'visible' });
        await this.purchaseOrderSelectColumnsLocators().selectAllModal.isVisible();
        await expect(this.purchaseOrderSelectColumnsLocators().selectAllCheckbox).not.toBeChecked();
        await this.purchaseOrderSelectColumnsLocators().selectAllCheckbox.check();
        await expect(this.purchaseOrderSelectColumnsLocators().selectAllCheckbox).toBeChecked();
        await this.page.keyboard.press('Escape');
    }
    async verifyDiscountIsSetOnProductMaster(discount: number, medicineName: string) {

        await this.purchaseOrderLocators().distributor.nth(1).click();
        await this.page.keyboard.press('Control+K');
        await this.setDetailsLocators().discPer.nth(0).waitFor({ state: 'visible' });
        await this.setDetailsLocators().discPer.nth(0).click();
        await this.setDetailsLocators().discPer.nth(0).fill(discount.toString());
        await this.page.keyboard.press('Control+S');
        await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'visible' });
        await expect(this.commonFieldPage.getCommonLocators().toastMsg).toContainText(constantData.SET_DETAILS_TOAST_MSG);
        await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'hidden' });
        await this.page.keyboard.press('Control+F7');
        await this.page.waitForLoadState('networkidle');
        await this.purchaseOrderLocators().productList.nth(0).click();
        await this.page.keyboard.press('Alt+F');
        await this.purchaseOrderFilterLocators().filterModal.waitFor({ state: 'visible' });
        await this.purchaseOrderFilterLocators().productNameFilter.click();
        await this.purchaseOrderFilterLocators().productNameFilter.fill(medicineName);
        await this.purchaseOrderFooterLocators().exportAsOptions.nth(0).click();
        await this.page.keyboard.press('Control+Enter');
        await this.page.waitForLoadState('networkidle');
        await this.selectAllColumns();
        await this.purchaseOrderLocators().productList.nth(0).click();
        await scrollHorizontally(this.page, 2000);
        const discountPercent = await this.purchaseOrderLocators().discountPercentList.nth(0).textContent();
        expect(discountPercent).toBe(discount.toString());

    }

    async verifyRackIsSetOnProductMaster(rack: string, medicineName: string) {

        await this.purchaseOrderLocators().distributor.nth(1).click();
        await this.page.keyboard.press('Control+K');
        await this.setDetailsLocators().discPer.nth(0).waitFor({ state: 'visible' });
        await this.setDetailsLocators().rack1.nth(0).click();
        await this.setDetailsLocators().rack1.nth(0).locator('input').fill(rack);
        await this.setDetailsLocators().rack2.nth(0).click();
        await this.setDetailsLocators().rack2.nth(0).locator('input').fill(rack);
        await this.page.keyboard.press('Control+S');
        await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'visible' });
        await expect(this.commonFieldPage.getCommonLocators().toastMsg).toContainText(constantData.SET_DETAILS_TOAST_MSG);
        await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'hidden' });
        await this.page.keyboard.press('Control+F7');
        await this.page.waitForLoadState('networkidle');
        await this.purchaseOrderLocators().productList.nth(0).click();
        await this.page.keyboard.press('Alt+F');
        await this.purchaseOrderFilterLocators().filterModal.waitFor({ state: 'visible' });
        await this.purchaseOrderFilterLocators().productNameFilter.click();
        await this.purchaseOrderFilterLocators().productNameFilter.fill(medicineName);
        await this.purchaseOrderFooterLocators().exportAsOptions.nth(0).click();
        await this.page.keyboard.press('Control+Enter');
        await this.page.waitForLoadState('networkidle');
        await this.selectAllColumns();
        await this.purchaseOrderLocators().productList.nth(0).click();
        await scrollHorizontally(this.page, 2000);
        const Rack1 = await this.setDetailsLocators().rack1.nth(0).textContent();
        expect(Rack1).toBe(rack);
        const Rack2 = await this.setDetailsLocators().rack2.nth(0).textContent();
        expect(Rack2).toBe(rack);

    }

}
