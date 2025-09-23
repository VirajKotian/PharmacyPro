import { expect, Page, APIRequestContext } from '@playwright/test'
import { fakerUtils } from '../../utils/faker'
import { APiEndpoints } from '../../constants/api-endpoints'
import { commonLocator } from '../common/locator'
import { modalSelectors, filterModalSelector, filterTransactionQtySelector, filterProductCriteria, filterSetOrderQty, toastMessageSelector, searchAndAddProductSelectors, appliedFilterProductsSelectors, footerSelectors, orderSummarySelectors, distributorSelectors, homeSelectors, editMedicineDetailsSelectors, salesSelectors, columnSelectors } from './locators'
import { constantData, successMessageList } from '../../constants/test-constant'
import { ScheduleType, GstPercent } from '../../constants/enums'
import { scrollHorizontally } from '../../utils/user-data'


export class ApoPage {
    readonly page: Page
    private fakerData = fakerUtils()

    constructor(page: Page) {
        this.page = page
    }

    getfilterModalLocators() {
        return {
            filterModal: this.page.getByTestId(filterModalSelector.FILTER_MODAL),
            closeFilterIcon: this.page.getByTestId(filterModalSelector.CLOSE_FILTER_ICON),
            enterManuallyImg: this.page.getByRole('img', { name: filterModalSelector.ENTER_MANUALLY_IMG }),
            uploadCsvImg: this.page.getByRole('img', { name: filterModalSelector.UPLOAD_CSV_IMG }),
            enterManuallyButton: this.page.getByRole('button', { name: filterModalSelector.ENTER_MANUALLY_BUTTON }),
            uploadCsvButton: this.page.getByRole('button', { name: filterModalSelector.UPLOAD_CSV_BUTTON }),
            nextButton: this.page.getByRole('button', { name: filterModalSelector.NEXT_BUTTON }),
            previousButton: this.page.getByRole('button', { name: filterModalSelector.PREVIOUS_BUTTON }),
            applyFilterButton: this.page.getByRole('button', { name: filterModalSelector.APPLY_FILTER_BUTTON }),
            resetButton: this.page.getByRole('button', { name: filterModalSelector.RESET_BUTTON }),
            cancelTag: (i) => this.page.getByTestId(filterModalSelector.CANCEL_TAG).nth(i),
        }
    }

    filterTransactionQtyLocators() {
        return {
            sincePastDays: this.page.locator(filterTransactionQtySelector.SINCE_PAST_DAYS),
            salesOption: this.page.getByRole('option', { name: filterTransactionQtySelector.SALES }),
            shortBookOption: this.page.getByRole('option', { name: filterTransactionQtySelector.SHORT_BOOK }),
            promiseOrderOption: this.page.getByRole('option', { name: filterTransactionQtySelector.PROMISE_ORDER }),
            salesTag: this.page.getByRole('button', { name: filterTransactionQtySelector.SALES }),
            shortBookTag: this.page.getByRole('button', { name: filterTransactionQtySelector.SHORT_BOOK }),
            promiseOrderTag: this.page.getByRole('button', { name: filterTransactionQtySelector.PROMISE_ORDER }),
            transactionTypeInput: this.page.getByRole('combobox', { name: filterTransactionQtySelector.TRANSACTION_TYPE }),
            deductOrderedQty: this.page.getByRole('checkbox', { name: filterTransactionQtySelector.DEDUCT_ORDERED_QTY }),
            skipOrderedProducts: this.page.getByRole('checkbox', { name: filterTransactionQtySelector.SKIP_ORDERED_PRODUCTS }),
            sincePastDaysInput: this.page.getByRole('textbox', { name: filterTransactionQtySelector.SINCE_PAST_DAYS_LABEL }),
            selectProductsStock: this.page.getByRole('textbox', { name: filterTransactionQtySelector.SELECT_PRODUCTS_STOCK }),
            filterStockQuantityLessThan: this.page.locator(filterTransactionQtySelector.FILTERSTOCK_QUANTITY_LESSTHAN),
            uploadCsvFileInput: this.page.locator(filterTransactionQtySelector.UPLOAD_CSV_FILE_INPUT),
        }
    }

    filterProductCriteriaLocators() {
        return {
            bestSupplierRadioButton: this.page.getByRole('radio', { name: filterProductCriteria.BEST_SUPPLIER }),
            lastSupplierRadioButton: this.page.getByRole('radio', { name: filterProductCriteria.LAST_SUPPLIER }),
            setDistributorTextbox: this.page.getByRole('textbox', { name: filterProductCriteria.SET_DISTRIBUTOR }),
            applyDistributorTextbox: this.page.getByRole('textbox', { name: filterProductCriteria.DISTRIBUTOR, exact: true }),
            categoryCombobox: this.page.getByRole('combobox', { name: filterProductCriteria.CATEGORY }),
            manufacturerCombobox: this.page.getByRole('combobox', { name: filterProductCriteria.MANUFACTURER }),
            categoryOptions: this.page.locator(filterProductCriteria.CATEGORY_OPTIONS),
        }
    }

