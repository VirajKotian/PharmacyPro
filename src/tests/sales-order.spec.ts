import { expect, Page, test } from '@playwright/test'
import { getFormattedDate, scrollHorizontally } from '../utils/user-data'
import { getUserData, setUserSessionData } from '../utils/user-data'
import { faker } from '@faker-js/faker'
import { fakerUtils } from '../utils/faker'
import { SalesOrderPage } from '../pages/sales/sales-order/sales-order-page'
import { getDistributorDetails, getRandomAvailableMedicine, purchaseMedicine, saveDoctor, savePatient, saveSalesBill, stageOrder } from '../utils/medicine-api'
import { columns, salesOrderColumns, salesOrderFilterPaymentModes, errorMessageList, infoMessageList, successMessageList, columnFilterOptions, columnFilterDateOptions, DeleteConfirmLabel } from '../constants/test-constant'
import { SalesBillPage } from '../pages/sales/sales-bill/sales-bill-page'
import { salesInfoSelectors } from '../pages/sales/sales-order/locators'
import { Password, PaymentMode, FilterSortBy, FilterStatus, ExportFormat, UserFilter, DefaultPatient } from '../constants/enums'

test.describe('Verify Sales Order data', () => {
    let page: Page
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
    });

    test.beforeEach(async ({ request }) => {
        getMedicineResponse = await getRandomAvailableMedicine(request, token)
        distributorDetailsResponse = await getDistributorDetails(request, token)
        purchaseMedicineResponse = await purchaseMedicine(
            request,
            token,
            getMedicineResponse.medicineId,
            distributorDetailsResponse.distributorId
        )
        savePatientResponse = await savePatient(request, token)
        saveDoctorResponse = await saveDoctor(request, token)
        stageOrderResponse = await stageOrder(request, token, purchaseMedicineResponse, getMedicineResponse, savePatientResponse.patientId)
        salesBillResponse = await saveSalesBill(request, token, stageOrderResponse, savePatientResponse, saveDoctorResponse)
        await page.locator('body').press('Escape')
        await page.locator('body').press('Control+F1');
        await page.waitForLoadState('load')
    });

    test.afterEach(async () => {
        await salesOrderPage.closeTab(1);
    });

    test.afterAll(async () => {
        await page.close()
    });


    test("Verify all the bydefault column should be visible", async () => {
        await expect(salesOrderPage.getColumnLocators().HighlightedRow(1)).toBeVisible();
        await salesOrderPage.verifyColumns(salesOrderColumns.defaultColumns);
    });

    test("Verify the functionality of selectall in add columns for sales order", async () => {
        await salesOrderPage.verifySelectAllFunctionality(salesOrderColumns.allColumns);
    });

    test("Verify user is able to uncheck selectall checkbox from add column to see all the by default enabled checked columns", async () => {
        await salesOrderPage.verifyByDefaultEnabledColumns(salesOrderColumns.EnabledColumns);
    });


    test("Verify user should be able to see the latest sale bill highlighted in the top", async () => {
        await expect(salesOrderPage.getColumnLocators().HighlightedRow(1)).toBeVisible();
        const todayDate = await getFormattedDate().today
        await expect(salesOrderPage.getColumnLocators().invoiceDate(1)).toContainText(todayDate);
    });

    test("Verify user is getting the password menu to edit the sale ", async () => {
        await salesOrderPage.getEditPassword(Password.VALID);
        await salesOrderPage.getModalLocators().cancelButton.click();
    });

    test("Verify user is not able to edit the sales by filling incorrect password", async () => {
        await salesOrderPage.getEditPassword(Password.INVALID, true);
        await expect(salesOrderPage.getToastMessageLocators().errorToastMessage(0)).toContainText(errorMessageList().getInvalidPasswordMessage);
        await salesOrderPage.getModalLocators().cancelButton.click();
    });

    test("Verify user is able to edit the latest sale by clicking Ctrl+E", async () => {
        await salesOrderPage.getEditPassword(Password.VALID, false, true);
        await salesOrderPage.getModalLocators().cancelButton.click();
    });

    test("Verify user is able to view the sale Bill page by clicking the edit button", async () => {
        await salesOrderPage.getEditPassword(Password.VALID, true);
        await expect(salesOrderPage.getSalesLocators().salesTitle).toBeVisible();
        await salesOrderPage.closeTab(2);
    });

    test("Verify user should be able to view Status as Stage in sales Order while Editing the Sales Bill", async () => {
        await salesOrderPage.getEditPassword(Password.VALID, true);
        await salesOrderPage.getTabsLocators().salesOrderTab.click();
        await salesOrderPage.getFooterLocators().refreshButton.click();
        await expect(salesOrderPage.getColumnLocators().orderStatus(1)).toHaveText(FilterStatus.STAGE);
        await salesOrderPage.closeTab(2);
    });

    test("Verify user is able to edit Extra Discount from sale and it must be reflected in sales order", async () => {
        await salesOrderPage.editAndVerifyInSalesOrder(
            async () => {
                await salesOrderPage.editExtraDiscount(fakerData.discount);
            },
            async () => {
                await expect(salesOrderPage.getColumnLocators().extraDiscount(1)).toHaveText(fakerData.discount.toFixed(2));
            },
            fakerData.comment
        );
    });

    test("Verify user is able to Modify(Substitute) Medicine in sales and it must be reflected in sales order", async ({ request }) => {
        await salesOrderPage.editAndVerifyInSalesOrder(
            async () => {
                const purchasedMedicine = await salesOrderPage.getPurchasedMedicine(request, token, getMedicineResponse, distributorDetailsResponse, purchaseMedicineResponse);
                const substituteMedicine = await salesOrderPage.modifySubstituteMedicine(purchasedMedicine);
                return substituteMedicine;
            },
            async (substituteMedicine) => {
                await salesOrderPage.verifySubstituteMedicine(substituteMedicine);
            },
            fakerData.comment
        );
    });

    test("Verify user is able to Edit Quantity in Sales and it must be reflected in Sales order", async () => {
        await salesOrderPage.editAndVerifyInSalesOrder(
            async () => {
                await salesOrderPage.modifyQuantity('2', salesBillPage);
            },
            async () => {
                await salesOrderPage.verifyQuantity('2');
            },
            fakerData.comment
        );
    });

    test("Verify user is able to Edit Discount percent in Sales and it must be reflected in Sales order", async () => {
        await salesOrderPage.editAndVerifyInSalesOrder(
            async () => {
                await salesOrderPage.editDiscountPercent(fakerData.discountPercent, salesBillPage);
            },
            async () => {
                await salesOrderPage.verifyDiscountPercent(fakerData.discountPercent);
            },
            fakerData.comment
        );
    });

    test("Verify user is able to Edit Patient in Sales and it must be reflected in Sales order", async () => {
        await salesOrderPage.editAndVerifyInSalesOrder(
            async () => {
                await salesBillPage.addAndGetPatient('EditedPatientName');
            },
            async () => {
                await expect(salesOrderPage.getColumnLocators().patientName(1)).toHaveText('EditedPatientName');
            },
            fakerData.comment
        );
    });

    test("Verify user is able to Delete Patient in Sales and it must be reflected in Sales order as counter sales", async () => {
        await salesOrderPage.editAndVerifyInSalesOrder(
            async () => {
                await salesOrderPage.deletePatient(salesBillPage);
            },
            async () => {
                await expect(salesOrderPage.getColumnLocators().patientName(1)).toHaveText(DefaultPatient.COUNTER_SALES);
            },
            fakerData.comment
        );
    });

    test("Verify user is able to Edit Doctor in Sales and it must be reflected in Sales order", async () => {
        await salesOrderPage.editAndVerifyInSalesOrder(
            async () => {
                await salesBillPage.addAndGetDoctor('EditedDoctorName');
            },
            async () => {
                await expect(salesOrderPage.getColumnLocators().doctorName(1)).toHaveText('EditedDoctorName');
            },
            fakerData.comment
        );
    });

    test("Verify user is able to Delete Doctor in Sales and it must not be reflected in Sales order", async () => {
        await salesOrderPage.editAndVerifyInSalesOrder(
            async () => {
                await salesOrderPage.deleteDoctor(salesBillPage);
            },
            async () => {
                await expect(salesOrderPage.getColumnLocators().doctorName(1)).toHaveText('');
            },
            fakerData.comment
        );
    });

    test("Verify user is able to Edit Remark in Sales and it must be reflected in Sales order", async () => {
        await salesOrderPage.editAndVerifyInSalesOrder(
            async () => {
                await salesOrderPage.modifyRemarks(salesBillPage, fakerData.remark);
            },
            async () => {
                await salesOrderPage.verifyRemarks(fakerData.remark);
            },
            fakerData.comment
        );
    });

    test("Verify user is able to Edit and Return in Sale and it must be reflected as 0 in sales order", async () => {
        await salesOrderPage.editAndVerifyInSalesOrder(
            async () => {
                await salesOrderPage.modifyReturn();
            },
            async () => {
                await expect(salesOrderPage.getColumnLocators().salesAmount(1)).toHaveText("0.00");
            },
            fakerData.comment
        );
    });

    test("Verify user to view all the values including Total, Qty, payment etc as negative for return in sales order", async () => {
        await salesOrderPage.editAndVerifyInSalesOrder(
            async () => {
                await salesOrderPage.modifyReturn();
            },
            async () => {
                await salesOrderPage.verifyReturn();
            },
            fakerData.comment
        );
    });

    test("Verify user is able to Edit Payment Mode as Upi in Sales and it must be reflected in Sales order", async () => {
        await salesOrderPage.editAndVerifyInSalesOrder(
            async () => {
                const paymentRefId = await salesOrderPage.modifyPaymentMode(PaymentMode.UPI, true, fakerData);
                return paymentRefId;
            },
            async (paymentRefId) => {
                await salesOrderPage.verifySalesPaymentMode(PaymentMode.UPI, paymentRefId);
            },
            fakerData.comment
        );
    });

    test("Verify user is able to Edit Payment Mode as Card in Sales and it must be reflected in Sales order", async () => {
        await salesOrderPage.editAndVerifyInSalesOrder(
            async () => {
                const paymentRefId = await salesOrderPage.modifyPaymentMode(PaymentMode.CARD, true, fakerData);
                return paymentRefId;
            },
            async (paymentRefId) => {
                await salesOrderPage.verifySalesPaymentMode(PaymentMode.CARD, paymentRefId);
            },
            fakerData.comment
        );
    });

    test("Verify user is able to Edit Payment Mode as Credit in Sales and it must be reflected in Sales order", async () => {
        await salesOrderPage.editAndVerifyInSalesOrder(
            async () => {
                await salesOrderPage.modifyPaymentMode(PaymentMode.CREDIT, false);
            },
            async () => {
                await salesOrderPage.verifySalesPaymentMode(PaymentMode.CREDIT);
            },
            fakerData.comment
        );
    });

    test("  Verify user is getting 'Requested bill is already open in one tab' when user tries to edit the same order", async () => {
        await salesOrderPage.getEditPassword(Password.VALID, true);
        await salesOrderPage.getTabsLocators().salesOrderTab.click();
        await salesOrderPage.getEditPassword(Password.VALID, true);
        await expect(salesOrderPage.getToastMessageLocators().infoToastMessage).toContainText(infoMessageList().getBillAlreadyOpenMessage);
        await salesOrderPage.closeTab(2);
    });

    test("Verify user is getting the Exact Sales generated invoice No in recent Highlighted sales", async () => {
        const invoiceNo = salesBillResponse.invoice;
        await expect(salesOrderPage.getColumnLocators().invoiceNo(1)).toHaveText(invoiceNo);
    });

    test("Verify user is getting the Exact Patient name in recent Highlighted sales", async () => {
        const patientName = salesBillResponse.patient.patientName;
        await expect(salesOrderPage.getColumnLocators().patientName(1)).toHaveText(patientName);
    });

    test("Verify user is getting the Exact Doctor name in recent Highlighted sales", async () => {
        const doctorName = salesBillResponse.doctor.doctorName;
        await expect(salesOrderPage.getColumnLocators().doctorName(1)).toHaveText(doctorName);
    });

    test("Verify user is getting the Exact Invoice Date in recent Highlighted sales", async () => {
        const invoiceDate = salesBillResponse.businessDate;
        const day = invoiceDate.substring(8, 10);
        const month = invoiceDate.substring(5, 7);
        const year = invoiceDate.substring(0, 4);
        const formattedDate = `${day}/${month}/${year}`;
        await expect(salesOrderPage.getColumnLocators().invoiceDate(1)).toContainText(formattedDate);
    });

    test("Verify user is getting the Exact Sales Amount in recent Highlighted sales", async () => {
        const salesAmount = salesBillResponse.amount;
        await expect(salesOrderPage.getColumnLocators().salesAmount(1)).toHaveText(salesAmount.toFixed(2));
    });

    test("Verify user is getting the Exact Extra Discount in recent Highlighted sales", async () => {
        const discount = salesBillResponse.extraDiscount;
        await expect(salesOrderPage.getColumnLocators().extraDiscount(1)).toHaveText(discount.toFixed(2));
    });


    test("Verify user is getting the Exact Discount Rupees in recent Highlighted sales", async () => {
        const discount = salesBillResponse.discount;
        await expect(salesOrderPage.getColumnLocators().discountRs(1)).toHaveText(discount.toFixed(2));
    });

    test("Verify user is able to see the Sale info by pressing enter on the highlighted medicine", async () => {
        await salesOrderPage.getSalesDetailField('Enter');
    });

    test("Verify user is able to see the Sale info by pressing Ctrl + i on the highlighted medicine", async () => {
        await salesOrderPage.getSalesDetailField('Control+i');
    });


    test("Verify user is able to see the sale info by clicking on the info button", async () => {
        await salesOrderPage.getColumnLocators().HighlightedRow(1).waitFor({ state: 'visible' });
        await salesOrderPage.getFooterLocators().salesInfoButton.click();
        await expect(salesOrderPage.getSalesInfoLocators().salesDetailsField).toBeVisible();
        await salesOrderPage.getSalesInfoLocators().salesDetailsField.press('Escape');
    });

    test("Verify user is able to see the sales info by clicking on the Invoice no of required Sales", async () => {
        await salesOrderPage.getColumnLocators().HighlightedRow(1).waitFor({ state: 'visible' });
        await salesOrderPage.getColumnLocators().invoiceNo(1).click();
        await expect(salesOrderPage.getSalesInfoLocators().salesDetailsField).toBeVisible();
        await salesOrderPage.getSalesInfoLocators().salesDetailsField.press('Escape');
    });

    test("Verify when user press Escape the info model should get closed", async () => {
        await salesOrderPage.getColumnLocators().HighlightedRow(1).waitFor({ state: 'visible' });
        await salesOrderPage.getFooterLocators().salesInfoButton.click();
        await expect(salesOrderPage.getSalesInfoLocators().salesDetailsField).toBeVisible();
        await salesOrderPage.getSalesInfoLocators().salesDetailsField.press('Escape');
        await expect(salesOrderPage.getSalesInfoLocators().salesDetailsField).not.toBeVisible();
    });

    test("Verify when user clicks on close icon the info model should get closed", async () => {
        await salesOrderPage.getColumnLocators().HighlightedRow(1).waitFor({ state: 'visible' });
        await salesOrderPage.getFooterLocators().salesInfoButton.click();
        await expect(salesOrderPage.getSalesInfoLocators().salesDetailsField).toBeVisible();
        await salesOrderPage.getSalesInfoLocators().closeIcon.click();
        await expect(salesOrderPage.getSalesInfoLocators().salesDetailsField).not.toBeVisible();
    });

    test("Verify user is able to view the payment option by Pressing Alt + Q", async () => {
        await salesOrderPage.getPaymentDetails(true);
    });

    test("Verify user is able to view the payment option by clicking View Payment button", async () => {
        await salesOrderPage.getPaymentDetails(false);
    });

    test("Verify user is able to view the Edit History by clicking Alt + E", async () => {
        await salesOrderPage.getEditHistory(true);
        await salesOrderPage.getSalesInfoLocators().closeIcon.click();
    });

    test("Verify user is able to view the Edit History option by clicking View Edit History button", async () => {
        await salesOrderPage.getEditHistory(false);
        await salesOrderPage.getSalesInfoLocators().closeIcon.click();
    });

    test("Verify user is getting the exact sale medicine name in info details", async () => {
        await salesOrderPage.getColumnLocators().invoiceNo(1).click();
        const medicineName = salesBillResponse.orderItems[0].medicine.medicineNameDetailed;
        await expect(salesOrderPage.getSalesInfoLocators().medicineName(1)).toHaveText(medicineName);
        await salesOrderPage.getSalesInfoLocators().closeIcon.click();
    });

    test("Verify user is getting the exact sale Batch number in info details ", async () => {
        await salesOrderPage.getFooterLocators().salesInfoButton.click();
        const batchNumber = salesBillResponse.orderItems[0].batch.batchNumber;
        await expect(salesOrderPage.getSalesInfoLocators().batchNumber(1)).toHaveText(batchNumber);
        await salesOrderPage.getSalesInfoLocators().salesDetailsField.press('Escape');
    });

    test("Verify user is getting the Exact sale Quantity in the info Details ", async () => {
        await salesOrderPage.getFooterLocators().salesInfoButton.click();
        const quantity = salesBillResponse.orderItems[0].quantity;
        await expect(salesOrderPage.getSalesInfoLocators().quantity(1)).toHaveText(quantity.toString());
        await salesOrderPage.getSalesInfoLocators().salesDetailsField.press('Escape');
    });

    test("Verify user is getting the Exact sale Loose in the info Details", async () => {
        await salesOrderPage.getFooterLocators().salesInfoButton.click();
        const loose = salesBillResponse.orderItems[0].loose;
        await expect(salesOrderPage.getSalesInfoLocators().loose(1)).toHaveText(loose.toString());
        await salesOrderPage.getSalesInfoLocators().salesDetailsField.press('Escape');
    });

    test("Verify user is getting the Exact sale Mrp in the info Details", async () => {
        await salesOrderPage.getFooterLocators().salesInfoButton.click();
        const mrp = salesBillResponse.orderItems[0].mrp;
        await expect(salesOrderPage.getSalesInfoLocators().mrp(1)).toHaveText(mrp.toFixed(2));
        await salesOrderPage.getSalesInfoLocators().salesDetailsField.press('Escape');
    });

    test("Verify user is getting the Exact sale Selling Price in the info Details", async () => {
        await salesOrderPage.getFooterLocators().salesInfoButton.click();
        const sellingPrice = salesBillResponse.orderItems[0].perSKU;
        await expect(salesOrderPage.getSalesInfoLocators().sellingPrice(1)).toHaveText(sellingPrice.toFixed(2));
        await salesOrderPage.getSalesInfoLocators().salesDetailsField.press('Escape');
    });

    test("Verify user is a getting the Exact Extra Discount in info details", async () => {
        await salesOrderPage.getColumnLocators().invoiceNo(1).click();
        const extraDiscount = salesBillResponse.extraDiscount;
        await expect(salesOrderPage.getSalesInfoLocators().extraDiscount(extraDiscount)).toBeVisible();
        await salesOrderPage.getSalesInfoLocators().salesDetailsField.press('Escape');
    });

    test("Verify user is getting the Exact Sale Gst in the Info Details ", async () => {
        await salesOrderPage.getFooterLocators().salesInfoButton.click();
        const gstValue = salesBillResponse.orderItems[0].netGstValue;
        await expect(salesOrderPage.getSalesInfoLocators().gstValue(1)).toHaveText(gstValue.toFixed(2));
        await salesOrderPage.getSalesInfoLocators().salesDetailsField.press('Escape');
    });

    test("Verify user is getting the Exact Sale Total amount in the info Details ", async () => {
        await salesOrderPage.getColumnLocators().invoiceNo(1).click();
        const totalPrice = salesBillResponse.amount;
        await expect(salesOrderPage.getSalesInfoLocators().totalPrice(1)).toHaveText(totalPrice.toFixed(2));
        await salesOrderPage.getSalesInfoLocators().salesDetailsField.press('Escape');
    });

    test("Verify user is getting the Patient details in info details ", async () => {
        await salesOrderPage.getColumnLocators().invoiceNo(1).click();
        const infoModel = salesOrderPage.getSalesInfoLocators().salesDetailsField;
        const patientName = salesBillResponse.patient.patientName;
        await expect(infoModel.locator(`[aria-label='${patientName}']`).first()).toHaveText(patientName);
        await salesOrderPage.getSalesInfoLocators().salesDetailsField.press('Escape');
    });

    test("Verify user is getting the Doctor details in info details", async () => {
        await salesOrderPage.getColumnLocators().invoiceNo(1).click();
        const infoModel = salesOrderPage.getSalesInfoLocators().salesDetailsField;
        const doctorName = salesBillResponse.doctor.doctorName;
        await expect(infoModel.locator(`[aria-label='${doctorName}']`).first()).toHaveText(doctorName);
        await salesOrderPage.getSalesInfoLocators().salesDetailsField.press('Escape');
    });

    test("Verify user is getting the Exact Sale CESS amount in the info Details", async () => {
        await salesOrderPage.getColumnLocators().invoiceNo(1).click();
        const cessAmount = salesBillResponse.orderItems[0].medicine.gccess;
        await expect(salesOrderPage.getSalesInfoLocators().gcessValue(1)).toHaveText(cessAmount.toFixed(2));
        await salesOrderPage.getSalesInfoLocators().closeIcon.click();
    });

    test("Verify user is getting Exact Invoice in Info Details", async () => {
        await salesOrderPage.getColumnLocators().invoiceNo(1).click();
        const infoModel = salesOrderPage.getSalesInfoLocators().salesDetailsField;
        const invoice = salesBillResponse.invoice;
        await expect(infoModel.locator(`[aria-label='${invoice}']`).first()).toHaveText(invoice);
        await salesOrderPage.getSalesInfoLocators().salesDetailsField.press('Escape');
    });

    test("Verify user is getting Exact payment mode in Info Details", async () => {
        await salesOrderPage.getColumnLocators().invoiceNo(1).click();
        const infoModel = salesOrderPage.getSalesInfoLocators().salesDetailsField;
        const paymentMode = salesBillResponse.paymentMedium;
        await expect(infoModel.locator(`[aria-label='${paymentMode}']`).first()).toHaveText(paymentMode);
        await salesOrderPage.getSalesInfoLocators().salesDetailsField.press('Escape');
    });

    test("Verify user is getting exact item Discount in Info Details", async () => {
        await salesOrderPage.getColumnLocators().invoiceNo(1).click();
        const infoModel = salesOrderPage.getSalesInfoLocators().salesDetailsField;
        const itemDiscount = salesBillResponse.discount;
        await expect(infoModel.locator(`[aria-label='₹${itemDiscount}.00']`).first()).toHaveText(`₹${itemDiscount}.00`);
        await salesOrderPage.getSalesInfoLocators().salesDetailsField.press('Escape');
    });


    test("Verify user is able to view Exact Payment date (Today) in View payment Details ", async () => {
        await salesOrderPage.getColumnLocators().invoiceNo(1).click();
        await salesOrderPage.getSalesInfoLocators().viewPaymentModes.click();
        const today = getFormattedDate().today;
        await expect(salesOrderPage.getInfoPaymentDetailsLocators().paymentDate(1)).toHaveText(today);
        await salesOrderPage.getSalesInfoLocators().closeIcon.click();
    });

    test("Verify user is able to view Exact Payment mode in View Payment Details", async () => {
        await salesOrderPage.getColumnLocators().invoiceNo(1).click();
        await salesOrderPage.getSalesInfoLocators().viewPaymentModes.click();
        const paymentMode = salesBillResponse.paymentMedium;
        await expect(salesOrderPage.getInfoPaymentDetailsLocators().paymentMode(1)).toHaveText(paymentMode);
        await salesOrderPage.getSalesInfoLocators().closeIcon.click();
    });

    test("Verify user is able to view Exact Paid Total Amount in View Payment Details", async () => {
        await salesOrderPage.getColumnLocators().invoiceNo(1).click();
        await salesOrderPage.getSalesInfoLocators().viewPaymentModes.click();
        const totalAmount = salesBillResponse.amount;
        await expect(salesOrderPage.getInfoPaymentDetailsLocators().paymentAmount(1)).toHaveText(totalAmount.toFixed(2));
        await salesOrderPage.getSalesInfoLocators().closeIcon.click();
    });

    test("Verify user is able to view Generated Payment Id in View Payment Details", async () => {
        await salesOrderPage.getColumnLocators().invoiceNo(1).click();
        await salesOrderPage.getSalesInfoLocators().viewPaymentModes.click();
        await expect(salesOrderPage.getInfoPaymentDetailsLocators().paymentId(1)).toBeVisible();
        await salesOrderPage.getSalesInfoLocators().closeIcon.click();
    });

    test("Verify user is able to view Machine Type column in View Payment Details", async () => {
        await salesOrderPage.getColumnLocators().invoiceNo(1).click();
        await salesOrderPage.getSalesInfoLocators().viewPaymentModes.click();
        await expect(salesOrderPage.getInfoPaymentDetailsLocators().machineType(1)).toBeVisible();
        await salesOrderPage.getSalesInfoLocators().closeIcon.click();
    });

    test("Verify user is able to view Payee Name column in View Payment Details", async () => {
        await salesOrderPage.getColumnLocators().invoiceNo(1).click();
        await salesOrderPage.getSalesInfoLocators().viewPaymentModes.click();
        await expect(salesOrderPage.getInfoPaymentDetailsLocators().payeeName(1)).toBeVisible();
        await salesOrderPage.getSalesInfoLocators().closeIcon.click();
    });

    test("Verify user is able to view Payment Ref Id column in View Payment Details", async () => {
        await salesOrderPage.getColumnLocators().invoiceNo(1).click();
        await salesOrderPage.getSalesInfoLocators().viewPaymentModes.click();
        await expect(salesOrderPage.getInfoPaymentDetailsLocators().paymentRefId(1)).toBeVisible();
        await salesOrderPage.getSalesInfoLocators().closeIcon.click();
    });

    test("Verify user is able to see the edited comment in Edit history", async () => {
        await salesOrderPage.editAndVerifyInSalesOrder(
            async () => { },
            async () => {
                await salesOrderPage.getEditHistory(true);
                await expect(salesOrderPage.getSalesInfoLocators().comments(1)).toHaveText(fakerData.comment);
                await salesOrderPage.getSalesInfoLocators().closeIcon.click();
            },
            fakerData.comment
        );
    });

    test("Verify user is able to view Created By details in View Edit History Details", async () => {
        await salesOrderPage.editAndVerifyInSalesOrder(
            async () => { },
            async () => {
                await salesOrderPage.getEditHistory(true);
                const createdBy = salesBillResponse.createdBy;
                await expect(salesOrderPage.getSalesInfoLocators().createdBy(1)).toHaveText(createdBy);
                await salesOrderPage.getSalesInfoLocators().closeIcon.click();
            },
            fakerData.comment
        );
    });

    test("Verify user is able to view created Time details in View Edit History Details", async () => {
        await salesOrderPage.editAndVerifyInSalesOrder(
            async () => { },
            async () => {
                await salesOrderPage.getEditHistory(true);
                const today = getFormattedDate().today;
                await expect(salesOrderPage.getSalesInfoLocators().createdTime(1)).toContainText(today);
                await salesOrderPage.getSalesInfoLocators().closeIcon.click();
            },
            fakerData.comment
        );
    });

    test("Verify user is able to View TerminalDetails in ViewEdit History Details", async () => {
        await salesOrderPage.editAndVerifyInSalesOrder(
            async () => { },
            async () => {
                await salesOrderPage.getEditHistory(true);
                let terminal = salesBillResponse.createdByUser.terminal;
                terminal = terminal.replace(/}$/, '');
                await expect(salesOrderPage.getSalesInfoLocators().terminalDetails(1)).toHaveText(terminal);
                await salesOrderPage.getSalesInfoLocators().closeIcon.click();
            },
            fakerData.comment
        );
    });

    test("Verify user is getting the password menu to delete the sale", async () => {
        await salesOrderPage.getDeletePassword(Password.VALID);
        await salesOrderPage.getModalLocators().cancelButton.click();
    });

    test("Verify user is not able to delete the sales by filling incorrect password", async () => {
        await salesOrderPage.getDeletePassword(Password.INVALID, true);
        await expect(salesOrderPage.getToastMessageLocators().errorToastMessage(0)).toContainText(errorMessageList().getInvalidPasswordMessage);
        await salesOrderPage.getModalLocators().cancelButton.click();
    });

    test("Verify user is getting confirmation modal to delete the sale after password", async () => {
        await salesOrderPage.getDeletePassword(Password.VALID, true, false);
        await expect(salesOrderPage.getModalLocators().confirmDeleteLabel).toHaveText(DeleteConfirmLabel)
        await salesOrderPage.getModalLocators().cancelButton.click();
    });

    test("Verify user is able to delete the latest sale by Keypboard press Delete", async () => {
        await salesOrderPage.getDeletePassword(Password.VALID, true, true);
        const invoiceNo = salesBillResponse.invoice;
        await salesOrderPage.verifyDeleteConfirmation(
            DeleteConfirmLabel,
            successMessageList().getDeleteSuccessMessage,
            true
        );
        await expect(salesOrderPage.getColumnLocators().invoiceNo(1)).not.toHaveText(invoiceNo);
    });

    test("Verify user is able to delete the latest sale by by clicking the delete button", async () => {
        await salesOrderPage.getDeletePassword(Password.VALID, true, false);
        const invoiceNo = salesBillResponse.invoice;
        await salesOrderPage.verifyDeleteConfirmation(
            DeleteConfirmLabel,
            successMessageList().getDeleteSuccessMessage,
            true
        );
        await expect(salesOrderPage.getColumnLocators().invoiceNo(1)).not.toHaveText(invoiceNo);
    });

    test("Verify if user cancel the confirmation the sale should not get deleted", async () => {
        await salesOrderPage.getDeletePassword(Password.VALID, true, false);
        const invoiceNo = salesBillResponse.invoice;
        await salesOrderPage.verifyDeleteConfirmation(
            DeleteConfirmLabel,
            successMessageList().getDeleteSuccessMessage,
            false
        );
        await expect(salesOrderPage.getColumnLocators().invoiceNo(1)).toHaveText(invoiceNo);
    });

    test("Verify user is able to open filter drawer by keyboard pressing Alt+F", async () => {
        await salesOrderPage.openFilterDrawer('Alt+F');
    });

    test("Verify user is able to open the filter drawer by clicking on filter option", async () => {
        await salesOrderPage.waitForFilterButtonAndClick();
        await expect(salesOrderPage.getFilterLocators().filterIcon).toBeVisible();
        await page.locator('body').press('Escape');
    });

    test("Verify user is able to select the start date and apply filter to see the list of sales", async () => {
        const startDate = fakerData.getRecentDate(30)
        const endDate = getFormattedDate().today
        const { rowData } = await salesOrderPage.selectAndApplyFilterDate(startDate, endDate);
        await expect(salesOrderPage.getColumnLocators().invoiceNo(1)).toHaveText(rowData.invoice);
    });

    test("Verify user is able to select the End date and apply filter to see the list of sales", async () => {
        const startDate = fakerData.getRecentDate(10)
        const endDate = getFormattedDate().tomorrow
        const { rowData } = await salesOrderPage.selectAndApplyFilterDate(startDate, endDate);
        await expect(salesOrderPage.getColumnLocators().invoiceNo(1)).toHaveText(rowData.invoice);
    });

    test("Verify user is able to see the list of medicine when filter is applied by pressing Ctrl + Enter", async () => {
        await salesOrderPage.getFooterLocators().filterButton.click();
        await salesOrderPage.getFilterResponse(true);
        await expect(salesOrderPage.getColumnLocators().invoiceNo(1)).toBeVisible();
    });

    test("Verify user is able to see all the option in User field and apply filter", async () => {
        const users = [UserFilter.ADMIN_PHARMACY_PRO, UserFilter.SYSTEM_PHARMA_PRO];
        await salesOrderPage.selectAndApplyFilterUser(users);
        await expect(salesOrderPage.getColumnLocators().invoiceNo(1)).toBeVisible();
    });

    test("Verify user cancel the applied user filter and filter it", async () => {
        const users = [UserFilter.ADMIN_PHARMACY_PRO, UserFilter.SYSTEM_PHARMA_PRO];
        await salesOrderPage.selectAndApplyFilterUser(users, true);
    });

    test("Verify user is able to select the option ALL in status field and apply filter", async () => {
        await salesOrderPage.selectAndApplyFilterStatus(FilterStatus.ALL, true);
    });

    test("Verify user is able to select STAGE option in status field and apply filter", async () => {
        await salesOrderPage.selectAndApplyFilterStatus(FilterStatus.STAGE);
    });

    test("Verify user is able to select BILL option in status field and apply Filter", async () => {
        await salesOrderPage.selectAndApplyFilterStatus(FilterStatus.BILL, true);
        await expect(salesOrderPage.getColumnLocators().orderStatus(1)).toHaveText(FilterStatus.BILL);
    });

    test("Verify user is able to see all the option in payment mode", async () => {
        await salesOrderPage.selectFilterPaymentModes(salesOrderFilterPaymentModes);
    });

    test("Verify user is able to apply CASH payment mode filter", async () => {
        const salesPaymentMode = salesBillResponse.paymentMedium;
        const { rowData } = await salesOrderPage.selectAndApplyFilterPaymentMode(PaymentMode.CASH);
        await salesOrderPage.verifyPaymentMode(rowData, salesPaymentMode);
    });

    test("Verify user is able to apply UPI payment mode filter", async () => {
        const { rowData } = await salesOrderPage.selectAndApplyFilterPaymentMode(PaymentMode.UPI);
        await salesOrderPage.verifyPaymentMode(rowData, PaymentMode.UPI);
    });

    test("Verify user is able to apply CARD payment mode filter", async () => {
        const { rowData } = await salesOrderPage.selectAndApplyFilterPaymentMode(PaymentMode.CARD);
        await salesOrderPage.verifyPaymentMode(rowData, PaymentMode.CARD);
    });

    test("Verify user is able to apply CHEQUE payment mode filter", async () => {
        const { rowData } = await salesOrderPage.selectAndApplyFilterPaymentMode(PaymentMode.CHEQUE);
        await salesOrderPage.verifyPaymentMode(rowData, PaymentMode.CHEQUE);
    });

    test("Verify user is able to apply CREDIT payment mode filter", async () => {
        const { rowData } = await salesOrderPage.selectAndApplyFilterPaymentMode(PaymentMode.CREDIT);
        await salesOrderPage.verifyPaymentMode(rowData, PaymentMode.CREDIT);
    });

    test("Verify user is able to apply NEFT payment mode filter", async () => {
        const { rowData } = await salesOrderPage.selectAndApplyFilterPaymentMode(PaymentMode.NEFT);
        await salesOrderPage.verifyPaymentMode(rowData, PaymentMode.NEFT);
    });

    test("Verify user is able to apply RTGS payment mode filter", async () => {
        const { rowData } = await salesOrderPage.selectAndApplyFilterPaymentMode(PaymentMode.RTGS);
        await salesOrderPage.verifyPaymentMode(rowData, PaymentMode.RTGS);
    });

    test("Verify user is able to apply IMPS payment mode filter", async () => {
        const { rowData } = await salesOrderPage.selectAndApplyFilterPaymentMode(PaymentMode.IMPS);
        await salesOrderPage.verifyPaymentMode(rowData, PaymentMode.IMPS);
    });

    test("Verify user is able to apply PAYTM payment mode filter", async () => {
        const { rowData } = await salesOrderPage.selectAndApplyFilterPaymentMode(PaymentMode.PAYTM);
        await salesOrderPage.verifyPaymentMode(rowData, PaymentMode.PAYTM);
    });

    test("Verify user is able to apply PHONEPE payment mode filter", async () => {
        const { rowData } = await salesOrderPage.selectAndApplyFilterPaymentMode(PaymentMode.PHONEPE);
        await salesOrderPage.verifyPaymentMode(rowData, PaymentMode.PHONEPE);
    });

    test("Verify user is able to apply GPAY payment mode filter", async () => {
        const { rowData } = await salesOrderPage.selectAndApplyFilterPaymentMode(PaymentMode.GPAY);
        await salesOrderPage.verifyPaymentMode(rowData, PaymentMode.GPAY);
    });

    test("Verify user is able to apply MOBIKWIK payment mode filter", async () => {
        const { rowData } = await salesOrderPage.selectAndApplyFilterPaymentMode(PaymentMode.MOBIKWIK);
        await salesOrderPage.verifyPaymentMode(rowData, PaymentMode.MOBIKWIK);
    });

    test("Verify user is able to apply filter based on Patient Name", async () => {
        const patientName = salesBillResponse.patient.patientName;
        await salesOrderPage.selectAndApplyFilterPatient(patientName);
        await expect(salesOrderPage.getColumnLocators().patientName(1)).toHaveText(patientName);
    });

    test("Verify user is able to apply filter based on Doctor", async () => {
        const doctorName = salesBillResponse.doctor.doctorName;
        await salesOrderPage.selectAndApplyFilterDoctor(doctorName);
        await expect(salesOrderPage.getColumnLocators().doctorName(1)).toHaveText(doctorName);
    });

    test("Verify user is able to apply filter based on Sales invoice ", async () => {
        const invoice = salesBillResponse.invoice;
        await salesOrderPage.selectAndApplyFilterInvoice(invoice);
        await expect(salesOrderPage.getColumnLocators().invoiceNo(1)).toHaveText(invoice);
    });

    test("Verify user is able to apply filter based on patient Identifier", async () => {
        const patientIdentifier = salesBillResponse.patient.patientIdentifier;
        const patientName = salesBillResponse.patient.patientName;
        await salesOrderPage.selectAndApplyFilterPatientIdentifier(patientIdentifier);
        await expect(salesOrderPage.getColumnLocators().patientName(1)).toHaveText(patientName);
    });

    test('Verify user is able to apply filter based on terminal', async () => {
        const terminal = salesBillResponse.terminal;
        await salesOrderPage.selectAndApplyFilterTerminal(terminal);
        await expect(salesOrderPage.getColumnLocators().terminal(1)).toHaveText(terminal);
    });

    test("Verify user is able to apply filter based on Sort by Transaction Date", async () => {
        await salesOrderPage.selectAndApplyFilterSortBy(FilterSortBy.TRANSACTION_DATE);
        await expect(salesOrderPage.getColumnLocators().invoiceNo(1)).toBeVisible();
    });

    test("Verify user is able to apply filter based on Sort by Created Date", async () => {
        await salesOrderPage.selectAndApplyFilterSortBy(FilterSortBy.CREATED_DATE);
        await expect(salesOrderPage.getColumnLocators().invoiceNo(1)).toBeVisible();
    });

    test("Verify user is able to apply filter based on Delivered checkbox", async () => {
        await salesOrderPage.selectAndApplyFilterDeliveredStatus();
    });

    test("Verify user is able to apply filter based on Limit", async () => {
        const limit = faker.number.int({ min: 1, max: 5 });
        await salesOrderPage.selectAndApplyFilterLimit(limit);
        await expect(salesOrderPage.getColumnLocators().rowLimit(limit + 1)).not.toBeVisible();
    });

    test("Verify user is able to Refresh the page by pressing Alt + R", async () => {
        await page.locator('body').press('Alt+R');
        await expect(salesOrderPage.getColumnLocators().HighlightedRow(1)).toBeVisible();
    });

    test("Verify user is able to Refresh the page by clicking on Refresh button", async () => {
        await salesOrderPage.getFooterLocators().refreshButton.click();
        await expect(salesOrderPage.getColumnLocators().HighlightedRow(1)).toBeVisible();
    });

    test("Verify user should not be able to print the bill for invoice in stage", async () => {
        await salesOrderPage.getEditPassword(Password.VALID, true);
        await salesOrderPage.getTabsLocators().salesOrderTab.click();
        await salesOrderPage.getFooterLocators().refreshButton.click();
        await expect(salesOrderPage.getColumnLocators().orderStatus(1)).toHaveText(FilterStatus.STAGE);
        await expect(salesOrderPage.getFooterLocators().printButton).not.toBeVisible();
        await salesOrderPage.closeTab(2);
    });

    test("Verify user is able to print bill by pressing Ctrl + P", async () => {
        await salesOrderPage.printBill(true, successMessageList().getBillPrintedSuccessMessage);
    });

    test("Verify user is able to print bill by clicking Print button", async () => {
        await salesOrderPage.printBill(false, successMessageList().getBillPrintedSuccessMessage);
    });

    test("Verify user is able to view Export option of CSV and Pdf by pressing Alt + E ", async () => {
        await salesOrderPage.page.locator('body').press('Alt+E');
        const exportFormats = [ExportFormat.CSV, ExportFormat.PDF];
        await salesOrderPage.openExportMenu(exportFormats);
    });

    test("Verify user is able to view the Export option of CSV and pdf by clicking on Export-As button", async () => {
        await salesOrderPage.getFooterLocators().exportAsButton.click();
        const exportFormats = [ExportFormat.CSV, ExportFormat.PDF];
        await salesOrderPage.openExportMenu(exportFormats);
    });

    test("Verify user is able to Export the sales bill by clicking on CSV format option", async () => {
        const download = await salesOrderPage.exportSalesOrder(ExportFormat.CSV);
        const fileName = download.suggestedFilename()
        expect(fileName).toEqual('SalesOrderReport.csv');
    });

    test("Verify user is able to Export the sales bill by clicking on Pdf format option", async () => {
        const download = await salesOrderPage.exportSalesOrder(ExportFormat.PDF);
        const fileName = download.suggestedFilename()
        expect(fileName).toEqual('SalesOrderReport.pdf');
    });

    test("Verify user is getting exact Sales Amount in footer after Date filter", async () => {
        const { summary } = await salesOrderPage.applyStartAndEndDateFilter(30, getFormattedDate().today, fakerData);
        const salesAmountValue = await salesOrderPage.getFooterLocators().salesAmountValue.textContent();
        expect(salesAmountValue!.replace(/[₹,]/g, '')).toBe(summary.sales_amt.toFixed(2));
    });

    test("Verify user is getting Exact Item Discount in Footer after Date filter", async () => {
        const { summary } = await salesOrderPage.applyStartAndEndDateFilter(30, getFormattedDate().today, fakerData);
        const itemDiscountValue = await salesOrderPage.getFooterLocators().itemDiscountValue.textContent();
        expect(itemDiscountValue!.replace(/[₹,]/g, '')).toBe(summary.discount.toFixed(2));
    });

    test("Verify user is getting Exact Extra Discount in Footer after Date filter", async () => {
        const { summary } = await salesOrderPage.applyStartAndEndDateFilter(30, getFormattedDate().today, fakerData);
        const extraDiscountValue = await salesOrderPage.getFooterLocators().extraDiscountValue.textContent();
        expect(extraDiscountValue!.replace(/[₹,]/g, '')).toBe(summary.extra_discount.toFixed(2));
    });

    test("Verify user is getting Exact Round Off in Footer after Date filter", async () => {
        const { summary } = await salesOrderPage.applyStartAndEndDateFilter(30, getFormattedDate().today, fakerData);
        const roundOffValue = await salesOrderPage.getFooterLocators().roundOffValue.textContent();
        expect(roundOffValue!.replace(/[₹,]/g, '')).toBe(summary.roundoff.toFixed(2));
    });

    test("Verify user is getting Exact Total Tax in Footer after Date filter", async () => {
        const { summary } = await salesOrderPage.applyStartAndEndDateFilter(30, getFormattedDate().today, fakerData);
        const totalTaxValue = await salesOrderPage.getFooterLocators().totalTaxValue.textContent();
        expect(totalTaxValue!.replace(/[₹,]/g, '')).toBe(summary.tax.toFixed(2));
    });

    test("Verify user is getting Exact Total Return in Footer after Date filter", async () => {
        const { summary } = await salesOrderPage.applyStartAndEndDateFilter(30, getFormattedDate().today, fakerData);
        const totalReturnValue = await salesOrderPage.getFooterLocators().totalReturnValue.textContent();
        expect(totalReturnValue!.replace(/[₹,]/g, '')).toBe(summary.ret_amt.toFixed(2));
    });

    test("Verify user is getting Exact total Amount in footer after Date filter", async () => {
        const { summary } = await salesOrderPage.applyStartAndEndDateFilter(30, getFormattedDate().today, fakerData);
        const totalAmountValue = await salesOrderPage.getFooterLocators().totalAmountValue.textContent();
        expect(totalAmountValue!.replace(/[₹,]/g, '')).toBe(summary.total_amt.toFixed(2));
    });

    test("Verify user is getting Exact Net Profit in footer after Date filter", async () => {
        const { summary } = await salesOrderPage.applyStartAndEndDateFilter(30, getFormattedDate().today, fakerData);
        const netProfitValue = await salesOrderPage.getFooterLocators().netProfitValue.textContent();
        expect(netProfitValue!.replace(/[₹,]/g, '')).toBe(summary.net_profit.toFixed(2));
    });

    test("Verify user is getting Nothing and zero values in footer if user applies Future Filter Dates", async () => {
        await salesOrderPage.applyFutureDateFilter(10, getFormattedDate().tomorrow);
        await expect(salesOrderPage.getColumnLocators().HighlightedRow(1)).not.toBeVisible();
        await salesOrderPage.verifyZeroFooterValues();
    });

    test("Verify user is able to get all the footer values exactly based on Summary after Date filter", async () => {
        const { rowData, summary } = await salesOrderPage.applyStartAndEndDateFilter(30, getFormattedDate().today, fakerData);
        await salesOrderPage.verifyFooterValuesAgainstSummary(summary, rowData);
    });

    test("Verify user is able to get all the footer values exactly based on Summary after Date and Bill status filter", async () => {
        const { rowData, summary } = await salesOrderPage.applyDateAndStatusFilter(30, getFormattedDate().today, fakerData, 'BILL');
        await salesOrderPage.verifyFooterValuesAgainstSummary(summary, rowData);
    });

    test("Verify user is able to get all the footer values exactly based on Summary after Date and Stage status filter", async () => {
        const { rowData, summary } = await salesOrderPage.applyDateAndStatusFilter(30, getFormattedDate().today, fakerData, 'STAGE');
        await salesOrderPage.verifyFooterValuesAgainstSummary(summary, rowData);
    });

    test("Verify user is able to get all the footer values exactly based on Summary after Date and UPI Payment mode filter", async () => {
        const { rowData, summary } = await salesOrderPage.applyDateAndPaymentModeFilter(30, getFormattedDate().today, fakerData, 'UPI');
        await salesOrderPage.verifyFooterValuesAgainstSummary(summary, rowData);
    });

    test("Verify user is able to get all the footer values exactly based on Summary after Date and Cash Payment mode filter", async () => {
        const { rowData, summary } = await salesOrderPage.applyDateAndPaymentModeFilter(30, getFormattedDate().today, fakerData, 'CASH');
        await salesOrderPage.verifyFooterValuesAgainstSummary(summary, rowData);
    });

    test("Verify user is able to search invoice based on column level Search field", async () => {
        const invoiceNo = salesBillResponse.invoice;
        await salesOrderPage.getColumnSearchLocators().invoiceFilterInput.click();
        await salesOrderPage.getColumnSearchLocators().invoiceFilterInput.fill(invoiceNo);
        await expect(salesOrderPage.getColumnLocators().invoiceNo(1)).toHaveText(invoiceNo);
    });

    test("Verify user is able to search Patient based on column level Search field", async () => {
        const patientName = salesBillResponse.patient.patientName;
        await salesOrderPage.getColumnSearchLocators().patientFilterInput.click();
        await salesOrderPage.getColumnSearchLocators().patientFilterInput.fill(patientName);
        await expect(salesOrderPage.getColumnLocators().patientName(1)).toHaveText(patientName);
    });

    test("Verify user is able to search Doctor based on column level Search field", async () => {
        const doctorName = salesBillResponse.doctor.doctorName;
        await salesOrderPage.getColumnSearchLocators().doctorFilterInput.click();
        await salesOrderPage.getColumnSearchLocators().doctorFilterInput.fill(doctorName);
        await expect(salesOrderPage.getColumnLocators().doctorName(1)).toHaveText(doctorName);
    });

    test("Verify user is able to search invoice Date based on column level Search field", async () => {
        const invoiceDate = salesBillResponse.createdTime;
        const day = invoiceDate.substring(8, 10);
        const month = invoiceDate.substring(5, 7);
        const year = invoiceDate.substring(0, 4);
        const formattedDate = `${year}-${month}-${day}`;
        await salesOrderPage.getColumnSearchLocators().dateFilterInput.first().click();
        await salesOrderPage.getColumnSearchLocators().dateFilterInput.first().fill(formattedDate);
        await expect(salesOrderPage.getColumnLocators().invoiceDate(1)).toContainText(`${day}/${month}/${year}`);
    });

    test("Verify user is able to search Payment based on column level Search field", async () => {
        const paymentMode = salesBillResponse.paymentMedium;
        await salesOrderPage.getColumnSearchLocators().paymentFilterInput.click();
        await salesOrderPage.getColumnSearchLocators().paymentFilterInput.fill(paymentMode);
        await expect(salesOrderPage.getColumnLocators().paymentMedium(1)).toHaveText(paymentMode);
    });

    test("Verify user is able to search Status based on column level Search field", async () => {
        const orderStatus = 'BILL';
        await salesOrderPage.getColumnSearchLocators().statusFilterInput.click();
        await salesOrderPage.getColumnSearchLocators().statusFilterInput.fill(orderStatus);
        await expect(salesOrderPage.getColumnLocators().orderStatus(1)).toHaveText(orderStatus);
    });

    test("Verify user is able to search sales Amount based on column level Search field", async () => {
        const salesAmount = salesBillResponse.amount;
        await salesOrderPage.getColumnSearchLocators().salesAmtFilterInput.click();
        await salesOrderPage.getColumnSearchLocators().salesAmtFilterInput.fill(salesAmount.toString());
        await expect(salesOrderPage.getColumnLocators().salesAmount(1)).toHaveText(salesAmount.toFixed(2));
    });

    test("Verify user is able to search Discount Rs based on column level Search field", async () => {
        const discountRs = salesBillResponse.discount;
        await salesOrderPage.getColumnSearchLocators().discRsFilterInput.click();
        await salesOrderPage.getColumnSearchLocators().discRsFilterInput.fill(discountRs.toString());
        await expect(salesOrderPage.getColumnLocators().discountRs(1)).toHaveText(discountRs.toFixed(2));
    });

    test("Verify user is able to search Extra Discount based on column level Search field", async () => {
        const extraDiscount = salesBillResponse.extraDiscount;
        await salesOrderPage.getColumnSearchLocators().exDiscFilterInput.click();
        await salesOrderPage.getColumnSearchLocators().exDiscFilterInput.fill(extraDiscount.toString());
        await expect(salesOrderPage.getColumnLocators().extraDiscount(1)).toHaveText(extraDiscount.toFixed(2));
    });

    test("Verify user is able to search user full name based on column level Search field", async () => {
        const userFullName = salesBillResponse.createdBy;
        await salesOrderPage.getColumnLocators().HighlightedRow(1).click();
        await scrollHorizontally(page, 2000);
        await salesOrderPage.getColumnSearchLocators().userFullNameFilterInput.click();
        await salesOrderPage.getColumnSearchLocators().userFullNameFilterInput.fill(userFullName);
        await expect(salesOrderPage.getColumnLocators().HighlightedRow(1)).toBeVisible();
    });

    test("Verify user is able to sort invoice Decendingly by clicking on the invoice column", async () => {
        const previousInvoiceNo = await salesOrderPage.getColumnLocators().invoiceNo(1).textContent();
        await salesOrderPage.getColumnLocators().invoiceNo(0).click();
        await expect(salesOrderPage.getColumnLocators().invoiceNo(1)).not.toHaveText(previousInvoiceNo!);
    });

    test("Verify user is able to sort Patient Decendingly by clicking on the patient column", async () => {
        const previousPatientName = await salesOrderPage.getColumnLocators().patientName(1).textContent();
        await salesOrderPage.getColumnLocators().patientName(0).click();
        await expect(salesOrderPage.getColumnLocators().patientName(1)).not.toHaveText(previousPatientName!);
    });

    test("Verify user is able to sort Doctor Decendingly by clicking on the doctor column", async () => {
        const previousDoctorName = await salesOrderPage.getColumnLocators().doctorName(1).textContent();
        await salesOrderPage.getColumnLocators().doctorName(0).click();
        await expect(salesOrderPage.getColumnLocators().doctorName(1)).not.toHaveText(previousDoctorName!);
    });

    test("Verify user is able to sort Invoice Date Decendingly by clicking on the invoice date column", async () => {
        const previousInvoiceDate = await salesOrderPage.getColumnLocators().invoiceDate(1).textContent();
        await salesOrderPage.getColumnLocators().invoiceDate(0).click();
        await expect(salesOrderPage.getColumnLocators().invoiceDate(1)).not.toHaveText(previousInvoiceDate!);
    });

    test("Verify user is able to sort sales Amount Decendingly by clicking on the sales amount column", async () => {
        const previousSalesAmount = await salesOrderPage.getColumnLocators().salesAmount(1).textContent();
        await salesOrderPage.getColumnLocators().salesAmount(0).click();
        await expect(salesOrderPage.getColumnLocators().salesAmount(1)).not.toHaveText(previousSalesAmount!);
    });

    test("Verify user is able to Highlight Second Row by pressing Down Arrow key", async () => {
        await salesOrderPage.getColumnLocators().HighlightedRow(1).click();
        await salesOrderPage.getColumnLocators().HighlightedRow(1).press('ArrowDown');
        await expect(salesOrderPage.getColumnLocators().HighlightedRow(1)).not.toBeVisible();
        await expect(salesOrderPage.getColumnLocators().HighlightedRow(2)).toBeVisible();
    });

    test("Verify user is able to see all the options in column filter in header", async () => {
        await salesOrderPage.getColumnSearchLocators().columnFilterMenu(0).click();
        await salesOrderPage.getColumnSearchLocators().columnMenuArrow.click();
        let dialogText = await salesOrderPage.getColumnSearchLocators().filterOptionsDialog.nth(1).allInnerTexts();
        dialogText = dialogText.map(text => text.split('\n')).flat().filter(text => text.trim() !== '');
        expect(dialogText).toEqual(columnFilterOptions);
    });

    test("Verify user is able to filter invoice column based on all the filter condition in header", async () => {
        const invoiceNo = salesBillResponse.invoice;
        await salesOrderPage.getColumnSearchLocators().invoiceFilterInput.click();
        await salesOrderPage.getColumnSearchLocators().invoiceFilterInput.fill(invoiceNo);
        for (const filterOption of columnFilterOptions) {
            await salesOrderPage.selectColumnFilterOption(1, filterOption);
            if (['Contains', 'Equals', 'Starts with'].includes(filterOption)) {
                await expect(salesOrderPage.getColumnLocators().invoiceNo(1)).toHaveText(invoiceNo);
            }
        }
    });

    test("Verify user is able to filter patient column based on all the filter condition in header", async () => {
        const patientName = salesBillResponse.patient.patientName;
        await salesOrderPage.getColumnSearchLocators().patientFilterInput.click();
        await salesOrderPage.getColumnSearchLocators().patientFilterInput.fill(patientName);
        for (const filterOption of columnFilterOptions) {
            await salesOrderPage.selectColumnFilterOption(2, filterOption);
            if (['Contains', 'Equals', 'Starts with'].includes(filterOption)) {
                await expect(salesOrderPage.getColumnLocators().patientName(1)).toHaveText(patientName);
            }
        }
    });

    test("Verify user is able to filter doctor column based on all the filter condition in header", async () => {
        const doctorName = salesBillResponse.doctor.doctorName;
        await salesOrderPage.getColumnSearchLocators().doctorFilterInput.click();
        await salesOrderPage.getColumnSearchLocators().doctorFilterInput.fill(doctorName);
        for (const filterOption of columnFilterOptions) {
            await salesOrderPage.selectColumnFilterOption(3, filterOption);
            if (['Contains', 'Equals', 'Starts with'].includes(filterOption)) {
                await expect(salesOrderPage.getColumnLocators().doctorName(1)).toHaveText(doctorName);
            }
        }
    });

    test("Verify user is able to filter invoice date column based on all the filter condition in header", async () => {
        const invoiceDate = salesBillResponse.createdTime;
        const day = invoiceDate.substring(8, 10);
        const month = invoiceDate.substring(5, 7);
        const year = invoiceDate.substring(0, 4);
        const formattedDate = `${year}-${month}-${day}`;
        await salesOrderPage.getColumnSearchLocators().dateFilterInput.first().click();
        await salesOrderPage.getColumnSearchLocators().dateFilterInput.first().fill(formattedDate);
        for (const filterOption of columnFilterDateOptions) {
            await salesOrderPage.selectColumnFilterOption(4, filterOption);
            if (['In range', 'Equals'].includes(filterOption)) {
                await expect(salesOrderPage.getColumnLocators().invoiceDate(1)).toContainText(`${day}/${month}/${year}`);
            }
        }
    });

    test("Verify user is able to filter payment column based on all the filter condition in header", async () => {
        const paymentMode = salesBillResponse.paymentMedium;
        await salesOrderPage.getColumnSearchLocators().paymentFilterInput.click();
        await salesOrderPage.getColumnSearchLocators().paymentFilterInput.fill(paymentMode);
        for (const filterOption of columnFilterOptions) {
            await salesOrderPage.selectColumnFilterOption(5, filterOption);
            if (['Contains', 'Equals', 'Starts with'].includes(filterOption)) {
                await expect(salesOrderPage.getColumnLocators().paymentMedium(1)).toHaveText(paymentMode);
            }
        }
    });

    test("Verify user is able to filter status column based on all the filter condition in header", async () => {
        const orderStatus = FilterStatus.BILL;
        await salesOrderPage.getColumnSearchLocators().statusFilterInput.click();
        await salesOrderPage.getColumnSearchLocators().statusFilterInput.fill(orderStatus);
        for (const filterOption of columnFilterOptions) {
            await salesOrderPage.selectColumnFilterOption(6, filterOption);
            if (['Contains', 'Equals', 'Starts with'].includes(filterOption)) {
                await expect(salesOrderPage.getColumnLocators().orderStatus(1)).toHaveText(orderStatus);
            }
        }
    });



});
