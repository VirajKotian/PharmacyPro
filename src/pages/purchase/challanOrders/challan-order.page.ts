import { APIRequestContext,Page, expect} from "@playwright/test"
import { CommonFieldPage } from "../../common/common-page"
import { challanOrderCTAButtons, challanOrderFilterLocators, challanOrderInfoModal, challanOrderPrintBarcodeLocator, challanOrderToast, footerLocators, challanOrderGridColumns } from "./locator"
import { challanOrdersList, getDistributorDetails, getUsers } from "../../../utils/medicine-api"
import { ChallanOrderPaymentStatus, ChallanOrderStatus } from "../../../constants/enums"
import { columnLocators, reportGridBody } from "../../common/locator"
import { constantData } from "../../../constants/test-constant"

export class ChallanOrderPage {
  readonly page: Page
  readonly commonFieldPage: CommonFieldPage
  challanOrderPage: any

  constructor(page: Page) {
    this.page = page
    this.commonFieldPage = new CommonFieldPage(page)
  }

  getFilterLocators() {
    return {
      filterButton: this.page.getByTestId(challanOrderFilterLocators.FILTER_BUTTON),
      filterContainer: this.page.getByTestId(challanOrderFilterLocators.FILTER_CONTAINER),
      startDate: this.page.getByTestId(challanOrderFilterLocators.START_DATE),
      endDate: this.page.getByTestId(challanOrderFilterLocators.END_DATE),
      user: this.page.getByTestId(challanOrderFilterLocators.USER),
      distributor: this.page.getByTestId(challanOrderFilterLocators.DISTRIBUTOR),
      challan: this.page.getByTestId(challanOrderFilterLocators.CHALLAN),
      orderStatus: this.page.getByTestId(challanOrderFilterLocators.ORDER_STATUS),
      paymentStatus: this.page.getByTestId(challanOrderFilterLocators.PAYMENT_STATUS),
      limit: this.page.getByTestId(challanOrderFilterLocators.LIMIT),
      applyFilterButton: this.page.getByTestId(challanOrderFilterLocators.APPLY_FILTER_BUTTON),
    }
  }

  getFooterLocators() {
    return {
      refreshButton: this.page.getByTestId(footerLocators.REFRESH_BUTTON),
      quickExportButton: this.page.getByTestId(footerLocators.QUICK_EXPORT_BUTTON),
      challanAmount: this.page.getByTestId(footerLocators.CHALLAN_AMOUNT),
      tax: this.page.getByTestId(footerLocators.TAX),
      roundOff: this.page.getByTestId(footerLocators.ROUND_OFF),
    }
  }

  getCTAButtonsLocators() {
    return {
      edit: this.page.getByTestId(challanOrderCTAButtons.EDIT),
      delete: this.page.getByTestId(challanOrderCTAButtons.DELETE),
      printBarcode: this.page.getByTestId(challanOrderCTAButtons.PRINT_BARCODE),
      info: this.page.getByTestId(challanOrderCTAButtons.INFO),
    }
  }

  getchallanOrderPrintBarcodeLocator(){
    return {
      printQty : this.page.getByTestId(challanOrderPrintBarcodeLocator.PRINT_QTY)
    }
  }

  getChallanOrderInfoModalLocators() {
    return {
      distributor: this.page.getByTestId(challanOrderInfoModal.DISTRIBUTOR),
      challanNumber: this.page.getByTestId(challanOrderInfoModal.CHALLAN_NUMBER),
      viewEditHistory: this.page.getByTestId(challanOrderInfoModal.VIEW_EDIT_HISTORY),
      quickExport: this.page.getByTestId(challanOrderInfoModal.QUICK_EXPORT),
      modalOkButton: this.page.getByTestId(challanOrderInfoModal.MODAL_OK_BUTTON),
    }
  }

  getColumnLocators() {
    return {
      columnButton: this.page.getByTestId(columnLocators.COLUMN_BUTTON),
      columnDrawer: this.page.getByTestId(columnLocators.COLUMN_DRAWER),
      columnDrawerSelectAllCheckbox: this.page.getByTestId(columnLocators.COLUMN_DRAWER_SELECT_ALL_CHECKBOX),
    }
  }

  getChallanOrderToastLocators() {
    return {
      deleteSuccessToast: this.page.getByTestId(challanOrderToast.DELETE_SUCCESS_TOAST).first(),
    }
  }