    filterSetOrderQtyLocators() {
        return {
            orderCoverageDays: this.page.locator(filterSetOrderQty.ORDER_COVERAGE_DAYS),
            setOrderQtyTo: this.page.locator(filterSetOrderQty.SET_ORDER_QTY_TO),
            ignoredZeroOrderQty: this.page.locator(filterSetOrderQty.IGNORED_ZERO_ORDER_QTY),
            setOrderQtyBy: this.page.locator(filterSetOrderQty.SET_ORDER_QTY_BY),
            manualOption: this.page.getByRole('option', { name: filterSetOrderQty.MANUAL_OPTION }),
            maxCurrOption: this.page.getByRole('option', { name: filterSetOrderQty.MAX_CURR_OPTION }),
            minCurrOption: this.page.getByRole('option', { name: filterSetOrderQty.MIN_CURR_OPTION }),
        }
    }

    getToastMessageLocators = () => {
        return {
            errorToastMessage: (i) => this.page
                .locator(toastMessageSelector.TOAST_ERROR_MESSAGE).nth(i)
                .locator('..'),
            warnToastMessage: this.page
                .locator(toastMessageSelector.TOAST_WARN_MESSAGE)
                .locator('..'),
            successToastMessage: this.page
                .locator(toastMessageSelector.TOAST_SUCCESS_MESSAGE)
                .locator('..'),
            infoToastMessage: this.page
                .locator(toastMessageSelector.TOAST_INFO_MESSAGE)
                .locator('..')
        }
    }

    getModalLocators = () => {
        return {
            confirmationmodal: this.page.locator(modalSelectors.MODAL),
            confirmButton: this.page.locator(modalSelectors.CONFIRM_BUTTON),
            cancelButton: this.page.locator(modalSelectors.CANCEL_BUTTON),
            commentInput: this.page.locator(modalSelectors.COMMENT_INPUT),
            closeTab: this.page.locator(modalSelectors.CLOSE_TAB),
            discardButton: this.page.getByText(modalSelectors.DISCARD_BUTTON, { exact: true }),
            confirmationLabel: this.page.getByTestId(modalSelectors.CONFIRMATION_LABEL),
        }
    }
    searchAndAddProductLocators = () => {
        return {
            searchProduct: this.page.getByRole('textbox', { name: searchAndAddProductSelectors.SEARCH_TO_ADD_PRODUCT }),
            medicineListModal: this.page.getByTestId(searchAndAddProductSelectors.MEDICINE_LIST),
        }
    }

    orderSummaryLocators = () => {
        return {
            orderSummaryModal: this.page.getByTestId(orderSummarySelectors.ORDER_SUMMARY_MODAL),
            selectedMedicine: (i) => this.page.getByTestId(orderSummarySelectors.ORDER_SUMMARY_MODAL).locator(orderSummarySelectors.SELECTED_MEDICINE).nth(i),
            distributorName: (i) => this.page.getByTestId(orderSummarySelectors.ORDER_SUMMARY_MODAL).locator(appliedFilterProductsSelectors.DISTRIBUTOR_NAME).nth(i),
            placeOrderButton: this.page.getByTestId(orderSummarySelectors.ORDER_SUMMARY_MODAL).
                getByRole('button', { name: orderSummarySelectors.PLACE_ORDER_BUTTON }),
            orderQty: (i) => this.page.getByTestId(orderSummarySelectors.ORDER_SUMMARY_MODAL).locator(orderSummarySelectors.ORDER_QTY).nth(i),
            remark: this.page.getByTestId(orderSummarySelectors.ORDER_SUMMARY_MODAL).getByRole('textbox', { name: orderSummarySelectors.REMARK }),
            productRemark: (i) => this.page.getByTestId(orderSummarySelectors.ORDER_SUMMARY_MODAL).locator(orderSummarySelectors.PRODUCT_REMARK).nth(i),
            email: this.page.getByTestId(orderSummarySelectors.ORDER_SUMMARY_MODAL).getByRole('textbox', { name: orderSummarySelectors.EMAIL }),
        }
    }

    distributorLocators = () => {
        return {
            distributorModal: this.page.getByTestId(distributorSelectors.DISTRIBUTOR_MODAL),
            distributorName: (i) => this.page.locator(distributorSelectors.DISTRIBUTOR_NAME).nth(i),
            applyToCurrentRecord: this.page.getByRole('button', { name: distributorSelectors.APPLY_TO_CURRENT_RECORD }),
            applyToAll: this.page.getByRole('button', { name: distributorSelectors.APPLY_TO_ALL }),
            removeFromAll: this.page.getByRole('button', { name: distributorSelectors.REMOVE_FROM_ALL }),
            applyWhereNoDistributor: this.page.getByRole('button', { name: distributorSelectors.APPLY_WHERE_NO_DISTRIBUTOR }),
            lastDistributor: this.page.locator(distributorSelectors.DISTRIBUTOR_NAME).last(),
        }
    }

