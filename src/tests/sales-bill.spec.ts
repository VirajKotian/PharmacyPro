import { addScheduleDaysToCurrentDate } from '../utils/user-data'
import { expect, Page, test } from '@playwright/test'
import { SalesBillPage } from '../pages/sales/sales-bill/sales-bill-page'
import { CommonFieldPage } from '../pages/common/common-page'
import { MODULE_NAME, PROMISEORDERSTATUS } from '../constants/enums'
import {
  billSummary,
  testUtils,
  warnMessageList,
  maximumDiscount,
  successMessageList,
  salesErrorToastMsgList,
  errorMessageList,
  constantData
} from '../constants/test-constant'
import { getCurrentDate, scrollHorizontally } from '../utils/user-data'
import { searchConstants } from '../constants/test-constant'
import { getUserData, setUserSessionData } from '../utils/user-data'
import {
  doctorLocator,
  searchAndAddMedicine,
  salesPromiseOrderLocator,
  salesActorLocator,
  salesBillFooterSelectors
} from '../pages/sales/sales-bill/locator'
import { faker } from '@faker-js/faker'
import {
  salesBillToastLocator,
  salesGridLocator
} from '../pages/sales/sales-bill/locator'
import { fakerUtils } from '../utils/faker'
import { commonLocator } from '../pages/common/locator'
import { addServiceitem, getBatchDetails, getDistributorDetails, getDoctorDetails, getMedicineDetails, getMedicineDetailsById, getRandomAvailableMedicine, purchaseMedicine, saveDoctor, savePatient, searchInvoice } from '../utils/medicine-Api'

