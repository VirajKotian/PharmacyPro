import { expect, Page, test } from '@playwright/test'
import { scrollHorizontally } from '../utils/user-data'
import { getUserData, setUserSessionData } from '../utils/user-data'
import { fakerUtils } from '../utils/faker'
import { SalesOrderPage } from '../pages/sales/sales-order/sales-order-page'
import { getDistributorDetails, getRandomAvailableMedicine, purchaseMedicine, saveDoctor, savePatient, saveSalesBill, stageOrder } from '../utils/medicine-api'
import { errorMessageList, successMessageList, warnMessageList, RemoveSelectedMedicineConfirmLabel, apoDefaultEnabledColumns } from '../constants/test-constant'
import { SalesBillPage } from '../pages/sales/sales-bill/sales-bill-page'
import { ApoPage } from '../pages/new-apo/new-apo-page'
import { SetOrderQtyBy, OrderSummaryText, Category } from '../constants/enums'
import { commonLocator } from '../pages/common/locator'

test.describe('Verify New APO data', () => {
    let page: Page
    let apoPage: ApoPage
    let salesOrderPage: SalesOrderPage
    let salesBillPage: SalesBillPage
    let stageOrderResponse: any
    let salesBillResponse: any
    let getMedicineResponse: any
    let savePatientResponse: any
    let saveDoctorResponse: any
    let distributorDetailsResponse: any
    let purchaseMedicineResponse: any
    const fakerData = fakerUtils()
    const nextYear = (new Date().getFullYear() + 1).toString().slice(-2)
    const { token, _u, _z } = getUserData(['token', '_u', '_z'])

    test.beforeAll(async ({ browser }) => {
        page = await browser.newPage()
        await page.addInitScript(() => {
            window.print = () => {
                console.log('Print dialog suppressed in test.')
            }
        });
        await page.goto(`${process.env.PORTAL_URL!}/terminal/pharmacyPro`)
        await setUserSessionData(page, { token, _u, _z })
        salesOrderPage = new SalesOrderPage(page)
        salesBillPage = new SalesBillPage(page)
        apoPage = new ApoPage(page)
    });

    test.beforeEach(async ({ request }) => {
        for (let i = 0; i < 1; i++) {
            getMedicineResponse = await getRandomAvailableMedicine(request, token);
            distributorDetailsResponse = await getDistributorDetails(request, token);
            purchaseMedicineResponse = await purchaseMedicine(
                request,
                token,
                getMedicineResponse.medicineId,
                distributorDetailsResponse.distributorId
            );
            savePatientResponse = await savePatient(request, token);
            saveDoctorResponse = await saveDoctor(request, token);
            stageOrderResponse = await stageOrder(
                request,
                token,
                purchaseMedicineResponse,
                getMedicineResponse,
                savePatientResponse.patientId
            );
            salesBillResponse = await saveSalesBill(
                request,
                token,
                stageOrderResponse,
                savePatientResponse,
                saveDoctorResponse
            );
        }
        await apoPage.navigateToNewApo();
    });

    test.afterEach(async () => {
        await apoPage.closeFilterModalIfVisible();
        await apoPage.closeTab(1);
    });

    test.afterAll(async () => {
        await page.close();
    });


    test('Verify user should be able to view Filter modal by default open when user open APO tab', async () => {
        await apoPage.getfilterModalLocators().filterModal.waitFor({ state: 'visible' })
        await expect(apoPage.getfilterModalLocators().filterModal).toBeVisible();
    });

    test('Verify user is able to view 2 options to filter or upload data', async () => {
        await expect(apoPage.getfilterModalLocators().enterManuallyImg).toBeVisible();
        await expect(apoPage.getfilterModalLocators().uploadCsvImg).toBeVisible();
        await expect(apoPage.getfilterModalLocators().enterManuallyButton).toBeVisible();
        await expect(apoPage.getfilterModalLocators().uploadCsvButton).toBeVisible();
    });

    test('Verify user is able to close the filter modal by clicking the close icon', async () => {
        await apoPage.getfilterModalLocators().closeFilterIcon.click();
        await expect(apoPage.getfilterModalLocators().filterModal).not.toBeVisible();
    });

    test('Verify user is able to close the filter modal by keyboard pressing Escape', async () => {
        await apoPage.getfilterModalLocators().filterModal.waitFor({ state: 'visible' })
        await apoPage.getfilterModalLocators().filterModal.press('Escape');
        await expect(apoPage.getfilterModalLocators().filterModal).not.toBeVisible();
    });

    test('Verify user is able to view filter modal by keyboard pressing Alt + F', async () => {
        await apoPage.getfilterModalLocators().closeFilterIcon.click();
        await page.locator('body').press('Alt+F');
        await expect(apoPage.getfilterModalLocators().filterModal).toBeVisible();
    });

    test('Verify user is able to open filter model by clicking on More filter button', async () => {
        await apoPage.getfilterModalLocators().closeFilterIcon.click();
        await apoPage.footerLocators().moreFilterButton.click();
        await expect(apoPage.getfilterModalLocators().filterModal).toBeVisible();
    });

    test('Verify user is getting default since past days as 7 when user applies filter', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await expect(apoPage.filterTransactionQtyLocators().sincePastDays).toHaveValue('7');
    });

    test('Verify user is getting Transaction type as Sales by default selected when user applies filter', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await expect(apoPage.filterTransactionQtyLocators().salesTag).toBeVisible();
    });

    test('Verify user is getting all the option in Transaction type ie Sales,Short Book and Promise order', async () => {
        await apoPage.verifyTransactionTypeOptions();
    });

    test('Verify user should be able to select all the option in transaction type and cancel each when required', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.selectTransactionTypeOptions(false, true, true);
        await apoPage.cancelTransactionType(true, true, true);
    });


    test('Verify user is getting Best Supplier by default checked when user applies filter', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.getfilterModalLocators().nextButton.click();
        await expect(apoPage.filterProductCriteriaLocators().bestSupplierRadioButton).toBeChecked();
    });

    test('Verify the order coverage days should be By default be 7 if since past days is 7', async () => {
        await apoPage.verifyDefaultOrderCoverageDays('7');
    });

    test('Verify the order coverage days should be Exactly same as since past days even if modified', async () => {
        await apoPage.verifyOrderCoverageDays('180');
        await apoPage.closeFilterModal();
    });

    test('Verify that Ignore Zero Order Qty Products should be by default be checked when user applies filter', async () => {
        await apoPage.openSetOrderQtyModal();
        await expect(apoPage.filterSetOrderQtyLocators().ignoredZeroOrderQty).toBeChecked();
    });

    test('Verify that "Sales Qty" be by default selected in set order quantity when user applies filter', async () => {
        await apoPage.openSetOrderQtyModal();
        await expect(apoPage.filterSetOrderQtyLocators().setOrderQtyBy).toHaveValue(SetOrderQtyBy.SALES_QTY);
    });

    test('Verify user is getting all the option in set order quantity By for default filter', async () => {
        await apoPage.VerifySetOrderQtyByOptions();
        await apoPage.getfilterModalLocators().closeFilterIcon.click();
        await apoPage.getfilterModalLocators().filterModal.waitFor({ state: 'hidden' });
    });

    test('Verify user select Manual in set order quantity by then the Set Order Qty to field is visible', async () => {
        await apoPage.VerifySetOrderQtyByOptions();
        await apoPage.filterSetOrderQtyLocators().manualOption.click();
        await expect(apoPage.filterSetOrderQtyLocators().setOrderQtyTo).toBeVisible();
        await expect(apoPage.filterSetOrderQtyLocators().orderCoverageDays).not.toBeVisible();
    });

    test('Verify when user selects Max-Curr the in set order quantity by the order Qty field is not visible', async () => {
        await apoPage.VerifySetOrderQtyByOptions();
        await apoPage.filterSetOrderQtyLocators().maxCurrOption.click();
        await expect(apoPage.filterSetOrderQtyLocators().setOrderQtyTo).not.toBeVisible();
        await expect(apoPage.filterSetOrderQtyLocators().orderCoverageDays).not.toBeVisible();
    });

    test('Verify when user selects Min-Curr the in set order quantity by the order Qty field is not visible', async () => {
        await apoPage.VerifySetOrderQtyByOptions();
        await apoPage.filterSetOrderQtyLocators().minCurrOption.click();
        await expect(apoPage.filterSetOrderQtyLocators().setOrderQtyTo).not.toBeVisible();
        await expect(apoPage.filterSetOrderQtyLocators().orderCoverageDays).not.toBeVisible();
    });

    test('Verify that when user cancels sales transaction type the since past days should be disabled and enabled for sales only', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.cancelTransactionType(true, false, false);
        await expect(apoPage.filterTransactionQtyLocators().sincePastDays).toBeDisabled();
    });

    test('Verify when user select other transaction type except sales the since past days field should be disabled', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.cancelTransactionType(true, false, false);
        await apoPage.selectTransactionTypeOptions(false, true, true);
        await expect(apoPage.filterTransactionQtyLocators().sincePastDays).toBeDisabled();
    });

    test('Verify user is getting "Please select Transaction Type." for null transaction type', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.cancelTransactionType(true, false, false);
        await apoPage.getfilterModalLocators().nextButton.click();
        await expect(apoPage.getToastMessageLocators().errorToastMessage(0)).toHaveText(errorMessageList().getTransactionTypeErrorMessage);
    });

    test('Verify user is getting "Please enter a valid number of past days" for null value of since past days', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.filterTransactionQtyLocators().sincePastDays.click();
        await apoPage.filterTransactionQtyLocators().sincePastDays.press('Backspace');
        await apoPage.getfilterModalLocators().nextButton.click();
        await expect(apoPage.filterTransactionQtyLocators().sincePastDays).toHaveValue('');
        await expect(apoPage.getToastMessageLocators().errorToastMessage(0)).toHaveText(errorMessageList().getSincePastDaysErrorMessage);
    });

    test('Verify user cannot fill more than 999 days in since past days field', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.filterTransactionQtyLocators().sincePastDays.click();
        await apoPage.filterTransactionQtyLocators().sincePastDays.pressSequentially('99999')
        await expect(apoPage.filterTransactionQtyLocators().sincePastDays).toHaveValue('999');
    });

    test('Verify for other transaction type except sales the set order quantity shouldnt have the option of "Sales Qty"', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.selectTransactionTypeOptions(false, true, true);
        await apoPage.cancelTransactionType(true, false, false);
        await apoPage.doubleClickNext();
        await expect(apoPage.filterSetOrderQtyLocators().setOrderQtyBy).not.toHaveValue(SetOrderQtyBy.SALES_QTY);
        await expect(apoPage.filterSetOrderQtyLocators().setOrderQtyBy).toHaveValue(SetOrderQtyBy.MANUAL);
    });

    test('Verify user is getting the filtered product response for default filter setting', async () => {
        await apoPage.applyDefaultFilter();
    });

    test('Verify user is getting exact medicine count reflected in footer from filter response', async () => {
        const filteredProducts = await apoPage.applyDefaultFilter();
        let medicineCount = filteredProducts.length;
        await expect(page.getByText('#Medicines :')).toHaveText(`#Medicines : ${medicineCount}`)
        //needs data test id
    });


    test('Verify when user clicks reset button it should redirect the user to Transaction/stock qty model', async () => {
        await apoPage.openSetOrderQtyModal();
        await apoPage.getfilterModalLocators().resetButton.click();
        await apoPage.verifyTransactionCriteriaModalVisibility();
    });

    test('Verify when user clicks reset button it should keep since past days as 7 by default', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.filterTransactionQtyLocators().sincePastDays.click();
        await apoPage.filterTransactionQtyLocators().sincePastDays.fill('180');
        await apoPage.doubleClickNext();
        await apoPage.getfilterModalLocators().resetButton.click();
        await expect(apoPage.filterTransactionQtyLocators().sincePastDays).toHaveValue('7');
    });

    test('Verify when user clicks reset button it should keep transaction type as sales', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.selectTransactionTypeOptions(false, true, true);
        await apoPage.doubleClickNext();
        await apoPage.getfilterModalLocators().resetButton.click();
        await expect(apoPage.filterTransactionQtyLocators().salesTag).toBeVisible();
        await expect(apoPage.filterTransactionQtyLocators().shortBookTag).not.toBeVisible();
        await expect(apoPage.filterTransactionQtyLocators().promiseOrderTag).not.toBeVisible();
    });

    test('Verify when user clicks reset button it should check best supplier and all the remaining field null', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.getfilterModalLocators().nextButton.click();
        await apoPage.filterProductCriteriaLocators().lastSupplierRadioButton.check();
        await expect(apoPage.filterProductCriteriaLocators().lastSupplierRadioButton).toBeChecked();
        await apoPage.getfilterModalLocators().resetButton.click();
        await apoPage.getfilterModalLocators().nextButton.click();
        await expect(apoPage.filterProductCriteriaLocators().lastSupplierRadioButton).not.toBeChecked();
        await expect(apoPage.filterProductCriteriaLocators().bestSupplierRadioButton).toBeChecked();
    });

    test('Verify when user clicks reset button it should make all the remaining field null in product criteria', async () => {
        const distributorName = distributorDetailsResponse.distributorName;
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.getfilterModalLocators().nextButton.click();
        await apoPage.setupProductCriteriaAndReset(distributorName, Category.AYURVEDIC);
    });

    test('Verify when user clicks reset button it should keep set order qty as sales qty', async () => {
        await apoPage.openSetOrderQtyModal();
        await apoPage.filterSetOrderQtyLocators().setOrderQtyBy.click();
        await apoPage.filterSetOrderQtyLocators().manualOption.click();
        await apoPage.getfilterModalLocators().resetButton.click();
        await apoPage.doubleClickNext();
        await expect(apoPage.filterSetOrderQtyLocators().setOrderQtyBy).toHaveValue(SetOrderQtyBy.SALES_QTY);
    });

    test('Verify when user click reset button it should keep order coverage days as 7 by default', async () => {
        await apoPage.openSetOrderQtyModal();
        await apoPage.filterSetOrderQtyLocators().orderCoverageDays.click();
        await apoPage.filterSetOrderQtyLocators().orderCoverageDays.fill('180');
        await apoPage.filterSetOrderQtyLocators().orderCoverageDays.press('Enter');
        await apoPage.getfilterModalLocators().resetButton.click();
        await apoPage.doubleClickNext();
        await expect(apoPage.filterSetOrderQtyLocators().orderCoverageDays).toHaveValue('7');
    });

    test('Verify when user click reset button it should keep ignore zero order qty checked', async () => {
        await apoPage.openSetOrderQtyModal();
        await apoPage.filterSetOrderQtyLocators().ignoredZeroOrderQty.uncheck();
        await apoPage.getfilterModalLocators().resetButton.click();
        await apoPage.doubleClickNext();
        await expect(apoPage.filterSetOrderQtyLocators().ignoredZeroOrderQty).toBeChecked();
    });

    test('Verify when user click next button first time Product criteria modal should appear', async () => {
        await apoPage.openProductCriteriaModal();
        await apoPage.verifyProductCriteriaModalVisibility();
    });


    test('Verify when user click previous button first time transaction/stock criteria modal should appear', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.getfilterModalLocators().nextButton.click();
        await apoPage.getfilterModalLocators().previousButton.click();
        await apoPage.verifyTransactionCriteriaModalVisibility();
    });

    test('Verify when user click next button second instance Set Order Qty model should appear', async () => {
        await apoPage.openSetOrderQtyModal();
        await apoPage.verifySetOrderQtyModalVisibility();
    });

    test('Verify when user click previous button second instance Product criteria modal should appear', async () => {
        await apoPage.openSetOrderQtyModal();
        await apoPage.getfilterModalLocators().previousButton.click();
        await apoPage.verifyProductCriteriaModalVisibility();
    });


    test('Verify when user click on add button the search field should get focused to add product', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.footerLocators().addButton.click();
        await expect(apoPage.searchAndAddProductLocators().searchProduct).toBeFocused();
    });

    test('Verify when user keyboard press Shift with + (plus) the search field should get focused to add product', async () => {
        await apoPage.applyDefaultFilter();
        await page.locator('body').press('Shift+Equal');
        await expect(apoPage.searchAndAddProductLocators().searchProduct).toBeFocused();
    });

    test('Verify user is able to add medicine by typing 3 letters(char) in search field and medicine details list should appear', async () => {
        await apoPage.applyDefaultFilter();
        const medicineName = await apoPage.appliedFilterProductsLocators().filteredMedicine(2).textContent();
        await apoPage.searchAndAddProductLocators().searchProduct.click();
        await apoPage.searchAndAddProductLocators().searchProduct.fill(medicineName!);
        await expect(apoPage.searchAndAddProductLocators().medicineListModal).toBeVisible();
        await apoPage.searchAndAddProductLocators().medicineListModal.getByText(`${medicineName}`).waitFor({ state: 'visible' });
        await apoPage.searchAndAddProductLocators().medicineListModal.getByText(`${medicineName}`).press('Enter');
        await expect(apoPage.appliedFilterProductsLocators().filteredMedicine(1)).toHaveText(medicineName!);
    });

    test('Verify the added medicine should be on top of all the medicine list if filter is applied previously', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.searchAndAddProductLocators().searchProduct.click();
        await apoPage.searchAndAddProductLocators().searchProduct.fill('###');
        await apoPage.searchAndAddProductLocators().medicineListModal.waitFor({ state: 'visible' });
        await expect(apoPage.searchAndAddProductLocators().medicineListModal).toBeVisible();
    });


    test('Verify user should be able to delete medicine by keyboard pressing ctrl + delete', async () => {
        await apoPage.applyDefaultFilter();
        const medicineName = await apoPage.appliedFilterProductsLocators().filteredMedicine(1).textContent();
        await apoPage.appliedFilterProductsLocators().filteredMedicine(1).click()
        await expect(apoPage.appliedFilterProductsLocators().highlightedMedicine).toHaveText(medicineName!);
        await apoPage.appliedFilterProductsLocators().highlightedMedicine.press('Control+Delete');
        await apoPage.appliedFilterProductsLocators().filteredMedicine(1).click();
        await expect(apoPage.appliedFilterProductsLocators().highlightedMedicine).not.toHaveText(medicineName!);

    });

    test('Verify user should be able to delete product by clicking on the delete button', async () => {
        await apoPage.applyDefaultFilter();
        const medicineName = await apoPage.appliedFilterProductsLocators().filteredMedicine(1).textContent();
        await apoPage.appliedFilterProductsLocators().filteredMedicine(1).click()
        await expect(apoPage.appliedFilterProductsLocators().highlightedMedicine).toHaveText(medicineName!);
        await apoPage.footerLocators().deleteButton.click();
        await apoPage.appliedFilterProductsLocators().filteredMedicine(1).click();
        await expect(apoPage.appliedFilterProductsLocators().highlightedMedicine).not.toHaveText(medicineName!);
    });

    test('Verify user is getting confirmation modal when user checks and delete selected medicines', async () => {
        await apoPage.applyDefaultFilter();
        for (let i = 1; i <= 2; i++) {
            await apoPage.appliedFilterProductsLocators().rowCheckbox(i).click();
        }
        await apoPage.footerLocators().deleteSelectedButton.click();
        await expect(apoPage.getModalLocators().confirmationLabel).toHaveText(RemoveSelectedMedicineConfirmLabel)
        await page.locator('body').press('Escape');
    });

    test('Verify user cancels confirmation modal the selected medicine should not get deleted', async () => {
        await apoPage.applyDefaultFilter();
        for (let i = 1; i <= 2; i++) {
            await apoPage.appliedFilterProductsLocators().rowCheckbox(i).click();
        }
        const medicineName = await apoPage.appliedFilterProductsLocators().highlightedMedicine.textContent();
        await apoPage.footerLocators().deleteSelectedButton.click();
        await expect(apoPage.getModalLocators().confirmationLabel).toHaveText(RemoveSelectedMedicineConfirmLabel)
        await apoPage.getModalLocators().cancelButton.click();
        await expect(apoPage.appliedFilterProductsLocators().highlightedMedicine).toHaveText(medicineName!);

    });

    test('Verify when user confirms the delete medicine all the selected/checked medicine should be deleted', async () => {
        await apoPage.applyDefaultFilter();
        const medicineName = await apoPage.appliedFilterProductsLocators().filteredMedicine(1).textContent();
        for (let i = 1; i <= 2; i++) {
            await apoPage.appliedFilterProductsLocators().rowCheckbox(i).click();
        }
        await apoPage.footerLocators().deleteSelectedButton.click();
        await expect(apoPage.getModalLocators().confirmationLabel).toHaveText(RemoveSelectedMedicineConfirmLabel);
        await apoPage.getModalLocators().confirmButton.click();
        await expect(apoPage.searchAndAddProductLocators().searchProduct).toBeFocused();
        await expect(apoPage.appliedFilterProductsLocators().filteredMedicine(1)).not.toHaveText(medicineName!);
    });

    test('Verify user is getting the warn toast as "Please select products." when user clicks delete without focusing on product', async () => {
        await apoPage.applyDefaultFilter();
        await expect(apoPage.searchAndAddProductLocators().searchProduct).toBeFocused();
        await apoPage.footerLocators().deleteButton.click();
        await expect(apoPage.getToastMessageLocators().warnToastMessage).toHaveText(warnMessageList().getPleaseSelectProductsMessage);
    });

    test('Verify user should be able to Export the medicine list by keyboard pressing Alt + E', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.exportAPO(true, false);
    });

    test('Verify user should be able to Export the medicine list by clicking on Export button', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.exportAPO(false, true);
    });

    test('Verify user is getting downloaded file as CSV when user clicks on Export button', async () => {
        await apoPage.applyDefaultFilter();
        const download = await apoPage.exportAPO(true);
        const fileName = download.suggestedFilename();
        expect(fileName).toEqual('Apo.csv');
    });

    test('Verify user should be able to filter with since past days based on sales within past 2 months', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.filterTransactionQtyLocators().sincePastDays.click();
        await apoPage.filterTransactionQtyLocators().sincePastDays.fill(fakerData.sincePastDays.toString());
        await apoPage.applyFilter(false, false, true);
        await expect(apoPage.appliedFilterProductsLocators().filteredMedicine(1)).toBeVisible();
    });

    test('Verify user is getting filtered medicine whose Stock quantity is less than current Quanatity for sales', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.appliedFilterProductsLocators().currentQty.click();
        await apoPage.appliedFilterProductsLocators().currentQty.fill(fakerData.currentStock.toString());
        await apoPage.applyFilter(false, false, true);
        await page.locator(commonLocator.LOADER).first().waitFor({ state: 'hidden' });
        if (await apoPage.appliedFilterProductsLocators().orderQtyField(1).isVisible()) {
        await apoPage.appliedFilterProductsLocators().lastOrderQty.click();
        const orderQty = await apoPage.appliedFilterProductsLocators().lastOrderQty.textContent();
        const currentStock = fakerData.currentStock.toString();
        await page.locator(commonLocator.LOADER).first().waitFor({ state: 'hidden' });
            expect(Number(orderQty)).toBeLessThan(Number(currentStock));
        }
    });

    test('Verify user is getting filtered medicine whose Stock quantity is less than current Quantity for all transaction type', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.appliedFilterProductsLocators().currentQty.click();
        await apoPage.appliedFilterProductsLocators().currentQty.fill(fakerData.currentStock.toString());
        await apoPage.selectTransactionTypeOptions(false, true, true);
        await apoPage.applyFilter(false, false, true);
        await page.locator(commonLocator.LOADER).first().waitFor({ state: 'hidden' });
        if (await apoPage.appliedFilterProductsLocators().orderQtyField(1).isVisible()) {
        await apoPage.appliedFilterProductsLocators().lastOrderQty.click();
        const orderQty = await apoPage.appliedFilterProductsLocators().lastOrderQty.textContent();
        const currentStock = fakerData.currentStock.toString();
         expect(Number(orderQty)).toBeLessThan(Number(currentStock));
        }
    });

    test('Verify since past days cannot accept 0 as value its becomes 1 by default', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.filterTransactionQtyLocators().sincePastDays.click();
        await apoPage.filterTransactionQtyLocators().sincePastDays.fill('0');
        await apoPage.filterTransactionQtyLocators().sincePastDays.press('Tab');
        await expect(apoPage.filterTransactionQtyLocators().sincePastDays).toHaveValue('1');
    });

    test('Verify user can select all the transaction type and apply filter', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.selectTransactionTypeOptions(false, true, true);
        await apoPage.applyFilter(false, false, true);
        await expect(apoPage.appliedFilterProductsLocators().filteredMedicine(1)).toBeVisible();
    });

    test('Verify user is getting shortbook medicine for minimum stock when filter is applied', async () => {
        await apoPage.applyDefaultFilter();
        const medicineName = await apoPage.appliedFilterProductsLocators().filteredMedicine(1).textContent();
        await apoPage.editMedicineWithMinimumStock(medicineName!);
        await apoPage.footerLocators().moreFilterButton.click();
        await apoPage.applyShortBookFilter(medicineName!);
        await scrollHorizontally(page, 150);
        await apoPage.appliedFilterProductsLocators().highlightedProductTag.waitFor({ state: 'visible' });
        await expect(apoPage.appliedFilterProductsLocators().highlightedProductTag).toContainText('SHORT BOOK');
    });

    test('Verify user is getting shortbook ctrl + O added medicine when filter is applied', async () => {
        await apoPage.getfilterModalLocators().closeFilterIcon.click();
        await page.locator('body').press('F1');
        await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
        await page.locator(commonLocator.LOADER).first().waitFor({ state: 'hidden' });
        await salesBillPage.getSearchAndAddMedicineLocator().qtyInput.waitFor({ state: 'visible' });
        await expect(salesBillPage.getSearchAndAddMedicineLocator().qtyInput).toHaveValue('1');
        await page.locator('body').press('Control+O');
        await expect(apoPage.getToastMessageLocators().successToastMessage).toHaveText(successMessageList().getProductAddedToShortBookMessage)
        await apoPage.getToastMessageLocators().successToastMessage.waitFor({ state: 'hidden' });
        await apoPage.closeTab(2);
        await apoPage.applyShortBookFilter(getMedicineResponse.medicineNameDetailed);
        await scrollHorizontally(page, 150);
        await expect(apoPage.appliedFilterProductsLocators().highlightedProductTag).toContainText('SHORT BOOK');
    });

    test('Verify user is getting exact short book Quantity added with ctrl+O when filter is applied', async () => {
        await apoPage.getfilterModalLocators().closeFilterIcon.click();
        await page.locator('body').press('F1');
        await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
        await page.locator(commonLocator.LOADER).first().waitFor({ state: 'hidden' });
        await salesBillPage.getSearchAndAddMedicineLocator().qtyField(1).click();
        await salesBillPage.getSearchAndAddMedicineLocator().qtyInput.fill('2');
        await salesBillPage.getSearchAndAddMedicineLocator().added_product.click();
        await salesBillPage.getSearchAndAddMedicineLocator().product_name.click();
        await salesBillPage.getSearchAndAddMedicineLocator().product_name.press('Control+O');
        await expect(apoPage.getToastMessageLocators().successToastMessage).toHaveText(successMessageList().getProductAddedToShortBookMessage)
        await apoPage.getToastMessageLocators().successToastMessage.waitFor({ state: 'hidden' });
        await apoPage.closeTab(2);
        await apoPage.applyShortBookFilter(getMedicineResponse.medicineNameDetailed);
        await scrollHorizontally(page, 150);
        await expect(apoPage.appliedFilterProductsLocators().highlightedProductTag).toHaveText('SHORT BOOK(2)');
    });


    test('Verify user is getting promise order medicine added from sales when filter is applied', async () => {
        await apoPage.getfilterModalLocators().closeFilterIcon.click();
        await page.locator('body').press('F1');
        await apoPage.createPromiseOrder(salesBillResponse.patient.patientName, getMedicineResponse.medicineNameDetailed);
        await apoPage.applyPromiseOrderFilter(getMedicineResponse.medicineNameDetailed);
        await scrollHorizontally(page, 150);
        await expect(apoPage.appliedFilterProductsLocators().highlightedProductTag).toContainText('PROMISE ORDER');
    });

    test('Verify user is getting promise order medicine quantity added from sales when promise order filter is applied', async () => {
        await apoPage.getfilterModalLocators().closeFilterIcon.click();
        await page.locator('body').press('F1');
        const qty = fakerData.loose
        await apoPage.createPromiseOrder(salesBillResponse.patient.patientName, getMedicineResponse.medicineNameDetailed, qty, true);
        await apoPage.applyPromiseOrderFilter(getMedicineResponse.medicineNameDetailed);
        await scrollHorizontally(page, 150);
        await expect(apoPage.appliedFilterProductsLocators().highlightedProductTag).toContainText(`PROMISE ORDER(${qty})`);
    });


    test('Verify user is getting filter response for 180 past days with 180 Order coverage days when filter is applied', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.filterTransactionQtyLocators().sincePastDays.click();
        await apoPage.filterTransactionQtyLocators().sincePastDays.fill('180');
        await apoPage.applyFilter(false, false, true);
        await expect(apoPage.appliedFilterProductsLocators().filteredMedicine(1)).toBeVisible();
    });

    test('Verify user is getting filter response for 60 past days with 30 Order coverage days when filter is applied', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.filterTransactionQtyLocators().sincePastDays.click();
        await apoPage.filterTransactionQtyLocators().sincePastDays.fill('60');
        await apoPage.doubleClickNext();
        await apoPage.filterSetOrderQtyLocators().orderCoverageDays.click();
        await apoPage.filterSetOrderQtyLocators().orderCoverageDays.fill('30');
        await apoPage.applyFilter(false, false, false);
        await expect(apoPage.appliedFilterProductsLocators().filteredMedicine(1)).toBeVisible();
    });

    test('Verify user is getting filter response for 30 past days with 30 Order coverage days when filter is applied', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.filterTransactionQtyLocators().sincePastDays.click();
        await apoPage.filterTransactionQtyLocators().sincePastDays.fill('30');
        await apoPage.applyFilter(false, false, true);
        await expect(apoPage.appliedFilterProductsLocators().filteredMedicine(1)).toBeVisible();
    });

    test('Verify user is getting filter response for 5 past days with 30 Order coverage days when filter is applied', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.filterTransactionQtyLocators().sincePastDays.click();
        await apoPage.filterTransactionQtyLocators().sincePastDays.fill('5');
        await apoPage.doubleClickNext();
        await apoPage.filterSetOrderQtyLocators().orderCoverageDays.click();
        await apoPage.filterSetOrderQtyLocators().orderCoverageDays.fill('30');
        await apoPage.applyFilter(false, false, false);
        await expect(apoPage.appliedFilterProductsLocators().filteredMedicine(1)).toBeVisible();
    });

    test('Verify user is getting filter response for 5 past days with 60 Order coverage days when filter is applied', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.filterTransactionQtyLocators().sincePastDays.click();
        await apoPage.filterTransactionQtyLocators().sincePastDays.fill('5');
        await apoPage.doubleClickNext();
        await apoPage.filterSetOrderQtyLocators().orderCoverageDays.click();
        await apoPage.filterSetOrderQtyLocators().orderCoverageDays.fill('60');
        await apoPage.applyFilter(false, false, false);
        await expect(apoPage.appliedFilterProductsLocators().filteredMedicine(1)).toBeVisible();
    });

    test('Verify user is getting filter response for 180 past days with 180 Order coverage days when Skip Ordered Products is checked', async () => {
        const { medicineName } = await apoPage.applyFilterforSkipOrderedProducts('180', '180');
        await apoPage.applySincePastAndOrderCoverageDaysFilter('180', '180', false, true);
        await expect(apoPage.appliedFilterProductsLocators().filteredMedicine(1)).not.toHaveText(medicineName!);
    });

    test('Verify user is getting filter response for 60 past days with 30 Order coverage days when Skip Ordered Products is checked', async () => {
        const { medicineName } = await apoPage.applyFilterforSkipOrderedProducts('60', '30');
        await apoPage.applySincePastAndOrderCoverageDaysFilter('60', '30', false, true);
        await expect(apoPage.appliedFilterProductsLocators().filteredMedicine(1)).not.toHaveText(medicineName!);
    });

    test('Verify user is getting filter response for 30 past days with 30 Order coverage days when Skip Ordered Products is checked', async () => {
        const { medicineName } = await apoPage.applyFilterforSkipOrderedProducts('30', '30');
        await apoPage.applySincePastAndOrderCoverageDaysFilter('30', '30', false, true);
        await expect(apoPage.appliedFilterProductsLocators().filteredMedicine(1)).not.toHaveText(medicineName!);
    });

    test('Verify user is getting filter response for 5 past days with 30 Order coverage days when Skip Ordered Products is checked', async () => {
        const { medicineName } = await apoPage.applyFilterforSkipOrderedProducts('5', '30');
        await apoPage.applySincePastAndOrderCoverageDaysFilter('5', '30', false, true);
        await expect(apoPage.appliedFilterProductsLocators().filteredMedicine(1)).not.toHaveText(medicineName!);
    });

    test('Verify user is getting filter response for 5 past days with 60 Order coverage days when Skip Ordered Products is checked', async () => {
        const { medicineName } = await apoPage.applyFilterforSkipOrderedProducts('5', '60');
        await apoPage.applySincePastAndOrderCoverageDaysFilter('5', '60', false, true);
        await expect(apoPage.appliedFilterProductsLocators().filteredMedicine(1)).not.toHaveText(medicineName!);
    });

    test('Verify when user clicks backspace the transaction type selected should be removed', async () => {
        await apoPage.getfilterModalLocators().enterManuallyButton.click();
        await apoPage.selectTransactionTypeOptions(false, true, true);
        await apoPage.filterTransactionQtyLocators().transactionTypeInput.click();
        await apoPage.filterTransactionQtyLocators().transactionTypeInput.press('Backspace');
        await expect(apoPage.filterTransactionQtyLocators().promiseOrderTag).not.toBeVisible();
        await apoPage.filterTransactionQtyLocators().transactionTypeInput.press('Backspace');
        await expect(apoPage.filterTransactionQtyLocators().shortBookTag).not.toBeVisible();
        await apoPage.filterTransactionQtyLocators().transactionTypeInput.press('Backspace');
        await expect(apoPage.filterTransactionQtyLocators().salesTag).not.toBeVisible();
        await apoPage.getfilterModalLocators().closeFilterIcon.click();
        await apoPage.getfilterModalLocators().filterModal.waitFor({ state: 'hidden' });
    });

    test('Verify order Coverage days cannot accept 0 as value its becomes 1 by default', async () => {
        await apoPage.openSetOrderQtyModal();
        await apoPage.filterSetOrderQtyLocators().orderCoverageDays.click();
        await apoPage.filterSetOrderQtyLocators().orderCoverageDays.fill('0');
        await apoPage.filterSetOrderQtyLocators().orderCoverageDays.press('Tab');
        await expect(apoPage.filterSetOrderQtyLocators().orderCoverageDays).toHaveValue('1');
    });


    test('Verify user is getting filter response for 180 past days with 180 Order coverage days when Deduct Ordered Qty is checked', async () => {
        const { randomIndex, orderQty } = await apoPage.applyFilterforDeductOrderedQty('180', '180', true, true);
        await apoPage.applySincePastAndOrderCoverageDaysFilter('180', '180', true);
        await expect(apoPage.appliedFilterProductsLocators().orderQtyField(randomIndex)).toHaveText((Number(orderQty!) - 1).toString());
    });

    test('Verify user is getting filter response for 60 past days with 30 Order coverage days when Deduct Ordered Qty is checked', async () => {
        const { randomIndex, orderQty } = await apoPage.applyFilterforDeductOrderedQty('60', '30', true, true);
        await apoPage.applySincePastAndOrderCoverageDaysFilter('60', '30', true);
        await expect(apoPage.appliedFilterProductsLocators().orderQtyField(randomIndex)).toHaveText((Number(orderQty!) - 1).toString());

    });

    test('Verify user is getting filter response for 30 past days with 30 Order coverage days when Deduct Ordered Qty is checked', async () => {
        const { randomIndex, orderQty } = await apoPage.applyFilterforDeductOrderedQty('30', '30', true, true);
        await apoPage.applySincePastAndOrderCoverageDaysFilter('30', '30', true);
        await expect(apoPage.appliedFilterProductsLocators().orderQtyField(randomIndex)).toHaveText((Number(orderQty!) - 1).toString());

    });

    test('Verify user is getting filter response for 5 past days with 30 Order coverage days when Deduct Ordered Qty is checked', async () => {
        const { randomIndex, orderQty } = await apoPage.applyFilterforDeductOrderedQty('5', '30', true, true);
        await apoPage.applySincePastAndOrderCoverageDaysFilter('5', '30', true);
        await expect(apoPage.appliedFilterProductsLocators().orderQtyField(randomIndex)).toHaveText((Number(orderQty!) - 1).toString());
    });

    test('Verify user is getting filter response for 5 past days with 60 Order coverage days when Deduct Ordered Qty is checked', async () => {
        const { randomIndex, orderQty } = await apoPage.applyFilterforDeductOrderedQty('5', '60', true, true);
        await apoPage.applySincePastAndOrderCoverageDaysFilter('5', '60', true);
        await expect(apoPage.appliedFilterProductsLocators().orderQtyField(randomIndex)).toHaveText((Number(orderQty!) - 1).toString());
    });

    test('Verify user is getting filter response when both the checkbox is checked in Transaction/Stock Filters', async () => {
        const { medicineName } = await apoPage.applyFilterforSkipOrderedProducts('180', '180');
        await apoPage.applySincePastAndOrderCoverageDaysFilter('180', '180', true, true);
        await expect(apoPage.appliedFilterProductsLocators().filteredMedicine(1)).not.toHaveText(medicineName!);
    });

    test('Verify the sales qty should be equal to order qty when since past days is equal to order coverage days', async () => {
        await apoPage.applySincePastAndOrderCoverageDaysFilter('10', '10', false, false);
        await scrollHorizontally(page, 200);
        if (!(await apoPage.appliedFilterProductsLocators().salesQtyField(1).isVisible())) {
            await apoPage.footerLocators().columnsButton.click();
            await apoPage.appliedFilterProductsLocators().salesQuantityCheckbox.check();
            await apoPage.footerLocators().columnsButton.click();
        }
        const salesQty = await apoPage.appliedFilterProductsLocators().salesQtyField(1).textContent();
        await expect(apoPage.appliedFilterProductsLocators().orderQtyField(1)).toHaveText(salesQty!);
    });

    test('Verify user is able to view the options in Category combobox of Product criteria filter', async () => {
        await apoPage.openProductCriteriaModal();
        await apoPage.verifyCategoryComboboxOptions();
    });

    test('Verify user is able to view the options in Category combobox of Product criteria filter and apply it', async () => {
        await apoPage.openProductCriteriaModal();
        await apoPage.verifyCategoryComboboxOptions(true);
    });

    test('Verify user is able to select the purchase Distributor and apply filter', async () => {
        await apoPage.openProductCriteriaModal();
        const distributorName = distributorDetailsResponse.distributorName;
        await apoPage.setandApplyDistributor(distributorName, true, false);
        await apoPage.applyFilter(false, true, false);
        await expect(apoPage.appliedFilterProductsLocators().filteredMedicine(1)).toBeVisible();
    });

    test('Verify user is able to select and apply the purchase filter in apply distributor field', async () => {
        await apoPage.openProductCriteriaModal();
        const distributorName = distributorDetailsResponse.distributorName;
        await apoPage.setandApplyDistributor(distributorName, false, true);
        await apoPage.applyFilter(false, true, false);
        await expect(apoPage.appliedFilterProductsLocators().filteredMedicine(1)).toBeVisible();
    });

    test('Verify user is able to apply the same distributor to all the product by set and apply distributor field', async () => {
        await apoPage.openProductCriteriaModal();
        const distributorName = distributorDetailsResponse.distributorName;
        await apoPage.setandApplyDistributor(distributorName, true, true);
        await apoPage.applyFilter(false, true, false);
        await expect(apoPage.appliedFilterProductsLocators().distributorName(1)).toHaveText(distributorName);
    });

    test('Verify user is able to apply filter based on Manufacturer in product criteria filter', async () => {
        await apoPage.applyDefaultFilter();
        const manufacturerName = await apoPage.appliedFilterProductsLocators().manufacturerName(1).textContent();
        await apoPage.footerLocators().moreFilterButton.click();
        await apoPage.applyManufacturerFilter(manufacturerName!);
        await expect(apoPage.appliedFilterProductsLocators().manufacturerName(1)).toHaveText(manufacturerName!);
    });

    test('Verify user is able to apply any one category and filter it', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.footerLocators().columnsButton.click();
        await apoPage.appliedFilterProductsLocators().categoryCheckbox.check();
        await apoPage.footerLocators().columnsButton.click();
        await scrollHorizontally(page, 2000);
        const categoryName = await apoPage.appliedFilterProductsLocators().categoryName(1).textContent();
        await apoPage.footerLocators().moreFilterButton.click();
        await apoPage.applyCategoryFilter(categoryName!);
        await expect(apoPage.appliedFilterProductsLocators().categoryName(1)).toHaveText(categoryName!);
    });

    test('Verify user is getting Order Quantity exactly what is set manually using filter for all medicine', async () => {
        await apoPage.openSetOrderQtyModal();
        await apoPage.filterSetOrderQtyLocators().setOrderQtyBy.click();
        await apoPage.filterSetOrderQtyLocators().manualOption.click();
        await apoPage.filterSetOrderQtyLocators().setOrderQtyTo.click();
        await apoPage.filterSetOrderQtyLocators().setOrderQtyTo.fill(fakerData.quantity.toString());
        await apoPage.applyFilter(false, false, false);
        await expect(apoPage.appliedFilterProductsLocators().lastOrderQty).toContainText(fakerData.quantity.toString());
    });

    test('Verify user is getting Order Quantity exactly what is set manually when Ignore Zero Order Qty Products is unchecked', async () => {
        await apoPage.openSetOrderQtyModal();
        await apoPage.filterSetOrderQtyLocators().setOrderQtyBy.click();
        await apoPage.filterSetOrderQtyLocators().manualOption.click();
        await apoPage.filterSetOrderQtyLocators().setOrderQtyTo.click();
        await apoPage.filterSetOrderQtyLocators().setOrderQtyTo.fill(fakerData.quantity.toString());
        await apoPage.filterSetOrderQtyLocators().ignoredZeroOrderQty.uncheck();
        await apoPage.applyFilter(false, false, false);
        await expect(apoPage.appliedFilterProductsLocators().orderQtyField(1)).toHaveText(fakerData.quantity.toString());
        await expect(apoPage.appliedFilterProductsLocators().lastOrderQty).toContainText(fakerData.quantity.toString());
    });

    test('Verify when user clicks backspace the selected option in category should be removed', async () => {
        await apoPage.openProductCriteriaModal();
        const categoryOptions = apoPage.filterProductCriteriaLocators().categoryOptions;
        await apoPage.filterProductCriteriaLocators().categoryCombobox.click();
        const optionText = await categoryOptions.nth(0).innerText();
        await categoryOptions.nth(0).click();
        await expect(page.getByRole('button', { name: optionText })).toBeVisible();
        await apoPage.filterProductCriteriaLocators().categoryCombobox.press('Backspace');
        await expect(page.getByRole('button', { name: optionText })).not.toBeVisible();
        await apoPage.getfilterModalLocators().closeFilterIcon.click();
        await apoPage.getfilterModalLocators().filterModal.waitFor({ state: 'hidden' });
    });

    test('Verify user is getting Exact max-curr Filter response in set order Quantity filter with Ignore Zero Order Qty Products checked', async () => {
        await apoPage.openSetOrderQtyModal();
        await apoPage.filterSetOrderQtyLocators().setOrderQtyBy.click();
        await apoPage.filterSetOrderQtyLocators().maxCurrOption.click();
        await apoPage.filterSetOrderQtyLocators().ignoredZeroOrderQty.check();
        await apoPage.applyFilter(false, false, false);
        if (await apoPage.appliedFilterProductsLocators().filteredMedicine(1).isVisible()) {
            const maxStock = await apoPage.appliedFilterProductsLocators().maxStock(1).textContent();
            const currQty = await apoPage.appliedFilterProductsLocators().currQty(1).textContent();
            const expectedOrderQty = (Number(maxStock) - Number(currQty)).toString();
            await expect(apoPage.appliedFilterProductsLocators().orderQtyField(1)).toHaveText(expectedOrderQty);
        }
    });

    test('Verify user is getting Exact min-max filter response in set order Quantity filter with Ignore Zero Order Qty Products checked', async () => {
        await apoPage.openSetOrderQtyModal();
        await apoPage.filterSetOrderQtyLocators().setOrderQtyBy.click();
        await apoPage.filterSetOrderQtyLocators().minCurrOption.click();
        await apoPage.filterSetOrderQtyLocators().ignoredZeroOrderQty.check();
        await apoPage.applyFilter(false, false, false);
        if (await apoPage.appliedFilterProductsLocators().filteredMedicine(1).isVisible()) {
            const minStock = await apoPage.appliedFilterProductsLocators().minStock(1).textContent();
            const currQty = await apoPage.appliedFilterProductsLocators().currQty(1).textContent();
            const expectedOrderQty = (Number(minStock) - Number(currQty)).toString();
            await expect(apoPage.appliedFilterProductsLocators().orderQtyField(1)).toHaveText(expectedOrderQty);
        }
    });

    test('Verify user is getting Exact max-curr Filter response in set order Quantity filter with Ignore Zero Order Qty Products unchecked', async () => {
        await apoPage.openSetOrderQtyModal();
        await apoPage.filterSetOrderQtyLocators().setOrderQtyBy.click();
        await apoPage.filterSetOrderQtyLocators().maxCurrOption.click();
        await apoPage.filterSetOrderQtyLocators().ignoredZeroOrderQty.uncheck();
        await apoPage.applyFilter(false, false, false);
        if (await apoPage.appliedFilterProductsLocators().filteredMedicine(1).isVisible()) {
            const maxStock = await apoPage.appliedFilterProductsLocators().maxStock(1).textContent();
            const currQty = await apoPage.appliedFilterProductsLocators().currQty(1).textContent();
            const expectedOrderQty = (Number(maxStock) - Number(currQty)).toString();
            await expect(apoPage.appliedFilterProductsLocators().orderQtyField(1)).toHaveText(expectedOrderQty);
        }
    });

    test('Verify user is getting Exact min-max filter response in set order Quantity filter with Ignore Zero Order Qty Products unchecked', async () => {
        await apoPage.openSetOrderQtyModal();
        await apoPage.filterSetOrderQtyLocators().setOrderQtyBy.click();
        await apoPage.filterSetOrderQtyLocators().minCurrOption.click();
        await apoPage.filterSetOrderQtyLocators().ignoredZeroOrderQty.uncheck();
        await apoPage.applyFilter(false, false, false);
        if (await apoPage.appliedFilterProductsLocators().filteredMedicine(1).isVisible()) {
            const minStock = await apoPage.appliedFilterProductsLocators().minStock(1).textContent();
            const currQty = await apoPage.appliedFilterProductsLocators().currQty(1).textContent();
            const expectedOrderQty = (Number(minStock) - Number(currQty)).toString();
            await expect(apoPage.appliedFilterProductsLocators().orderQtyField(1)).toHaveText(expectedOrderQty);
        }
    });

    test('Verify user is getting filter response when ignore zero ordered qty is unchecked', async () => {
        await apoPage.openSetOrderQtyModal();
        await apoPage.filterSetOrderQtyLocators().ignoredZeroOrderQty.uncheck();
        const filteredProducts = await apoPage.applyFilter(false, false, false);
        let medicineCount = filteredProducts.length;
        await expect(page.getByText('#Medicines :')).toHaveText(`#Medicines : ${medicineCount}`);
        await expect(apoPage.appliedFilterProductsLocators().filteredMedicine(1)).toBeVisible();
    });

    test('Verify user should be able to place order by keyboard pressing Ctrl + S for checked medicine', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.appliedFilterProductsLocators().rowCheckbox(1).click();
        await page.locator('body').press('Control+S');
        await expect(apoPage.orderSummaryLocators().orderSummaryModal).toBeVisible();
        await expect(apoPage.orderSummaryLocators().orderSummaryModal).toContainText(OrderSummaryText.ORDER_SUMMARY);
    });

    test('Verify user should be able to place order by clicking the place order button for checked medicine', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.appliedFilterProductsLocators().rowCheckbox(1).click();
        await apoPage.footerLocators().placeOrderButton.click();
        await expect(apoPage.orderSummaryLocators().orderSummaryModal).toBeVisible();
        await expect(apoPage.orderSummaryLocators().orderSummaryModal).toContainText(OrderSummaryText.ORDER_SUMMARY);
    });

    test('Verify user is getting Please select at least one product to save the order if user place order without checking the product checkbox', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.footerLocators().placeOrderButton.click();
        await expect(apoPage.orderSummaryLocators().orderSummaryModal).not.toBeVisible();
        await expect(apoPage.getToastMessageLocators().warnToastMessage).toHaveText(warnMessageList().getSelectAtLeastOneProductMessage);
    });

    test('Verify user should be able to modify remarks of Selected Product and it should be reflected in order summary modal to place order', async () => {
        await apoPage.applyDefaultFilter();
        await scrollHorizontally(page, 2000);
        await apoPage.appliedFilterProductsLocators().remarksField(1).click();
        await apoPage.appliedFilterProductsLocators().remarksInput(1).fill(fakerData.remark);
        await scrollHorizontally(page, -2000);
        await apoPage.appliedFilterProductsLocators().rowCheckbox(1).click();
        await apoPage.footerLocators().placeOrderButton.click();
        await expect(apoPage.orderSummaryLocators().orderSummaryModal).toBeVisible();
        await expect(apoPage.orderSummaryLocators().productRemark(1)).toHaveText(fakerData.remark);
        await apoPage.orderSummaryLocators().placeOrderButton.click();
        await expect(apoPage.getToastMessageLocators().successToastMessage).toBeVisible();
    });

    test('Verify user should be able to edit Remark Field in order summary modal and place Order ', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.appliedFilterProductsLocators().rowCheckbox(1).click();
        await apoPage.footerLocators().placeOrderButton.click();
        await expect(apoPage.orderSummaryLocators().orderSummaryModal).toBeVisible();
        await apoPage.orderSummaryLocators().remark.fill(fakerData.remark);
        await apoPage.orderSummaryLocators().placeOrderButton.click();
        await expect(apoPage.getToastMessageLocators().successToastMessage).toBeVisible();
    });


    test('Verify user should be able to edit Email Field in order summary modal and place Order ', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.appliedFilterProductsLocators().rowCheckbox(1).click();
        await apoPage.footerLocators().placeOrderButton.click();
        await expect(apoPage.orderSummaryLocators().orderSummaryModal).toBeVisible();
        await apoPage.orderSummaryLocators().email.fill(fakerData.emailValid);
        await apoPage.orderSummaryLocators().placeOrderButton.click();
        await expect(apoPage.getToastMessageLocators().successToastMessage).toBeVisible();
    });


    test('Verify user can modify order Quantity and it should be editable', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.appliedFilterProductsLocators().orderQtyField(1).click();
        await expect(apoPage.appliedFilterProductsLocators().orderQtyInput).toBeEditable();
        await apoPage.appliedFilterProductsLocators().orderQtyInput.fill(fakerData.quantity.toString());
        await expect(apoPage.appliedFilterProductsLocators().orderQtyInput).toHaveValue(fakerData.quantity.toString());
    });

    test('Verify user is getting multiple medicines in Order Summary if multiple medicines selected to place order', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.selectMultipleMedicines(5);
        await apoPage.footerLocators().placeOrderButton.click();
        await page.locator(commonLocator.LOADER).first().waitFor({ state: 'hidden' });
        await expect(apoPage.orderSummaryLocators().orderSummaryModal).toBeVisible();
        await expect(apoPage.orderSummaryLocators().orderSummaryModal).toContainText(OrderSummaryText.ORDER_SUMMARY);
    });

    test('Verify user is getting the exact same medicine selected as medicine name in Order Summary', async () => {
        await apoPage.applyDefaultFilter();
        const medicineName = await apoPage.appliedFilterProductsLocators().filteredMedicine(1).textContent();
        await apoPage.appliedFilterProductsLocators().rowCheckbox(1).click();
        await apoPage.footerLocators().placeOrderButton.click();
        await expect(apoPage.orderSummaryLocators().selectedMedicine(1)).toContainText(medicineName!);
    });

    test('Verify user is getting the exact order quantity in Order Summary for the selected medicine to place order', async () => {
        await apoPage.applyDefaultFilter();
        const orderQty = await apoPage.appliedFilterProductsLocators().orderQtyField(1).textContent();
        await apoPage.appliedFilterProductsLocators().rowCheckbox(1).click();
        await apoPage.footerLocators().placeOrderButton.click();
        await expect(apoPage.orderSummaryLocators().orderQty(1)).toContainText(orderQty!);
    });

    test('Verify user is getting the exact modified order quantity in Order Summary for the selected medicine', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.appliedFilterProductsLocators().orderQtyField(1).click();
        await apoPage.appliedFilterProductsLocators().orderQtyInput.fill(fakerData.quantity.toString());
        await apoPage.appliedFilterProductsLocators().orderQtyInput.press('Enter');
        await apoPage.footerLocators().placeOrderButton.click();
        await expect(apoPage.orderSummaryLocators().orderQty(1)).toContainText(fakerData.quantity.toString());
    });

    test('Verify user is getting the exact distributor details in Order Summary by default set for selected medicine', async () => {
        await apoPage.applyDefaultFilter();
        const distributorName = await apoPage.appliedFilterProductsLocators().distributorName(1).textContent();
        await apoPage.appliedFilterProductsLocators().rowCheckbox(1).click();
        await apoPage.footerLocators().placeOrderButton.click();
        await expect(apoPage.orderSummaryLocators().distributorName(1)).toContainText(distributorName!);
    });

    test('Verify user is getting the modified Distributor details in Order Summary set for selected medicine', async () => {
        let distributorName = await apoPage.applyFilterAndOpenDistributor();
        await apoPage.distributorLocators().distributorName(2).click();
        await apoPage.distributorLocators().distributorName(2).press('Enter');
        await expect(apoPage.distributorLocators().distributorModal).not.toBeVisible();
        await page.locator(commonLocator.LOADER).first().waitFor({ state: 'hidden' });
        distributorName = await apoPage.appliedFilterProductsLocators().distributorName(1).textContent();
        await apoPage.appliedFilterProductsLocators().rowCheckbox(1).click();
        await apoPage.footerLocators().placeOrderButton.click();
        await page.locator(commonLocator.LOADER).first().waitFor({ state: 'hidden' });
        await expect(apoPage.orderSummaryLocators().distributorName(1)).toContainText(distributorName!);
    });


    test('Verify user is getting PO successfully placed to Test distributor when placed order of selected product', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.appliedFilterProductsLocators().rowCheckbox(1).click();
        await apoPage.footerLocators().placeOrderButton.click();
        await expect(apoPage.orderSummaryLocators().orderSummaryModal).toBeVisible();
        const distributorName = await apoPage.orderSummaryLocators().distributorName(1).textContent();
        await apoPage.orderSummaryLocators().placeOrderButton.click();
        await expect(apoPage.getToastMessageLocators().successToastMessage).toContainText(successMessageList().getPOSuccessfullyPlacedMessage(distributorName!));
    });

    test('Verify user can place order by pressing Ctrl + S on Order Summary modal to place an order', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.appliedFilterProductsLocators().rowCheckbox(1).click();
        await apoPage.footerLocators().placeOrderButton.click();
        await expect(apoPage.orderSummaryLocators().orderSummaryModal).toBeVisible();
        await page.locator(commonLocator.LOADER).first().waitFor({ state: 'hidden' });
        await expect(apoPage.orderSummaryLocators().distributorName(1)).toBeVisible();
        const distributorName = await apoPage.orderSummaryLocators().distributorName(1).textContent();
        await apoPage.orderSummaryLocators().orderSummaryModal.press('Control+s');
        await page.locator(commonLocator.LOADER).first().waitFor({ state: 'hidden' });
        await expect(apoPage.getToastMessageLocators().successToastMessage).toContainText(successMessageList().getPOSuccessfullyPlacedMessage(distributorName!));
    });

    test('Verify user can place order by clicking Place Order button on Order Summary modal to place an order', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.appliedFilterProductsLocators().rowCheckbox(1).click();
        await apoPage.footerLocators().placeOrderButton.click();
        await expect(apoPage.orderSummaryLocators().orderSummaryModal).toBeVisible();
        const distributorName = await apoPage.orderSummaryLocators().distributorName(1).textContent();
        await apoPage.orderSummaryLocators().placeOrderButton.click();
        await expect(apoPage.getToastMessageLocators().successToastMessage).toContainText(successMessageList().getPOSuccessfullyPlacedMessage(distributorName!));
    });

    test('Verify when user places an order for a specific medicine the medicine should be removed from the list of filtered medicine', async () => {
        await apoPage.applyDefaultFilter();
        const medicineName = await apoPage.appliedFilterProductsLocators().filteredMedicine(1).textContent();
        await apoPage.appliedFilterProductsLocators().rowCheckbox(1).click();
        await apoPage.footerLocators().placeOrderButton.click();
        await apoPage.orderSummaryLocators().placeOrderButton.click();
        await expect(apoPage.appliedFilterProductsLocators().filteredMedicine(1)).not.toHaveText(medicineName!);
    });


    test('Verify when user applies default filter after placing an order the medicine should be highlighted purple', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.appliedFilterProductsLocators().rowCheckbox(1).click();
        await apoPage.footerLocators().placeOrderButton.click();
        await apoPage.orderSummaryLocators().placeOrderButton.click();
        await apoPage.getToastMessageLocators().successToastMessage.waitFor({ state: 'visible' });
        await apoPage.footerLocators().moreFilterButton.waitFor({ state: 'visible' });
        await apoPage.footerLocators().moreFilterButton.click();
        await apoPage.applyDefaultFilter();
        await expect(apoPage.appliedFilterProductsLocators().row(1)).toHaveCSS('background-color', 'rgb(196, 196, 255)');
    });

    test('Verify user is getting the distributor list modal when user clicks on distributor dropdown', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.appliedFilterProductsLocators().distributorName(1).click();
        await expect(apoPage.distributorLocators().distributorModal).toBeVisible();
        await expect(apoPage.distributorLocators().distributorName(0)).toBeVisible();
    });

    test('Verify user is able to view the default selected distributor for the added filtered medicine', async () => {
        await apoPage.applyFilterAndOpenDistributor();
        await apoPage.distributorLocators().distributorModal.press('Escape');
    });

    test('Verify user can select another distributor and it should be reflected instead of default distributor', async () => {
        const distributorName = await apoPage.applyFilterAndOpenDistributor();
        await apoPage.distributorLocators().distributorName(2).click();
        await apoPage.distributorLocators().distributorName(2).press('Enter');
        await apoPage.distributorLocators().distributorModal.waitFor({ state: 'hidden' });
        await expect(apoPage.distributorLocators().distributorName(1)).not.toHaveText(distributorName!);
    });

    test('Verify when user clicks "Apply to current record" the selected distributor should be reflected instead of default distributor', async () => {
        const distributorName = await apoPage.applyFilterAndOpenDistributor();
        await apoPage.distributorLocators().applyToCurrentRecord.click();
        await expect(apoPage.distributorLocators().distributorModal).not.toBeVisible();
        await expect(apoPage.distributorLocators().distributorName(1)).toHaveText(distributorName!);
    });

    test('Verify when user press "Enter" on the selected distributor should be reflected instead of default distributor', async () => {
        const distributorName = await apoPage.applyFilterAndOpenDistributor();
        await apoPage.distributorLocators().distributorName(1).press('ArrowDown');
        await apoPage.distributorLocators().distributorName(1).press('Enter');
        await expect(apoPage.distributorLocators().distributorModal).not.toBeVisible();
        await expect(apoPage.distributorLocators().distributorName(1)).not.toHaveText(distributorName!);
    });

    test('Verify user is getting confirmation pop up when user clicks on "Apply to All" button in distributor model', async () => {
        await apoPage.applyFilterAndOpenDistributor();
        await apoPage.distributorLocators().applyToAll.click();
        await apoPage.verifyConfirmationModalAndCancel();
    });

    test('Verify when user clicks "Apply to All" it should apply the same distributor to all the medicine', async () => {
        const distributorName = await apoPage.applyFilterAndOpenDistributor();
        await apoPage.distributorLocators().applyToAll.click();
        await apoPage.verifyConfirmationModalAndConfirm();
        await expect(apoPage.distributorLocators().lastDistributor).toHaveText(distributorName!);
    });

    test('Verify when user is getting confirmation pop up when user press "Ctrl + Enter" button on distributor model', async () => {
        await apoPage.applyFilterAndOpenDistributor();
        await apoPage.distributorLocators().distributorModal.press('Control+Enter');
        await apoPage.verifyConfirmationModalAndCancel();
    });

    test('Verify when user press "Ctrl + Enter" on Distributor model it should apply the same distributor to all the product', async () => {
        const distributorName = await apoPage.applyFilterAndOpenDistributor();
        await apoPage.distributorLocators().distributorModal.press('Control+Enter');
        await apoPage.verifyConfirmationModalAndConfirm();
        await expect(apoPage.distributorLocators().lastDistributor).toHaveText(distributorName!);
    });

    test('Verify when user cancel the confirmation model it should not apply the same distributor to all the product', async () => {
        await apoPage.applyFilterAndOpenDistributor();
        await apoPage.distributorLocators().distributorModal.press('Control+Enter');
        await apoPage.verifyConfirmationModalAndCancel();

    });

    test('Verify user is getting confirmation pop up when user clicks on "Remove from All" button in distributor model', async () => {
        await apoPage.applyFilterAndOpenDistributor();
        await apoPage.distributorLocators().removeFromAll.click();
        await expect(apoPage.getModalLocators().confirmationmodal).toBeVisible();
        await apoPage.verifyConfirmationModalAndCancel();
    });

    test('Verify when user clicks "Remove from All" it should remove the selected distributor from all the product', async () => {
        const distributorName = await apoPage.applyFilterAndOpenDistributor();
        await apoPage.distributorLocators().removeFromAll.click();
        await apoPage.verifyConfirmationModalAndConfirm();
        await expect(apoPage.appliedFilterProductsLocators().distributorName(1)).not.toHaveText(distributorName!);
        await expect(apoPage.appliedFilterProductsLocators().distributorName(1)).toHaveText('');

    });

    test('Verify when user is getting confirmation pop up when user press "Delete" button on distributor model', async () => {
        await apoPage.applyFilterAndOpenDistributor();
        await apoPage.distributorLocators().distributorModal.press('Delete');
        await expect(apoPage.getModalLocators().confirmationmodal).toBeVisible();
        await apoPage.verifyConfirmationModalAndCancel();
    });

    test('Verify when user press "Delete" on Distributor model it should remove the selected distributor from all the product', async () => {
        const distributorName = await apoPage.applyFilterAndOpenDistributor();
        await apoPage.distributorLocators().distributorModal.press('Delete');
        await apoPage.verifyConfirmationModalAndConfirm();
        await expect(apoPage.appliedFilterProductsLocators().distributorName(1)).not.toHaveText(distributorName!);
        await expect(apoPage.appliedFilterProductsLocators().distributorName(1)).toHaveText('');
    });

    test('Verify when user cancel the confirmation model it should not delete the selected distributor from all the product', async () => {
        const distributorName = await apoPage.applyFilterAndOpenDistributor();
        await apoPage.distributorLocators().distributorModal.press('Control+Enter');
        await apoPage.verifyConfirmationModalAndCancel();
        await expect(apoPage.appliedFilterProductsLocators().distributorName(1)).toHaveText(distributorName!);
    });


    test('Verify when user is getting confirmation pop up when user clicks "Apply where No Distributor" button on distributor model', async () => {
        await apoPage.applyFilterAndOpenDistributor();
        await apoPage.distributorLocators().applyWhereNoDistributor.click();
        await apoPage.verifyConfirmationModalAndCancel();
    });


    test('Verify when user clicks "Apply where No Distributor" it should apply distributor where there is no Distributor', async () => {
        let distributorName = await apoPage.applyFilterAndOpenDistributor();
        await apoPage.distributorLocators().distributorModal.press('Delete');
        await apoPage.verifyConfirmationModalAndConfirm();
        await apoPage.applyWhereNoDistributorWorkflow(distributorName!);
        await apoPage.distributorLocators().applyWhereNoDistributor.click();
        await apoPage.verifyConfirmationModalAndConfirm();
        await expect(apoPage.appliedFilterProductsLocators().distributorName(1)).toHaveText(distributorName!);
    });

    test('Verify when user is getting confirmation pop up when user press "Shift + Enter" button on distributor model', async () => {
        await apoPage.applyFilterAndOpenDistributor();
        await apoPage.distributorLocators().distributorModal.press('Shift+Enter');
        await expect(apoPage.getModalLocators().confirmationmodal).toBeVisible();
        await apoPage.verifyConfirmationModalAndCancel();
    });

    test('Verify when user press "Shift + Enter" on Distributor model it should apply distributor where there is no Distributor', async () => {
        let distributorName = await apoPage.applyFilterAndOpenDistributor();
        await apoPage.distributorLocators().distributorModal.press('Delete');
        await apoPage.verifyConfirmationModalAndConfirm();
        await apoPage.applyWhereNoDistributorWorkflow(distributorName!);
        await apoPage.distributorLocators().distributorModal.press('Shift+Enter');
        await apoPage.verifyConfirmationModalAndConfirm();
        await expect(apoPage.appliedFilterProductsLocators().distributorName(1)).toHaveText(distributorName!);
    });

    test('Verify when user cancel the confirmation model it should not apply the same distributor where there is no distributor', async () => {
        let distributorName = await apoPage.applyFilterAndOpenDistributor();
        await apoPage.distributorLocators().distributorModal.press('Delete');
        await apoPage.verifyConfirmationModalAndConfirm();
        await expect(apoPage.appliedFilterProductsLocators().distributorName(1)).toHaveText('');
        await apoPage.distributorLocators().distributorName(1).click();
        await apoPage.distributorLocators().distributorName(1).press('ArrowDown');
        await expect(apoPage.distributorLocators().distributorModal).toBeVisible();
        await expect(apoPage.appliedFilterProductsLocators().distributorName(1)).toHaveText(distributorName!);
        await apoPage.distributorLocators().applyWhereNoDistributor.click();
        await apoPage.verifyConfirmationModalAndCancel();
        await expect(apoPage.appliedFilterProductsLocators().distributorName(1)).toHaveText('');

    });

    test('Verify user is getting "Please assign a distributor for placing the order" when user check the product with no distributor', async () => {
        let distributorName = await apoPage.applyFilterAndOpenDistributor();
        await apoPage.distributorLocators().distributorModal.press('Delete');
        await apoPage.verifyConfirmationModalAndConfirm();
        await expect(apoPage.appliedFilterProductsLocators().distributorName(1)).not.toHaveText(distributorName!);
        await expect(apoPage.appliedFilterProductsLocators().distributorName(1)).toHaveText('');
        await apoPage.appliedFilterProductsLocators().rowCheckbox(1).click();
        await expect(apoPage.getToastMessageLocators().errorToastMessage(0)).toHaveText(errorMessageList().getAssignDistributorErrorMessage);
    });


    test('Verify when user check any row then the row must be Highlighted Blue when checked and unfocused', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.appliedFilterProductsLocators().rowCheckbox(1).click();
        await apoPage.appliedFilterProductsLocators().filteredMedicine(0).click();
        await expect(apoPage.appliedFilterProductsLocators().row(1)).toHaveCSS('background-color', 'rgb(89, 216, 216)');
    });

    test('Verify when user checks any row then the row must be highlighted Yellow until focused', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.appliedFilterProductsLocators().rowCheckbox(1).click();
        await expect(apoPage.appliedFilterProductsLocators().row(1)).toHaveCSS('background-color', 'rgb(253, 206, 87)');
    });

    test('Verify user is getting Delete Selected button when user checks(select) any product vice versa', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.appliedFilterProductsLocators().rowCheckbox(1).click();
        await expect(apoPage.footerLocators().deleteSelectedButton).toBeVisible();
        await apoPage.appliedFilterProductsLocators().highlightedRowCheckbox.uncheck();
        await expect(apoPage.footerLocators().deleteSelectedButton).not.toBeVisible();

    });

    //There is uncaught exception error of invalid file when user uploads invalid format file
    test.skip('Verify user should not be able to view any data if invalid format file is uploaded', async () => {
        const fileInput = apoPage.filterTransactionQtyLocators().uploadCsvFileInput;
        await fileInput.setInputFiles('src/test-data/test.txt.txt');
        await expect(apoPage.appliedFilterProductsLocators().filteredMedicine(1)).not.toBeVisible();
    });

    test('Verify user should able to view the uploaded data for valid csv file', async () => {
        const fileInput = apoPage.filterTransactionQtyLocators().uploadCsvFileInput;
        await fileInput.setInputFiles('src/test-data/APO Csv test upload.CSV');
        await expect(apoPage.appliedFilterProductsLocators().filteredMedicine(1)).toBeVisible();
    });

    test('Verify user is getting the list of column checkbox when user press Alt + O', async () => {
        await apoPage.applyDefaultFilter();
        await page.locator('body').press('Alt+O');
        await expect(apoPage.columnLocators().columncheckboxdrawer).toBeVisible();
        await apoPage.columnLocators().columncheckboxdrawer.press('Escape');
    });

    test('Verify the column checkbox drawer is closed when user again press Alt + O', async () => {
        await apoPage.applyDefaultFilter();
        await page.locator('body').press('Alt+O');
        await expect(apoPage.columnLocators().columncheckboxdrawer).toBeVisible();
        await apoPage.columnLocators().columncheckboxdrawer.press('Alt+O');
        await expect(apoPage.columnLocators().columncheckboxdrawer).not.toBeVisible();
    });

    test('Verify user is getting the list of column checkbox when user clicks on column button', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.footerLocators().columnsButton.click();
        await expect(apoPage.columnLocators().columncheckboxdrawer).toBeVisible();
        await apoPage.columnLocators().columncheckboxdrawer.press('Escape');

    });

    test('Verify the column checkbox drawer is closed when user clicks again on column button', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.footerLocators().columnsButton.click();
        await expect(apoPage.columnLocators().columncheckboxdrawer).toBeVisible();
        await apoPage.footerLocators().columnsButton.click();
        await expect(apoPage.columnLocators().columncheckboxdrawer).not.toBeVisible();
    });

    test('Verify user is able to select all the columns by checking the select all checkbox', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.footerLocators().columnsButton.click();
        await apoPage.columnLocators().selectAllCheckbox.check();
        const checkboxes = apoPage.columnLocators().columncheckboxes;
        const checkboxCount = await checkboxes.count();
        for (let i = 0; i < checkboxCount; i++) {
            await expect(checkboxes.nth(i)).toBeChecked();
        }
        await apoPage.columnLocators().columncheckboxdrawer.press('Escape');
    });


    test('Verify user is able to select all the column option by pressing Alt + B', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.footerLocators().columnsButton.click();
        await page.locator('body').press('Alt+B');
        const checkboxes = apoPage.columnLocators().columncheckboxes;
        const checkboxCount = await checkboxes.count();
        for (let i = 0; i < checkboxCount; i++) {
            await expect(checkboxes.nth(i)).toBeChecked();
        }
        await apoPage.columnLocators().columncheckboxdrawer.press('Escape');

    });

    test('Verify user is getting default enabled columns when user unchecks select all checkbox', async () => {
        await apoPage.applyDefaultFilter();
        await apoPage.verifyByDefaultEnabledColumns(apoDefaultEnabledColumns);
    });


    test('Verify the label for columns button should be Alt + O and should be highlighted white when hover', async () => {
        await apoPage.getfilterModalLocators().closeFilterIcon.click();
        await expect(apoPage.footerLocators().columnsButton).toHaveText('AltOColumns');
        await apoPage.footerLocators().columnsButton.hover();
        await expect(apoPage.footerLocators().columnsButton).toHaveCSS('background-color', 'rgb(255, 255, 255)');
    });

    test('Verify the label for Add button should be + and should be highlighted as white when hover', async () => {
        await apoPage.applyDefaultFilter();
        await expect(apoPage.footerLocators().addButton).toHaveText('+ADD');
        await apoPage.footerLocators().addButton.hover();
        await expect(apoPage.footerLocators().addButton).toHaveCSS('background-color', 'rgb(255, 255, 255)');
    });

    test('Verify the label for Delete button should be Ctrl+Del and should be highlighted as white when hover', async () => {
        await apoPage.getfilterModalLocators().closeFilterIcon.click();
        await expect(apoPage.footerLocators().deleteButton).toHaveText('CtrlDelDelete');
        await apoPage.footerLocators().deleteButton.hover();
        await expect(apoPage.footerLocators().deleteButton).toHaveCSS('background-color', 'rgb(255, 255, 255)');
    });

    test('Verify the label for Export button should be Alt + E and should be highlighted when hover', async () => {
        await apoPage.applyDefaultFilter();
        await expect(apoPage.footerLocators().exportButton).toHaveText('ExportAltE');
        await apoPage.footerLocators().exportButton.hover();
        await expect(apoPage.footerLocators().exportButton).toHaveCSS('background-color', 'rgb(255, 255, 255)');
    });

    test('Verify the label for More Filter button should be Alt + F and should be highlighted when hover', async () => {
        await apoPage.getfilterModalLocators().closeFilterIcon.click();
        await expect(apoPage.footerLocators().moreFilterButton).toHaveText('More FilterAltF');
        await apoPage.footerLocators().moreFilterButton.hover();
        await expect(apoPage.footerLocators().moreFilterButton).toHaveCSS('background-color', 'rgb(255, 255, 255)');
    });

    test('Verify the label for Place Order button should be Ctrl + S and should be highlighted when hover', async () => {
        await apoPage.applyDefaultFilter();
        await expect(apoPage.footerLocators().placeOrderButton).toHaveText('Place OrderCtrlS');
        await apoPage.footerLocators().placeOrderButton.hover();
        await expect(apoPage.footerLocators().placeOrderButton).toHaveCSS('background-color', 'rgb(255, 255, 255)');
    });

});   
