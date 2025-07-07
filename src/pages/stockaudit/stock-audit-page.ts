import { expect, Page } from "@playwright/test"
import { CommonFieldPage } from "../common/common-page"
import { fakerUtils } from "../../utils/faker"
import { stockAuditSelector } from "./locator"
import { SCANNEDITEMSQUANTITYVALUE } from "../../constants/enums"

export class StockAuditPage {
    readonly page: Page
    readonly commonFieldPage: CommonFieldPage
    readonly fakerData = fakerUtils()

    constructor(page: Page) {
        this.page = page
        this.commonFieldPage = new CommonFieldPage(page)
    }

    getStockAuditLocators = () => {
        return {
            srNoColumn: this.page.locator(stockAuditSelector.SR_NO_COLUMN),
            medicineNameColumn: this.page.locator(stockAuditSelector.MEDICINE_NAME_COLUMN),
            batchNumberColumn: this.page.locator(stockAuditSelector.BATCH_NUMBER_COLUMN),
            barcodeColumn: this.page.locator(stockAuditSelector.BARCODE_COLUMN),
            batchExpiryColumn: this.page.locator(stockAuditSelector.BATCH_EXPIRY_COLUMN),
            perSKUColumn: this.page.locator(stockAuditSelector.PER_SKU_COLUMN),
            rackColumn: this.page.locator(stockAuditSelector.RACK_COLUMN),
            rack1Column: this.page.locator(stockAuditSelector.RACK1_COLUMN),
            divisorColumn: this.page.locator(stockAuditSelector.DIVISOR_COLUMN),
            enteredQtyColumn: this.page.locator(stockAuditSelector.ENTERED_QTY_COLUMN),
            enteredLooseColumn: this.page.locator(stockAuditSelector.ENTERED_LOOSE_COLUMN),
            remarksColumn: this.page.locator(stockAuditSelector.REMARKS_COLUMN),
            scannedItemsText: this.page.locator(stockAuditSelector.SCANNED_ITEMS_TEXT),
            scannedItemsValue: this.page.locator(stockAuditSelector.SCANNED_ITEMS_VALUE),
            addButton: this.page.locator(stockAuditSelector.ADD_BUTTON),
            saveButton: this.page.locator(stockAuditSelector.SAVE_BUTTON),
            deleteButton: this.page.locator(stockAuditSelector.DELETE_BUTTON),
            shortcutKeysText: this.page.locator(stockAuditSelector.SHORTCUT_LIST_TEXT),
            searchText: this.page.locator(stockAuditSelector.SEARCH_TEXT),
            productRows: this.page.locator(stockAuditSelector.PRODUCT_ROWS),
            placeholderText: this.page.locator(stockAuditSelector.PLACEHOLDER_TEXT),
            productList: this.page.locator(stockAuditSelector.PRODUCT_LIST),
            autoCompleteHeader: this.page.locator(stockAuditSelector.STOCK_AUDIT_AUTOCOMPLETE_HEADER),
        };
    };

    async AddProduct(medicineName: string) {
        await this.getStockAuditLocators().productRows.first().click();
        await this.getStockAuditLocators().productRows.locator('input').first().fill(medicineName);
        const searchResponse = await this.page.waitForResponse(
            response =>
                response
                    .url()
                    .includes(
                        `/service/protected/v0/medicine/search/v1?`
                    ) && response.status() === 200
        )
        await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
        await this.getStockAuditLocators().productList.first().click();
        await this.page.keyboard.press('Enter');
    }

    async verifyDeleteKeyRemovesAddedProduct(medicineName: string) {
        await this.AddProduct(medicineName);
        const productRow = this.getStockAuditLocators().productRows.nth(1);
        await productRow.waitFor({ state: 'visible' });
        const medicineNameText = await productRow.innerText();
        console.log("Added Medicine:", medicineNameText);
        expect(medicineNameText.trim().replace(/\s+/g, '')).toContain(medicineName.replace(/\s+/g, ''));
        await this.page.keyboard.press('Delete');
        //await expect(productRow).toHaveCount(0, { timeout: 3000 }); // optional: add timeout if flakiness occurs
        await this.getStockAuditLocators().productRows.nth(1).waitFor({ state: 'hidden' });
        expect(this.getStockAuditLocators().productRows.nth(1)).not.toBeVisible();
    }

    async verifyDeleteClickRemovesAddedProduct(medicineName: string) {
        await this.AddProduct(medicineName);
        const productRow = this.getStockAuditLocators().productRows.nth(1);
        await productRow.waitFor({ state: 'visible' });
        const medicineNameText = await productRow.innerText();
        console.log("Added Medicine:", medicineNameText);
        expect(medicineNameText.trim().replace(/\s+/g, '')).toContain(medicineName.replace(/\s+/g, ''));
        await this.getStockAuditLocators().deleteButton.click();
        await this.getStockAuditLocators().productRows.nth(1).waitFor({ state: 'hidden' });
        expect(this.getStockAuditLocators().productRows.nth(1)).not.toBeVisible();
    }

    async verifyScannedItemsAndQuantityValues(medicineName: string) {
        await this.AddProduct(medicineName);
        await this.getStockAuditLocators().scannedItemsValue.waitFor({ state: 'visible' });
        const scannedItemsQuantityText = await this.getStockAuditLocators().scannedItemsValue.innerText();
        expect(scannedItemsQuantityText.trim()).toBe(SCANNEDITEMSQUANTITYVALUE.VALUE);

    }

    async verifyDefaultItemsAndQuantityValues(medicineName: string) {
        await this.AddProduct(medicineName);
        await this.getStockAuditLocators().scannedItemsValue.waitFor({ state: 'visible' });
        const scannedItemsQuantityText = await this.getStockAuditLocators().scannedItemsValue.innerText();
        expect(scannedItemsQuantityText.trim()).toBe(SCANNEDITEMSQUANTITYVALUE.DEFAULT_VALUE);
    }

    async verifyAuditorDetailsDrawerOpensOnControlS(medicineName: string) {
        await this.AddProduct(medicineName);
        const productRow = this.getStockAuditLocators().productRows.nth(1);
        await productRow.waitFor({ state: 'visible' });
        await this.page.keyboard.press('Control+S');
        await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
        await expect(this.getStockAuditLocators().autoCompleteHeader).toBeVisible();

    }

    async verifyAuditorDetailsDrawerOpensOnSaveClick(medicineName: string) {
        await this.AddProduct(medicineName);
        const productRow = this.getStockAuditLocators().productRows.nth(1);
        await productRow.waitFor({ state: 'visible' });
        await this.getStockAuditLocators().saveButton.click();
        await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
        await expect(this.getStockAuditLocators().autoCompleteHeader).toBeVisible();
    }
}