    appliedFilterProductsLocators = () => {
        return {
            filteredMedicine: (i) => this.page.locator(appliedFilterProductsSelectors.MEDICINES).nth(i + 1),
            medicine: this.page.locator(appliedFilterProductsSelectors.MEDICINES),
            highlightedRow: this.page.locator(appliedFilterProductsSelectors.HIGHLIGHTED_ROW).nth(1),
            highlightedMedicine: this.page.locator(appliedFilterProductsSelectors.HIGHLIGHTED_MEDICINE),
            highlightedProductTag: this.page.locator(appliedFilterProductsSelectors.HIGHLIGHTED_PRODUCT_TAG),
            rowCheckbox: (i) => this.page.locator(appliedFilterProductsSelectors.CHECKBOX).nth(i + 1),
            highlightedRowCheckbox: this.page.locator(appliedFilterProductsSelectors.HIGHLIGHTED_MEDICINE_CHECKBOX),
            orderQtyField: (i) => this.page.locator(appliedFilterProductsSelectors.ORDER_QTY).nth(i),
            salesQtyField: (i) => this.page.locator(appliedFilterProductsSelectors.SALES_QTY).nth(i),
            orderQtyInput: this.page.locator(appliedFilterProductsSelectors.ORDER_QTY).locator('input').nth(1),
            maxStock: (i) => this.page.locator(appliedFilterProductsSelectors.MAX_STOCK).nth(i),
            minStock: (i) => this.page.locator(appliedFilterProductsSelectors.MIN_STOCK).nth(i),
            currQty: (i) => this.page.locator(appliedFilterProductsSelectors.CURR_QTY).nth(i),
            distributorName: (i) => this.page.locator(appliedFilterProductsSelectors.DISTRIBUTOR_NAME).nth(i),
            manufacturerName: (i) => this.page.locator(appliedFilterProductsSelectors.MANUFACTURER_NAME).nth(i),
            categoryName: (i) => this.page.locator(appliedFilterProductsSelectors.CATEGORY_NAME).nth(i),
            remarksField: (i) => this.page.locator(appliedFilterProductsSelectors.REMARKS_FIELD).nth(i),
            remarksInput: (i) => this.page.locator(appliedFilterProductsSelectors.REMARKS_FIELD).nth(i).locator('input'),
            categoryCheckbox: this.page.getByRole('checkbox', { name: appliedFilterProductsSelectors.CATEGORY_CHECKBOX }),
            salesQuantityCheckbox: this.page.getByRole('checkbox', { name: appliedFilterProductsSelectors.SALES_QUANTITY_CHECKBOX }),
            distributorNameInput: (i) => this.page.locator(appliedFilterProductsSelectors.DISTRIBUTOR_NAME).nth(i).locator('input'),
            row: (i: number) => this.page.locator(appliedFilterProductsSelectors.ROW(i)).nth(i),
            currentQty: this.page.locator(appliedFilterProductsSelectors.CURRENT_QTY),
            lastOrderQty: this.page.locator(appliedFilterProductsSelectors.ORDER_QTY).last(),
        }
    }

    footerLocators = () => {
        return {
            addButton: this.page.getByRole('button', { name: footerSelectors.ADD_BUTTON }),
            deleteButton: this.page.getByRole('button', { name: footerSelectors.DELETE_BUTTON }),
            deleteSelectedButton: this.page.getByRole('button', { name: footerSelectors.DELETE_SELECTED_BUTTON }),
            exportButton: this.page.getByRole('button', { name: footerSelectors.EXPORT_BUTTON }),
            placeOrderButton: this.page.getByRole('button', { name: footerSelectors.PLACE_ORDER_BUTTON }),
            moreFilterButton: this.page.getByRole('button', { name: footerSelectors.MORE_FILTER_BUTTON }),
            columnsButton: this.page.getByRole('button', { name: footerSelectors.COLUMNS_BUTTON }),
        }
    }

    columnLocators = () => {
        return {
            columncheckboxdrawer: this.page.getByTestId(columnSelectors.COLUMN_CHECKBOX_DRAWER),
            columncheckboxes: this.page.getByTestId(columnSelectors.COLUMN_CHECKBOX_DRAWER).locator(columnSelectors.CHECKBOX),
            columnHeader: this.page.locator(columnSelectors.COLUMN_HEADER),
            selectAllCheckbox: this.page.getByRole('checkbox', { name: columnSelectors.SELECT_ALL_CHECKBOX }),
        }
    }

    homeLocators = () => {
        return {
            searchTextbox: this.page.getByRole('textbox', { name: homeSelectors.SEARCH_TEXTBOX }),
            newApoIcon: this.page.locator(homeSelectors.NEW_APO_ICON),
        }
    }

    editMedicineDetailsLocators = () => {
        return {
            productNameCombobox: this.page.getByRole('combobox', { name: editMedicineDetailsSelectors.PRODUCT_NAME_COMBOBOX }),
            stockPricesTab: this.page.getByTitle(editMedicineDetailsSelectors.STOCK_PRICES_TAB),
            currentStock: this.page.getByRole('textbox', { name: editMedicineDetailsSelectors.CURRENT_STOCK }),
            minStockTextbox: this.page.getByRole('textbox', { name: editMedicineDetailsSelectors.MIN_STOCK_TEXTBOX }),
            maxStockTextbox: this.page.getByRole('textbox', { name: editMedicineDetailsSelectors.MAX_STOCK_TEXTBOX }),
            generalTab: this.page.getByTitle(editMedicineDetailsSelectors.GENERAL_TAB),
            scheduleTypeCombobox: this.page.getByRole('combobox', { name: editMedicineDetailsSelectors.SCHEDULE_TYPE_COMBOBOX }),
            gstCombobox: this.page.getByRole('combobox', { name: editMedicineDetailsSelectors.GST_COMBOBOX }),
            saveProductButton: this.page.getByRole('button', { name: editMedicineDetailsSelectors.SAVE_PRODUCT_BUTTON }),
        }
    }

