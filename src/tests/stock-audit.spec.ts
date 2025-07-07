import test, { expect, Page } from "@playwright/test"
import { CommonFieldPage } from "../pages/common/common-page"
import { fakerUtils } from "../utils/faker"
import { getUserData, setUserSessionData } from "../utils/user-data"
import { StockAuditPage } from "../pages/stockaudit/stock-audit-page"
import { MODULE_NAME } from "../constants/enums"
import { constantData, testUtils } from "../constants/test-constant"
import { getDistributorDetails, getRandomAvailableMedicine, purchaseMedicine } from "../utils/medicine-api"

test.describe('Verify Stock Audit', () => {
    let page: Page
    let commonFieldPage: CommonFieldPage
    let stockAudit: StockAuditPage
    let purchaseMedicineResponse: any
    let getMedicineResponse: any
    let randomMedicineName: any
    let distributorDetailsResponse: any
    const fakerData = fakerUtils()
    const { token, _u, _z } = getUserData(['token', '_u', '_z'])
    const nextYear = (new Date().getFullYear() + 1).toString().slice(-2)

    test.beforeAll(async ({ browser, request }) => {
        page = await browser.newPage()
        await page.goto(`${process.env.PORTAL_URL!}/terminal/pharmacyPro`)
        await setUserSessionData(page, { token, _u, _z })
        await page.waitForLoadState('networkidle');
        commonFieldPage = new CommonFieldPage(page)
        stockAudit = new StockAuditPage(page)

        const getMedicineResponse = await getRandomAvailableMedicine(request, token)
        const medicineId = getMedicineResponse.medicineId
        randomMedicineName = getMedicineResponse.medicineNameDetailed

        distributorDetailsResponse = await getDistributorDetails(request, token)
        const distributorId = distributorDetailsResponse.distributorId

        purchaseMedicineResponse = await purchaseMedicine(request, token, medicineId, distributorId);
        randomMedicineName=getMedicineResponse.medicineNameNospace;

    })

    test.beforeEach(async () => {
        await expect(commonFieldPage.getCommonLocators().tabName.nth(0)).toHaveText(MODULE_NAME.HOME_TAB);
        page.keyboard.press('Control+Space');
        await commonFieldPage.getCommonLocators().spotlightSearchInput.waitFor({ state: 'visible' });
        await commonFieldPage.getCommonLocators().spotlightSearchInput.locator('input').fill(MODULE_NAME.STOCK_AUDIT);
        await commonFieldPage.getCommonLocators().spotlight0Item.waitFor({ state: 'visible' });
        await commonFieldPage.getCommonLocators().spotlight0Item.click();
        await commonFieldPage.getCommonLocators().spotlightSearchInput.waitFor({ state: 'hidden' });
        await expect(commonFieldPage.getCommonLocators().tabName.nth(1)).toHaveText(MODULE_NAME.STOCK_AUDIT);
    })

    test.afterEach(async () => {
        await commonFieldPage.closeByTabName(MODULE_NAME.STOCK_AUDIT);
    })

    test.afterAll(async () => {
        await page.close()
    })

    test('Verify fields on stock audit screen', async () => {
        const locators = await stockAudit.getStockAuditLocators();
        const columnLocators = [
            locators.scannedItemsText,
            locators.scannedItemsValue,
            locators.addButton,
            locators.deleteButton,
            locators.saveButton,
            locators.shortcutKeysText,
            locators.searchText
        ];

        for (const locator of columnLocators) {
            await expect(locator).toBeVisible();
        }
    })

    test('Verify columns on stock audit screen', async () => {
        const locators = await stockAudit.getStockAuditLocators();
        const columnLocators = [
            locators.srNoColumn,
            locators.medicineNameColumn,
            locators.batchNumberColumn,
            locators.barcodeColumn,
            locators.batchExpiryColumn,
            locators.perSKUColumn,
            locators.rackColumn,
            locators.rack1Column,
            locators.divisorColumn,
            locators.enteredQtyColumn,
            locators.enteredLooseColumn,
            locators.remarksColumn
        ];

        const actualTexts: string[] = [];

        for (const locator of columnLocators) {
            const text = await locator.textContent();
            actualTexts.push(text?.trim() || '');
        }
        expect(actualTexts).toEqual(testUtils.stockAuditColumnHeaders);
    });

    test('verify placeholder of search products', async () => {
        await stockAudit.getStockAuditLocators().productRows.first().waitFor({ state: 'visible' });
        const placeholderText = await stockAudit.getStockAuditLocators().placeholderText.textContent();
        expect(placeholderText).toBe(constantData.STOCK_AUDIT_PLACEHOLDER_TEXT);
    })

    test('verify toast msg when user press delete key without adding the product', async () => {
        await page.keyboard.press('Delete');
        expect(commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.STOCK_AUDIT_DELETE_WARNING_MSG);

    })

    test('verify toast msg when user click on delete button without adding the product', async () => {
        await stockAudit.getStockAuditLocators().deleteButton.click();
        expect(commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.STOCK_AUDIT_DELETE_WARNING_MSG);

    })

    test('verify search field is fucused when user press plus key', async () => {
        await page.keyboard.press('Shift++');
        await expect(stockAudit.getStockAuditLocators().productRows).toBeFocused();

    })

    test('verify toast msg when user press control plus s key without adding the product', async () => {
        await page.keyboard.press('Control+S');
        expect(commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.STOCK_AUDIT_ADD_PRODUCT_WARNING_MSG);

    })

    test('verify toast msg when user click on save  button without adding the product', async () => {
        await stockAudit.getStockAuditLocators().saveButton.click();
        expect(commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.STOCK_AUDIT_ADD_PRODUCT_WARNING_MSG);

    })

    test('verify functionality of delete key after adding the product', async () => {
        
        await stockAudit.verifyDeleteKeyRemovesAddedProduct(randomMedicineName);
    })

    test('verify functionality of delete button after adding the product', async () => {
        
        await stockAudit.verifyDeleteClickRemovesAddedProduct(randomMedicineName);
    })

    test('verify items and quantity value after adding the product', async () => {
        
        await stockAudit.verifyScannedItemsAndQuantityValues(randomMedicineName);
    })

    test('verify items and quantity value without adding the product', async () => {
        
        await stockAudit.verifyScannedItemsAndQuantityValues(randomMedicineName);
    })

    test('Verify when user press Control + S, Auditor Details drawer is open', async () => {
        
        await stockAudit.verifyAuditorDetailsDrawerOpensOnControlS(randomMedicineName);
    })

    test('Verify when user click on save button Auditor Details drawer is open', async () => {
        
        await stockAudit.verifyAuditorDetailsDrawerOpensOnSaveClick(randomMedicineName);
    })

     test('Verify when user click on escape button Auditor Details drawer is closed', async () => {
        
        await stockAudit.verifyAuditorDetailsDrawerOpensOnSaveClick(randomMedicineName);
        await page.keyboard.press('Escape');
        await commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'hidden' });
        await expect(stockAudit.getStockAuditLocators().autoCompleteHeader).not.toBeVisible();
    })

    test('Verify when user click on close icon,Auditor Details drawer is closed', async () => {
        
        await stockAudit.verifyAuditorDetailsDrawerOpensOnSaveClick(randomMedicineName);
        await commonFieldPage.getCommonLocators().autocompleteCloseIcon.click();
        await commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'hidden' });
        await expect(stockAudit.getStockAuditLocators().autoCompleteHeader).not.toBeVisible();
    })
})