  async verifyUsersInDropdownFilter(request: APIRequestContext, token: string) {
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

  async verifyOpenFilterDrawer() {
    try {
      await this.page.locator(reportGridBody.AG_BODY_VIEWPORT).click();
      await this.page.keyboard.press('Alt+F')
      await expect(this.getFilterLocators().filterContainer).toBeVisible();
    } catch (error) {
      console.error("Error in verifyOpenFilterDrawer:", error);
      throw error;
    }
  }

  async verifyDistributorDropdownFilterPlaceholderText() {
    await this.verifyOpenFilterDrawer();
    await expect(this.getFilterLocators().distributor).toHaveAttribute('placeholder', constantData.CHALLAN_DISTRIBUTOR_FILTER_PLACEHOLDER_TEXT);
    await this.page.keyboard.press('Escape');
  }

  async verifyDistributorDropdownFilter(request: APIRequestContext, token: string) {
    const response = await getDistributorDetails(request, token);
    const distributorFilterLocator = this.getFilterLocators().distributor;
    await this.verifyOpenFilterDrawer();
    await distributorFilterLocator.click();
    await distributorFilterLocator.fill(response?.distributorName);
    await this.page.keyboard.press('Enter');
    await expect(distributorFilterLocator).toHaveValue(response?.distributorName);
    return response;
  }

  async verifyDistributorFilterFunctionality(request: APIRequestContext, token: string) {
    const response = await this.verifyDistributorDropdownFilter(request, token);
    await this.page.locator(challanOrderGridColumns.DISTRIBUTOR_NAME).nth(1).click();
    await this.page.keyboard.press('Control+Enter');
    const filters = [
      {
        fieldName: "distributor",
        fieldType: {
          type: "string",
          operation: "eq",
        },
        fieldValue: response?.distributorName,
      }
    ];
    const challanOrderResponse = await challanOrdersList(request, token, undefined,filters);
    const distributorNames = challanOrderResponse?.result?.rows?.map(row => row.distributor) || [];
    expect( distributorNames.every(name => name === response?.distributorName)).toBeTruthy();
    }

  async verifyOrderStatusFilterDefaultValues() {
    await this.page.waitForLoadState('networkidle');
    await this.page.locator(reportGridBody.AG_BODY_VIEWPORT).click();
    await this.page.keyboard.press('Alt+F');
    await this.page.getByTestId(challanOrderFilterLocators.ORDER_STATUS).click();
    await expect(this.page.getByTestId(challanOrderFilterLocators.ORDER_STATUS)).toHaveValue(constantData.CHALLAN_ORDER_STATUS);
  }

  async verifyOrderStatusDropdownFilterValueChange() {
    await this.verifyOrderStatusFilterDefaultValues();
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('Enter');
    await expect(this.page.getByTestId(challanOrderFilterLocators.ORDER_STATUS)).toHaveValue(constantData.CHALLAN_ORDER_STATUS_CHALLAN);
    await this.page.keyboard.press('Escape');
  }

  async verifyPaymentStatusFilterDefaultValues() {
    await this.page.waitForLoadState('networkidle');
    await this.page.locator(reportGridBody.AG_BODY_VIEWPORT).click();
    await this.page.keyboard.press('Alt+F');
    await this.page.getByTestId(challanOrderFilterLocators.PAYMENT_STATUS).click();
    await expect(this.page.getByTestId(challanOrderFilterLocators.PAYMENT_STATUS)).toHaveValue(constantData?.CHALLAN_ORDER_PAYMENT_STATUS);
  }

  async verifyPaymentStatusDropdownFilterValueChange() {
    await this.verifyPaymentStatusFilterDefaultValues();
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('Enter');
    await expect(this.getFilterLocators().paymentStatus).toHaveValue(ChallanOrderPaymentStatus.PAID);
    await this.page.keyboard.press('Escape');
  }

  async verifyChallanOrderStatusFilterFunctionality(status: string, request: APIRequestContext, token: string) {
    try {
      await this.verifyOpenFilterDrawer();
      await this.getFilterLocators().orderStatus.click();
    if (status === ChallanOrderStatus.CHALLAN) {
      await this.page.keyboard.press('ArrowDown');
    } else  {
      await this.page.keyboard.press('ArrowDown');
      await this.page.keyboard.press('ArrowDown');
      await this.page.keyboard.press('Enter');
      await this.page.keyboard.press('Control+Enter');
    let filters: any[] = [];
    if (status === ChallanOrderStatus.CHALLAN) {
      filters = [
        {
          fieldName: "status",
          fieldType: {
            type: "string",
            operation: "eq"
          },
          fieldValue: ChallanOrderStatus.CHALLAN
        }
      ];
    } else if (status === ChallanOrderStatus.CLOSED) {
      filters = [
        {
          fieldName: "status",
          fieldType: {
            type: "string",
            operation: "eq"
          },
          fieldValue: ChallanOrderStatus.CLOSED
        }
      ];
    }
    const challanOrderResponse = await challanOrdersList(request, token, undefined, filters);
    const statusValues = challanOrderResponse?.result?.rows?.map(row => 
    row.status
    ) || [];
    
    const allMatchStatus = statusValues.every(s => s?.toUpperCase() === status.toUpperCase());
 
    if (!allMatchStatus) {
      const nonMatchingStatuses = statusValues.filter(s => s?.toUpperCase() !== status.toUpperCase());
    }
    
      expect(allMatchStatus).toBeTruthy();
    } 
    }catch (error) { 
      console.error(`Error in verifyChallanOrderStatusFilterFunctionality:`, error);
      throw error;
    }
  }

  async verifyChallanOrderPaymentStatusFilterFunctionality(paymentStatus: string, request: APIRequestContext, token: string) {
    try {
      await this.verifyOpenFilterDrawer();
      await this.getFilterLocators().paymentStatus.click();
      
      if (paymentStatus === ChallanOrderPaymentStatus.PAID) {
        await this.page.keyboard.press('ArrowDown');
      } else if (paymentStatus === ChallanOrderPaymentStatus.UNPAID) {
        await this.page.keyboard.press('ArrowDown');
        await this.page.keyboard.press('ArrowDown');
      }
      await this.page.keyboard.press('Enter');
      await this.page.keyboard.press('Control+Enter');
      let filters: any[] = [];
      
      if (paymentStatus === ChallanOrderPaymentStatus.PAID) {
        filters = [
          {
            fieldName: "paymentStatus",
            fieldType: {
              type: "string",
              operation: "eq"
            },
            fieldValue: ChallanOrderPaymentStatus.PAID
          }
        ];
      } else if (paymentStatus === ChallanOrderPaymentStatus.UNPAID) {
        filters = [
          {
            fieldName: "paymentStatus",
            fieldType: {
              type: "string",
              operation: "eq"
            },
            fieldValue: ChallanOrderPaymentStatus.UNPAID
          }
        ];
      }
      const challanOrderResponse = await challanOrdersList(request, token, undefined, filters);
      const paymentStatusValues = challanOrderResponse?.result?.rows?.map(row => 
        row.paymentstatus
      ) || [];
      
      const allMatchPaymentStatus = paymentStatusValues.every(s => s?.toUpperCase() === paymentStatus.toUpperCase());
      
      if (!allMatchPaymentStatus) {
        const nonMatchingStatuses = paymentStatusValues.filter(s => s?.toUpperCase() !== paymentStatus.toUpperCase());
      }
      
      expect(allMatchPaymentStatus).toBeTruthy();
    } catch (error) {
      console.error(`Error in verifyChallanOrderPaymentStatusFilterFunctionality:`, error);
      throw error;
    }
  }

  async verifyLimitFilterFunctionality(request: APIRequestContext, token: string, limit: number) {
    const filterLocators = this.getFilterLocators();
    await this.verifyOpenFilterDrawer();
    const limitField = filterLocators.limit;
    const limitInput = limitField.locator('input');
    await limitInput.click();
    await limitInput.clear();
    await limitInput.fill(limit.toString());
    await filterLocators.applyFilterButton.click();
    await this.page.waitForLoadState('networkidle');
    const response = await challanOrdersList(request, token, limit);
    if (!response?.result?.rows || response.result.rows.length < limit) {
      await this.page.keyboard.press('Escape');
      return;
    }
    expect(response?.result?.rows?.length).toBe(limit);
    await expect(limitInput).toHaveValue(limit.toString());
    await this.page.keyboard.press('Escape');
  }

  async challanOrderListWithDefaultFilters(request: APIRequestContext, token: string) {
    await this.verifyOpenFilterDrawer();
    const startDate = await this.getFilterLocators().startDate.inputValue();
    const endDate = await this.getFilterLocators().endDate.inputValue();
    const limitInput = this.getFilterLocators().limit.locator('input');
    const limit = await limitInput.inputValue();
    await this.page.keyboard.press('Escape');
    const response = await challanOrdersList(
      request,
      token,
      parseInt(limit),
      [
        {
          fieldName: "Status",
          fieldType: { type: "string", operation: "ne" },
          fieldValue: "PUBLISHED"
        }
      ],
      startDate,
      endDate,
      [
        { fieldName: "business_date", orderType: "desc" }
      ]
    );
    return response;
  }

  async verifyChallanAmountFooter(request: APIRequestContext, token: string) {
    const response = await this.challanOrderListWithDefaultFilters(request, token);
    const initialResponse = response?.result?.summary;
    const totalAmountLocator = this.getFooterLocators().challanAmount;
    await expect(totalAmountLocator).toBeVisible();
    const totalAmountFooter = await totalAmountLocator.textContent();
    if (!totalAmountFooter) return;
    const totalAmountFooterWithoutSymbol = totalAmountFooter.replace(/[₹,]/g, '').trim();
    expect(parseFloat(totalAmountFooterWithoutSymbol)).toBeCloseTo(initialResponse?.amount);
  }

  async verifyTaxValueInFooter(request: APIRequestContext, token: string) {
    const response = await this.challanOrderListWithDefaultFilters(request, token);
    const initialResponse = response?.result?.summary;
    const taxValueLocator = this.getFooterLocators().tax;
    await expect(taxValueLocator).toBeVisible();
    const taxValueFooter = await taxValueLocator.textContent();
    if (!taxValueFooter) return;
    const taxValueFooterWithoutSymbol = taxValueFooter.replace(/[₹,]/g, '').trim();
    expect(parseFloat(taxValueFooterWithoutSymbol)).toBeCloseTo(initialResponse?.totaltax);
  }

  async verifyRoundOffValueInFooter(request: APIRequestContext, token: string) {
    const response = await this.challanOrderListWithDefaultFilters(request, token);
    const initialResponse = response?.result?.summary;
    const roundOffValueLocator = this.getFooterLocators().roundOff;
    await expect(roundOffValueLocator).toBeVisible();
    const roundOffValueFooter = await roundOffValueLocator.textContent();
    if (!roundOffValueFooter) return;
    const roundOffValueFooterWithoutSymbol = roundOffValueFooter.replace(/[₹,]/g, '').trim();
    expect(parseFloat(roundOffValueFooterWithoutSymbol)).toBeCloseTo(initialResponse?.roff);
  }

  async verifyCTAButtonsAreVisible() {
    const ctaButtons = this.getCTAButtonsLocators();
    await expect(ctaButtons.edit).toBeVisible();
    await expect(ctaButtons.delete).toBeVisible();
    await expect(ctaButtons.printBarcode).toBeVisible();
    await expect(ctaButtons.info).toBeVisible();
  }

  async verifyDeleteChallanOrderFunctionality() {
    await this.getCTAButtonsLocators().delete.click();
    await expect(this.page.getByText(constantData.DELETE_HEADER_TEXT)).toBeVisible();
    await this.getChallanOrderInfoModalLocators().modalOkButton.click();
    await expect(this.getChallanOrderToastLocators().deleteSuccessToast).toBeVisible();
    await expect(this.getChallanOrderToastLocators().deleteSuccessToast).toHaveText(constantData.CHALLAN_ORDER_DELETE_SUCCESS_MSG);
    await this.page.keyboard.press('Escape');
  }

  async downloadAndValidateCsvFile(useKeyboardShortcut: boolean = false) {
    const downloadPromise = this.page.waitForEvent('download');
    if (useKeyboardShortcut) {
      await this.page.keyboard.press('Alt+E');
      await this.page.keyboard.press('Enter');
    } else {
      await this.page.getByTestId(footerLocators.QUICK_EXPORT_BUTTON).click();
      await this.page.keyboard.press('Enter');
    }
    await this.getFooterLocators().quickExportButton.click();
    const download = await downloadPromise;
    await this.commonFieldPage.quickExport(download);
  }
  async downloadAndValidatePdfFile() {
    await this.page.locator(reportGridBody.AG_BODY_VIEWPORT).click();
    await this.page.keyboard.press('Alt+E');
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('Enter');
    const downloadPromise = this.page.waitForEvent('download');
    const download = await downloadPromise;
    await this.commonFieldPage.quickExport(download);
  }
}