    salesLocators = () => {
        return {
            //patientInput: () => this.page.getByTestId(salesSelectors.PATIENT_INPUT),
            patientInput: () => this.page.locator(salesSelectors.PATIENT_INPUT),
            patientNameGridCell: (patientName: string) => this.page.getByRole('gridcell', { name: patientName }),
            medicineGridContainer: () => this.page.getByTestId(salesSelectors.MEDICINE_GRID_CONTAINER),
            promiseOrderAddButton: () => this.page.getByTestId(salesSelectors.PROMISE_ORDER_ADD_BUTTON),
            promiseOrderSaveButton: () => this.page.getByTestId(salesSelectors.PROMISE_ORDER_SAVE_BUTTON),
            productTextbox: () => this.page.getByRole('textbox', { name: salesSelectors.PRODUCT_TEXTBOX }),
            promiseOrderQuantity: () => this.page.locator(salesSelectors.PROMISE_ORDER_QUANTITY),
            medicineTooltipGridCell: (medicineName: string) => this.page.getByRole('tooltip').getByRole('gridcell', { name: medicineName }),
            medicineGridCell: (medicineName: string) => this.page.getByRole('gridcell', { name: medicineName }),
            modalOkButton: () => this.page.getByTestId(salesSelectors.MODAL_OK_BUTTON),
            autocompleteCloseIcon: () => this.page.getByTestId(salesSelectors.AUTOCOMPLETE_CLOSE_ICON)
        }
    }

    async navigateToNewApo() {
        await this.page.locator('body').press('Control+Space');
        await this.homeLocators().searchTextbox.click();
        await this.homeLocators().searchTextbox.fill('New APO');
        await this.homeLocators().newApoIcon.click();
    }

    async selectTransactionTypeOptions(selectSales: boolean = false, selectShortBook: boolean = false, selectPromiseOrder: boolean = false) {
        await this.filterTransactionQtyLocators().transactionTypeInput.click();
        if (selectSales) {
            await this.filterTransactionQtyLocators().salesOption.click();
            await expect(this.filterTransactionQtyLocators().salesTag).toBeVisible();
        }
        if (selectShortBook) {
            await this.filterTransactionQtyLocators().shortBookOption.click();
            await expect(this.filterTransactionQtyLocators().shortBookTag).toBeVisible();
        }
        if (selectPromiseOrder) {
            await this.filterTransactionQtyLocators().promiseOrderOption.click();
            await expect(this.filterTransactionQtyLocators().promiseOrderTag).toBeVisible();
        }
        await this.page.locator('body').click();
    }

    async cancelTransactionType(cancelSales: boolean = false, cancelShortBook: boolean = false, cancelPromiseOrder: boolean = false) {
        if (cancelSales) {
            await this.getfilterModalLocators().cancelTag(0).click();
            await expect(this.filterTransactionQtyLocators().salesTag).not.toBeVisible();
        }
        if (cancelShortBook) {
            await this.getfilterModalLocators().cancelTag(0).click();
            await expect(this.filterTransactionQtyLocators().shortBookTag).not.toBeVisible();
        }
        if (cancelPromiseOrder) {
            await this.getfilterModalLocators().cancelTag(0).click();
            await expect(this.filterTransactionQtyLocators().promiseOrderTag).not.toBeVisible();
        }
        await this.page.locator('body').click();
    }

    async verifyTransactionTypeOptions() {
        await this.getfilterModalLocators().enterManuallyButton.click();
        await this.filterTransactionQtyLocators().transactionTypeInput.click();
        await expect(this.filterTransactionQtyLocators().salesOption).toBeVisible();
        await expect(this.filterTransactionQtyLocators().shortBookOption).toBeVisible();
        await expect(this.filterTransactionQtyLocators().promiseOrderOption).toBeVisible();
        await this.getfilterModalLocators().closeFilterIcon.click();
    }

    async verifyDefaultOrderCoverageDays(defaultOrderCoverageDays: string) {
        await this.getfilterModalLocators().enterManuallyButton.click();
        await expect(this.filterTransactionQtyLocators().sincePastDays).toHaveValue(defaultOrderCoverageDays);
        await this.filterTransactionQtyLocators().sincePastDays.press('Enter');
        await this.getfilterModalLocators().nextButton.click();
        await this.getfilterModalLocators().nextButton.click();
        await expect(this.filterSetOrderQtyLocators().orderCoverageDays).toHaveValue(defaultOrderCoverageDays);
        await this.closeFilterModal();
    }

    async verifyOrderCoverageDays(orderCoverageDays: string) {
        await this.getfilterModalLocators().enterManuallyButton.click();
        await this.filterTransactionQtyLocators().sincePastDays.fill(orderCoverageDays);
        await expect(this.filterTransactionQtyLocators().sincePastDays).toHaveValue(orderCoverageDays);
        await this.filterTransactionQtyLocators().sincePastDays.press('Enter')
        await this.getfilterModalLocators().nextButton.click();
        await this.getfilterModalLocators().nextButton.click();
        await expect(this.filterSetOrderQtyLocators().orderCoverageDays).toHaveValue(orderCoverageDays);
    }

