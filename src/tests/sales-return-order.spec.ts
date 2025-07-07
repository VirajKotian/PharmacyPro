import test, { expect, Page, request } from "@playwright/test"
import { CommonFieldPage } from "../pages/common/common-page"
import { getUserData,  setUserSessionData } from "../utils/user-data"
import { saveDoctor , salesReturnOrderList ,savePatient,stageOrder, saveSalesBill , saveSalesReturnBill } from "../utils/medicine-api"
import { getRandomAvailableMedicine, purchaseMedicine } from "../utils/medicine-api"
import { getDistributorDetails } from "../utils/medicine-api"
import { salesReturnOrdersReportColumns } from "../constants/test-constant"
import { SalesReturnOrderPage } from "../pages/sales/sales-return-order/sales-return-order-page"
import { MODULE_NAME } from "../constants/enums"
import { columnLocators , filterLocators , footerLocators , autocompleteLocators , apiAggregateTests  } from "../pages/sales/sales-return-order/locator"
test.describe.parallel('Verify Sales Return Order data', () => {
  let page: Page
  let commonFieldPage: CommonFieldPage
  let getMedicineResponse: any
  let distributorDetailsResponse: any
  let purchaseMedicineResponse: any
  let saveDoctorResponse: any
  let salesReturnOrderListResponse: any
  let savePatientResponse: any
  let stageOrderResponse: any
  let salesBillResponse: any
  let salesReturnBillResponse: any
  let SalesReturnOrder: SalesReturnOrderPage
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
    commonFieldPage = new CommonFieldPage(page)
    SalesReturnOrder = new SalesReturnOrderPage(page);
  })

  test.beforeEach(async ({ request }) => {
    getMedicineResponse = await getRandomAvailableMedicine(request, token)
    saveDoctorResponse = await saveDoctor(request, token)
    savePatientResponse = await savePatient(request, token)
    distributorDetailsResponse = await getDistributorDetails(request, token)
    purchaseMedicineResponse = await purchaseMedicine(
      request,
      token,
      getMedicineResponse.medicineId,
      distributorDetailsResponse.distributorId
    )
    stageOrderResponse = await stageOrder(request, token, purchaseMedicineResponse, getMedicineResponse, savePatientResponse.patientId)
    salesBillResponse = await saveSalesBill(request, token, stageOrderResponse, savePatientResponse, saveDoctorResponse)
    salesReturnBillResponse = await saveSalesReturnBill(request , token, salesBillResponse);
    salesReturnOrderListResponse = await salesReturnOrderList(request, token)
    await page.keyboard.press('Escape')
    await page.keyboard.press('Control+F3');
    await page.waitForLoadState('networkidle')
  })

  test.afterEach(async () => {
    await commonFieldPage.closeByTabName(MODULE_NAME.SALES_RETURN_ORDER)
  })

  test.afterAll(async () => {
    await page.close()
  })

  test('Sales Return Order Filter Popup with button click', async () => {
    await page.getByTestId(filterLocators.filterButton).click();
    await expect(page.getByTestId(filterLocators.filterContainer)).toBeVisible();
    await page.keyboard.press('Escape');
  })

  test('Sales Return Order Filter Popup with Alt + F', async () => {
    await page.keyboard.press('Alt+F');
    await expect(page.getByTestId(filterLocators.filterContainer)).toBeVisible();
    await page.keyboard.press('Escape');
  })

  test('Sales Return Order columns with button click', async () => {
     await page.getByTestId(columnLocators.columnButton).click();
     await expect(page.getByTestId(columnLocators.columnDrawer)).toBeVisible();
     await page.keyboard.press('Escape');
  })

  test('Sales Return Order columns with Alt + O ', async () => {
    await page.keyboard.press('Alt+O');
    await expect(page.getByTestId(columnLocators.columnDrawer)).toBeVisible();
    await page.keyboard.press('Escape');
   })
   
  test('Sales Return Order Export options dropdown to visible', async () => {
    await SalesReturnOrder.verifyExportOptionsDropdown();
    await expect(page.getByTestId(footerLocators.refreshButton)).toBeVisible();
    await expect(page.getByTestId(footerLocators.totalAmountLabel)).toBeVisible();
    await expect(page.getByTestId(footerLocators.discountLabel)).toBeVisible();
    await page.keyboard.press('Escape');
  });

  test('Sales Return Order verify refresh button api called functionality', async ({request}) => {
      await page.getByTestId(footerLocators.refreshButton).click();
      const response = await salesReturnOrderList(request, token);
      await page.waitForLoadState('networkidle');
      expect(response?.status).toBe("success");
      await page.keyboard.press('Escape');
  })

  test('Sales Return Order verify refresh button api called functionality using keyboard shortcut', async ({request}) => {
      await page.keyboard.press('Alt+R');
      const response = await salesReturnOrderList(request, token);
      await page.waitForLoadState('networkidle');
      expect(response?.status).toBe("success");
      await page.keyboard.press('Escape');
  })

 test('Sales Return Order Filter Field are visible', async () => {
  await page.getByTestId(filterLocators.filterButton).click();
  const filterFields = [
    filterLocators.startDate,
    filterLocators.endDate,
    filterLocators.user,
    filterLocators.paymentModes,
    filterLocators.invoice,
    filterLocators.patient,
    filterLocators.doctor,
    filterLocators.sortBy,
    filterLocators.limit,
    filterLocators.applyFilterButton,
  ];
  for (const testId of filterFields) {
    await expect(page.getByTestId(testId)).toBeVisible();
  }
  await page.keyboard.press('Escape');
});


  test('Sales Return Order Limit Order default value to be 100', async () => {
    await page.getByTestId(filterLocators.filterButton).click();
    await page.getByTestId(filterLocators.limit).click();
    const limitValue = await page.getByTestId(filterLocators.limit).getAttribute('value');;
    await expect(limitValue).toBe('100');
    await page.keyboard.press('Escape');
  })

  test('Sales Return Order end date default value to be current date', async () => {
    await SalesReturnOrder.verifyDefaultEndDate();
    await page.keyboard.press('Escape');
  })

  test('Sales Return Order start date default value to be current date', async () => {
    await SalesReturnOrder.verifyDefaultStartDate();
    await page.keyboard.press('Escape');
  })

  test('Sales Return Order verify Select All Text to be visible in columns drawer', async () => {
    await page.waitForLoadState('networkidle')
    await page.keyboard.press('Alt+O')
    await expect(page.locator('label').filter({ hasText: 'Select All' })).toBeVisible();
    await page.keyboard.press('Escape')
  })

  test('Sales Return Order Delete functionality working or not verfiy', async () => {
    await SalesReturnOrder.verifyDeleteOrderFunctionalityusingcta();
    await page.keyboard.press('Escape');
  })

  test('Sales Return Order Delete functionality working or not verfiy using keyboard', async () => {
    await page.keyboard.press('Delete');
    await SalesReturnOrder.verifyDeleteOrderFunctionalityusingcta();
    await page.keyboard.press('Escape');
  })

  test('Sales Return Order invoice autocomplete to be visible', async () => {
    await page.getByTestId(autocompleteLocators.infoButton).click();
    await expect(page.getByTestId(autocompleteLocators.invoiceAutocomplete)).toBeVisible();
    await page.keyboard.press('Escape');
  })

  test('Sales Return Order invoice autocomplete to be visible using shortcut keys Control + I', async () => {
      await page.keyboard.press('Control+I');
      await expect(page.getByTestId(autocompleteLocators.invoiceAutocomplete)).toBeVisible();
      await page.keyboard.press('Escape');
  })

  test('Sales Return Order invoice autocomplete to be visible using shortcut key Enter', async () => {
      await page.keyboard.press('Enter');
      await expect(page.getByTestId(autocompleteLocators.invoiceAutocomplete)).toBeVisible();
      await page.keyboard.press('Escape');
  })

  test('Sales Return Order invoice autocomplete not to be visible using keyboard key Esc', async () => {
      await page.keyboard.press('Enter');
      await expect(page.getByTestId(autocompleteLocators.invoiceAutocomplete)).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.getByTestId(autocompleteLocators.invoiceAutocomplete)).not.toBeVisible();
      await page.keyboard.press('Escape');
  })

  test('Sales Return Order edit history slide to be visible', async () => {
      await page.getByTestId(autocompleteLocators.infoButton).click();
      await page.getByTestId(autocompleteLocators.viewHistoryButton).click()
      await expect(page.getByTestId(autocompleteLocators.viewHistorySlide)).toBeVisible();
      await page.keyboard.press('Escape');
  })

  test('Sales Return Order edit history slide to be visible using keyboard shortcut', async () => {
      await page.getByTestId(autocompleteLocators.infoButton).click();
      await page.keyboard.press('Alt+E');
      await expect(page.getByTestId(autocompleteLocators.viewHistorySlide).getByText('Edit History')).toBeVisible();
      await page.keyboard.press('Escape');
  })

  test('Sales Return Order edit functionality/button working or not', async () => {
      await page.getByTestId(autocompleteLocators.editButton).click();
      await page.waitForLoadState('networkidle');
      await expect(page.getByTitle('SALES RETURN', { exact: true })).toBeVisible();
      await page.keyboard.press('Escape');
  })

  test('Sales Return Order edit functionality/button working or not using keyboard shortcut', async () => {
      await page.keyboard.press('Control+E');
      await page.waitForLoadState('networkidle');
      await expect(page.getByTitle('SALES RETURN', { exact: true })).toBeVisible();
      await page.keyboard.press('Escape');
  })

  test('Sales Return Order sort by options in filters', async () => {
    await SalesReturnOrder.verifySortByOptions();
    await page.keyboard.press('Escape');
  })

  test('Sales Return Order print functionality', async () => {
      await page.getByTestId(autocompleteLocators.printButton).click();
      await page.waitForLoadState('networkidle');
      await expect(page.locator('div').filter({ hasText: 'Bill printed successfully' }).nth(2)).toBeVisible();
      await page.keyboard.press('Escape');
  })

  test('Sales Return Order print functionality using keyboard', async () => {
      await page.keyboard.press('Control+P');
      await page.waitForLoadState('networkidle');
      await expect(page.locator('div').filter({ hasText: 'Bill printed successfully' }).nth(2)).toBeVisible();
      await page.keyboard.press('Escape');
  })

  test('Sales Return Order verify users are present in dropdown by comapring with users api response', async ({request}) => {
     await SalesReturnOrder.verifyUsersInDropdown(request, token);
     await page.keyboard.press('Escape');
    })

  test('Sales Return Order verify payment mode options', async () => {
    await SalesReturnOrder.verifyPaymentModesOptions();
    await page.keyboard.press('Escape');
  });


  test('Sales Return Order verify total amount in footer with api data' , async () => {
    await SalesReturnOrder.verifyTotalAmountWithApiData(salesReturnOrderListResponse);
    await page.keyboard.press('Escape');
  })

  test('Sales Return Order verify total discount in footer with api data' , async () => {
    await SalesReturnOrder.verifyTotalDiscountWithApiData(salesReturnOrderListResponse);
    await page.keyboard.press('Escape');
  })
  
  test('Sales Return Order verify start date filter functionality', async ({ request }) => {
    await page.keyboard.press('Alt+F');
    const startDate = salesReturnOrderListResponse.result.rows[0].business_date.split('T')[0];
    const formattedStartDate = `${startDate.split('-')[2]}/${startDate.split('-')[1]}/${startDate.split('-')[0]}`;
    await SalesReturnOrder.verifyStartDateFilter(formattedStartDate, request, token);
    await page.keyboard.press('Escape');
  });

  test('Sales Return Order verify start date and end date filter functionality', async ({ request }) => {
    await page.keyboard.press('Alt+F');
    const startDate = salesReturnOrderListResponse.result.rows[0].business_date.split('T')[0];
    const formattedStartDate = `${startDate.split('-')[2]}/${startDate.split('-')[1]}/${startDate.split('-')[0]}`;
    const endDate = salesReturnOrderListResponse.result.rows[salesReturnOrderListResponse.result.rows.length - 1].business_date.split('T')[0];
    const formattedEndDate = `${endDate.split('-')[2]}/${endDate.split('-')[1]}/${endDate.split('-')[0]}`;
    await SalesReturnOrder.verifyStartAndEndDateFilter(formattedStartDate,formattedEndDate, request, token);
    await page.keyboard.press('Escape');
  });
 
  test('Sales Return Order test verify filter functionality using invoice number' , async ({request}) => {
      const initialInvoiceId = salesReturnOrderListResponse.result.rows[0].invoice_id;
      await SalesReturnOrder.verifyInvoiceFilter(initialInvoiceId, request, token);
      await page.keyboard.press('Escape');
  })

  test('Sales Return Order test verify filter functionality of patient field' , async ({request}) => {
      const patientName = salesReturnOrderListResponse.result.rows[0].patient_name;
      const patientId = salesReturnOrderListResponse.result.rows[0].patient_id;
      await SalesReturnOrder.verifyPatientFilter(patientName,patientId, request, token);
      await page.keyboard.press('Escape');
  })

  test('Sales Return Order test verify filter functionality of limit field' , async ({request}) => {
      const initialRowCount = salesReturnOrderListResponse.result.rows.length;
      await SalesReturnOrder.verifyLimitFilter(initialRowCount ,request , token);
      await page.keyboard.press('Escape');
  })

  test('Sales Return Order test verify filter functionality of payment mode', async ({request})  => {
    const paymentMedium = salesReturnOrderListResponse.result.rows[0].payment_medium;
    await SalesReturnOrder.verifyPaymentModeFilter(paymentMedium, request, token);
    await page.keyboard.press('Escape');
  })

  test('Sales Return Order test verify filter functionality of user name', async ({request})  => {
    const savedBy = salesReturnOrderListResponse.result.rows[0].saved_by;
    await SalesReturnOrder.verifyUserNameFilter(savedBy, request, token);
    await page.keyboard.press('Escape');
  })

  test('Sales Return Order verify column options', async ()  => {
    await page.getByTestId(columnLocators.columnButton).click();
    for (const column of salesReturnOrdersReportColumns.columnOptions) {
      expect(await page.getByRole('list').getByText(column, { exact: true }).isVisible());
    }
    await page.keyboard.press('Escape');
  }) 

  test('Sales Return Order test verfiy default true columns options', async ()  => {
      await page.getByTestId(columnLocators.columnButton).click();
      for (const column of salesReturnOrdersReportColumns.defaultColumns) {
        expect(await page.getByRole('list').getByText(column, { exact: true }).isVisible()).toBe(true);
      }
      await page.keyboard.press('Escape');
  }) 

  test('Sales Return Order test verfiy locked columns', async ()  => {
      await page.getByTestId(columnLocators.columnButton).click();
      for (const column of salesReturnOrdersReportColumns.lockedColumns) {
        expect(await page.getByRole('list').getByText(column, { exact: true }).isEditable()).toBe(false);
      }
      await page.keyboard.press('Escape');
  }) 

  test('Sales Return Order test verfiy unlocked columns', async ()  => {
      await page.getByTestId(columnLocators.columnButton).click();
      for (const column of salesReturnOrdersReportColumns.unlockedColumns) {
        expect(await page.getByRole('list').getByText(column, { exact: true }).isEditable()).toBe(true);
      }
      await page.keyboard.press('Escape');
  }) 

  test('Sales Return Order verify invoice no display in invoice details autocomplete is correct or not', async ()  => {
      const initialInvoice = salesReturnOrderListResponse.result.rows[0].invoice_id;
      await SalesReturnOrder.verifyInvoiceNumber(initialInvoice);
      await page.keyboard.press('Escape');
  })

  test('Sales Return Order verify patient name display in invoice details autocomplete is correct or not ', async ()  => {
      const initialInvoice = salesReturnOrderListResponse.result.rows;
      await SalesReturnOrder.verifyPatientName(initialInvoice);
      await page.keyboard.press('Escape');
  })

  test('Sales Return Order verify payment mode display in invoice details autocomplete is correct or not ', async ()  => {
      const initialInvoice = salesReturnOrderListResponse.result.rows;
      await SalesReturnOrder.verfiyPaymentMode(initialInvoice);
      await page.keyboard.press('Escape');
  })

  test('Sales Return Order verify total amount display in invoice details autocomplete is correct or not ', async ()  => {
      const initialInvoice = salesReturnOrderListResponse.result.rows;
      await SalesReturnOrder.verfiyTotalAmount(initialInvoice);
      await page.keyboard.press('Escape');
  })

  test('Sales Return Order verify remarks display in invoice details autocomplete is correct or not ', async ()  => {
    const initialInvoice = salesReturnOrderListResponse.result.rows;
    await SalesReturnOrder.verfiyInvoiceRemarks(initialInvoice);
    await page.keyboard.press('Escape');
  })

  test('Sales Return Order verify asc order data filter' , async ({request}) => {
    const orderBy = "asc"
    const response = await salesReturnOrderList(request, token , undefined , undefined , undefined , undefined , orderBy);
    await page.waitForLoadState('networkidle');
    const rows = response.result.rows;
    await SalesReturnOrder.verifyRowsDisplayedInAscendingOrder(rows)
    await page.keyboard.press('Escape');
  })

  test('Sales Return Order verify desc order data filter', async ({ request }) => {
    const orderBy = "desc";
    const response = await salesReturnOrderList(request, token , undefined , undefined , undefined , undefined , orderBy);
    await page.waitForLoadState('networkidle');
    const rows = response.result.rows;
    await SalesReturnOrder.verifyRowsDisplayedInDescendingOrderByDefault(rows)
    await page.keyboard.press('Escape');
   });

   test('Sales Return Order Report verfiy by default rows should in desc order' , async ({request}) => {
     const rows = salesReturnOrderListResponse.result.rows;
     await SalesReturnOrder.verifyRowsDisplayedInDescendingOrderByDefault(rows);
     await page.keyboard.press('Escape');
   })

  test('Sales Return Order Report - Export as PDF and validate file', async () => {
    await SalesReturnOrder.downloadAndValidatePdfFile();
  });

  test('Sales Return Order Report - Export as CSV and validate file', async () => {
    await SalesReturnOrder.downloadAndValidateCsvFile();
  });

  test('Sales Return Order test verify total amount of columns with footer value', async () => {
    await SalesReturnOrder.verifyTotalAmountWithFooterValue();
  })

  test('Sales Return Order test verify total discount of columns with footer discount value', async () => {
    await SalesReturnOrder.verifyTotalDiscountWithFooterValue()
  })

  test.describe.serial('Sales Return Order - UI vs API total validations', () => {
  for (const { label, testId, field } of apiAggregateTests) {
    test(`Verify ${label} matches API`, async () => {
      const uiValue = await page.getByTestId(testId).textContent();
      if (!uiValue) throw new Error(`UI value for ${label} not found`);

      const rows = salesReturnOrderListResponse?.result?.rows ?? [];
      const apiSum = rows.reduce((sum, row) => sum + (row[field] ?? 0), 0);

      expect(parseFloat(uiValue.replace(/[^\d.]/g, ''))).toBeCloseTo(parseFloat(apiSum.toFixed(2)), 2);
    });
  }
});

})