test.describe('Verify Sales Bill data', () => {
  let page: Page
  let salesBillPage: SalesBillPage
  let commonFieldPage: CommonFieldPage
  let getMedicineResponse: any
  let distributorDetailsResponse: any
  let doctorDetailsResponse: any
  let purchaseMedicineResponse: any
  let batchDetailsResponse: any
  let medicineDetailsResponse: any
  let medicineDetailsByIdResponse: any
  let addServiceResponse: any
  const fakerData = fakerUtils()
  const nextYear = (new Date().getFullYear() + 1).toString().slice(-2)
  let saveDoctorResponse: any
  let savePatientResponse: any
  const { token, _u, _z } = getUserData(['token', '_u', '_z'])

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage()
    await page.addInitScript(() => {
      window.print = () => {
        console.log('Print dialog suppressed in test.')
      }
    })
    await page.goto(`${process.env.PORTAL_URL!}/terminal/pharmacyPro`)
    await setUserSessionData(page, { token, _u, _z })
    salesBillPage = new SalesBillPage(page)
    commonFieldPage = new CommonFieldPage(page)
  })

  test.beforeEach(async ({ request }) => {
    getMedicineResponse = await getRandomAvailableMedicine(request, token,true)
    distributorDetailsResponse = await getDistributorDetails(request, token)
    purchaseMedicineResponse = await purchaseMedicine(
      request,
      token,
      getMedicineResponse.medicineId,
      distributorDetailsResponse.distributorId
    )
    batchDetailsResponse = await getBatchDetails(
      request,
      token,
      getMedicineResponse.bestBatch
    )
    doctorDetailsResponse = await getDoctorDetails(request, token)
    saveDoctorResponse = await saveDoctor(request, token)
    savePatientResponse = await savePatient(request, token)
    medicineDetailsResponse = await getMedicineDetails(request, token, getMedicineResponse.medicineId);
    medicineDetailsByIdResponse = await getMedicineDetailsById(request, token, getMedicineResponse.medicineId);
    addServiceResponse = await addServiceitem(request, token)
    await page.keyboard.press('Escape')
    await page.keyboard.press('F1')
    await page.waitForLoadState('load')
  })

  test.afterEach(async () => {
    await commonFieldPage.closePurchaseTab(MODULE_NAME.SALES)
  })

  test.afterAll(async () => {
    await page.close()
  })

  test('User should be able to search purchased medicine by typing 3 valid letters and then medicine name should appear in the list on modal ', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    )
    await page.keyboard.press('Escape')
  })

  test('Error message to be displayed when user search medicine by typing 3 invalid characters', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      faker.string.alpha(3)
    )
    await page.keyboard.press('Escape')
  })

  test('Verify add new batch option should be displayed in the modal if medicine is not in purchased through F2', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace
    )
    await salesBillPage.verifyAddNewBatchOption(
      getMedicineResponse.medicineNameDetailed
    )
    await page.keyboard.press('Escape')
    await page.keyboard.press('Escape')
  })

  test('When user click on add button observe search field should get focused', async () => {
    await salesBillPage.verifyAddButton()
  })

  test('Verify batch data in modal if entered medicine is already purchased through F2', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace
    )
    const autoComplete =
      salesBillPage.getSearchAndAddMedicineLocator().sales_medicine_autocomplete
    await autoComplete.waitFor({ state: 'visible' })
    await salesBillPage.openBatchSearchField([
      'Batch',
      'Expiry',
      'Margin %',
      'Stock',
      'Loose',
      'Rack',
      'MRP ₹',
      'Landing Price ₹'
    ])
  })

  test('Verify user can add new batch using CTRL+B and medicine name is auto-populated if available', async () => {
    const medicineName = getMedicineResponse.medicineNameDetailed
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      medicineName
    )
    await page.waitForLoadState('networkidle')
    await page.keyboard.press('Enter')
    await salesBillPage.verifyAddBatchAutoCompleteMedicineAutoPopulated(
      medicineName
    )
    await page.keyboard.press('Escape')
  })

  test('Verify user can add new batch using CTRL+B and medicine name should not be auto-populated when no medicine is available', async () => {
    await salesBillPage.verifyAddBatchAutoCompleteMedicineAutoPopulated()
    await page.keyboard.press('Escape')
  })

  test('Verify error toast message appears when saving new batch with blank details', async () => {
    await salesBillPage.verifyAddBatchAutoCompleteErrorToastMessage();
  })

  test('Verify when user presses enter buttton while focus is on product item then modal should appear to select the batch', async () => {
    const medicineName = getMedicineResponse.medicineNameDetailed
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      medicineName
    )
    await page.getByTestId(searchAndAddMedicine.FIRST_MEDICINE_DETAIL).click()
    await page.keyboard.press('Enter')
    await salesBillPage.verifyBatchSelectModalAppearsOnEnter(medicineName)
    await page.waitForLoadState('networkidle')
    await page.keyboard.press('Escape')
  })

  test('Verify user should be able to click cross icon on modal which appears while selecting batch', async () => {
    const medicineName = getMedicineResponse.medicineNameDetailed
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      medicineName
    )
    await page.waitForLoadState('networkidle')
    await page.keyboard.press('Enter')
    await page.waitForLoadState('networkidle')
    await salesBillPage.verifyBatchSelectModalCloseOnCrossIconClick(
      medicineName
    )
  })

  test('Verify user is able to search batch by batch number', async () => {
    const medicineName = getMedicineResponse.medicineNameDetailed
    const batchNumber = batchDetailsResponse.batchNumber
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      medicineName
    )
    await page.waitForLoadState('networkidle')
    await page.keyboard.press('Enter')
    await page.waitForLoadState('networkidle')
    await salesBillPage.verifyBatchSelectModalAppearsOnEnter(medicineName)
    await page.waitForLoadState('networkidle')
    await salesBillPage.verifyBatchDetailsByBatchNumber(batchNumber)
  })

  // Sagar needs to refactor this test case
  test.skip('Verify when user click on checkbox Selcted Item Quantity/Total and Margin needs to be displaayed ', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameDetailed
    )
    await page.waitForTimeout(1000)
    await page.keyboard.press('Enter')
    await salesBillPage.verify_selected_items_checkbox()
  })

  test('Verify stock count on product section should be present', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameDetailed
    )
    const autoComplete =
      salesBillPage.getSearchAndAddMedicineLocator().sales_medicine_autocomplete
    await autoComplete.waitFor({ state: 'visible' })
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicine_details.click()
    await page.keyboard.press('Enter')

    const qtyElem = page.getByTestId(salesGridLocator.MEDICINE_QUANTITY)
    await qtyElem.waitFor({ state: 'visible' })

    const raw = (await qtyElem.textContent())!.trim()
    const [countStr] = raw.split('::')

    expect(countStr).toMatch(/^\d+$/)
    const count = parseInt(countStr, 10)
    expect(count).toBeGreaterThanOrEqual(0)
  })

  test('shows batch number and expiry after search', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameDetailed
    )
    const autoComplete =
      salesBillPage.getSearchAndAddMedicineLocator().sales_medicine_autocomplete
    await autoComplete.waitFor({ state: 'visible' })
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicine_details.click()
    await page.keyboard.press('Enter')
    await salesBillPage.verifyBatchAndExpiryDetails()
  })

  test("Verify user is able to get 'Return mode is on' toast message the product by keyboard pressing Ctrl + R ", async () => {
    await commonFieldPage.openConfigurationTab(2)
    const checkbox =
      salesBillPage.getConfigLocator().configSalesAllowReturnCheckbox
    if (!(await checkbox.isChecked())) {
      await checkbox.click({ force: true })
    }
    await salesBillPage.closeTab(2)
    await salesBillPage.verifyReturnModeOn()
  })

  test('Verify the search field and the added medicine should be highlighted blue when return mode is on with return arrow symbol', async () => {
    await commonFieldPage.openConfigurationTab(2)
    const checkbox =
      salesBillPage.getConfigLocator().configSalesAllowReturnCheckbox
    if (!(await checkbox.isChecked())) {
      await checkbox.click({ force: true })
    }
    await salesBillPage.closeTab(2)
    await salesBillPage.verifyReturnModeOn()
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace
    );
    const autoComplete =
      salesBillPage.getSearchAndAddMedicineLocator().sales_medicine_autocomplete
    await autoComplete.waitFor({ state: 'visible' })
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicine_details.click()
    await page.keyboard.press('Enter')
    await salesBillPage.verifyColurAndReturnArrowSymbol()
  })

  test('Verify user can only return medicine which is focus if separately added ', async () => {
    await commonFieldPage.openConfigurationTab(2)
    const checkbox =
      salesBillPage.getConfigLocator().configSalesAllowReturnCheckbox
    if (!(await checkbox.isChecked())) {
      await checkbox.click({ force: true })
    }
    await salesBillPage.closeTab(2)
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace,
      {}
    )
    await salesBillPage.addMedicineReturnMode()
  })

  test('verify toast message please select a product to delete needs to be displayed when user click on Delete button without selecting any product', async () => {
    await salesBillPage.testDeleteToast('Please select a product to delete')
  })

  test('Verify when user click on checkbox on listing page observe Delete button should get replaced with Delete selected ', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    )
    await salesBillPage.testDeleteLabel()
  })

  test('verify user is able to delete the added product by clicking on the delete button on ui', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    )
    await salesBillPage.testDeleteProductButton()
  })

  test('verify user is able to delete the added product by pressing delete button from keyboard', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    )
    await salesBillPage.testDeleteProductKeyboard()
  })

  test('Verify user should be able to delete only specific meidince for list of product on sales screen', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    )
    await salesBillPage.testSpecificProductDelete()
  })

  test('Verify Warning msg is displayed when user try to enter more than three digit in discount field ', async () => {
    await salesBillPage.verifyWarningMsgForMaximumDiscount(
      '100',
      constantData.MAXIMUM_DISCOUNT_WARNING_MSG
    )
  })

  test('Verify current date is selected by default ', async () => {
    const today = new Date()
    const date = String(today.getDate()).padStart(2, '0')
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const year = today.getFullYear()
    const expectedDate = `${date}/${month}/${year}`
    await salesBillPage.verifyCurrentDateIsSelected(expectedDate)
  })

  test('Verify warning msg is displayed by entering future date', async () => {
    const today = new Date()
    const futureDateObj = new Date(today)
    futureDateObj.setDate(futureDateObj.getDate() + 1)
    const date = String(futureDateObj.getDate()).padStart(2, '0')
    const month = String(futureDateObj.getMonth() + 1).padStart(2, '0')
    const year = futureDateObj.getFullYear()
    const futureDate = `${date}/${month}/${year}`
    await salesBillPage.verifyWarningMsgForFutureDate(
      futureDate,
      constantData.FUTURE_DATE_WARNING_MSG
    )
  })

  test('Verify warning msg "please select a patient first" by pressing Alt+E ', async () => {
    await salesBillPage.verifyWarningMsgToSelectPatient(
      constantData.SELECT_PATIENT_WARNING_MSG
    )
  })

  test('Verify all option in Payment Mode ', async () => {
    await salesBillPage.verifyPaymentModeDropdownOptions(
      testUtils.paymentModeOptions
    )
  })

  test('Verify cash is selected by default in Payment Mode ', async () => {
    await salesBillPage.verifyCashIsSelectedByDefault(
      testUtils.paymentModeOptions[0]
    )
  })

  test('Verify additional shortcut info is displayed in footer ', async () => {
    await salesBillPage.verifyAdditionalShortcutLabelsIsDisplayed(
      testUtils.additionalShortcutText
    )
  })

  test('Verify service item drawer is open on Alt+N press ', async () => {
    await salesBillPage.verifyDataOnAddServiceItem(
      testUtils.addServiceItemLabels
    )
  })

  test('Verify when user enter discount on bill level it should automatically applied on row level ', async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    await salesBillPage.verifyDiscountIsAppliedOnRowLevel(9)
  })

  test('Verify when user enter extra discount ,it should reflet on bill summary ', async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    const extraDisc = fakerData.extraDiscount
    await salesBillPage.verifyExtraDiscountAppliedOnBillSummary(extraDisc)
  })

  test('Verify when user press Alt +D focus should be on Discount field ', async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    await salesBillPage.verifyAltPlusDIsWorking()
  })

  test('Verify when user press Alt +R focus should be on Remarks field ', async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    await salesBillPage.verifyAltPlusRIsWorking()
  })

  test('Verify when user press Alt +P focus should be on Patient field ', async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    await salesBillPage.verifyAltPlusPIsWorking()
  })

  test('Verify when user press Alt +T focus should be on Doctor field ', async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    await salesBillPage.verifyAltPlusTIsWorking()
  })

  test('Verify default quantity 1 is set when user search and select medicine for sale ', async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    await salesBillPage.verifyDefaultQuantityOneIsSet()
  })

  test('Verify next day order and schedule button should get enabled when user enter patient name ', async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    const patient = fakerData.distributor
    const contactNumber = fakerData.contact.toString()
    await salesBillPage.verifyNextOrderAndScheduleIsEnabled(
      patient,
      contactNumber
    )
  })

  test('Verify Patient Profile button is displayed after entering patient name ', async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    const patient = fakerData.distributor
    const contactNumber = fakerData.contact.toString()
    await salesBillPage.verifyPatientProfileIsDisplayed(patient, contactNumber)
  })

  test('Verify when user press Alt+5 ,patient profile drawer is open ', async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    const patient = fakerData.distributor
    const contactNumber = fakerData.contact.toString()
    await salesBillPage.verifyPatientProfileDrawerIsOpen(
      patient,
      contactNumber,
      testUtils.patientProfileSectionLabels,
      testUtils.shortcutLabels
    )
  })

  test('Verify columns and values are displayed on order details ', async () => {
    const patientName = fakerData.distributor
    const DoctorName = fakerData.doctorName
    const discountPercent = fakerData.saleDiscount.toString()
    const extraDisc = 10
    const remarks = fakerData.remark
    const expectedDate = getCurrentDate()
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    const salesResponse = await salesBillPage.salesMedicineWithAllInputFields(
      patientName,
      DoctorName,
      discountPercent,
      extraDisc,
      remarks,
      constantData.SUCCESSFULL_SALES_TOAST_MSG
    )
    const amount = parseFloat(salesResponse.amount)
    const discount = parseFloat(salesResponse.discount)
    const netAmount = amount - discount - extraDisc
    await salesBillPage.addAndGetPatient(patientName)
    await salesBillPage.getPatientLocators().patientSearch.click()
    await page.keyboard.press('Alt+5')
    await salesBillPage.verifyColumnsOnOrderDetails(
      testUtils.orderDetailColumns
    )
    await salesBillPage.verifyValuesOnOrderDetails(
      salesResponse.invoice,
      DoctorName,
      salesResponse.roff,
      salesResponse.discount,
      expectedDate,
      salesResponse.paymentMedium,
      netAmount,
      remarks
    )
    await page.keyboard.press('Escape')
  })

  test('Verify functionality of Control Plus S', async () => {
    const patientName = fakerData.distributor
    const DoctorName = fakerData.doctorName
    const discountPercent = fakerData.saleDiscount.toString()
    const extraDisc = 10
    const remarks = fakerData.remark
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    await salesBillPage.salesMedicineWithAllInputFields(
      patientName,
      DoctorName,
      discountPercent,
      extraDisc,
      remarks,
      constantData.SUCCESSFULL_SALES_TOAST_MSG
    )
  })

  test('Verify functionality of Control Plus P', async () => {
    const patientName = fakerData.distributor
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    await salesBillPage.verifyFunctionalityOfControlPlusP(
      patientName,
      constantData.SUCCESSFULL_SALES_TOAST_MSG,
      constantData.PRINT_SUCCESS_TOAST_MSG
    )
  })

  test('Verify when user press Alt + I focus should be on Invoice field ', async () => {
    await salesBillPage.verifyAltPlusIIsWorking()
  })

  test('Verify when user select medicine for sales ,invoice field should get disabled ', async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    await salesBillPage.verifyInvoiceNumberIsDisabled()
  })

  test('Verify last saved bill is displayed in footer', async () => {
    const patientName = fakerData.distributor
    const DoctorName = fakerData.doctorName
    const discountPercent = fakerData.saleDiscount.toString()
    const extraDisc = 10
    const remarks = fakerData.remark
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace,
      {}
    );
    await salesBillPage.addMedicineReturnMode();
  });

  test("verify toast message please select a product to delete needs to be displayed when user click on Delete button without selecting any product", async () => {
    await salesBillPage.testDeleteToast("Please select a product to delete");
  });

  test("Verify when user click on checkbox on listing page observe Delete button should get replaced with Delete selected ", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    );
    await salesBillPage.testDeleteLabel();
  });

  test("verify user is able to delete the added product by clicking on the delete button on ui", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    );
    await salesBillPage.testDeleteProductButton();
  });

  test("verify user is able to delete the added product by pressing delete button from keyboard", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    );
    await salesBillPage.testDeleteProductKeyboard();
  });

  test("Verify user should be able to delete only specific meidince for list of product on sales screen", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    );
    await salesBillPage.testSpecificProductDelete();
  });

  test('Verify Warning msg is displayed when user try to enter more than three digit in discount field ', async () => {
    await salesBillPage.verifyWarningMsgForMaximumDiscount('100', constantData.MAXIMUM_DISCOUNT_WARNING_MSG);
  });

  test("Verify current date is selected by default ", async () => {
    const today = new Date();
    const date = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const year = today.getFullYear();
    const expectedDate = `${date}/${month}/${year}`;
    await salesBillPage.verifyCurrentDateIsSelected(expectedDate);
  });

  test('Verify warning msg is displayed by entering future date', async () => {
    const today = new Date();
    const futureDateObj = new Date(today);
    futureDateObj.setDate(futureDateObj.getDate() + 1);
    const date = String(futureDateObj.getDate()).padStart(2, '0');
    const month = String(futureDateObj.getMonth() + 1).padStart(2, '0');
    const year = futureDateObj.getFullYear();
    const futureDate = `${date}/${month}/${year}`;
    await salesBillPage.verifyWarningMsgForFutureDate(futureDate, constantData.FUTURE_DATE_WARNING_MSG);
  });

  test('Verify warning msg "please select a patient first" by pressing Alt+E ', async () => {
    await salesBillPage.verifyWarningMsgToSelectPatient(constantData.SELECT_PATIENT_WARNING_MSG);
  });

  test('Verify all option in Payment Mode ', async () => {
    await salesBillPage.verifyPaymentModeDropdownOptions(testUtils.paymentModeOptions);
  });

  test('Verify cash is selected by default in Payment Mode ', async () => {
    await salesBillPage.verifyCashIsSelectedByDefault(testUtils.paymentModeOptions[0]);
  });

  test('Verify additional shortcut info is displayed in footer ', async () => {
    await salesBillPage.verifyAdditionalShortcutLabelsIsDisplayed(testUtils.additionalShortcutText);
  });

  test('Verify service item drawer is open on Alt+N press ', async () => {
    await salesBillPage.verifyDataOnAddServiceItem(testUtils.addServiceItemLabels);
  });

  test('Verify when user enter discount on bill level it should automatically applied on row level ', async () => {

    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyDiscountIsAppliedOnRowLevel(9);
  });

  test("Verify when user enter extra discount ,it should reflet on bill summary ", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    const extraDisc = fakerData.extraDiscount;
    await salesBillPage.verifyExtraDiscountAppliedOnBillSummary(extraDisc);
  });

  test('Verify when user press Alt +D focus should be on Discount field ', async () => {

    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyAltPlusDIsWorking();
  });

  test('Verify when user press Alt +R focus should be on Remarks field ', async () => {

    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyAltPlusRIsWorking();
  });

  test('Verify when user press Alt +P focus should be on Patient field ', async () => {

    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyAltPlusPIsWorking();
  });

  test('Verify when user press Alt +T focus should be on Doctor field ', async () => {

    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyAltPlusTIsWorking();
  });

  test('Verify default quantity 1 is set when user search and select medicine for sale ', async () => {

    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyDefaultQuantityOneIsSet();
  });

  test('Verify next day order and schedule button should get enabled when user enter patient name ', async () => {

    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    const patient = fakerData.distributor;
    const contactNumber = fakerData.contact.toString();
    await salesBillPage.verifyNextOrderAndScheduleIsEnabled(patient, contactNumber);
  });

  test("Verify Patient Profile button is displayed after entering patient name ", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    const patient = fakerData.distributor;
    const contactNumber = fakerData.contact.toString();
    await salesBillPage.verifyPatientProfileIsDisplayed(patient, contactNumber);
  });

  test('Verify when user press Alt+5 ,patient profile drawer is open ', async () => {

    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    const patient = fakerData.distributor;
    const contactNumber = fakerData.contact.toString();
    await salesBillPage.verifyPatientProfileDrawerIsOpen(patient, contactNumber, testUtils.patientProfileSectionLabels, testUtils.shortcutLabels);
  });

  test("Verify columns and values are displayed on order details ", async () => {
    const patientName = fakerData.distributor;
    const DoctorName = fakerData.doctorName;
    const discountPercent = fakerData.saleDiscount.toString();
    const extraDisc = 10;
    const remarks = fakerData.remark;
    const expectedDate = getCurrentDate();
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    const salesResponse = await salesBillPage.salesMedicineWithAllInputFields(patientName, DoctorName, discountPercent, extraDisc, remarks, constantData.SUCCESSFULL_SALES_TOAST_MSG);
    const amount = parseFloat(salesResponse.amount);
    const discount = parseFloat(salesResponse.discount);
    const netAmount = amount - discount - extraDisc;
    await salesBillPage.addAndGetPatient(patientName);
    await salesBillPage.getPatientLocators().patientSearch.click();
    await page.keyboard.press('Alt+5');
    await salesBillPage.verifyColumnsOnOrderDetails(testUtils.orderDetailColumns);
    await salesBillPage.verifyValuesOnOrderDetails(salesResponse.invoice, DoctorName, salesResponse.roff, salesResponse.discount, expectedDate, salesResponse.paymentMedium, netAmount, remarks,);
    await page.keyboard.press('Escape');
  });

  test("Verify functionality of Control Plus S", async () => {
    const patientName = fakerData.distributor;
    const DoctorName = fakerData.doctorName;
    const discountPercent = fakerData.saleDiscount.toString();
    const extraDisc = 10;
    const remarks = fakerData.remark;
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.salesMedicineWithAllInputFields(patientName, DoctorName, discountPercent, extraDisc, remarks, constantData.SUCCESSFULL_SALES_TOAST_MSG);
  });

  test('Verify functionality of Control Plus P', async () => {
    const patientName = fakerData.distributor;
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyFunctionalityOfControlPlusP(patientName, constantData.SUCCESSFULL_SALES_TOAST_MSG, constantData.PRINT_SUCCESS_TOAST_MSG);
  });

  test('Verify when user press Alt + I focus should be on Invoice field ', async () => {
    await salesBillPage.verifyAltPlusIIsWorking();
  });

  test('Verify when user select medicine for sales ,invoice field should get disabled ', async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyInvoiceNumberIsDisabled();
  });

  test("Verify last saved bill is displayed in footer", async () => {
    const patientName = fakerData.distributor;
    const DoctorName = fakerData.doctorName;
    const discountPercent = fakerData.saleDiscount.toString();
    const extraDisc = 10;
    const remarks = fakerData.remark;
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameDetailed
    );
    const salesResponse = await salesBillPage.salesMedicineWithAllInputFields(patientName, DoctorName, discountPercent, extraDisc, remarks, constantData.SUCCESSFULL_SALES_TOAST_MSG);
    await salesBillPage.verifyLastSavedBillIsDisplayed(salesResponse.invoice);
  });

  test('Verify stock count should get decremented if user adds new medicine on listing page', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameDetailed
    )
    await page.waitForLoadState('networkidle')
    await page.locator(doctorLocator.DISCOUNT_INPUT).click()
    const autoComplete =
      salesBillPage.getSearchAndAddMedicineLocator().sales_medicine_autocomplete
    await autoComplete.waitFor({ state: 'visible' })

    await salesBillPage.verifyStockCountDecrement()
  })

  test('Verify promise order Alt+M shortcut shows patient required toast message.when patient is not selected', async () => {
    await page.locator('body').press('Alt+m')
    const toastSelector = page.getByTestId(
      salesBillToastLocator.PATIENT_REQUIRED_TOAST
    )
    await toastSelector.waitFor({ state: 'visible' })
    await expect(toastSelector).toBeVisible()
    await expect(toastSelector).toContainText('Please enter a patient first.')
  })

  test('Verify the default field data for medicine with data added during new batch addition', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameDetailed
    )
    const autoComplete =
      salesBillPage.getSearchAndAddMedicineLocator().sales_medicine_autocomplete
    await autoComplete.waitFor({ state: 'visible' })
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicine_details.click()
    await page.keyboard.press('Enter')
    await salesBillPage.verifyBatchDetailsOnMedicineGrid()
  })

  test('Verify delivery agent field appears when delivery method is selected as Home Delivery', async () => {
    await salesBillPage.verifyDeliveryAgentField()
  })

  test('Verify toast message is displayed when user click on save button without selecting any patient and fulfillment method is home delivery', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    )
    await page.getByTestId(searchAndAddMedicine.FIRST_MEDICINE_DETAIL).click()
    await page.keyboard.press('Enter')
    await salesBillPage.verifyToastMessageWithoutPatientAndHomeDelivery()
  })

  test('Verify toast message is displayed when user click on save button with patient whose contact number is not present in the system and fulfillment method is home delivery', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    )
    await page.getByTestId(searchAndAddMedicine.FIRST_MEDICINE_DETAIL).click()
    await page.keyboard.press('Enter')
    await salesBillPage.verifyToastMessageWithPatientWhoseContactNumberIsNotPresentAndHomeDelivery()
  })

  test('Verify toast message is displayed when user click on save button with patient whose address is not present in the system and fulfillment method is home delivery', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    )
    await page.getByTestId(searchAndAddMedicine.FIRST_MEDICINE_DETAIL).click()
    await page.keyboard.press('Enter')
    await salesBillPage.verifyToastMessageWithPatientWhoseAddressIsNotPresentAndHomeDelivery()
  })

  test('Verify patient name auto populated when user click on enter button to add patient', async () => {
    await salesBillPage.verifyPatientNameAutoPopulated()
    await page.keyboard.press('Escape')
    await page.keyboard.press('Escape')
  })

  test('Verify patient autocomplete opens when typed 3 letters in patient field and +Add patient option available on first row of patient search table suffixed with searched name', async () => {
    const personName = fakerUtils().threeLetterName
    await salesBillPage.getSalesActorLocator().patient_input.click()
    await salesBillPage.getSalesActorLocator().patient_input.fill(personName)
    await expect(
      salesBillPage.getPatientAutocompleteLocator().patient_autocomplete
    ).toBeVisible()
    await expect(
      salesBillPage.getPatientAutocompleteLocator(personName)
        .patient_search_table_add_option
    ).toBeVisible()
    await page.keyboard.press('Escape')
  })

  test('Verify screen when no patient found with typed search query', async () => {
    const personName = fakerUtils().personName
    await salesBillPage.getSalesActorLocator().patient_input.click()
    await salesBillPage.getSalesActorLocator().patient_input.fill(personName)
    await salesBillPage
      .getPatientAutocompleteLocator()
      .no_patient_details_container.waitFor({ state: 'visible' })
    await expect(
      salesBillPage.getPatientAutocompleteLocator().new_patient_image
    ).toBeVisible()
    await expect(
      salesBillPage.getPatientAutocompleteLocator().new_patient_text
    ).toContainText(salesBillPage.getPatientConstants().new_patient_text)
    await page.keyboard.press('Escape')
  })

  test('Verify when user enter invoice number ,last product should be fetched automatically', async () => {
    const patientName = fakerData.distributor
    const DoctorName = fakerData.doctorName
    const discountPercent = fakerData.saleDiscount.toString()
    const extraDisc = 10
    const remarks = fakerData.remark
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    const salesResponse = await salesBillPage.salesMedicineWithAllInputFields(
      patientName,
      DoctorName,
      discountPercent,
      extraDisc,
      remarks,
      constantData.SUCCESSFULL_SALES_TOAST_MSG
    )
    console.log(getMedicineResponse.medicineNameDetailed)
    await salesBillPage.verifyProductFetchedAfterEnteringInvoice(
      salesResponse.invoice,
      getMedicineResponse.medicineNameDetailed
    )
  })

  test('Verify error msg is displayed if user try to schedule order without adding patient contact number', async () => {
    const patientName = fakerData.distributor
    const nextOrderDays = fakerData.nextOrderDays.toString()
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    await salesBillPage.verifyErrorMsgForScheduleOrder(
      patientName,
      nextOrderDays,
      constantData.SCHEDULE_ORDER_WARNING_MSG
    )
  })

  test('Verify when user press Alt+C ,Schedule Order tab is open', async () => {
    const patientName = fakerData.distributor
    const contactNumber = fakerData.contact.toString()
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    await salesBillPage.verifyScheduleOrderTabIsOpen(
      patientName,
      contactNumber,
      MODULE_NAME.SCHEDULE_ORDER
    )
  })

  test('Verify future date is disable in Date calender', async () => {
    await salesBillPage.verifyFutureDateIsDisabledInCalender()
  })

  test('Verify when user press Alt+E ,upload prescription drawer is open', async () => {
    const patientName = fakerData.distributor
    await salesBillPage.verifyPrescriptionElementsVisibleAndSameText(
      patientName,
      testUtils.uploadPrescriptionLabels
    )
  })

  test("Verify all the columns are by default present when user opens Pharmacy app", async () => {
    await salesBillPage.getSalesDefaultColumn();
  });

  test("Verify user is able to uncheck selectall checkbox from add column to see all the by default checked columns", async () => {
    await salesBillPage.verifyByDefaultColumns();
  });

  test("Verify the functionality of selectall in add columns", async () => {
    await salesBillPage.verifySelectAllFunctionality();
  });

  test("Verify user is able to add a medicine and check all the functionality of Add columns", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.getSalesDefaultColumn();
    await salesBillPage.verifyByDefaultColumns();
    await salesBillPage.verifySelectAllFunctionality();
  });


  test("Verify user is getting the exact same Batch Number that is purchased earlier, in batch list of sales", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    let purchaseBatchNo = purchaseMedicineResponse.inventoryMedicines[0].batch.batchNumber;
    await salesBillPage.getPurchasedBatchNo(purchaseBatchNo);
    await expect(salesBillPage.getSearchAndAddMedicineLocator().batchField(1)).toHaveText(purchaseBatchNo);
  });


  test("Verify user is geting the same Mrp user set while purchasing the product", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    let purchaseMrpValue = purchaseMedicineResponse.inventoryMedicines[0].mrp;
    let purchaseBatchNo = purchaseMedicineResponse.inventoryMedicines[0].batch.batchNumber;
    await salesBillPage.getPurchasedBatchNo(purchaseBatchNo);
    await scrollHorizontally(page, 2000);
    await expect(salesBillPage.getSearchAndAddMedicineLocator().mrpField(1)).toHaveText(purchaseMrpValue.toFixed(2));

  });


  test("Verify user is geting the same GST percent user set while purchasing the product", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    let purchaseGstPer = purchaseMedicineResponse.inventoryMedicines[0].medicine.medicineGstPer;
    let purchaseBatchNo = purchaseMedicineResponse.inventoryMedicines[0].batch.batchNumber;
    await salesBillPage.getPurchasedBatchNo(purchaseBatchNo);
    await salesBillPage.getGstColumn()
    await expect(salesBillPage.getSearchAndAddMedicineLocator().gstField(1)).toHaveText(purchaseGstPer.toFixed(2));
  });


  test("Verify user is getting the exact same Barcode that is set while purchasing the product", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    let purchaseBarcode = purchaseMedicineResponse.inventoryMedicines[0].batch.barcode;
    let purchaseBatchNo = purchaseMedicineResponse.inventoryMedicines[0].batch.batchNumber;
    await salesBillPage.getPurchasedBatchNo(purchaseBatchNo);
    await expect(salesBillPage.getSearchAndAddMedicineLocator().barCodeField(1)).toHaveText(purchaseBarcode);
  });


  test("Verify user is getting automated Barcode when a new batch is added from sales.", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    let salesGeneratedBarcode = batchDetailsResponse.barcode;
    await expect(salesBillPage.getSearchAndAddMedicineLocator().barCodeField(1)).toHaveText(salesGeneratedBarcode);
  });

  test("Verify user is getting the same Expiry date that is set while purchasing the product", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    const purchaseBatchNo = purchaseMedicineResponse.inventoryMedicines[0].batch.batchNumber;
    const purchaseExpiryRaw = purchaseMedicineResponse.inventoryMedicines[0].batch.batchExpiry; //2025-06-21T08:11:21.599Z
    const month = purchaseExpiryRaw.substring(5, 7);
    const year = purchaseExpiryRaw.substring(2, 4);
    const formattedExpiry = `${month}/${year}`;
    await salesBillPage.getPurchasedBatchNo(purchaseBatchNo);
    await expect(salesBillPage.getSearchAndAddMedicineLocator().expiryDateField(1)).toHaveText(formattedExpiry.toString());
  });

  test("Verify user is geting the same Selling price user get while purchasing the product with specific batch", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    let purchaseSellingPrice = batchDetailsResponse.sellingPrice;
    await scrollHorizontally(page, 2000);
    await expect(salesBillPage.getSearchAndAddMedicineLocator().sellingPriceField(1)).toHaveText(purchaseSellingPrice.toFixed(2));
  });

  test("Verify user is geting the same Loose Quantity user is setting while purchasing the product", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    let purchaseLooseQty = purchaseMedicineResponse.inventoryMedicines[0].medicine.currLoose;
    let purchaseBatchNo = purchaseMedicineResponse.inventoryMedicines[0].batch.batchNumber;
    await salesBillPage.getPurchasedBatchNo(purchaseBatchNo);
    await scrollHorizontally(page, 2000);
    await expect(salesBillPage.getSearchAndAddMedicineLocator().looseField(1)).toHaveText(purchaseLooseQty.toString());

  });


  test("Verfy user is getting 'Please enter quantity' if user is saving quantity with zero or no Value", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.fillRequiredQuantity('0');
    await salesBillPage.getSearchAndAddMedicineLocator().salesMedicineContainer.click();
    await salesBillPage.getFooterLocators().saveBill.click();
    await expect(salesBillPage.getToastMessageLocators().errorToastMessage).
      toHaveText(salesErrorToastMsgList().getZeroQuantityErrorMessage(getMedicineResponse.medicineNameDetailed));
    await salesBillPage.getToastMessageLocators().errorToastMessage.waitFor({ state: "hidden" });

  });

  test("Verify checks any medicine and press ctrl+s a new tab is open with that medicine separately", async ({ request }) => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    const { medicine: medicineOne } = await salesBillPage.purchaseMultipleMedicine(request, token);
    await salesBillPage.searchAndGetmedicine(medicineOne.medicineNameNospace);
    const { medicine: medicineTwo } = await salesBillPage.purchaseMultipleMedicine(request, token);
    await salesBillPage.searchAndGetmedicine(medicineTwo.medicineNameNospace);
    await salesBillPage.getSearchAndAddMedicineLocator().checkbox(1).check();
    await page.locator('body').press('ControlOrMeta+s');
    await expect(page.getByTitle('SALES').nth(1)).toBeVisible();
    await expect(salesBillPage.getSearchAndAddMedicineLocator().srNo.last()).toHaveText('3'); //3 medicine in new tab

  });

  test("Verify user is getting 'delete selected' button for multiple medicine and can delete it if required.", async ({ request }) => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    const { medicine: medicineOne } = await salesBillPage.purchaseMultipleMedicine(request, token);
    await salesBillPage.searchAndGetmedicine(medicineOne.medicineNameNospace);
    const { medicine: medicineTwo } = await salesBillPage.purchaseMultipleMedicine(request, token);
    await salesBillPage.searchAndGetmedicine(medicineTwo.medicineNameNospace);
    await salesBillPage.getSearchAndAddMedicineLocator().checkbox(1).check();
    await page.locator('body').press('Delete');
    await salesBillPage.getSearchAndAddMedicineLocator().srNo.nth(2).waitFor({ state: 'hidden' });
    await expect(salesBillPage.getSearchAndAddMedicineLocator().srNo.nth(2)).not.toBeVisible();

  });


  test("Verify the quantity is subtracted everytime a medicine is Sale", async () => {
    const initialQuantity = await salesBillPage.salesQuantity(getMedicineResponse.medicineNameDetailed);
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addAndGetPatient('TestPatient1');
    await salesBillPage.getFooterLocators().saveBill.click({ force: true });
    await salesBillPage.getToastMessageLocators().successToastMessage.waitFor({ state: "hidden" });
    const actualQuantity = await salesBillPage.salesQuantity(getMedicineResponse.medicineNameDetailed);
    const expectedQuantity = Number(initialQuantity) - 1;
    expect(actualQuantity).toBe(expectedQuantity.toString());
  });

  test("Verify user is getting the error toast of 'Quantity greater than total stock' when user enters quantity more than current stock", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    let purchaseCurrentQuantity = purchaseMedicineResponse.inventoryMedicines[0].medicine.currQuantity;
    await salesBillPage.fillRequiredQuantity(purchaseCurrentQuantity + 1);
    await expect(salesBillPage.getToastMessageLocators().errorToastMessage).
      toHaveText(salesErrorToastMsgList().getQuantityGreaterThanStockErrorMessage(getMedicineResponse.medicineNameDetailed));
    await salesBillPage.getToastMessageLocators().errorToastMessage.waitFor({ state: "hidden" });
  });

  test("Verify user is getting the error toast of 'Entered quantity for medicine cannot be more than total stock' when user tries to save quantity more than current stock", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    let purchaseCurrentQuantity = purchaseMedicineResponse.inventoryMedicines[0].medicine.currQuantity;
    await salesBillPage.fillRequiredQuantity(purchaseCurrentQuantity + 1);
    await salesBillPage.getToastMessageLocators().errorToastMessage.waitFor({ state: "hidden" });
    await salesBillPage.page.waitForLoadState("load");
    await salesBillPage.getFooterLocators().saveBill.click({ force: true });
    await expect(salesBillPage.getToastMessageLocators().errorToastMessage).
      toHaveText(salesErrorToastMsgList().getQuantityMoreThanStockErrorMessage(getMedicineResponse.medicineNameDetailed));
    await salesBillPage.getToastMessageLocators().errorToastMessage.waitFor({ state: "hidden" });
  });

  test("Verify user is able to see the exact purchased product quantity beside the added product name", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    const purchaseCurrentQuantity = purchaseMedicineResponse.inventoryMedicines[0].medicine.currQuantity;
    await salesBillPage.getSearchAndAddMedicineLocator().added_product.click();
    const currQtyTexts = await salesBillPage.getSearchAndAddMedicineLocator().added_product.allInnerTexts();
    const extractedQtyStr = currQtyTexts[0].split("::")[0].trim(); //['75::0\n​'] Extract the number before "::" from the first string
    const extractedQty = Number(extractedQtyStr);
    expect(extractedQty).toBe(purchaseCurrentQuantity - 1);
  });


  test("Verify the Total Amount and Bill Amount in BillSummary becomes negative when return mode is on", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.getFooterLocators().returnButton.click();
    await expect(salesBillPage.getFooterLocators().roundedTotal).toContainText('-₹');
    const itemLevelMrp = await salesBillPage.getSearchAndAddMedicineLocator().mrpField(1).innerText();
    const billAomuntValue = await salesBillPage.verifyRowsOnBillSummary("Bill Amount");
    expect(billAomuntValue).toContain(`-₹`);
  });


  test("Verify the margin (%) on Item Level becomes 0 when return mode is on", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.getFooterLocators().returnButton.click();
    await expect(salesBillPage.getSearchAndAddMedicineLocator().marginField(1)).toHaveText('0');
    const marginPer = await salesBillPage.getSearchAndAddMedicineLocator().marginField(1).innerText();
    const marginPerValue = await salesBillPage.verifyRowsOnBillSummary("Margin (%)");
    expect(marginPerValue).toBe('0');
  });

  test("Verify user is getting 'Please add product' when user tries to save bill without adding medicine.", async () => {
    await salesBillPage.getSearchAndAddMedicineLocator().salesMedicineContainer.click();
    await salesBillPage.getFooterLocators().saveBill.click();
    await expect(salesBillPage.getToastMessageLocators().errorToastMessage).toHaveText(salesErrorToastMsgList().getNoMedicineSaveBillErrorMessage);
    await salesBillPage.getToastMessageLocators().errorToastMessage.waitFor({ state: "hidden" });
    await salesBillPage.getSearchAndAddMedicineLocator().salesMedicineContainer.press('Control+s');
    await expect(salesBillPage.getToastMessageLocators().errorToastMessage).toHaveText(salesErrorToastMsgList().getNoMedicineSaveBillErrorMessage);
    await salesBillPage.getToastMessageLocators().errorToastMessage.waitFor({ state: "hidden" });
  });



  test("Verify user is getting error toast 'Discount cannot be greater than 99' if user fill more than 3 digit percentage", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.getSearchAndAddMedicineLocator().discountPercentfield(1).click();
    await salesBillPage.getSearchAndAddMedicineLocator().discountPercentinput.fill('100');
    await salesBillPage.getSearchAndAddMedicineLocator().discountPercentinput.press('Enter');
    await expect(salesBillPage.getToastMessageLocators().errorToastMessage).toHaveText(salesErrorToastMsgList().getDiscountPercentErrorMessage);
    await salesBillPage.getToastMessageLocators().errorToastMessage.waitFor({ state: "hidden" });
    await expect(salesBillPage.getSearchAndAddMedicineLocator().discountPercentfield(1)).toHaveText('99.00');

  });


  test("Verify user is getting 'Sell Rate cannot be less than Landing Price' when user gives 99 percent dicount", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.getSearchAndAddMedicineLocator().discountPercentfield(1).click();
    await salesBillPage.getSearchAndAddMedicineLocator().discountPercentinput.fill('99');
    await salesBillPage.getSearchAndAddMedicineLocator().discountPercentinput.press('Enter');
    await salesBillPage.getSearchAndAddMedicineLocator().salesMedicineContainer.click();
    await salesBillPage.getFooterLocators().saveBill.click();
    await expect(salesBillPage.getToastMessageLocators().errorToastMessage).
      toHaveText(salesErrorToastMsgList().getSalesRateErrorMessage(getMedicineResponse.medicineNameDetailed));
    await salesBillPage.getToastMessageLocators().errorToastMessage.waitFor({ state: "hidden" });
  });


  test("Verify user should get a error toast message of 'Patient name is mandatory for return' for saving return sales", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.getFooterLocators().returnButton.click();
    await salesBillPage.addPaymentMode('CASH')
    await salesBillPage.getFooterLocators().saveBill.click({ force: true });
    await expect(
      salesBillPage.getToastMessageLocators().errorToastMessage
    ).toHaveText('Patient name is mandatory for return')
  })

  test("Verify when user saves the product with return mode on, Quantity should be in negative in sales order tab", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyReturnInSalesOrder('TestPatientOne', 'CASH');
    await expect(salesBillPage.getToastMessageLocators().successToastMessage).
      toHaveText(successMessageList().getBillSavedSuccessfully);
    await salesBillPage.getSearchAndAddMedicineLocator().medicineList.press('Escape');
    await expect(salesBillPage.getSearchAndAddMedicineLocator().qtyField(1)).toHaveText('-1');
    await salesBillPage.getFooterLocators().exit_button.click();

  });

  test("Verify when user saves the product with return mode on, Total Rupees should be in negative in sales order tab", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    const totalNegativeAmt = await salesBillPage.verifyReturnInSalesOrder(
      "TestPatientOne",
      "CASH"
    );
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicineList.press("Escape");
    await expect(
      salesBillPage.getPatientLocators().salesOrderNetTotal(1)
    ).toHaveText(totalNegativeAmt);
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicineList.press("Escape");
    await expect(
      salesBillPage.getPatientLocators().salesOrderNetTotal(1)
    ).toHaveText(totalNegativeAmt);
    await salesBillPage.getFooterLocators().exit_button.click();
    await salesBillPage.closeTab(2);

  });

  test("Verify when user saves the product with return mode on, the payment mode amount should also be in negative in sales order tab", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    const totalNegativeAmt = await salesBillPage.verifyReturnInSalesOrder(
      "TestPatientOne",
      "CASH"
    );
    await expect(
      salesBillPage.getPaymentDetailsLocators().paymentModeAmount
    ).toHaveText(totalNegativeAmt.toString());
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicineList.press("Escape");
    await salesBillPage.getFooterLocators().exit_button.click();
    await expect(salesBillPage.getToastMessageLocators().successToastMessage).
      toHaveText(successMessageList().getBillSavedSuccessfully);
  });

  test("Verify user is not able to see bill summary by clicking Alt + F", async () => {
    await salesBillPage.viewBillSummary();
    await expect(salesBillPage.getBillSummaryLocators().billDetailButton).toHaveText("AltFMore Details");
  });

  test("Verify user is able to see bill summary by clicking Alt + F again", async () => {
    await salesBillPage.viewBillSummary();
    await salesBillPage.viewBillSummary();
    await expect(salesBillPage.getBillSummaryLocators().billDetailButton).toHaveText("AltFLess Details");
  });

  test("Verify user is able to see all the default columns and rows in bill Summary", async () => {
    const billsummay = await salesBillPage
      .getBillSummaryLocators()
      .billSummaryContainer.innerText();
    const billsummayfields = billsummay
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    expect(new Set(billsummayfields)).toEqual(new Set(billSummary));
  });

  test("Verify extra discount is reflected in bill summary before and after the medicine is added ", async () => {
    await salesBillPage.getFooterLocators().extraDiscount.click();
    await salesBillPage
      .getFooterLocators()
      .extraDiscount.fill(fakerData.discount.toFixed(2));
    let extraDiscountValue = await salesBillPage.verifyRowsOnBillSummary(
      "Extra Discount"
    );
    expect(extraDiscountValue).toBe(`₹${fakerData.discount.toFixed(2)}`);
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    extraDiscountValue = await salesBillPage.verifyRowsOnBillSummary(
      "Extra Discount"
    );
    expect(extraDiscountValue).toBe(`₹${fakerData.discount.toFixed(2)}`);
  });

  test("Verify extra discount is added as well as substracted from Total in Bill summary", async () => {
    await salesBillPage.viewBillSummary();
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    const reqAmount = await salesBillPage.getTotalAmount();
    await salesBillPage.verifyExtraDiscountOnTotal(fakerData, reqAmount);
  });

  test("Verify user is able to see the Expiry alert image in bill summary", async () => {
    await expect(
      salesBillPage.getBillSummaryLocators().expiryAlertImage
    ).toHaveAttribute("src", "/static/media/ad1.f0c66cf83222a42e177b.jpg");
  });

  test("Verify user is able to get bill summary for multiple medicine as a sum of total of individual medicine added", async ({
    request,
  }) => {
    await salesBillPage.viewBillSummary();
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.verifySumOfTwoMedicinesTotal(request, token);
  });

  test("Verify user should be able to see Bill summary when user click More details button", async () => {
    await salesBillPage.viewBillSummary();
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.getBillSummaryLocators().billDetailButton.click();
    await expect(
      salesBillPage.getBillSummaryLocators().billDetailButton
    ).toHaveText("AltFLess Details");
  });

  test("Verify user should not be able to see Bill summary when user click less details button", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.getBillSummaryLocators().billDetailButton.click();
    await expect(
      salesBillPage.getBillSummaryLocators().billDetailButton
    ).toHaveText("AltFMore Details");
  });

  test("Verify user is able to see 0 in bill total if the added medicine is deleted", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.verifyDeletedMedicineInBillSummary();
  });


  test("Verify user is able to get overall discount percent subtracted in bill summary for Bill level discount Alt+D", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await expect(
      salesBillPage.getSearchAndAddMedicineLocator().qtyInput
    ).toBeFocused();
    const extraDiscountValue =
      await salesBillPage.verifyDiscountpercentInBillSummary(fakerData);
    expect(extraDiscountValue).toBe(`₹${fakerData.discount}.00`);
  });

  test("Verify exact Margin is reflected in bill summary after the medicine is added ", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    const marginPer = await salesBillPage
      .getSearchAndAddMedicineLocator()
      .marginField(1)
      .innerText();
    const marginPerValue = await salesBillPage.verifyRowsOnBillSummary(
      "Margin (%)"
    );
    expect(marginPerValue).toBe(`${marginPer}`);
  });

  test("Verify exact Bill Amount is reflected in bill summary after the medicine is added ", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await scrollHorizontally(salesBillPage.page, 2000);
    const itemLevelMrp = await salesBillPage
      .getSearchAndAddMedicineLocator()
      .mrpField(1)
      .innerText();
    const billAomuntValue = await salesBillPage.verifyRowsOnBillSummary(
      "Bill Amount"
    );
    const itemLevelTotalNumber = Number(itemLevelMrp.replace(/[₹,]/g, ""));
    const formattedItemLevelMrp = new Intl.NumberFormat().format(
      itemLevelTotalNumber
    );
    expect(billAomuntValue).toBe(`₹${formattedItemLevelMrp}.00`);
  });

  test("Verify Exact Quantity is reflected in Bill Summary after the medicine is added ", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .qtyInput.press("Enter");
    const billQtyValue = await salesBillPage.verifyRowsOnBillSummary(
      "Items/Qty"
    );
    expect(billQtyValue).toContain(`1/1`);
  });

  test("Verify user is getting 'Please add a product to view Substitutes' when there is no medicine to Substitute", async () => {
    await salesBillPage.page.locator("body").press("Alt+s");
    await expect(
      salesBillPage.getToastMessageLocators().warnToastMessage
    ).toHaveText(warnMessageList().getSubstituteErrorMessage)
  })

  test("Verify user is able to view Substitute medicine by clicking Alt + S", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    //await page.waitForLoadState("networkidle");
    await salesBillPage.getFooterLocators().substituteButton.click();
    await salesBillPage.getSearchAndAddMedicineLocator().medicineList.waitFor({ state: "visible" });
    await expect(salesBillPage.getSearchAndAddMedicineLocator().medicineList).toBeVisible();
    await expect(salesBillPage.getSearchAndAddMedicineLocator().search_substitute_medicine).toBeFocused();
    await salesBillPage.getFooterLocators().exit_button.click();
  });


  test("Verify user is able to search substitute medicine and add it ", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addSubstituteMedicine();

  });

  test("Verify user is able to change batch by clicking on left arrow to substitute", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addSubstituteByBatch();

  });

  test("Verify user is able to search the batch for the medicine to substitute", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addSubstituteByBatch(true);
  });


  test("Verify user can manually change the medicine by clicking on the added medicine and search for another medicine", async ({ request }) => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addSubstituteManually(request, token);

  });

  test("Verify user is able to see selected Item/Qty in footer info bar when medicine is checked", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.getSearchAndAddMedicineLocator().checkbox(1).check();
    await expect(salesBillPage.getFooterLocators().infoBarSelectedItemsQty).toHaveText(`Selected Items/Qty : 1/1`);
  });

  test("Verify user is able to see Total amount of medicine in footer bar when medicine is checked", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.getSearchAndAddMedicineLocator().checkbox(1).check();
    const totalAmount = await salesBillPage.getFooterLocators().roundedTotal.textContent();
    await expect(salesBillPage.getFooterLocators().infoBarTotal).toHaveText(`Total :${totalAmount}`);
  });

  test("Verify user is able to see Exact margin percent in footer info bar when medicine is checked ", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.getSearchAndAddMedicineLocator().checkbox(1).check();
    const margin = await salesBillPage.getSearchAndAddMedicineLocator().marginField(1).textContent();
    await expect(salesBillPage.getFooterLocators().infoBarMargin).toHaveText(`Margin(%) :${margin}`);

  });

  test("Verify user is getting the P .id of the medicine added in footer info bar", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    let purchaseBatchNo = purchaseMedicineResponse.inventoryMedicines[0].batch.batchNumber;
    await salesBillPage.getPurchasedBatchNo(purchaseBatchNo);
    let medicineId = purchaseMedicineResponse.inventoryMedicines[0].medicine.medicineId;
    await expect(salesBillPage.getFooterLocators().productId).toHaveText(`P. Id :${medicineId}`);

  });

  test("Verify user is getting the HSN no of the medicine added in footer info bar", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    let purchaseBatchNo = purchaseMedicineResponse.inventoryMedicines[0].batch.batchNumber;
    await salesBillPage.getPurchasedBatchNo(purchaseBatchNo);
    let hsnCode = purchaseMedicineResponse.inventoryMedicines[0].medicine.hsnCode;
    await expect(salesBillPage.getFooterLocators().hsnCode).toHaveText(`HSN :${hsnCode}`);

  });

  test("Verify user is getting the Manufacturer of the medicine in footer info bar", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    let purchaseBatchNo = purchaseMedicineResponse.inventoryMedicines[0].batch.batchNumber;
    await salesBillPage.getPurchasedBatchNo(purchaseBatchNo);
    let manufacturerName = purchaseMedicineResponse.inventoryMedicines[0].medicine.manufacturerName;
    await expect(salesBillPage.getFooterLocators().manufactureName).toHaveText(`MFG :${manufacturerName}`);

  });

  test("Verify user is able to select Cash mode and save bill ", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addAndGetPatient('TestPatientOne');
    await expect(salesBillPage.getFooterLocators().paymentMode).toHaveValue('CASH');
    await salesBillPage.addPaymentModeAndSave('CASH');
    await expect(salesBillPage.getToastMessageLocators().successToastMessage).toHaveText(successMessageList().getBillSavedSuccessfully);

  });

  test("Verify user is able to select UPI mode and save bill", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addAndGetPatient('TestPatientOne')
    await salesBillPage.addRefPaymentModeAndSave('UPI', fakerData);
    await expect(salesBillPage.getToastMessageLocators().successToastMessage).
      toHaveText(successMessageList().getBillSavedSuccessfully);

  });

  test("Verify user is able to select CARD mode and save bill", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addAndGetPatient('TestPatientOne')
    await salesBillPage.addRefPaymentModeAndSave('CARD', fakerData);
    await expect(salesBillPage.getToastMessageLocators().successToastMessage).
      toHaveText(successMessageList().getBillSavedSuccessfully);

  });

  test("Verify user is able to select CHEQUE mode and save bill", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addAndGetPatient('TestPatientOne')
    await salesBillPage.addChequePaymentModeAndSave('CHEQUE', fakerData);
    await expect(salesBillPage.getToastMessageLocators().successToastMessage).
      toHaveText(successMessageList().getBillSavedSuccessfully);
  });

  test("Verify user is able to select NEFT mode and save bill", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addAndGetPatient('TestPatientOne')
    await salesBillPage.addOtherPaymentModeAndSave('NEFT', fakerData);
    await expect(salesBillPage.getToastMessageLocators().successToastMessage).
      toHaveText(successMessageList().getBillSavedSuccessfully);

  });

  test("Verify user is able to select RTGS mode and save bill", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addAndGetPatient('TestPatientOne')
    await salesBillPage.addOtherPaymentModeAndSave('RTGS', fakerData);
    await expect(salesBillPage.getToastMessageLocators().successToastMessage).
      toHaveText(successMessageList().getBillSavedSuccessfully);
  });

  test("Verify user is able to select IMPS mode and save bill", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addAndGetPatient('TestPatientOne')
    await salesBillPage.addOtherPaymentModeAndSave('IMPS', fakerData);
    await expect(salesBillPage.getToastMessageLocators().successToastMessage).
      toHaveText(successMessageList().getBillSavedSuccessfully);
  });

  test("Verify user is able to select PAYTM mode and save bill", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addAndGetPatient('TestPatientOne')
    await salesBillPage.addRefPaymentModeAndSave('PAYTM', fakerData);
    await expect(salesBillPage.getToastMessageLocators().successToastMessage).
      toHaveText(successMessageList().getBillSavedSuccessfully);
  });

  test("Verify user is able to select PHONEPE mode and save bill", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addAndGetPatient('TestPatientOne')
    await salesBillPage.addRefPaymentModeAndSave('PHONEPE', fakerData);
    await expect(salesBillPage.getToastMessageLocators().successToastMessage).
      toHaveText(successMessageList().getBillSavedSuccessfully);

  });

  test("Verify user is able to select GPAY mode and save bill", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addAndGetPatient('TestPatientOne')
    await salesBillPage.addRefPaymentModeAndSave('GPAY', fakerData);
    await expect(salesBillPage.getToastMessageLocators().successToastMessage).
      toHaveText(successMessageList().getBillSavedSuccessfully);
  });

  test("Verify user is able to select MOBIKWIK mode and save bill", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addAndGetPatient('TestPatientOne')
    await salesBillPage.addRefPaymentModeAndSave('MOBIKWIK', fakerData);
    await expect(salesBillPage.getToastMessageLocators().successToastMessage).
      toHaveText(successMessageList().getBillSavedSuccessfully);
  });

  test("Verify user is able to select MULTI mode and save bill", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addAndGetPatient('TestPatientOne')
    await salesBillPage.addPaymentModeAndSave('MULTI');
    await expect(salesBillPage.getToastMessageLocators().successToastMessage).
      toHaveText(successMessageList().getBillSavedSuccessfully);

  });


  test("Verify user is able to get all the Payment mode for Multi-Payment mode", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.addAndGetPatient("TestPatientOne");
    await salesBillPage.multiPaymentModes("MULTI");

  });

  test("Verify user is able to add another payment row for multi payment.", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.addAndGetPatient("MultiPaymentPatient");
    await salesBillPage.addPaymentMode('MULTI');
    await salesBillPage.getFooterLocators().saveBill.click({ force: true });
    await page.getByRole('button', { name: 'Add Payment Row +' }).click();
    const contextMenu = salesBillPage.getSearchAndAddMedicineLocator().medicineList
    await expect(contextMenu.getByLabel('Payment Mode')).toHaveCount(2);
    await salesBillPage.getFooterLocators().exit_button.click();

  });


  test("Verify user is able to delete the added another payment mode", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.addAndGetPatient("MultiPaymentPatient");
    await salesBillPage.addPaymentMode('MULTI');

    await salesBillPage.getFooterLocators().saveBill.click({ force: true });
    await salesBillPage.getPaymentDetailsLocators().addPaymentRowButton.click();
    const contextMenu = salesBillPage.getSearchAndAddMedicineLocator().medicineList
    await expect(contextMenu.getByLabel('Payment Mode')).toHaveCount(2);
    await salesBillPage.getPaymentDetailsLocators().multiPaymentDeleteButton(1).click();
    await expect(contextMenu.getByLabel('Payment Mode')).toHaveCount(1);
    await salesBillPage.getFooterLocators().exit_button.click();
  });

  test("Verify user should not be able to delete the pre-existing by default row. ", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.addAndGetPatient("MultiPaymentPatient");
    await salesBillPage.addPaymentMode('MULTI');
    await salesBillPage.getFooterLocators().saveBill.click({ force: true });
    const contextMenu = salesBillPage.getSearchAndAddMedicineLocator().medicineList
    await salesBillPage.getPaymentDetailsLocators().multiPaymentDeleteButton(0).click();
    await expect(contextMenu.getByLabel('Payment Mode')).toHaveCount(1);
    await salesBillPage.getFooterLocators().exit_button.click();
  });

  test("Verify user is getting 'Insufficient amount entered.' when user tries to save bill less than total bill.", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addAndGetPatient("MultiPaymentPatient");
    await salesBillPage.addPaymentMode('MULTI');
    await salesBillPage.getFooterLocators().saveBill.click({ force: true });
    await salesBillPage.getPaymentDetailsLocators().multipaymentSaveButton.click();
    await expect(salesBillPage.getToastMessageLocators().errorToastMessage).
      toHaveText(salesErrorToastMsgList().getMultiPaymentAmounttErrorMessage)
    await salesBillPage.getFooterLocators().exit_button.click();
  });

  test("Verify user is getting 'Please enter a valid payment reference id.' if ref id is kept blank while saving the bill", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addAndGetPatient("MultiPaymentPatient");
    const reqAmount = await salesBillPage.addPaymentMode('MULTI');
    await salesBillPage.getFooterLocators().saveBill.click({ force: true });
    await salesBillPage.multiPaymentModes('CARD');
    await expect(salesBillPage.getToastMessageLocators().errorToastMessage).
      toHaveText(salesErrorToastMsgList().getMultipaymentRefIdErrorMessage)
    await salesBillPage.getFooterLocators().exit_button.click();
  });


  test("Verify user is getting 'Patient name is mandatory for CREDIT sales.' for credit mode payment", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addPaymentMode('CREDIT');
    await salesBillPage.getFooterLocators().saveBill.click({ force: true });
    await expect(salesBillPage.getToastMessageLocators().errorToastMessage).toHaveText
      (salesErrorToastMsgList().getPatientRequiredCreditErrorMessage);
  });

  test("Verify user is getting 'Please add credit limit first..' for credit mode payment when user tries to save it.", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    let purchaseBatchNo = purchaseMedicineResponse.inventoryMedicines[0].batch.batchNumber;
    await salesBillPage.getPurchasedBatchNo(purchaseBatchNo);
    await salesBillPage.addPaymentMode('CREDIT');
    await salesBillPage.addAndGetPatient(fakerData.patient);
    await salesBillPage.getToastMessageLocators().successToastMessage.waitFor({ state: "hidden" });
    await salesBillPage.getFooterLocators().saveBill.hover();
    await salesBillPage.getFooterLocators().saveBill.press('ControlOrMeta+s')
    await expect(salesBillPage.getToastMessageLocators().errorToastMessage).toHaveText
      (salesErrorToastMsgList().getCreditErrorMessage);
    await salesBillPage.getToastMessageLocators().errorToastMessage.waitFor({ state: 'hidden' });
    await salesBillPage.getFooterLocators().exit_button.click();

  });

  test("Verify user is able to select CREDIT mode and save bill and check all the payment details", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addAndGetPatient(fakerData.patient);
    await salesBillPage.addCreditPaymentMode('CREDIT', successMessageList().getPatientUpdatedMessage);
    await salesBillPage.closeTab(1);
  });


  test('Verify functionality of Upload Prescription', async () => {
    const patientName = fakerData.distributor
    await salesBillPage.verifyUploadPrescription(patientName)
  })

  test('Validate that the selection count becomes zero after checkboxes are deselected on prescription', async () => {
    const patientName = fakerData.distributor
    await salesBillPage.validateCountBecomesZeroOnDeselect(patientName)
  })

  test('Validate that prescription is not displayed after deselecting checkbox on prescription', async () => {
    const patientName = fakerData.distributor
    await salesBillPage.validatePrescriptionNotVisibleOnUncheck(patientName)
  })

  test('Verify columns and values are displayed on Frequently Bought Medicine on patient profile ', async () => {
    const patientName = fakerData.distributor
    const contact = fakerData.contact.toString()
    const DoctorName = fakerData.doctorName
    const discountPercent = fakerData.saleDiscount.toString()
    const extraDisc = 10
    const remarks = fakerData.remark
    const expectedDate = getCurrentDate()
    const expectedShort = expectedDate.replace(/(\d{4})$/, y => y.slice(-2))
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    const salesResponse = await salesBillPage.salesMedicineWithAllInputFields(
      patientName,
      DoctorName,
      discountPercent,
      extraDisc,
      remarks,
      constantData.SUCCESSFULL_SALES_TOAST_MSG
    )
    await salesBillPage.addAndGetPatientWithContactNumber(patientName, contact)
    await salesBillPage.getPatientLocators().patientSearch.click()
    await page.keyboard.press('Alt+5')
    await salesBillPage.validateFrequentlyBoughtProductColumns(
      testUtils.scheduleOrderColumns
    )
    await salesBillPage.verifyValuesOnFrequentlyBoughtProduct(
      getMedicineResponse.medicineNameDetailed,
      '1',
      expectedShort,
      '1',
      salesResponse.invoice
    )
    await page.keyboard.press('Escape')
  })

  test('Verify columns and values are displayed on Schedule Order on patient profile ', async () => {
    const patientName = fakerData.distributor
    const contact = fakerData.contact.toString()
    const scheduleDays = fakerData.nextOrderDays

    const expectedStartDate = getCurrentDate()
    const expectedEndDate = addScheduleDaysToCurrentDate(
      expectedStartDate,
      scheduleDays
    )
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    const salesResponse = await salesBillPage.salesMedicineWithScheduleDays(
      patientName,
      contact,
      scheduleDays,
      constantData.SUCCESSFULL_SCHEDULE_TOAST_MSG
    )
    await salesBillPage.addAndGetPatientWithContactNumber(patientName, contact)
    await salesBillPage.getPatientLocators().patientSearch.click()
    await page.keyboard.press('Alt+5')
    await salesBillPage.validateScheduleOrderColumns(
      testUtils.scheduleOrderColumns
    )
    await salesBillPage.verifyValuesOnScheduleOrder(
      salesResponse.scheduledOrderId,
      expectedStartDate,
      expectedEndDate,
      getMedicineResponse.medicineNameDetailed
    )
    await page.keyboard.press('Escape')
  })

  test('User should be able to search doctor by typing 3 valid letters and then doctor name should appear in the list on modal', async () => {
    await salesBillPage.openDoctorList(doctorDetailsResponse.doctorName)
    await page.keyboard.press('Escape')
  })

  test("If doctor is not present 'Seems like a new Doctor' message should appear", async () => {
    await salesBillPage.openDoctorList(faker.person.fullName(), true)
    await page.keyboard.press('Escape')
  })

  test('Verify after pressing enter doctor name  should come in doctor field', async () => {
    await salesBillPage.verifyDoctorNameInDoctorField(
      saveDoctorResponse.doctorName
    )
  })

  test('Doctor should get highlighted by typing 3 valid letters in doctor list', async () => {
    await salesBillPage.firstHighlightedDoctor(saveDoctorResponse.doctorName)
    await page.keyboard.press('Escape')
  })

  test('Verify edit button should appear after adding a doctor', async () => {
    await salesBillPage.verifyDoctorNameInDoctorField(
      saveDoctorResponse.doctorName
    )
    await page.waitForLoadState('networkidle')
    await expect(
      page.getByTestId(doctorLocator.EDIT_DOCTOR_BUTTON)
    ).toBeVisible()
  })

  test('If doctor is present in list then doctor details should appear', async () => {
    await salesBillPage.verifyDoctorDetailsInList(saveDoctorResponse)
  })

  test('Verify after entering on ADD button doctor details section should open', async () => {
    await salesBillPage.addDoctorAutoComplete()
    await page.keyboard.press('Escape')
    await page.keyboard.press('Escape')
  })

  test('Verify search term in doctor name in doctor details section', async () => {
    await salesBillPage.verifySearchTermInDoctorName()
    await page.keyboard.press('Escape')
    await page.keyboard.press('Escape')
  })

  test('Verify doctor details should be saved when user add new doctor', async () => {
    await salesBillPage.saveDoctorIfNotPresent()
  })

  test('Verify after clicking edit button doctor details Autocomplete should open', async () => {
    await salesBillPage.verifyDoctorNameInDoctorField(
      saveDoctorResponse.doctorName
    )
    await salesBillPage.verifyEditAutocomplete()
    await page.keyboard.press('Escape')
  })

  test('Verify after clicking edit button doctor details Autocomplete should open with doctor details', async () => {
    await salesBillPage.verifyDoctorNameInDoctorField(
      saveDoctorResponse.doctorName
    )
    await salesBillPage.verifyEditAutocomplete()
    await salesBillPage.verifyEditDoctorDetails(saveDoctorResponse)
    await page.keyboard.press('Escape')
  })

  test('Verify doctor details should be saved when user edit doctor', async () => {
    await salesBillPage.verifyDoctorNameInDoctorField(
      saveDoctorResponse.doctorName
    )
    await salesBillPage.verifyEditAutocomplete()
    await salesBillPage.verifyEditDoctorDetails(saveDoctorResponse, true)
    await page.keyboard.press('Escape')
  })

  test('When an autocomplete is open after pressing ALT+T focus should go to +ADD button', async () => {
    await salesBillPage.openDoctorList(doctorDetailsResponse.doctorName)
    await page
      .getByText(doctorDetailsResponse.doctorName.slice(0, 3), {
        exact: true
      })
      .click()
    await page.keyboard.press('Alt+t')
    await expect(
      page.getByRole('gridcell', {
        name: '+Add ' + doctorDetailsResponse.doctorName.slice(0, 3)
      })
    ).toBeVisible()
    await expect(
      page.getByRole('gridcell', {
        name: '+Add ' + doctorDetailsResponse.doctorName.slice(0, 3)
      })
    ).toHaveCSS('background-color', 'rgb(67, 77, 249)')
    await page.keyboard.press('Escape')
  })

  test("Verfy after saving the doctor 'Doctor updated successfully' toast comes", async () => {
    const doctorName = faker.person.fullName()
    await salesBillPage.openDoctorList(doctorName, true)
    await page.keyboard.press('Enter')
    await salesBillPage.saveDoctorIfNotPresent(doctorName, true)
  })

  test('Verify if a medicine is selected and user saves bill then that medicine should open in another sales tab', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace
    )
    await salesBillPage.verifyNewSalesBill()
  })
  test('Verify toast message when clicked on save button to save patient without patient name', async () => {
    await salesBillPage.verifyPatientNameAutoPopulated()
    await salesBillPage.verifyPatientNameErrorToastMessage()
    await page.keyboard.press('Escape')
    await page.keyboard.press('Escape')
  })

  test('Verify toast message when clicked on save button to save patient with invalid phone number', async () => {
    await salesBillPage.verifyPatientPhoneNumberErrorToastMessage()
    await page.keyboard.press('Escape')
    await page.keyboard.press('Escape')
  })

  test('Verify edit button visible on right of the patient filed after patient is selected', async () => {
    await salesBillPage.getSalesActorLocator().patient_input.fill(savePatientResponse.patientName);
    await page.waitForLoadState("networkidle");
    await page.keyboard.press("Enter");
    await expect(
      salesBillPage.getSalesActorLocator().edit_patient_icon
    ).toBeVisible()
  })

  test("Verify patient details autocomplete opens when clicked on edit button on patient field and using keyboard shortcut ctrl + I while focus on the patient field", async () => {
    await salesBillPage.getSalesActorLocator().patient_input.fill(savePatientResponse.patientName);
    await page.waitForLoadState("networkidle");
    await page.keyboard.press("Enter");
    await salesBillPage.getSalesActorLocator().edit_patient_icon.click();
    await expect(
      salesBillPage.getPatientEditLocator().editPatientContainer
    ).toBeVisible()
    await page.keyboard.press("Escape");
    await page.keyboard.press("Control+I");
    await page.waitForLoadState("networkidle");
    await expect(
      salesBillPage.getPatientEditLocator().editPatientContainer
    ).toBeVisible()
    await page.keyboard.press('Escape')
  })

  test('Verify tb tab opens when TB Details checkbox is checked', async () => {
    await salesBillPage.verifyPatientNameAutoPopulated()
    await salesBillPage
      .getPatientEditLocator()
      .editPatientTbDetailsCheckbox.click()
    await expect(
      salesBillPage.getPatientEditLocator().editPatientTbDetailsTab
    ).toBeVisible()
    await page.keyboard.press('Escape')
    await page.keyboard.press('Escape')
  })

  test("Verify Diagnosed on, Treatement from and Prescription date fields are autofilled with today's date", async () => {
    await salesBillPage.verifyPatientNameAutoPopulated()
    await salesBillPage
      .getPatientEditLocator()
      .editPatientTbDetailsCheckbox.click()
    await salesBillPage
      .getPatientEditLocator()
      .editPatientTbDetailsTab.waitFor({ state: 'visible' })
    await salesBillPage.verifyDiagnosedOnTreatementFromAndPrescriptionDateFields()
    await page.keyboard.press('Escape')
    await page.keyboard.press('Escape')
  })

  test('Verify user should get Error toast message if TB Details kept blank', async () => {
    await salesBillPage.verifyPatientNameAutoPopulated()
    await salesBillPage
      .getPatientEditLocator()
      .editPatientTbDetailsCheckbox.click()
    await salesBillPage
      .getPatientEditLocator()
      .editPatientTbDetailsTab.waitFor({ state: 'visible' })
    await salesBillPage.verifyTBDetailsErrorToastMessage()
    await page.keyboard.press('Escape')
    await page.keyboard.press('Escape')
  })

  test('Verify patient level discount should be autofilled in the discount when patient selected', async () => {
    await salesBillPage.verifyPatientLevelDiscountAutofilled()
  })

  test('Verify columns and its values on active promise order', async () => {
    const patient = fakerData.distributor
    const contact = fakerData.contact.toString()
    await salesBillPage.verifyPromiseOrderModelOpen()
    await salesBillPage.verifyPromiseOrderMedicineSearch(
      getMedicineResponse.medicineNameNospace
    )
    await salesBillPage.getPatientLocators().patientSearch.click()
    await page.keyboard.press('Alt+5')
    await salesBillPage.verifyColumnsOnActivePromiseOrder(
      testUtils.promiseOrderColumns
    )
    const expectedDate = getCurrentDate()
    await salesBillPage.verifyValuesOnActivePromiseOrder(
      getMedicineResponse.medicineNameDetailed,
      expectedDate,
      '1',
      '0',
      PROMISEORDERSTATUS.STATUS
    )
    await page.keyboard.press('Escape')
  })

  test('Verify toast msg is displayed when user try to resolve promise order without selecting the product', async () => {
    const patient = fakerData.distributor
    const contact = fakerData.contact.toString()
    await salesBillPage.verifyPromiseOrderModelOpen()
    await salesBillPage.verifyPromiseOrderMedicineSearch(
      getMedicineResponse.medicineNameNospace
    )
    await salesBillPage.getPatientLocators().patientSearch.click()
    await page.keyboard.press('Alt+5')
    await salesBillPage.verifyPromiseOrderWarningMsg(
      constantData.PROMISE_ORDER_WARNING_MSG
    )
    await page.keyboard.press('Escape')
  })

  test('Verify toast msg is displayed when user try to resolve promise order with selecting the product', async () => {
    const patient = fakerData.distributor
    const contact = fakerData.contact.toString()
    await salesBillPage.verifyPromiseOrderModelOpen()
    await salesBillPage.verifyPromiseOrderMedicineSearch(
      getMedicineResponse.medicineNameNospace
    )
    await salesBillPage.getPatientLocators().patientSearch.click()
    await page.keyboard.press('Alt+5')
    await salesBillPage.verifyPromiseOrderResolveMsg(
      constantData.PROMISE_ORDER_RESOLVE_SUCCESS_MSG
    )
    await page.keyboard.press('Escape')
  })

  test('Verify toast msg is displayed when user try to delete promise order with selecting the product', async () => {
    const patient = fakerData.distributor
    const contact = fakerData.contact.toString()
    await salesBillPage.verifyPromiseOrderModelOpen()
    await salesBillPage.verifyPromiseOrderMedicineSearch(
      getMedicineResponse.medicineNameNospace
    )
    await salesBillPage.getPatientLocators().patientSearch.click()
    await page.keyboard.press('Alt+5')
    await salesBillPage.verifyPromiseOrderDeleteMsg(
      constantData.PROMISE_ORDER_DELETE_MSG
    )
    await page.keyboard.press('Escape')
  })

  test('Verify toast msg is displayed when user try to delete promise order without selecting the product', async () => {
    const patient = fakerData.distributor
    const contact = fakerData.contact.toString()
    await salesBillPage.verifyPromiseOrderModelOpen()
    await salesBillPage.verifyPromiseOrderMedicineSearch(
      getMedicineResponse.medicineNameNospace
    )
    await salesBillPage.getPatientLocators().patientSearch.click()
    await page.keyboard.press('Alt+5')
    await salesBillPage.verifyPromiseOrderWarningMsgForDelete(
      constantData.PROMISE_ORDER_WARNING_MSG
    )
    await page.keyboard.press('Escape')
  })

  test('varify the using of keyboard shortcut ctrl+O product added in short book', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameDetailed
    )
    await page.waitForLoadState('networkidle')
    const autoComplete =
      salesBillPage.getSearchAndAddMedicineLocator().sales_medicine_autocomplete
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicine_details.click()
    await autoComplete.waitFor({ state: 'visible' })
    await page.keyboard.press('Enter')

    await page.getByTestId(salesGridLocator.SALES_MEDICINE_GRID).click()
    await page
      .getByTestId(salesGridLocator.SALES_MEDICINE_GRID)
      .press('Control+o')

    const toast = page.getByTestId(
      salesBillToastLocator.ADD_TO_SHORT_BOOK_SUCCESS
    )
    await toast.waitFor({ state: 'visible' })
    await expect(toast).toBeVisible()
    await expect(toast).toContainText(
      salesBillToastLocator.ADD_TO_SHORT_BOOK_MESSAGE
    )
  })

  test('varify Please add product toast when user clicked Print and Save button.', async () => {
    await page.getByTestId(salesBillToastLocator.PRINT_AND_SAVE_BUTTON).click()
    const toast = page.getByTestId(
      salesBillToastLocator.PLEASE_ADD_PRODUCT_ERROR_TOAST
    )
    await toast.waitFor({ state: 'visible' })
    await expect(toast).toBeVisible()
    await expect(toast).toContainText(
      salesBillToastLocator.PLEASE_ADD_PRODUCT_ERROR_MESSAGE
    )
  })

  test('shows keyboard shortcuts modal and verifies its content when Ctrl+L is pressed', async () => {
    await commonFieldPage.openGlobalKeyboardShortcuts()
  })

  test('Verify user should be able to change the medicine by clicking on product', async ({
    request
  }) => {
    await salesBillPage.verifyMedicineChange(
      request,
      token,
      getMedicineResponse
    )
  })

  test('Verify patient should be selected and alt + m promise order model should be visible', async () => {
    await salesBillPage.verifyPromiseOrderModelOpen()
    await page
      .getByTestId(salesPromiseOrderLocator.AUTOCOMPLETE_CLOSE_ICON)
      .click()
  })

  test('Verify promise order model open that time focus should be on product input field', async () => {
    await salesBillPage.verifyPromiseOrderModelOpen()
    await expect(
      page.getByTestId(salesPromiseOrderLocator.PROMISE_ORDER_PRODUCT_INPUT)
    ).toBeFocused()
    await page.keyboard.press('Escape')
  })

  test('Verify promise order model open that time if user press delete button but not any product is selected then it should show toast message', async () => {
    await salesBillPage.verifyPromiseOrderModelOpen()
    await page
      .getByTestId(salesPromiseOrderLocator.PROMISE_ORDER_DELETE_BUTTON)
      .click()
    const deleteError = page.getByTestId(
      salesBillToastLocator.PROMISE_ORDER_DELETE_ERROR
    )
    await deleteError.waitFor({ state: 'visible' })
    await expect(deleteError).toBeVisible()
    await expect(deleteError).toContainText(
      salesBillToastLocator.PROMISE_ORDER_DELETE_ERROR_MESSAGE
    )
    await page.keyboard.press('Escape')
  })

  test('Verify promise order model open that time patient name should be visible same as selected patient', async () => {
    const patient = await salesBillPage.verifyPromiseOrderModelOpen()
    await page.waitForLoadState('networkidle')
    const patientNameElement = page.getByTestId(
      salesPromiseOrderLocator.PROMISE_ORDER_PATIENT_NAME
    )
    const patientNameValue = await patientNameElement.inputValue()
    await expect(patientNameElement).toHaveValue(patient?.patientName || '')
    await page.keyboard.press('Escape')
  })

  test('Verify promise order model opens with Alt+M and closes with close icon', async () => {
    await salesBillPage.verifyPromiseOrderModelOpen()
    await page
      .getByTestId(salesPromiseOrderLocator.AUTOCOMPLETE_CLOSE_ICON)
      .click()
    await expect(
      page.getByTestId(salesPromiseOrderLocator.PROMISE_ORDER_WRAPPER)
    ).not.toBeVisible()
  })

  test('if user save promise order without selecting any medicine then it should show toast message', async () => {
    await salesBillPage.verifyPromiseOrderModelOpen()
    await page
      .getByTestId(salesPromiseOrderLocator.PROMISE_ORDER_SAVE_BUTTON)
      .click()
    await page
      .getByTestId(salesPromiseOrderLocator.PROMISE_ORDER_SAVE_BUTTON)
      .click()
    await expect(
      page.getByTestId(
        salesPromiseOrderLocator.PROMISE_ORDER_SAVE_PRODUCT_ERROR
      )
    ).toHaveText(salesBillToastLocator.PROMISE_ORDER_SAVE_PRODUCT_ERROR_MESSAGE)
    await page.keyboard.press('Escape')
    await page
      .getByTestId(salesPromiseOrderLocator.AUTOCOMPLETE_CLOSE_ICON)
      .click()
  })

  test('Verify promise order model opens and medicine input field should be search medicine', async () => {
    await salesBillPage.verifyPromiseOrderModelOpen()
    await salesBillPage.verifyPromiseOrderMedicineSearch(
      getMedicineResponse.medicineNameNospace
    )
    await page
      .getByTestId(salesPromiseOrderLocator.AUTOCOMPLETE_CLOSE_ICON)
      .click()
  })

  test('Verify Promise order will be saved and show success toast', async () => {
    await salesBillPage.verifyPromiseOrderModelOpen()
    await salesBillPage.verifyPromiseOrderMedicineSearch(
      getMedicineResponse.medicineNameNospace
    )
    await page
      .getByTestId(salesPromiseOrderLocator.PROMISE_ORDER_SAVE_BUTTON)
      .click()
    await expect(
      page.getByTestId(salesBillToastLocator.PROMISE_ORDER_SAVE_SUCCESS)
    ).toBeVisible()
    await expect(
      page.getByTestId(salesBillToastLocator.PROMISE_ORDER_SAVE_SUCCESS)
    ).toHaveText(salesBillToastLocator.PROMISE_ORDER_SAVE_SUCCESS_MESSAGE)
  })

  test('Verify promise order model opens and medicine search and product delete that time focus should be on medicine input field', async () => {
    await salesBillPage.verifyPromiseOrderModelOpen()
    await salesBillPage.verifyPromiseOrderMedicineSearch(
      getMedicineResponse.medicineNameNospace
    )
    await page.keyboard.press('ArrowDown')
    await page.waitForLoadState('networkidle')
    await page
      .getByTestId(salesPromiseOrderLocator.PROMISE_ORDER_DELETE_BUTTON)
      .click()
    await expect(
      page.getByTestId(salesPromiseOrderLocator.PROMISE_ORDER_PRODUCT_INPUT)
    ).toBeFocused()
    await page
      .getByTestId(salesPromiseOrderLocator.AUTOCOMPLETE_CLOSE_ICON)
      .click()
  })

  test('Verify after clicking on close icon the doctor autocomplete should get closed', async () => {
    await salesBillPage.verifyDoctorNameInDoctorField(
      saveDoctorResponse.doctorName
    )
    await salesBillPage.verifyEditAutocomplete(true)
  })

  test('Verify user is able enter upto max sales quantity as per configuration in quantity column on sales bill', async () => {
    const maxSalesQuantity = 1
    await commonFieldPage.openConfigurationTab(2)
    await salesBillPage
      .getConfigLocator()
      .configSalesMaxSalesQuantity.locator('input')
      .fill(maxSalesQuantity.toString())
    await salesBillPage
      .getConfigLocator()
      .configSalesMaxSalesQuantity.locator('input')
      .press('Enter')
    await salesBillPage.closeTab(2)
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace
    )
    await salesBillPage.verifySalesQuantityInputConfig(maxSalesQuantity)
  })

  test('Verify user is able to see the warning message when "Product batch is expired or nearing expiry"', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace
    )
    const autoComplete =
      salesBillPage.getSearchAndAddMedicineLocator().sales_medicine_autocomplete
    await autoComplete.waitFor({ state: 'visible' })
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicine_details.click()
    await page.keyboard.press('Enter')
    await page.waitForLoadState('networkidle')
    await salesBillPage.verifyToastMessage(
      'Product batch is expired or nearing expiry'
    )
  })

  test('If Force Multi Payment option is check in configuration then payment mode option should not be visible', async () => {
    await commonFieldPage.openConfigurationTab(2)
    const checkbox =
      salesBillPage.getConfigLocator().configSalesEnableMultiPaymentCheckbox

    if (!(await checkbox.isChecked())) {
      await checkbox.click({ force: true })
      await salesBillPage.closeTab(2)
      await expect(
        salesBillPage.getConfigLocator().salesBillPaymentMode
      ).toBeHidden()
    }
    await commonFieldPage.openConfigurationTab(2)
    if (await checkbox.isChecked()) {
      await checkbox.click({ force: true })
      await salesBillPage.closeTab(2)
      await expect(
        salesBillPage.getConfigLocator().salesBillPaymentMode
      ).toBeVisible()
    }
  })

  test('Verify if Allow Return key is enabled in configuration then only Return button should be visible on sales screen', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace
    )
    const autoComplete =
      salesBillPage.getSearchAndAddMedicineLocator().sales_medicine_autocomplete
    await autoComplete.waitFor({ state: 'visible' })
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicine_details.click()
    await page.keyboard.press('Enter')
    await page.waitForLoadState('networkidle')
    await commonFieldPage.openConfigurationTab(2)
    const checkbox =
      salesBillPage.getConfigLocator().configSalesAllowReturnCheckbox
    if (await checkbox.isChecked()) {
      await checkbox.click({ force: true })
    }
    await salesBillPage.closeTab(2)
    await expect(salesBillPage.getFooterLocators().returnButton).toBeHidden()
  })

  test('Verify if Allow Promise Order key is enabled in configuration then only Return button should be visible on sales screen', async () => {
    await commonFieldPage.openConfigurationTab(2)
    const checkbox =
      salesBillPage.getConfigLocator().configSalesAllowPromiseOrderCheckbox
    if (await checkbox.isChecked()) {
      await checkbox.click({ force: true })
    }
    await salesBillPage.closeTab(2)
    await expect(
      salesBillPage.getConfigLocator().configSalesAllowPromiseOrderCheckbox
    ).toBeHidden()
  })

  test('Verify extra discount based on configuration', async () => {
    let isExtraDiscountEnabled = false
    await commonFieldPage.openConfigurationTab(2)
    isExtraDiscountEnabled = await salesBillPage.verifyExtraDiscountConfig()
    await salesBillPage.closeTab(2)
    if (isExtraDiscountEnabled) {
      await salesBillPage.extraDiscountOnSalesBill(fakerData.discount)
    } else {
      await expect(
        page.getByTestId('sales-additional-discount-input')
      ).toBeHidden()
    }
  })

  test('Verify extra discount after enabling extra discount on configuration', async () => {
    let isExtraDiscountEnabled = false
    await commonFieldPage.openConfigurationTab(2)
    isExtraDiscountEnabled = await salesBillPage.verifyExtraDiscountConfig()
    await salesBillPage.enableExtraDiscountConfig(isExtraDiscountEnabled)
    await salesBillPage.closeTab(2)
    await salesBillPage.extraDiscountOnSalesBill(fakerData.discount)
  })

  test('Verify extra discount is deducted from total after disabling extra discount on configuration', async () => {
    let isExtraDiscountEnabled = false
    const discount = fakerData.discount
    await commonFieldPage.openConfigurationTab(2)
    isExtraDiscountEnabled = await salesBillPage.verifyExtraDiscountConfig()
    await salesBillPage.enableExtraDiscountConfig(isExtraDiscountEnabled)
    await salesBillPage.closeTab(2)
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace
    )
    await salesBillPage.verifyExtraDiscountIsDeductedFromTotal(discount)
  })

  test('Verify fulfillment method visibility based on online order and home delivery options in configuration', async () => {
    const onlineOrdersCheckbox =
      salesBillPage.getConfigLocator().configSalesEnableOnlineOrdersCheckbox
    const homeDeliveryCheckbox =
      salesBillPage.getConfigLocator().configSalesEnableHomeDeliveryCheckbox
    const fulfillmentInput =
      salesBillPage.getSalesActorLocator().fulfillmentMethodInput
    const setCheckbox = async (checkbox, shouldCheck: boolean) => {
      const isChecked = await checkbox.isChecked()
      if (isChecked !== shouldCheck) {
        await checkbox.click({ force: true })
      }
    }
    // 1. Ensure either checkbox is checked => fulfillment input should be visible
    await commonFieldPage.openConfigurationTab(2)
    const onlineChecked = await onlineOrdersCheckbox.isChecked()
    const deliveryChecked = await homeDeliveryCheckbox.isChecked()

    if (!onlineChecked && !deliveryChecked) {
      await setCheckbox(onlineOrdersCheckbox, true)
    }
    await salesBillPage.closeTab(2)
    await expect(fulfillmentInput).toBeVisible()
    // 2. Ensure both checkboxes are checked => fulfillment input should still be visible
    await commonFieldPage.openConfigurationTab(2)
    await setCheckbox(onlineOrdersCheckbox, true)
    await setCheckbox(homeDeliveryCheckbox, true)
    await salesBillPage.closeTab(2)
    await expect(fulfillmentInput).toBeVisible()
    // 3. Uncheck both => fulfillment input should be hidden
    await commonFieldPage.openConfigurationTab(2)
    await setCheckbox(onlineOrdersCheckbox, false)
    await setCheckbox(homeDeliveryCheckbox, false)
    await salesBillPage.closeTab(2)
    await expect(fulfillmentInput).toBeHidden()
  })

  test('Verify product batches autocomplete is opened when product is searched based on the medicine barcode of the product', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineBarcode
    )
    await page.keyboard.press('Enter')
    await page.waitForLoadState('networkidle')
    await expect(
      salesBillPage.getConfigLocator()
        .configSalesMedicineGridBarcodeAutocomplete
    ).toBeVisible()
    await page.keyboard.press('Enter')
    await page.waitForLoadState('networkidle')
    await expect(
      salesBillPage.getConfigLocator().configSalesMedicineGridRow3
    ).toBeVisible()
    await expect(
      salesBillPage.getConfigLocator()
        .configSalesMedicineGridBarcodeAutocomplete
    ).toBeHidden()
  })
  test('Verify medicine should get search by barcode prsent at batch level and medicine should get visible after enter key is pressed', async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      batchDetailsResponse.barcode
    )
    await page.keyboard.press('Enter')
    await page.waitForLoadState('networkidle')
    await expect(
      salesBillPage.getConfigLocator().configSalesMedicineGridRow3
    ).toBeVisible()
  })

  test("verify sms balance is displayed in footer", async () => {
    await expect(
      page.getByTestId(salesBillFooterSelectors.SMS_BALANCE)
    ).toBeVisible();
  });

  test("Verify invoice input field disable when new medicine is added", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    );
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicine_details.click();
    await page.keyboard.press("Enter");
    await expect(page.getByTestId(salesActorLocator.INVOICE_INPUT)
    ).toBeDisabled();
  });

  test("Verify Invoice No. field gets focus when Alt + I is pressed", async () => {
    await salesBillPage.verifyInvoiceFieldtobeFocusedonAltIpress();
  });

  test("Maximum discount when exceed set discount toast verify", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    );
    await page.getByTestId(searchAndAddMedicine.FIRST_MEDICINE_DETAIL).click();
    await page.keyboard.press("Enter");
    await salesBillPage.verifyMaximumDiscountToastVisible(maximumDiscount);
  });

  test("Search Substitues Slide open when user click Alt + S key in Medicine Autocomplete", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    );
    await page.getByTestId(searchAndAddMedicine.FIRST_MEDICINE_DETAIL).click();
    await salesBillPage.verifySearchSubstituesSlideOpen();
  });

  test("Verify Discount gets applied to medicine when we change disocunt throught discount input field", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    );
    await salesBillPage.verifyapplyDiscountThroughInputField();
  });

  test("Verify selling price is correctly calculated and displayed based on entered discount percentage on MRP", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    );
    await page.getByTestId(searchAndAddMedicine.FIRST_MEDICINE_DETAIL).click();
    await page.keyboard.press("Enter");
    await salesBillPage.verifySellingPriceCalculatedCorrectlyBasedOnDiscount();
  });

  test("Verify Total amount of medicine display in grid is same as total amount display in Bill Summary for One Medicine", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace.slice(0, 3)
    );
    await page.getByTestId(searchAndAddMedicine.FIRST_MEDICINE_DETAIL).click();
    await page.keyboard.press("Enter");
    await salesBillPage.verifyGridTotalMatchesBillSummary();
  });

  test("verify No such invoice present in the current financial year toast appears when user enter invoice no that is not present api", async ({
    request,
  }) => {
    await page.getByTestId(salesActorLocator.INVOICE_INPUT).click();
    const invoiceNo = faker.string.alphanumeric(8);
    await page.getByTestId(salesActorLocator.INVOICE_INPUT).fill(invoiceNo);
    await page.getByTestId(salesActorLocator.INVOICE_INPUT).press("Tab");
    const response = await searchInvoice(request, token, invoiceNo);
    if (!response.result || !response.result.orderId) {
      await expect(
        page
          .locator("div")
          .filter({ hasText: "No such invoice present in" })
          .nth(2)
      ).toBeVisible();
    } else {
      await expect(
        page
          .locator("div")
          .filter({ hasText: "No such invoice present in" })
          .nth(2)
      ).not.toBeVisible();
    }
  });

  test("Verify when patient found after search it should be highlighted and patien name, mobile number and identify are correctly displayed", async () => {
    await salesBillPage
      .getSalesActorLocator()
      .patient_input.fill(savePatientResponse.patientName);
    await expect(
      salesBillPage.getPatientAutocompleteLocator().highlighted_patient.first()
    ).toHaveCSS("background-color", "rgb(253, 206, 87)");
    await expect(page.getByRole('grid')).toContainText(savePatientResponse.patientName);
    await expect(page.getByRole('grid')).toContainText(savePatientResponse.patientPhone);
    await expect(page.getByRole('grid')).toContainText(savePatientResponse.patientIdentifier);
    await page.keyboard.press("Escape");
  });

  test("Verify patient details on patient autocomplete when search for existing patient", async () => {
    await salesBillPage.verifyPatientDetailsOnPatientAutocomplete(savePatientResponse);
  });

  test("Verify on pressing CTRL + I on patient autocomplete patient details autocomplete opens", async () => {
    await salesBillPage.getSalesActorLocator().patient_input.fill(savePatientResponse.patientName);
    await page.keyboard.press("Control+I");
    await page.waitForLoadState("networkidle");
    await expect(
      salesBillPage.getPatientEditLocator().editPatientContainer
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
  });

  test("Verify patient autocomplete opens when typed 3 letters in patient field and +Add patient option available on first row of patient search table suffixed with searched name", async () => {
    const personName = fakerUtils().threeLetterName;
    await salesBillPage.getSalesActorLocator().patient_input.click();
    await salesBillPage.getSalesActorLocator().patient_input.fill(personName);
    await expect(
      salesBillPage.getPatientAutocompleteLocator().patient_autocomplete
    ).toBeVisible();
    await expect(
      salesBillPage.getPatientAutocompleteLocator(personName)
        .patient_search_table_add_option
    ).toBeVisible();
    await page.keyboard.press("Escape");
  });

  test("Verify screen when no patient found with typed search query", async () => {
    const personName = fakerUtils().personName;
    await salesBillPage.getSalesActorLocator().patient_input.click();
    await salesBillPage.getSalesActorLocator().patient_input.fill(personName);
    await salesBillPage
      .getPatientAutocompleteLocator()
      .no_patient_details_container.waitFor({ state: "visible" });
    await expect(
      salesBillPage.getPatientAutocompleteLocator().new_patient_image
    ).toBeVisible();
    await expect(
      salesBillPage.getPatientAutocompleteLocator().new_patient_text
    ).toContainText(salesBillPage.getPatientConstants().new_patient_text);
    await page.keyboard.press("Escape");
  });
  test("Verify when user enter invoice number ,last product should be fetched automatically", async () => {
    const patientName = fakerData.distributor;
    const DoctorName = fakerData.doctorName;
    const discountPercent = fakerData.saleDiscount.toString();
    const extraDisc = 10;
    const remarks = fakerData.remark;
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    const salesResponse = await salesBillPage.salesMedicineWithAllInputFields(patientName, DoctorName, discountPercent, extraDisc, remarks, constantData.SUCCESSFULL_SALES_TOAST_MSG);
    await salesBillPage.verifyProductFetchedAfterEnteringInvoice(salesResponse.invoice, getMedicineResponse.medicineNameDetailed);
  });

  test('Verify error msg is displayed if user try to schedule order without adding patient contact number', async () => {
    const patientName = fakerData.distributor;
    const nextOrderDays = fakerData.nextOrderDays.toString();
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyErrorMsgForScheduleOrder(patientName, nextOrderDays, constantData.SCHEDULE_ORDER_WARNING_MSG);
  });

  test('Verify when user press Alt+C ,Schedule Order tab is open', async () => {
    const patientName = fakerData.distributor;
    const contactNumber = fakerData.contact.toString();
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyScheduleOrderTabIsOpen(patientName, contactNumber, MODULE_NAME.SCHEDULE_ORDER);
  });

  test("Verify future date is disable in Date calender", async () => {
    await salesBillPage.verifyFutureDateIsDisabledInCalender();
  });

  test("Verify when user press Alt+E ,upload prescription drawer is open", async () => {
    const patientName = fakerData.distributor;
    await salesBillPage.verifyPrescriptionElementsVisibleAndSameText(
      patientName,
      testUtils.uploadPrescriptionLabels
    );
  });

  test("Verify all the columns are by default present when user opens Pharmacy app", async () => {
    await salesBillPage.getSalesDefaultColumn();
  });

  test("Verify user is able uncheck selectall checkbox from add column to see all the by default checked columns", async () => {
    await salesBillPage.verifyByDefaultColumns();
  });

  test("Verify the functionality of selectall in add columns", async () => {
    await salesBillPage.verifySelectAllFunctionality();
  });

  test("Verify user is able to add a medicine and check all the functionality of Add columns", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.getSalesDefaultColumn();
    await salesBillPage.verifyByDefaultColumns();
    await salesBillPage.verifySelectAllFunctionality();
  });

  //need Data Test-Id for this test case
  test("Verify user is able to see the exact purchased medicine/product quantity beside the added medicine/product name ", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    let purchaseCurrentQuantity =
      purchaseMedicineResponse.inventoryMedicines[0].medicine.currQuantity;
    //const currQty = await page.locator('[col-id="medicineNameDetailed"]').locator('span').innerText();
  });

  test("Verify user should get a error toast message of 'Patient name is mandatory for return' for saving return sales", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.getFooterLocators().returnButton.click();
    //await expect(salesBillPage.getSearchAndAddMedicineLocator().marginField(1)).toHaveText('0');
    await salesBillPage.addPaymentMode("CASH");
    await salesBillPage.getFooterLocators().saveBill.click({ force: true });
    await expect(
      salesBillPage.getToastMessageLocators().errorToastMessage
    ).toHaveText("Patient name is mandatory for return");
  });

  test("Verify when user saves the product with return mode on, Quantity should be in negative in sales order tab", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.verifyReturnInSalesOrder("TestPatientOne", "CASH");
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicineList.press("Escape");
    await expect(
      salesBillPage.getSearchAndAddMedicineLocator().qtyField(1)
    ).toHaveText("-1");
    await salesBillPage.getFooterLocators().exit_button.click();
    await salesBillPage.closeTab(2);
  });

  test("Verify when user saves the product with return mode on, Total Rupees should be in negative in sales order tab", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    const totalNegativeAmt = await salesBillPage.verifyReturnInSalesOrder('TestPatientOne', 'CASH');
    await salesBillPage.getSearchAndAddMedicineLocator().medicineList.press('Escape');
    await expect(salesBillPage.getPatientLocators().salesOrderNetTotal(1)).toHaveText(totalNegativeAmt);
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicineList.press("Escape");
    await expect(
      salesBillPage.getPatientLocators().salesOrderNetTotal(1)
    ).toHaveText(totalNegativeAmt);
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicineList.press("Escape");
    await expect(
      salesBillPage.getPatientLocators().salesOrderNetTotal(1)
    ).toHaveText(totalNegativeAmt);
    await salesBillPage.getFooterLocators().exit_button.click();
    await salesBillPage.closeTab(2);
  });

  test("Verify when user saves the product with return mode on, the payment mode amount should also be in negative in sales order tab", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    const totalNegativeAmt = await salesBillPage.verifyReturnInSalesOrder(
      "TestPatientOne",
      "CASH"
    );
    await expect(
      salesBillPage.getPaymentDetailsLocators().paymentModeAmount
    ).toHaveText(totalNegativeAmt.toString());
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicineList.press("Escape");
    await salesBillPage.getFooterLocators().exit_button.click();
    await salesBillPage.closeTab(2);
  });

  test("Verify user is not able to see bill summary by clicking Alt + F", async () => {
    await salesBillPage.viewBillSummary();
  });

  test("Verify user is able to see bill summary by clicking Alt + F again", async () => {
    await salesBillPage.viewBillSummary();
    await salesBillPage.viewBillSummary();
  });

  test("Verify user is able to see all the default columns and rows in bill Summary", async () => {
    const billsummay = await salesBillPage
      .getBillSummaryLocators()
      .billSummaryContainer.innerText();
    const billsummayfields = billsummay
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    expect(new Set(billsummayfields)).toEqual(new Set(billSummary));
  });

  test("Verify extra discount is reflected in bill summary before and after the medicine is added ", async () => {
    await salesBillPage.getFooterLocators().extraDiscount.click();
    await salesBillPage
      .getFooterLocators()
      .extraDiscount.fill(fakerData.discount.toFixed(2));
    let extraDiscountValue = await salesBillPage.verifyRowsOnBillSummary(
      "Extra Discount"
    );
    expect(extraDiscountValue).toBe(`₹${fakerData.discount.toFixed(2)}`);
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    extraDiscountValue = await salesBillPage.verifyRowsOnBillSummary(
      "Extra Discount"
    );
    expect(extraDiscountValue).toBe(`₹${fakerData.discount.toFixed(2)}`);
  });

  test("Verify extra discount is added as well as substracted from Total in Bill summary", async () => {
    await salesBillPage.viewBillSummary();
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    const reqAmount = await salesBillPage.getTotalAmount();
    await salesBillPage.verifyExtraDiscountOnTotal(fakerData, reqAmount);
  });

  test("Verify user is able to see the Expiry alert image in bill summary", async () => {
    await expect(
      salesBillPage.getBillSummaryLocators().expiryAlertImage
    ).toHaveAttribute("src", "/static/media/ad1.f0c66cf83222a42e177b.jpg");
  });

  test("Verify user is able to get bill summary for multiple medicine as a sum of total of individual medicine added", async ({
    request,
  }) => {
    await salesBillPage.viewBillSummary();
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.verifySumOfTwoMedicinesTotal(request, token);
  });

  test("Verify user should be able to see Bill summary when user click More details button", async () => {
    await salesBillPage.viewBillSummary();
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.getBillSummaryLocators().billDetailButton.click();
    await expect(
      salesBillPage.getBillSummaryLocators().billDetailButton
    ).toHaveText("AltFLess Details");
  });

  test("Verify user should not be able to see Bill summary when user click less details button", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.getBillSummaryLocators().billDetailButton.click();
    await expect(
      salesBillPage.getBillSummaryLocators().billDetailButton
    ).toHaveText("AltFMore Details");
  });

  test("Verify user is able to see 0 in bill total if the added medicine is deleted", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.verifyDeletedMedicineInBillSummary();
  });

  test("Verify user is able to get overall discount percent subtracted in bill summary for Bill level discount Alt+D", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await expect(
      salesBillPage.getSearchAndAddMedicineLocator().qtyInput
    ).toBeFocused();
    const extraDiscountValue =
      await salesBillPage.verifyDiscountpercentInBillSummary(fakerData);
    expect(extraDiscountValue).toBe(`₹${fakerData.discount}.00`);
  });

  test("Verify exact Margin is reflected in bill summary after the medicine is added ", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    const marginPer = await salesBillPage
      .getSearchAndAddMedicineLocator()
      .marginField(1)
      .innerText();
    const marginPerValue = await salesBillPage.verifyRowsOnBillSummary(
      "Margin (%)"
    );
    expect(marginPerValue).toBe(`${marginPer}`);
  });

  test("Verify exact Bill Amount is reflected in bill summary after the medicine is added ", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await scrollHorizontally(salesBillPage.page, 2000);
    const itemLevelMrp = await salesBillPage
      .getSearchAndAddMedicineLocator()
      .mrpField(1)
      .innerText();
    const billAomuntValue = await salesBillPage.verifyRowsOnBillSummary(
      "Bill Amount"
    );
    const itemLevelTotalNumber = Number(itemLevelMrp.replace(/[₹,]/g, ""));
    const formattedItemLevelMrp = new Intl.NumberFormat().format(
      itemLevelTotalNumber
    );
    expect(billAomuntValue).toBe(`₹${formattedItemLevelMrp}.00`);
  });

  test("Verify Exact Quantity is reflected in Bill Summary after the medicine is added ", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .qtyInput.press("Enter");
    const billQtyValue = await salesBillPage.verifyRowsOnBillSummary(
      "Items/Qty"
    );
    expect(billQtyValue).toContain(`1/1`);
  });

  test("Verify user is getting 'Please add a product to view Substitutes' when there is no medicine to Substitute", async () => {
    await salesBillPage.page.locator("body").press("Alt+s");
    await expect(
      salesBillPage.getToastMessageLocators().warnToastMessage
    ).toHaveText(warnMessageList().getSubstituteErrorMessage);
  });

  test("Verify user is able to view Substitute medicine by clicking Alt + S", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    //await salesBillPage.add_substitute_medicine();
  });

  //there is bug in substitute medicine
  test.skip("Verify user is able to search substitute medicine and add it ", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.search_substitute_medicine();
  });

  test("Verify user is able to select Cash mode and save bill and check payment details ", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.addAndGetPatient("TestPatientOne");
    await expect(salesBillPage.getFooterLocators().paymentMode).toHaveValue(
      "CASH"
    );
    await salesBillPage.addPaymentModeAndSave("CASH");
    await salesBillPage.closeTab(2);
  });

  test("Verify user is able to select UPI mode and save bill and check all the payment details", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.addAndGetPatient("TestPatientOne");
    await salesBillPage.addRefPaymentModeAndSave(
      "UPI",
      "TestPatientOne",
    );
    await salesBillPage.closeTab(2);
  });

  test("Verify user is able to select CARD mode and save bill and check all the payment details ", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.addAndGetPatient("TestPatientOne");
    await salesBillPage.addRefPaymentModeAndSave(
      "CARD",
      "TestPatientOne",
    );
    await salesBillPage.closeTab(2);
  });

  test("Verify user is able to select CHEQUE mode and save bill and check all the payment details", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.addAndGetPatient("TestPatientOne");
    await salesBillPage.addChequePaymentModeAndSave(
      "CHEQUE",
      "TestPatientOne",
    );
    await salesBillPage.closeTab(2);
  });

  test("Verify user is able to select NEFT mode and save bill and check all the payment details", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.addAndGetPatient("TestPatientOne");
    await salesBillPage.addOtherPaymentModeAndSave(
      "NEFT",
      "TestPatientOne",
    );
    await salesBillPage.closeTab(2);
  });

  test("Verify user is able to select RTGS mode and save bill and check all the payment details", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.addAndGetPatient("TestPatientOne");
    await salesBillPage.addOtherPaymentModeAndSave(
      "RTGS",
      "TestPatientOne",
    );
    await salesBillPage.closeTab(2);
  });

  test("Verify user is able to select IMPS mode and save bill and check all the payment details ", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.addAndGetPatient("TestPatientOne");
    await salesBillPage.addOtherPaymentModeAndSave(
      "RTGS",
      "TestPatientOne",
    );
    await salesBillPage.closeTab(2);
  });

  test("Verify user is able to select PAYTM mode and save bill and check all the payment details ", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.addAndGetPatient("TestPatientOne");
    await salesBillPage.addRefPaymentModeAndSave(
      "PAYTM",
      "TestPatientOne",
    );
    await salesBillPage.closeTab(2);
  });

  test("Verify user is able to select PHONEPE mode and save bill and check all the payment details ", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.addAndGetPatient("TestPatientOne");
    await salesBillPage.addRefPaymentModeAndSave(
      "PHONEPE",
      "TestPatientOne",
    );
    await salesBillPage.closeTab(2);
  });

  test("Verify user is able to select GPAY mode and save bill and check all the payment details ", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.addAndGetPatient("TestPatientOne");
    await salesBillPage.addRefPaymentModeAndSave(
      "GPAY",
      "TestPatientOne",
    );
    await salesBillPage.closeTab(2);
  });

  test("Verify user is able to select MOBIKWIK mode and save bill and check all the payment details", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.addAndGetPatient("TestPatientOne");
    await salesBillPage.addRefPaymentModeAndSave(
      "MOBIKWIK",
      "TestPatientOne",
    );
    await salesBillPage.closeTab(2);
  });

  test("Verify user is able to select MULTI mode and save bill and check all the payment details", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.addAndGetPatient("TestPatientOne");
    await salesBillPage.addPaymentModeAndSave("MULTI");
    await salesBillPage.closeTab(2);
  });

  //need to discuss
  test("Verify user is able to select CREDIT mode and save bill and check all the payment details", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.addAndGetPatient(fakerData.personName);
    await salesBillPage.addCreditPaymentMode("CREDIT", fakerData);
    await salesBillPage.closeTab(1);
  });

  test("Verify user is able to get all the Payment mode with details for Multi-Payment mode", async () => {
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.addAndGetPatient("TestPatientOne");
    await salesBillPage.multiPaymentModes("MULTI");
  });

  test("Verify functionality of Upload Prescription", async () => {
    const patientName = fakerData.distributor;
    await salesBillPage.verifyUploadPrescription(patientName);
  });

  test("Validate that the selection count becomes zero after checkboxes are deselected on prescription", async () => {
    const patientName = fakerData.distributor;
    await salesBillPage.validateCountBecomesZeroOnDeselect(patientName);
  });

  test("Validate that prescription is not displayed after deselecting checkbox on prescription", async () => {
    const patientName = fakerData.distributor;
    await salesBillPage.validatePrescriptionNotVisibleOnUncheck(patientName);
  });

  test("Verify columns and values are displayed on Frequently Bought Medicine on patient profile ", async () => {
    const patientName = fakerData.distributor;
    const contact = fakerData.contact.toString();
    const DoctorName = fakerData.doctorName;
    const discountPercent = fakerData.saleDiscount.toString();
    const extraDisc = 10;
    const remarks = fakerData.remark;
    const expectedDate = getCurrentDate();
    const expectedShort = expectedDate.replace(/(\d{4})$/, y => y.slice(-2));
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    const salesResponse = await salesBillPage.salesMedicineWithAllInputFields(patientName, DoctorName, discountPercent, extraDisc, remarks, constantData.SUCCESSFULL_SALES_TOAST_MSG);
    await salesBillPage.addAndGetPatientWithContactNumber(patientName, contact);
    await salesBillPage.getPatientLocators().patientSearch.click();
    await page.keyboard.press('Alt+5');
    await salesBillPage.validateFrequentlyBoughtProductColumns(testUtils.scheduleOrderColumns);
    await salesBillPage.verifyValuesOnFrequentlyBoughtProduct(getMedicineResponse.medicineNameDetailed, '1', expectedShort, '1', salesResponse.invoice);
    await page.keyboard.press('Escape');
  });

  test("Verify columns and values are displayed on Schedule Order on patient profile ", async () => {
    const patientName = fakerData.distributor;
    const contact = fakerData.contact.toString();
    const scheduleDays = fakerData.nextOrderDays;

    const expectedStartDate = getCurrentDate();
    const expectedEndDate = addScheduleDaysToCurrentDate(expectedStartDate, scheduleDays);
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    const salesResponse = await salesBillPage.salesMedicineWithScheduleDays(patientName, contact, scheduleDays, constantData.SUCCESSFULL_SCHEDULE_TOAST_MSG);
    await salesBillPage.addAndGetPatientWithContactNumber(patientName, contact);
    await salesBillPage.getPatientLocators().patientSearch.click();
    await page.keyboard.press('Alt+5');
    await salesBillPage.validateScheduleOrderColumns(testUtils.scheduleOrderColumns);
    await salesBillPage.verifyValuesOnScheduleOrder(salesResponse.scheduledOrderId, expectedStartDate, expectedEndDate, getMedicineResponse.medicineNameDetailed);
    await page.keyboard.press('Escape');
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.addAndGetPatientWithContactNumber(patientName, contact);
    await salesBillPage.getPatientLocators().patientSearch.click();
    await page.keyboard.press("Alt+5");
    await salesBillPage.validateScheduleOrderColumns(testUtils.scheduleOrderColumns);
    await salesBillPage.verifyValuesOnScheduleOrder(
      salesResponse.scheduledOrderId,
      expectedStartDate,
      expectedEndDate,
      getMedicineResponse.medicineNameDetailed
    );
    await page.keyboard.press("Escape");
  });

  test("User should be able to search doctor by typing 3 valid letters and then doctor name should appear in the list on modal", async () => {
    await salesBillPage.openDoctorList(doctorDetailsResponse.doctorName);
    await page.keyboard.press("Escape");
  });

  test("If doctor is not present 'Seems like a new Doctor' message should appear", async () => {
    await salesBillPage.openDoctorList(faker.person.fullName(), true);
    await page.keyboard.press("Escape");
  });

  test("Verify after pressing enter doctor name  should come in doctor field", async () => {
    await salesBillPage.verifyDoctorNameInDoctorField(
      saveDoctorResponse.doctorName
    );
  });

  test("Doctor should get highlighted by typing 3 valid letters in doctor list", async () => {
    await salesBillPage.firstHighlightedDoctor(saveDoctorResponse.doctorName);
    await page.keyboard.press("Escape");
  });

  test("Verify edit button should appear after adding a doctor", async () => {
    await salesBillPage.verifyDoctorNameInDoctorField(
      saveDoctorResponse.doctorName
    );
    await page.waitForLoadState("networkidle");
    await expect(
      page.getByTestId(doctorLocator.EDIT_DOCTOR_BUTTON)
    ).toBeVisible();
  });

  test("If doctor is present in list then doctor details should appear", async () => {
    await salesBillPage.verifyDoctorDetailsInList(saveDoctorResponse);
  });

  test("Verify after entering on ADD button doctor details section should open", async () => {
    await salesBillPage.addDoctorAutoComplete();
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
  });

  test("Verify search term in doctor name in doctor details section", async () => {
    await salesBillPage.verifySearchTermInDoctorName();
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
  });

  test("Verify doctor details should be saved when user add new doctor", async () => {
    await salesBillPage.saveDoctorIfNotPresent();
  });

  test("Verify after clicking edit button doctor details Autocomplete should open", async () => {
    await salesBillPage.verifyDoctorNameInDoctorField(
      saveDoctorResponse.doctorName
    );
    await salesBillPage.verifyEditAutocomplete();
    await page.keyboard.press("Escape");
  });

  test("Verify after clicking edit button doctor details Autocomplete should open with doctor details", async () => {
    await salesBillPage.verifyDoctorNameInDoctorField(
      saveDoctorResponse.doctorName
    );
    await salesBillPage.verifyEditAutocomplete();
    await salesBillPage.verifyEditDoctorDetails(saveDoctorResponse);
    await page.keyboard.press("Escape");
  });

  test("Verify doctor details should be saved when user edit doctor", async () => {
    await salesBillPage.verifyDoctorNameInDoctorField(
      saveDoctorResponse.doctorName
    );
    await salesBillPage.verifyEditAutocomplete();
    await salesBillPage.verifyEditDoctorDetails(saveDoctorResponse, true);
    await page.keyboard.press("Escape");
  });

  test("When an autocomplete is open after pressing ALT+T focus should go to +ADD button", async () => {
    await salesBillPage.openDoctorList(doctorDetailsResponse.doctorName);
    await page
      .getByText(doctorDetailsResponse.doctorName.slice(0, 3), {
        exact: true,
      })
      .click();
    await page.keyboard.press("Alt+t");
    await expect(
      page.getByRole("gridcell", {
        name: "+Add " + doctorDetailsResponse.doctorName.slice(0, 3),
      })
    ).toBeVisible();
    await expect(
      page.getByRole("gridcell", {
        name: "+Add " + doctorDetailsResponse.doctorName.slice(0, 3),
      })
    ).toHaveCSS("background-color", "rgb(67, 77, 249)");
    await page.keyboard.press("Escape");
  });

  test("Verfy after saving the doctor 'Doctor updated successfully' toast comes", async () => {
    const doctorName = faker.person.fullName();
    await salesBillPage.openDoctorList(doctorName, true);
    await page.keyboard.press("Enter");
    await salesBillPage.saveDoctorIfNotPresent(doctorName, true);
  });

  test("Verify if a medicine is selected and user saves bill then that medicine should open in another sales tab", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.verifyNewSalesBill();
  });
  test("Verify toast message when clicked on save button to save patient without patient name", async () => {
    await salesBillPage.verifyPatientNameAutoPopulated();
    await salesBillPage.verifyPatientNameErrorToastMessage();
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
  });

  test("Verify toast message when clicked on save button to save patient with invalid phone number", async () => {
    await salesBillPage.verifyPatientPhoneNumberErrorToastMessage();
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
  });

  test("Verify edit button visible on right of the patient filed after patient is selected", async () => {
    await salesBillPage.savePatient();
    await expect(
      salesBillPage.getSalesActorLocator().edit_patient_icon
    ).toBeVisible();
  });

  test("Verify edit patient autocomplete opens when clicked on edit button on patient field", async () => {
    await salesBillPage.savePatient();
    await expect(
      salesBillPage.getSalesActorLocator().edit_patient_icon
    ).toBeVisible();
    await salesBillPage.getSalesActorLocator().edit_patient_icon.click();
    await expect(
      salesBillPage.getPatientEditLocator().editPatientContainer
    ).toBeVisible();
    await page.keyboard.press("Escape");
  });

  test("Verify tb tab opens when TB Details checkbox is checked", async () => {
    await salesBillPage.verifyPatientNameAutoPopulated();
    await salesBillPage
      .getPatientEditLocator()
      .editPatientTbDetailsCheckbox.click();
    await expect(
      salesBillPage.getPatientEditLocator().editPatientTbDetailsTab
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
  });

  test("Verify Diagnosed on, Treatement from and Prescription date fields are autofilled with today's date", async () => {
    await salesBillPage.verifyPatientNameAutoPopulated();
    await salesBillPage
      .getPatientEditLocator()
      .editPatientTbDetailsCheckbox.click();
    await salesBillPage
      .getPatientEditLocator()
      .editPatientTbDetailsTab.waitFor({ state: "visible" });
    await salesBillPage.verifyDiagnosedOnTreatementFromAndPrescriptionDateFields();
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
  });

  test("Verify user should get Error toast message if TB Details kept blank", async () => {
    await salesBillPage.verifyPatientNameAutoPopulated();
    await salesBillPage
      .getPatientEditLocator()
      .editPatientTbDetailsCheckbox.click();
    await salesBillPage
      .getPatientEditLocator()
      .editPatientTbDetailsTab.waitFor({ state: "visible" });
    await salesBillPage.verifyTBDetailsErrorToastMessage();
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
  });

  test("Verify patient level discount should be autofilled in the discount when patient selected", async () => {
    await salesBillPage.verifyPatientLevelDiscountAutofilled();
  });

  test("Verify columns and its values on active promise order", async () => {
    const patient = fakerData.distributor;
    const contact = fakerData.contact.toString();
    await salesBillPage.verifyPromiseOrderModelOpen();
    await salesBillPage.verifyPromiseOrderMedicineSearch(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.getPatientLocators().patientSearch.click();
    await page.keyboard.press('Alt+5');
    await salesBillPage.verifyColumnsOnActivePromiseOrder(testUtils.promiseOrderColumns);
    const expectedDate = getCurrentDate();
    await salesBillPage.verifyValuesOnActivePromiseOrder(getMedicineResponse.medicineNameDetailed, expectedDate, '1', '0', PROMISEORDERSTATUS.STATUS);
    await page.keyboard.press('Escape');

  });

  test("Verify toast msg is displayed when user try to resolve promise order without selecting the product", async () => {
    const patient = fakerData.distributor;
    const contact = fakerData.contact.toString();
    await salesBillPage.verifyPromiseOrderModelOpen();
    await salesBillPage.verifyPromiseOrderMedicineSearch(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.getPatientLocators().patientSearch.click();
    await page.keyboard.press('Alt+5');
    await salesBillPage.verifyPromiseOrderWarningMsg(constantData.PROMISE_ORDER_WARNING_MSG);
    await page.keyboard.press('Escape');
  });

  test("Verify toast msg is displayed when user try to resolve promise order with selecting the product", async () => {
    const patient = fakerData.distributor;
    const contact = fakerData.contact.toString();
    await salesBillPage.verifyPromiseOrderModelOpen();
    await salesBillPage.verifyPromiseOrderMedicineSearch(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.getPatientLocators().patientSearch.click();
    await page.keyboard.press('Alt+5');
    await salesBillPage.verifyPromiseOrderResolveMsg(constantData.PROMISE_ORDER_RESOLVE_SUCCESS_MSG);
    await page.keyboard.press('Escape');
  });

  test("Verify toast msg is displayed when user try to delete promise order with selecting the product", async () => {
    const patient = fakerData.distributor;
    const contact = fakerData.contact.toString();
    await salesBillPage.verifyPromiseOrderModelOpen();
    await salesBillPage.verifyPromiseOrderMedicineSearch(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.getPatientLocators().patientSearch.click();
    await page.keyboard.press('Alt+5');
    await salesBillPage.verifyPromiseOrderDeleteMsg(constantData.PROMISE_ORDER_DELETE_MSG);
    await page.keyboard.press('Escape');
  });

  test("Verify toast msg is displayed when user try to delete promise order without selecting the product", async () => {
    const patient = fakerData.distributor;
    const contact = fakerData.contact.toString();
    await salesBillPage.verifyPromiseOrderModelOpen();
    await salesBillPage.verifyPromiseOrderMedicineSearch(
      getMedicineResponse.medicineNameNospace
    );
    await salesBillPage.getPatientLocators().patientSearch.click();
    await page.keyboard.press('Alt+5');
    await salesBillPage.verifyPromiseOrderWarningMsgForDelete(constantData.PROMISE_ORDER_WARNING_MSG);
    await page.keyboard.press('Escape');
  });

  test("Verify added service charge is reflected in bill summary", async () => {
    const serviceItem = addServiceResponse.productName;
    const mrp = addServiceResponse.mrp;
    salesBillPage.verifyServiceChargeReflectOnBillSummary(serviceItem, mrp);
  });

  test("Verify when user sales medicine on credit ,outstanding amount should be displayed on bill summary ", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    const patient = fakerData.distributor;
    const contactNumber = fakerData.contact.toString();
    await salesBillPage.addAndGetPatientWithContactNumber(patient, contactNumber);
    await salesBillPage.verifyOutstandingAmountOnBillSummary(getMedicineResponse.medicineNameNospace, patient, contactNumber);
  });

  test("Verify when user sales medicine on credit ,outstanding amount should be displayed on patient details drawer ", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    const patient = fakerData.distributor;
    const contactNumber = fakerData.contact.toString();
    await salesBillPage.addAndGetPatientWithContactNumber(patient, contactNumber);
    await salesBillPage.verifyOutstandingAmountOnPatientDetails(getMedicineResponse.medicineNameNospace, patient);
  });

  test("Verify user is able to set credit limit", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    const patient = fakerData.distributor;
    const contactNumber = fakerData.contact.toString();
    await salesBillPage.addAndGetPatientWithContactNumber(patient, contactNumber);
    await salesBillPage.verifyUserIsAbleToSetCreditLimit();
  });

  test('Verify when user upload invalid prescription ,toast msg is displayed', async () => {
    const patientName = fakerData.distributor;
    await salesBillPage.validateToastForInvalidPrescriptionUpload(patientName);
  });

  test('Verify when user press Control plus I ,product info drawer is open', async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyProductInfoDrawerIsOpen(getMedicineResponse.medicineNameDetailed);
  });

  test('Verify toast msg when user add product in shortbook from Product info drawer', async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.validateToastMsgForShortbook();
  });

  test('Verify toast msg when user update product from Product info drawer', async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.validateToastMsgForUpdateProduct();
  });

  test('Verify when user press Control plus G, merge product drawer is open', async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.validateMergeProductDrawerIsOpen();
  });

  test("varify the using of keyboard shortcut ctrl+O product added in short book", async () => {
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameDetailed
    );
    await page.waitForLoadState("networkidle");
    const autoComplete =
      salesBillPage.getSearchAndAddMedicineLocator()
        .sales_medicine_autocomplete;
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicine_details.click();
    await autoComplete.waitFor({ state: "visible" });
    await page.keyboard.press("Enter");

    await page.getByTestId(salesGridLocator.SALES_MEDICINE_GRID).click();
    await page
      .getByTestId(salesGridLocator.SALES_MEDICINE_GRID)
      .press("Control+o");

    const toast = page.getByTestId(
      salesBillToastLocator.ADD_TO_SHORT_BOOK_SUCCESS
    );
    await toast.waitFor({ state: "visible" });
    await expect(toast).toBeVisible();
    await expect(toast).toContainText(
      salesBillToastLocator.ADD_TO_SHORT_BOOK_MESSAGE
    );
  });

  test("varify Please add product toast when user clicked Print and Save button.", async () => {
    await page.getByTestId(salesBillToastLocator.PRINT_AND_SAVE_BUTTON).click();
    const toast = page.getByTestId(
      salesBillToastLocator.PLEASE_ADD_PRODUCT_ERROR_TOAST
    );
    await toast.waitFor({ state: "visible" });
    await expect(toast).toBeVisible();
    await expect(toast).toContainText(
      salesBillToastLocator.PLEASE_ADD_PRODUCT_ERROR_MESSAGE
    );
  });

  test("shows keyboard shortcuts modal and verifies its content when Ctrl+L is pressed", async () => {
    await commonFieldPage.openGlobalKeyboardShortcuts();
  });

  test("Verify user should be able to change the medicine by clicking on product", async ({
    request,
  }) => {
    await salesBillPage.verifyMedicineChange(
      request,
      token,
      getMedicineResponse
    );
  });

  test("Verify patient should be selected and alt + m promise order model should be visible", async () => {
    await salesBillPage.verifyPromiseOrderModelOpen();
    await page
      .getByTestId(salesPromiseOrderLocator.AUTOCOMPLETE_CLOSE_ICON)
      .click();
  });

  test("Verify promise order model open that time focus should be on product input field", async () => {
    await salesBillPage.verifyPromiseOrderModelOpen();
    await expect(
      page.getByTestId(salesPromiseOrderLocator.PROMISE_ORDER_PRODUCT_INPUT)
    ).toBeFocused();
    await page.keyboard.press("Escape");
  });

  test("Verify promise order model open that time if user press delete button but not any product is selected then it should show toast message", async () => {
    await salesBillPage.verifyPromiseOrderModelOpen();
    await page
      .getByTestId(salesPromiseOrderLocator.PROMISE_ORDER_DELETE_BUTTON)
      .click();
    const deleteError = page.getByTestId(
      salesBillToastLocator.PROMISE_ORDER_DELETE_ERROR
    );
    await deleteError.waitFor({ state: "visible" });
    await expect(deleteError).toBeVisible();
    await expect(deleteError).toContainText(
      salesBillToastLocator.PROMISE_ORDER_DELETE_ERROR_MESSAGE
    );
    await page.keyboard.press("Escape");
  });

  test("Verify promise order model open that time patient name should be visible same as selected patient", async () => {
    const patient = await salesBillPage.verifyPromiseOrderModelOpen();
    await page.waitForLoadState("networkidle");
    const patientNameElement = page.getByTestId(
      salesPromiseOrderLocator.PROMISE_ORDER_PATIENT_NAME
    );
    const patientNameValue = await patientNameElement.inputValue();
    await expect(patientNameElement).toHaveValue(patient?.patientName || "");
    await page.keyboard.press("Escape");
  });

  test("Verify promise order model opens with Alt+M and closes with close icon", async () => {
    await salesBillPage.verifyPromiseOrderModelOpen();
    await page
      .getByTestId(salesPromiseOrderLocator.AUTOCOMPLETE_CLOSE_ICON)
      .click();
    await expect(
      page.getByTestId(salesPromiseOrderLocator.PROMISE_ORDER_WRAPPER)
    ).not.toBeVisible();
  });

  test("if user save promise order without selecting any medicine then it should show toast message", async () => {
    await salesBillPage.verifyPromiseOrderModelOpen();
    await page
      .getByTestId(salesPromiseOrderLocator.PROMISE_ORDER_SAVE_BUTTON)
      .click();
    await page
      .getByTestId(salesPromiseOrderLocator.PROMISE_ORDER_SAVE_BUTTON)
      .click();
    await expect(
      page.getByTestId(
        salesPromiseOrderLocator.PROMISE_ORDER_SAVE_PRODUCT_ERROR
      )
    ).toHaveText(
      salesBillToastLocator.PROMISE_ORDER_SAVE_PRODUCT_ERROR_MESSAGE
    );
    await page.keyboard.press("Escape");
    await page
      .getByTestId(salesPromiseOrderLocator.AUTOCOMPLETE_CLOSE_ICON)
      .click();
  });

  test("Verify promise order model opens and medicine input field should be search medicine", async () => {
    await salesBillPage.verifyPromiseOrderModelOpen();
    await salesBillPage.verifyPromiseOrderMedicineSearch(
      getMedicineResponse.medicineNameNospace
    );
    await page
      .getByTestId(salesPromiseOrderLocator.AUTOCOMPLETE_CLOSE_ICON)
      .click();
  });

  test("Verify Promise order will be saved and show success toast", async () => {
    await salesBillPage.verifyPromiseOrderModelOpen();
    await salesBillPage.verifyPromiseOrderMedicineSearch(
      getMedicineResponse.medicineNameNospace
    );
    await page
      .getByTestId(salesPromiseOrderLocator.PROMISE_ORDER_SAVE_BUTTON)
      .click();
    await expect(
      page.getByTestId(salesBillToastLocator.PROMISE_ORDER_SAVE_SUCCESS)
    ).toBeVisible();
    await expect(
      page.getByTestId(salesBillToastLocator.PROMISE_ORDER_SAVE_SUCCESS)
    ).toHaveText(salesBillToastLocator.PROMISE_ORDER_SAVE_SUCCESS_MESSAGE);
  });

  test("Verify promise order model opens and medicine search and product delete that time focus should be on medicine input field", async () => {
    await salesBillPage.verifyPromiseOrderModelOpen();
    await salesBillPage.verifyPromiseOrderMedicineSearch(
      getMedicineResponse.medicineNameNospace
    );
    await page.keyboard.press("ArrowDown");
    await page.waitForLoadState("networkidle");
    await page
      .getByTestId(salesPromiseOrderLocator.PROMISE_ORDER_DELETE_BUTTON)
      .click();
    await expect(
      page.getByTestId(salesPromiseOrderLocator.PROMISE_ORDER_PRODUCT_INPUT)
    ).toBeFocused();
    await page
      .getByTestId(salesPromiseOrderLocator.AUTOCOMPLETE_CLOSE_ICON)
      .click();
  });

  test("Verify Product total after applied discount on bill level", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    const extraDisc = fakerData.saleDiscount;
    await salesBillPage.verifyProductTotalAfterDiscount(extraDisc);

  });

  test("Verify maximum discount is set from product info drawer", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    const extraDisc = fakerData.saleDiscount;
    await salesBillPage.verifyMaxDiscountIsSetFromProductInfo(extraDisc);

  });

  test("Verify maximum discount set from product info is set on bill level for that medicine", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    const extraDisc = fakerData.saleDiscount;
    await salesBillPage.verifyMaxDiscountIsSetFromProductInfo(extraDisc);
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyMedicineLevelDiscountIsAppliedOnRowLevel(extraDisc);
  });

  test("verify fields are disabled on margin section on Product Info drawer", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyFieldIsDisabledOnMarginSection();
    medicineDetailsByIdResponse.hsnCode
    medicineDetailsByIdResponse.markup
    medicineDetailsByIdResponse.sellingPrice
    medicineDetailsByIdResponse.discPer
  });

  test("verify data on margin section on Product Info drawer", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    const hsn = medicineDetailsByIdResponse.hsnCode;
    const markup = medicineDetailsByIdResponse.markup;
    const sellingPrice = medicineDetailsByIdResponse.sellingPrice;
    const discPer = medicineDetailsByIdResponse.discPer;
    await salesBillPage.verifyDataOnMarginSection(hsn, markup, sellingPrice, discPer);
  });

  test("verify maximum stock warning msg on Product Info drawer", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyWarningMsgForMaximumStock();
  });

  test("update details of product on general details and verify data", async () => {
    const shortName = fakerData.shortName;
    const gst = fakerData.gst;
    const rack = fakerData.rack;
    const minimumStock = fakerData.minimumStock;
    const maximumStock = fakerData.maximumStock;
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.updateAndVerifyGeneralDetailsOfProduct(getMedicineResponse.medicineNameNospace, shortName, gst, rack, minimumStock, maximumStock);
  });

  test("verify when product is not fucused, product info drawer should not open when user press Control + I", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyProductDrawerNotOpenWithoutFocus();
  });

  test("verify items type and packaging quantity on general details is disabled on Product Info drawer", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyProductItemTypeAndPackingQuantityDisabled();
  });

  test("verify if is loose checkbox is checked on general medicine details,loose column should be editable for that medicine on sales tab", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyLooseColumnEditableWhenCheckboxChecked(getMedicineResponse.medicineNameNospace);
  });

  //This test is failing as of now
  test("verify if is loose checkbox is unchecked on general medicine details,loose column should be disabled for that medicine on sales tab", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyLooseColumnIsDisabledWhenCheckboxUnchecked(getMedicineResponse.medicineNameNospace);
  });

  test("verify data on merge product", async () => {
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyDataOnMergeProduct(getMedicineResponse.medicineNameDetailed);
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
  });

  test("verify data on Transaction on Product Info", async () => {
    const distributors = medicineDetailsResponse.distributors || [];
    const distributorNames: string[] = distributors.map((d: any) => d.distributorName);
    const effectiveCostPrices = distributors.map(dist => dist.effectiveCostPrice);
    const mrpList = distributors.map(dist => dist.mrp);
    const invDataList = distributors.map(dist => dist.invData);
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyDataAndColumnOnTransactionsSection(testUtils.transactionColumns, distributorNames, effectiveCostPrices, mrpList, invDataList);
    await page.keyboard.press("Escape");
  });

  test("verify data on Substitute on Product Info", async () => {
    const substituteList = medicineDetailsResponse.substitute || [];
    const medicineNames = substituteList.map(item => item.medicineNameDetailed);
    const manufacturers = substituteList.map(item => item.manufacturer);
    const packings = substituteList.map(item => item.packing);
    const categories = substituteList.map(item => item.categoryName);
    const rack = substituteList.map(item => item.rack);
    const mrp = substituteList.map(item => item.mrp);
    const batchExpiry = substituteList.map(item => item.batchExpiry);
    const currQuantity = substituteList.map(item => item.currQuantity);
    await salesBillPage.searchAndGetmedicine(getMedicineResponse.medicineNameNospace);
    await salesBillPage.verifyDataAndColumnOnSubstituteSection(testUtils.substitutesColumns, medicineNames, manufacturers, packings, categories, rack, mrp, batchExpiry, currQuantity);
    await page.keyboard.press("Escape");
  });
  
  test("Verify patient details autofilled when patient details autocomplete opens", async () => {
    await salesBillPage.getSalesActorLocator().patient_input.fill(savePatientResponse.patientName);
    await page.waitForLoadState("networkidle");
    await page.keyboard.press("Enter");
    await salesBillPage.getSalesActorLocator().edit_patient_icon.click();
    await salesBillPage.verifyPatientDetails(savePatientResponse);
    await page.keyboard.press("Escape");
  });

  test("Verify error message when try to save patient with invalid gstin", async () => {
    await salesBillPage.verifyGstinValidation(fakerData.invalidGstin);
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
  });


  test("Verify if Saving sales bill in required password is enabled then user is able to get the password model before saving the sales bill", async () => {
    await commonFieldPage.openConfigurationTab(8)
    const passwordOnSavingSalesBillCheckbox = await salesBillPage.getConfigLocator().configSalesPasswordOnSalesBill
    const forcePatientNameCheckbox = await salesBillPage.getConfigLocator().forcePatientName
    if(!await passwordOnSavingSalesBillCheckbox.isChecked()){
      await passwordOnSavingSalesBillCheckbox.click({force: true})
    }
    await salesBillPage.closeTab(2)
    await commonFieldPage.openConfigurationTab(2)
    if( await forcePatientNameCheckbox.isChecked()){
      await forcePatientNameCheckbox.click({force: true})
    }
    await salesBillPage.closeTab(2)
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    await page.waitForLoadState('load')
    await salesBillPage.getSalesActorLocator().save_bill_button.click()
    await page.waitForLoadState('networkidle')
    await page.getByTestId(commonLocator.MODAL_PASSWORD).click();
    await page.keyboard.press('Escape')
    await commonFieldPage.openConfigurationTab(8)
    await passwordOnSavingSalesBillCheckbox.click({force: true})
    await salesBillPage.closeTab(2)
  })

  test("Verify if Enable Service Items is enabled then user is able to add service items in the sales bill", async () => {
    await commonFieldPage.openConfigurationTab(2)
    const enableServiceItemsCheckbox = await salesBillPage.getConfigLocator().configSalesEnableServiceItems
    if(!await enableServiceItemsCheckbox.isChecked()){
      await enableServiceItemsCheckbox.click({force: true})
    }
    await salesBillPage.closeTab(2)
    await expect(salesBillPage.getSalesBillFooterLocators().serviceItemAddButton).toBeVisible()
    await commonFieldPage.openConfigurationTab(2)
    if(await enableServiceItemsCheckbox.isChecked()){
      await enableServiceItemsCheckbox.click({force: true})
    }
    await salesBillPage.closeTab(2)
    await expect(salesBillPage.getSalesBillFooterLocators().serviceItemAddButton).toBeHidden()
  })

  test("Verify if Strict Validation for phone number is disabled then user is able to save doctor with invalid phone number", async () => {
    await commonFieldPage.openConfigurationTab(8)
    const strictValidationForPhoneNumberCheckbox = await salesBillPage.getConfigLocator().strictValidationPhoneNumber
    if(await strictValidationForPhoneNumberCheckbox.isChecked()){
      await strictValidationForPhoneNumberCheckbox.click({force: true})
    }
    await salesBillPage.closeTab(2)
    await salesBillPage.saveDoctorIfNotPresent()
  })

  test("Verify if Strict Validation for phone number is enabled then user is not able to save doctor with invalid phone number", async () => {
    await commonFieldPage.openConfigurationTab(8)
    const enableServiceItemsCheckbox = await salesBillPage.getConfigLocator().strictValidationPhoneNumber
    if(!await enableServiceItemsCheckbox.isChecked()){ 
      await enableServiceItemsCheckbox.click({force: true})
    }
    await salesBillPage.closeTab(2)
    await salesBillPage.validateDoctorPhoneNumber(fakerData.personName)
  })

  test("Verify if 'Do you sell an item in loose quantity?' is havinng type Never then user is not able to add medicine in loose", async () => {
   await commonFieldPage.openConfigurationTab(2)
    await salesBillPage.getConfigLocator().salesInLooseQuantity.click();
    const options = salesBillPage.getSearchAndAddMedicineLocator().listbox;
    await expect(options).toHaveCount(3);
    await options.nth(1).click();
    await salesBillPage.closeTab(2)
    await salesBillPage.searchAndGetmedicine(
    getMedicineResponse.medicineNameNospace
    )
    await page.waitForLoadState('load')
    await expect(salesBillPage.getSearchAndAddMedicineLocator().quantityInput).toBeVisible();
    await expect(salesBillPage.getSearchAndAddMedicineLocator().looseInput).toBeHidden();
  })

  test("Verify if 'Do you sell an item in loose quantity?' is havinng type Always then user is  able to add medicine in loose only ", async () => {
    await commonFieldPage.openConfigurationTab(2)
    await salesBillPage.getConfigLocator().salesInLooseQuantity.click();
    const options = salesBillPage.getSearchAndAddMedicineLocator().listbox;
    await expect(options).toHaveCount(3);
    await options.nth(2).click();
    await salesBillPage.closeTab(2)
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    await page.waitForLoadState('load')
    await expect(salesBillPage.getSearchAndAddMedicineLocator().quantityInput).toBeHidden();
    await expect(salesBillPage.getSearchAndAddMedicineLocator().looseInput).toBeVisible();
  })

  test("Verify if 'Do you sell an item in loose quantity?' is havinng type Sometimes then user is able to add medicine in loose and also in quantity", async () => {
    await commonFieldPage.openConfigurationTab(2)
    await salesBillPage.getConfigLocator().salesInLooseQuantity.click();
    const options = salesBillPage.getSearchAndAddMedicineLocator().listbox;
    await expect(options).toHaveCount(3);
    await options.nth(0).click();
    await salesBillPage.closeTab(2)
    await salesBillPage.searchAndGetmedicine(
      getMedicineResponse.medicineNameNospace
    )
    await page.waitForLoadState('load')
    await expect(salesBillPage.getSearchAndAddMedicineLocator().quantityInput).toBeVisible();
    await expect(salesBillPage.getSearchAndAddMedicineLocator().looseInput).toBeVisible();
  })

  test("Verify if on return if 'Force Patient Name on Returns' is enable and patient field is empty then 'Patient name is mandatory for return'  toast should come", async () => {
    await commonFieldPage.openConfigurationTab(2)
    const allowReturnCheckbox = await salesBillPage.getConfigLocator().configSalesAllowReturnCheckbox
    if(!await allowReturnCheckbox.isChecked()){
      await allowReturnCheckbox.click({force: true})
    }
    const forcePatientNameOnReturnsCheckbox = await salesBillPage.getConfigLocator().forcePatientNameOnReturn
    if(!await forcePatientNameOnReturnsCheckbox.isChecked()){
      await forcePatientNameOnReturnsCheckbox.click({force: true})
    }
    await salesBillPage.closeTab(2)
      await salesBillPage.verifyReturnModeOn()
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace
    )
    const autoComplete =
      salesBillPage.getSearchAndAddMedicineLocator().sales_medicine_autocomplete
    await autoComplete.waitFor({ state: 'visible' })
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicine_details.click()
    await page.keyboard.press('Enter')
    await salesBillPage.verifyColurAndReturnArrowSymbol()
    await salesBillPage.getSalesActorLocator().save_bill_button.click()
    await expect(page.getByText(errorMessageList().getPatientNameOnReturnErrorMessage)).toBeVisible();
  })

  test("Verify if on return if 'Force Patient Name on Returns' is enable then patient name is mandatory during saving sales bill", async () => {
    await commonFieldPage.openConfigurationTab(2);
    const allowReturnCheckbox = await salesBillPage.getConfigLocator().configSalesAllowReturnCheckbox
    if(!await allowReturnCheckbox.isChecked()){
      await allowReturnCheckbox.click({force: true})
    }
    const forcePatientNameOnReturnsCheckbox = await salesBillPage.getConfigLocator().forcePatientNameOnReturn
    if(!await forcePatientNameOnReturnsCheckbox.isChecked()){
      await forcePatientNameOnReturnsCheckbox.click({force: true})
    }
    await salesBillPage.closeTab(2)
    await salesBillPage.verifyReturnModeOn()
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace
    )
    const autoComplete =
      salesBillPage.getSearchAndAddMedicineLocator().sales_medicine_autocomplete
    await autoComplete.waitFor({ state: 'visible' })
    await salesBillPage
      .getSearchAndAddMedicineLocator()
      .medicine_details.click()
    await page.keyboard.press('Enter')
    await salesBillPage.verifyColurAndReturnArrowSymbol()
    await salesBillPage.getSalesActorLocator().patient_input.fill(fakerUtils().personName)
    await salesBillPage.getPatientProfileLocators().salesPatientAddButton.click()
    await page.keyboard.press('Enter')
    await page.waitForLoadState('networkidle')
    await page.keyboard.press('ControlOrMeta+s')
    await page.waitForLoadState('networkidle')
    await salesBillPage.getSalesActorLocator().save_bill_button.click()
  })

  test("Verify if 'Force Bill Print' is enabled the only 'Print & Save' button is visible", async () => {
    await commonFieldPage.openConfigurationTab(2)
    const saveSalesBillCheckbox = await salesBillPage.getConfigLocator().salesForcePrintBill
    if(!await saveSalesBillCheckbox.isChecked()){
      await saveSalesBillCheckbox.click({force: true})
    }
    await salesBillPage.closeTab(2)
    await expect(salesBillPage.getSalesActorLocator().save_bill_button).toBeHidden();
    await expect(page.getByTestId(salesBillToastLocator.PRINT_AND_SAVE_BUTTON)).toBeVisible();
    await commonFieldPage.openConfigurationTab(2)
    await saveSalesBillCheckbox.click({force: true})
    await salesBillPage.closeTab(2)
    await expect(page.getByTestId(salesBillToastLocator.PRINT_AND_SAVE_BUTTON)).toBeVisible();
    await expect(salesBillPage.getSalesActorLocator().save_bill_button).toBeVisible();
  })

  test("Verify if 'Allow Credit' is enabled then only credit option should be visible in payment modes otherwise it should not be present in list", async () => {
    await commonFieldPage.openConfigurationTab(2)
    const allowCreditCheckbox = await salesBillPage.getConfigLocator().salesAllowCreditSales
    if(!await allowCreditCheckbox.isChecked()){
      await allowCreditCheckbox.click({force: true})
    }
    await salesBillPage.closeTab(2)
    await salesBillPage.getConfigLocator().salesBillPaymentMode.click();
    const options = salesBillPage.getSearchAndAddMedicineLocator().listbox;
    await expect(options.nth(4)).toBeVisible();
    await commonFieldPage.openConfigurationTab(2)
    await allowCreditCheckbox.click({force: true})
    await salesBillPage.closeTab(2)
    await salesBillPage.getConfigLocator().salesBillPaymentMode.click();
    await expect(options).toBeHidden();
  })  
})