    async VerifySetOrderQtyByOptions() {
        await this.getfilterModalLocators().enterManuallyButton.click();
        await this.getfilterModalLocators().nextButton.click();
        await this.getfilterModalLocators().nextButton.click();
        await this.filterSetOrderQtyLocators().setOrderQtyBy.click();
        await expect(this.filterSetOrderQtyLocators().manualOption).toBeVisible();
        await expect(this.filterSetOrderQtyLocators().maxCurrOption).toBeVisible();
        await expect(this.filterSetOrderQtyLocators().minCurrOption).toBeVisible();

    }

    async verifyProductCriteriaModalVisibility() {
        await expect(this.filterProductCriteriaLocators().bestSupplierRadioButton).toBeVisible();
        await expect(this.filterProductCriteriaLocators().setDistributorTextbox).toBeVisible();
        await expect(this.filterProductCriteriaLocators().applyDistributorTextbox).toBeVisible();
        await expect(this.filterProductCriteriaLocators().categoryCombobox).toBeVisible();
        await expect(this.filterProductCriteriaLocators().manufacturerCombobox).toBeVisible();
    }

    async verifyTransactionCriteriaModalVisibility() {
        await expect(this.filterTransactionQtyLocators().deductOrderedQty).toBeVisible();
        await expect(this.filterTransactionQtyLocators().skipOrderedProducts).toBeVisible();
        await expect(this.filterTransactionQtyLocators().sincePastDaysInput).toBeVisible();
        await expect(this.filterTransactionQtyLocators().selectProductsStock).toBeVisible();
        await expect(this.filterTransactionQtyLocators().transactionTypeInput).toBeVisible();
        await expect(this.getfilterModalLocators().previousButton).not.toBeVisible();
    }

    async verifySetOrderQtyModalVisibility() {
        await expect(this.filterSetOrderQtyLocators().setOrderQtyBy).toBeVisible();
        await expect(this.filterSetOrderQtyLocators().orderCoverageDays).toBeVisible();
        await expect(this.filterSetOrderQtyLocators().ignoredZeroOrderQty).toBeVisible();
        await expect(this.getfilterModalLocators().previousButton).toBeVisible();
        await expect(this.getfilterModalLocators().applyFilterButton).toBeVisible();
    }

    async openProductCriteriaModal() {
        await this.getfilterModalLocators().enterManuallyButton.click();
        await this.getfilterModalLocators().nextButton.click();
    }

    async openSetOrderQtyModal() {
        await this.getfilterModalLocators().enterManuallyButton.click();
        await this.doubleClickNext();
    }

    async doubleClickNext() {
        await this.getfilterModalLocators().nextButton.click();
        await this.getfilterModalLocators().nextButton.click();
    }

    async closeFilterModalIfVisible() {
        await this.page.waitForLoadState('domcontentloaded');
        const modal = this.getfilterModalLocators().filterModal;
        await expect(this.page.locator(commonLocator.LOADER).first()).not.toBeVisible();

        try {
            await Promise.race([
                modal.waitFor({ state: 'visible' }),
                modal.waitFor({ state: 'hidden' }),
            ]);

            if (await modal.isVisible() && await modal.isEnabled()) {
                await modal.press('Escape');
            }
        } catch {
        }
    }

    async selectMultipleMedicines(medicineCount: number) {
        for (let i = 1; i <= medicineCount; i++) {
            const checkbox = this.appliedFilterProductsLocators().rowCheckbox(i);
            if (await checkbox.isVisible()) {
                await checkbox.click();
            }
        }

    }

    async filteredProductResponse() {
        const responsePromise = this.page.waitForResponse(
            response => response.url().includes(APiEndpoints.APO_FILTER_RESPONSE) &&
                response.request().method() === 'POST' &&
                response.status() === 200
        );
        await this.getfilterModalLocators().applyFilterButton.click();
        const response = await responsePromise;
        const responseData = await response.json();
        await this.page.locator(commonLocator.LOADER).first().waitFor({ state: 'hidden' });
        return responseData.result;

    }

    async applyDefaultFilter() {
        await this.getfilterModalLocators().enterManuallyButton.click();
        await this.getfilterModalLocators().nextButton.click();
        await this.getfilterModalLocators().nextButton.click();
        const filteredProducts = await this.filteredProductResponse();
        return filteredProducts;
    }

    async applyFilterAndOpenDistributor() {
        await this.applyDefaultFilter();
        const distributorName = await this.appliedFilterProductsLocators().distributorName(1).textContent();
        await this.appliedFilterProductsLocators().distributorName(1).click();
        await this.page.getByRole('gridcell', { name: distributorName! }).first().waitFor({ state: 'visible' });
        await this.page.getByRole('gridcell', { name: distributorName! }).first().click();
        await expect(this.page.getByRole('gridcell', { name: distributorName! }).first()).toHaveText(distributorName!);
        return distributorName;
    }

    async verifyConfirmationModalAndCancel() {
        await expect(this.getModalLocators().confirmationmodal).toBeVisible();
        await expect(this.getModalLocators().confirmationLabel).toBeVisible();
        await this.getModalLocators().cancelButton.click();
        await this.distributorLocators().distributorModal.waitFor({ state: 'visible' });
        await this.distributorLocators().distributorModal.press('Tab')
        if (await this.distributorLocators().distributorModal.isVisible()) {
            await this.distributorLocators().distributorModal.press('Tab')
            await this.distributorLocators().distributorModal.waitFor({ state: 'hidden' });
        }
        await this.page.keyboard.press('Enter');

    }

    async verifyConfirmationModalAndConfirm() {
        await expect(this.getModalLocators().confirmationmodal).toBeVisible();
        await expect(this.getModalLocators().confirmationLabel).toBeVisible();
        await this.getModalLocators().confirmButton.click();
        await this.distributorLocators().distributorModal.waitFor({ state: 'hidden' });
        await this.page.keyboard.press('Enter');
    }

    async applyWhereNoDistributorWorkflow(distributorName: string) {

        await expect(this.appliedFilterProductsLocators().distributorName(1)).not.toHaveText(distributorName);
        await expect(this.appliedFilterProductsLocators().distributorName(1)).toHaveText('');
        await this.appliedFilterProductsLocators().distributorName(1).click();
        await this.appliedFilterProductsLocators().distributorNameInput(1).fill(distributorName);
        await expect(this.distributorLocators().distributorName(1)).toHaveText(distributorName);

    }

    async applyFilter(enterManually: boolean = false, clickNext: boolean = false, doubleClickNext: boolean = false) {
        if (enterManually) {
            await this.getfilterModalLocators().enterManuallyButton.click();
        }
        if (clickNext) {
            await this.getfilterModalLocators().nextButton.click();
        }
        if (doubleClickNext) {
            await this.doubleClickNext();
        }
        const filteredProducts = await this.filteredProductResponse();
        return filteredProducts;
    }


    async closeTab(tab: number) {
        await this.getModalLocators().closeTab.nth(tab).click()
        await this.getModalLocators().discardButton.click()
    }

    async exportAPO(exportClick: boolean = false, keyboardshortcut: boolean = false) {
        const downloadPromise = this.page.waitForEvent('download');
        if (exportClick) {
            await this.footerLocators().exportButton.click();
        }
        if (keyboardshortcut) {
            await this.page.locator('body').press('Alt+E');
        }
        const download = await downloadPromise;
        return download;
    }

    async setupProductCriteriaAndReset(distributorName: string, categoryOption: string) {
        await this.setandApplyDistributor(distributorName, true, true);
        await this.filterProductCriteriaLocators().categoryCombobox.click();
        await this.page.getByRole('option', { name: categoryOption }).click();
        await expect(this.page.getByRole('button', { name: categoryOption })).toBeVisible();
        await this.getfilterModalLocators().resetButton.click();
        await this.getfilterModalLocators().nextButton.click();
        await expect(this.filterProductCriteriaLocators().setDistributorTextbox).not.toHaveValue(distributorName);
        await expect(this.filterProductCriteriaLocators().applyDistributorTextbox).not.toHaveValue(distributorName);
        await expect(this.page.getByRole('button', { name: categoryOption })).not.toBeVisible();
    }

    async verifyCategoryComboboxOptions(applyFilter: boolean = false) {
        await this.filterProductCriteriaLocators().categoryCombobox.click();
        const categoryOptions = this.filterProductCriteriaLocators().categoryOptions;
        let optionCount = await categoryOptions.count();
        await this.filterProductCriteriaLocators().categoryCombobox.click();

        while (optionCount > 0) {
            await this.filterProductCriteriaLocators().categoryCombobox.click()
            const optionText = await categoryOptions.nth(0).innerText();
            await categoryOptions.nth(0).click();
            await expect(this.page.getByRole('button', { name: optionText }).nth(0)).toBeVisible();
            await this.page.waitForLoadState('domcontentloaded');
            optionCount = await categoryOptions.count();
            await this.filterProductCriteriaLocators().categoryCombobox.click()
        }

        if (applyFilter) {
            await this.applyFilter(false, true, false);
            await expect(this.appliedFilterProductsLocators().filteredMedicine(1)).toBeVisible();
        }
    }

    async setandApplyDistributor(distributorName: string, setDistributor: boolean = false, applyDistributor: boolean = false) {
        if (setDistributor) {
            await this.filterProductCriteriaLocators().setDistributorTextbox.click();
            await this.filterProductCriteriaLocators().setDistributorTextbox.fill(distributorName);
            await this.page.getByRole('gridcell', { name: distributorName }).click();
        } if (applyDistributor) {
            await this.filterProductCriteriaLocators().applyDistributorTextbox.click();
            await this.filterProductCriteriaLocators().applyDistributorTextbox.fill(distributorName);
            await this.page.getByRole('gridcell', { name: distributorName }).click();
        }

    }

    async editMedicineWithMinimumStock(medicineName: string) {
        await this.page.locator('body').press('Control+m');
        await this.editMedicineDetailsLocators().productNameCombobox.click();
        await this.editMedicineDetailsLocators().productNameCombobox.fill(medicineName);
        await this.page.getByRole('option', { name: medicineName, exact: true }).click();
        await this.editMedicineDetailsLocators().stockPricesTab.click();
        const currentStock = await this.editMedicineDetailsLocators().currentStock.inputValue();
        const calculatedMinStock = Math.floor(Number(currentStock) + 50).toString();
        const calculatedMaxStock = Math.floor(Number(currentStock) + 100).toString();
        await this.editMedicineDetailsLocators().minStockTextbox.click();
        await this.editMedicineDetailsLocators().minStockTextbox.fill(calculatedMinStock);
        await this.editMedicineDetailsLocators().maxStockTextbox.fill(calculatedMaxStock);
        await this.editMedicineDetailsLocators().generalTab.click();
        await this.editMedicineDetailsLocators().scheduleTypeCombobox.click();
        await this.page.getByRole('option', { name: ScheduleType.NON_SCHEDULED }).click();
        await this.editMedicineDetailsLocators().gstCombobox.click();
        await this.page.getByRole('option', { name: GstPercent.ZERO_PERCENT }).first().click();
        await this.editMedicineDetailsLocators().saveProductButton.click();
        await expect(this.getToastMessageLocators().successToastMessage).toHaveText(constantData.PRODUCT_UPDATE_SUCCESS_TOAST_MSG);
    }

    // Sales page methods
    async selectPatient(patientName: string) {
        await this.page.locator(commonLocator.LOADER).first().waitFor({ state: 'hidden' });
        const locators = this.salesLocators();
        await locators.patientInput().click();
        await locators.patientInput().fill(patientName);
        await locators.patientNameGridCell(patientName).nth(1).click();
        await locators.patientNameGridCell(patientName).nth(1).press('Enter');
    }

    async openPromiseOrderModal() {
        const locators = this.salesLocators();
        await locators.medicineGridContainer().click();
        await locators.medicineGridContainer().press('Alt+m');
        await locators.promiseOrderAddButton().click();
    }

    async addMedicineToPromiseOrder(medicineName: string) {
        const locators = this.salesLocators();
        await locators.productTextbox().fill(medicineName);
        await locators.medicineTooltipGridCell(medicineName).click();
        await locators.medicineGridCell(medicineName).click();

    }

    async savePromiseOrder() {
        const locators = this.salesLocators();
        await locators.promiseOrderSaveButton().click();
        await expect(this.getToastMessageLocators().successToastMessage).toHaveText(successMessageList().getPromiseOrderSavedMessage);
    }

    async closeSalesTab() {
        await this.closeTab(2);
    }

    async createPromiseOrder(patientName: string, medicineName: string, qty?: number, setQuantity: boolean = false) {
        await this.selectPatient(patientName);
        await this.openPromiseOrderModal();
        await this.addMedicineToPromiseOrder(medicineName);
        if (setQuantity) {
            await this.salesLocators().promiseOrderQuantity().nth(1).click();
            await this.salesLocators().promiseOrderQuantity().nth(1).locator('input').fill(qty!.toString());
        }
        await this.savePromiseOrder();
        await this.closeSalesTab();
    }

    // Promise order filter function
    async applyPromiseOrderFilter(medicineName: string) {
        await this.getfilterModalLocators().enterManuallyButton.click();
        await this.cancelTransactionType(true, false, false);
        await this.selectTransactionTypeOptions(false, false, true);
        await this.applyFilter(false, false, true);
        await expect(this.page.getByRole('gridcell', { name: medicineName }).first()).toBeVisible();
        await this.page.getByRole('gridcell', { name: medicineName }).first().click();
        await expect(this.appliedFilterProductsLocators().highlightedMedicine).toContainText(medicineName);
    }

    async applyShortBookFilter(medicineName: string) {
        await this.getfilterModalLocators().enterManuallyButton.click();
        await this.cancelTransactionType(true, false, false);
        await this.selectTransactionTypeOptions(false, true, false);
        await this.applyFilter(false, false, true);
        await this.appliedFilterProductsLocators().filteredMedicine(1).waitFor({ state: 'visible' });
        await this.appliedFilterProductsLocators().highlightedMedicine.click();
        await this.page.getByRole('gridcell').filter({ hasText: medicineName.split(" ")[0] }).first().waitFor({ state: 'visible' })
        await this.page.getByRole('gridcell').filter({ hasText: medicineName.split(" ")[0] }).first().click({ trial: false });
        await expect(this.appliedFilterProductsLocators().highlightedMedicine).toHaveText(medicineName);
    }

    async applyFilterforSkipOrderedProducts(sincePastDays: string, orderCoverageDays: string) {
        await this.applySincePastAndOrderCoverageDaysFilter(sincePastDays, orderCoverageDays);
        const medicineName = await this.appliedFilterProductsLocators().filteredMedicine(1).textContent();
        await this.appliedFilterProductsLocators().rowCheckbox(1).click();
        // await expect(this.appliedFilterProductsLocators().rowCheckbox(1)).toBeChecked();
        await this.footerLocators().placeOrderButton.click();
        await this.page.locator(commonLocator.LOADER).first().waitFor({ state: 'hidden' });
        await this.orderSummaryLocators().orderSummaryModal.waitFor({ state: 'visible' });
        await this.orderSummaryLocators().placeOrderButton.click();
        await this.page.locator(commonLocator.LOADER).first().waitFor({ state: 'hidden' });
        await expect(this.getToastMessageLocators().successToastMessage).toBeVisible();
        await this.footerLocators().moreFilterButton.click();
        return { medicineName };
    }

    async applyFilterforDeductOrderedQty(sincePastDays: string, orderCoverageDays: string, checkDeductOrderedQty?: boolean, modifyOrderQty: boolean = false) {
        await this.applySincePastAndOrderCoverageDaysFilter(sincePastDays, orderCoverageDays, checkDeductOrderedQty);
        const medicineCount = await this.appliedFilterProductsLocators().medicine.count();
        const randomIndex = medicineCount > 1 ? Math.floor(Math.random() * (medicineCount - 1)) + 1 : 1;
        const medicineName = await this.appliedFilterProductsLocators().filteredMedicine(randomIndex).textContent();
        const orderQty = await this.appliedFilterProductsLocators().orderQtyField(randomIndex).textContent();
        if (modifyOrderQty && orderQty) {
            await this.appliedFilterProductsLocators().orderQtyField(randomIndex).click();
            await this.appliedFilterProductsLocators().orderQtyInput.fill('1');
            await this.appliedFilterProductsLocators().orderQtyInput.press('Enter');
            await this.appliedFilterProductsLocators().highlightedRow.click();
            await scrollHorizontally(this.page, -500);
            await this.appliedFilterProductsLocators().highlightedRowCheckbox.check();
            await expect(this.appliedFilterProductsLocators().highlightedRowCheckbox).toBeChecked();
        }
        await this.footerLocators().placeOrderButton.click();
        await this.page.locator(commonLocator.LOADER).first().waitFor({ state: 'hidden' });
        await this.orderSummaryLocators().orderSummaryModal.waitFor({ state: 'visible' });
        await this.orderSummaryLocators().placeOrderButton.click();
        await expect(this.getToastMessageLocators().successToastMessage).toBeVisible();
        await this.page.locator(commonLocator.LOADER).first().waitFor({ state: 'hidden' });
        await this.footerLocators().moreFilterButton.click();
        return { medicineName, randomIndex, orderQty };
    }

    async applySincePastAndOrderCoverageDaysFilter(sincePastDays: string, orderCoverageDays?: string, checkDeductOrderedQty?: boolean, checkSkipOrderedProducts?: boolean) {
        await this.getfilterModalLocators().enterManuallyButton.click();
        await this.filterTransactionQtyLocators().sincePastDays.click();
        await this.filterTransactionQtyLocators().sincePastDays.fill(sincePastDays);
        if (checkDeductOrderedQty) {
            await this.filterTransactionQtyLocators().deductOrderedQty.check();
        }
        if (checkSkipOrderedProducts) {
            await this.filterTransactionQtyLocators().skipOrderedProducts.check();
        }
        if (orderCoverageDays) {
            await this.doubleClickNext();
            await this.filterSetOrderQtyLocators().orderCoverageDays.click();
            await this.filterSetOrderQtyLocators().orderCoverageDays.fill(orderCoverageDays);
            await this.applyFilter(false, false, false);
        } else {
            await this.applyFilter(false, false, true);
        }
        await this.page.locator(commonLocator.LOADER).first().waitFor({ state: 'hidden' });
        await this.appliedFilterProductsLocators().highlightedMedicine.click();
        await scrollHorizontally(this.page, -500);
    }

    async applyManufacturerFilter(manufacturerName: string) {
        await this.openProductCriteriaModal();
        await this.filterProductCriteriaLocators().manufacturerCombobox.click();
        await this.filterProductCriteriaLocators().manufacturerCombobox.pressSequentially(manufacturerName);
        await this.page.getByRole('option', { name: manufacturerName, exact: true }).first().waitFor({ state: 'visible' });
        await this.page.getByRole('option', { name: manufacturerName, exact: true }).first().click();
        await expect(this.page.getByRole('button', { name: manufacturerName })).toBeVisible();
        await this.filterProductCriteriaLocators().manufacturerCombobox.click();
        await this.applyFilter(false, true, false);
    }

    async applyCategoryFilter(categoryName: string) {
        await this.openProductCriteriaModal();
        await this.filterProductCriteriaLocators().categoryCombobox.click();
        await this.filterProductCriteriaLocators().categoryCombobox.fill(categoryName);
        await this.page.getByRole('option', { name: categoryName, exact: true }).first().click();
        await expect(this.page.getByRole('button', { name: categoryName })).toBeVisible();
        await this.applyFilter(false, true, false);
    }

    async verifyColumns(columnsToVerify: string[]) {
        const initialColumns = await this.columnLocators().columnHeader.allInnerTexts();
        await this.appliedFilterProductsLocators().rowCheckbox(1).click();
        await scrollHorizontally(this.page, 2000);
        await this.page.waitForLoadState("domcontentloaded");
        const columnsAfterScroll = await this.columnLocators().columnHeader.allInnerTexts();
        const allColumns = [...initialColumns, ...columnsAfterScroll];
        // console.log(allColumns);
        const clean = (arr) =>
            arr
                .filter(Boolean)
                .map((col) => col.trim())
                .filter(Boolean);
        expect(new Set(clean(allColumns))).toEqual(
            new Set(clean(columnsToVerify))
        );
    }

    async verifyByDefaultEnabledColumns(columnsToVerify: string[]) {
        await this.footerLocators().columnsButton.click();
        await this.columnLocators().columncheckboxdrawer.press('Alt+b');
        await this.columnLocators().columncheckboxdrawer.press('Alt+b');
        await this.page.keyboard.press("Escape");
        await this.appliedFilterProductsLocators().rowCheckbox(1).click();
        await this.appliedFilterProductsLocators().highlightedProductTag.waitFor({ state: 'visible' });
        await this.verifyColumns(columnsToVerify);
    }


    async closeFilterModal() {
        await this.getfilterModalLocators().closeFilterIcon.click();
        await this.getfilterModalLocators().filterModal.waitFor({ state: 'hidden' });
    }
}