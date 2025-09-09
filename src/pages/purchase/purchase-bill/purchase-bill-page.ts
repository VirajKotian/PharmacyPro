import { expect, Locator, Page } from "@playwright/test";
import { APIRequestContext } from "playwright";
import {
  searchAndAddMedicine,
  batchSelectors,
  footerSelectors,
  distributorSelectors,
  toastMessageSelector,
  footerLabelSelectors,
  salesTabSelectors,
  BillSummarySelector,
  creditNoteSelectors,
  invoiceInfoDrawerSelectors,
  billSummarySelectors,
  purchaseLocators,
  challanBillLocators,
  challanBillMessages,
} from './locator'
import {
  cleanValue,
  getExpiryDate,
  getFormattedDate,
  scrollHorizontally,
} from '../../../utils/user-data'
import { fakerUtils } from '../../../utils/faker'
import { columns, purchaseBillSummary, searchConstants, successMessageList } from '../../../constants/test-constant'
import { PurchaseBillDistributorPage } from './purchase-distributor-page'
import { getDistributorDetails, getRandomAvailableMedicine } from '../../../utils/medicine-api'
import { CommonFieldPage } from '../../common/common-page'
import { PaymentMode, testData } from '../../../constants/enums'
import { APiEndpoints } from "../../../constants/api-endpoints";
import { commonLocator } from "../../common/locator";

export class PurchaseBill {
  readonly page: Page
  readonly commonFieldPage: CommonFieldPage
  purchaseBillDistributor: PurchaseBillDistributorPage

  constructor(page: Page) {
    this.page = page
    this.commonFieldPage = new CommonFieldPage(page)
  }
  fakerData = fakerUtils();
  getSearchAndAddMedicineLocator = () => {
    return {
      search_product: this.page
        .locator(searchAndAddMedicine.SEARCH_PRODUCT)
        .nth(1),
      source_product_search: this.page.getByPlaceholder(
        searchAndAddMedicine.SOURCE_PRODUCT_SEARCH
      ),
      search_field: (index) => this.page.locator(searchAndAddMedicine.SEARCH_FIELD).nth(index),
      medicine_list: this.page.locator(
        searchAndAddMedicine.SEARCHED_MEDICINE_LIST
      ),
      medicine_details: this.page
        .locator(searchAndAddMedicine.FIRST_MEDICINE_DETAIL)
        .first(),
      added_product: this.page.locator(searchAndAddMedicine.ADDED_PRODUCT),
      product_name: this.page.locator(searchAndAddMedicine.ADDED_PRODUCT_NAME),
      first_highlighted_medicine: this.page.locator(searchAndAddMedicine.FIRST_HIGHLIGHTED_MEDICINE),
      expiryBgLocator: this.page.locator(searchAndAddMedicine.EXPIRY_RED_BACKGROUND),
      batch_field: (index) => this.page.locator(searchAndAddMedicine.BATCH).nth(index),
      batch_input: (index) => this.page.locator(searchAndAddMedicine.BATCH).locator("input").nth(index),
      expiry_field: (index) => this.page.locator(searchAndAddMedicine.EXPIRY).nth(index),
      expiry_Input: (index) => this.page.locator(searchAndAddMedicine.EXPIRY).locator("input").nth(index),
      mrp_field: (index) => this.page.locator(searchAndAddMedicine.MRP).nth(index),
      mrp_Input: (index) => this.page.locator(searchAndAddMedicine.MRP).locator("input").nth(index),
      gst_field: (index) => this.page.locator(searchAndAddMedicine.CGST).nth(index),
      gst_input: (index) => this.page.locator(searchAndAddMedicine.CGST).locator("input").nth(index),
      rate_field: (index) => this.page.locator(searchAndAddMedicine.RATE).nth(index),
      rate_input: (index) => this.page.locator(searchAndAddMedicine.RATE).locator("input").nth(index),
      qty_field: (index) => this.page.locator(searchAndAddMedicine.QUANTITY).nth(index),
      qty_Input: (index) => this.page.locator(searchAndAddMedicine.QUANTITY).locator("input").nth(index),
      cd_percent_field: (index) => this.page.locator(searchAndAddMedicine.CD_PERCENT).nth(index),
      cd_percent_input: (index) => this.page.locator(searchAndAddMedicine.CD_PERCENT).locator("input").nth(index),
      cd_rupees_field: (index) => this.page.locator(searchAndAddMedicine.CD_VALUE).nth(index),
      cd_rupees_input: (index) => this.page.locator(searchAndAddMedicine.CD_VALUE).locator("input").nth(index),
      scheme_Rs_field: (index) => this.page.locator(searchAndAddMedicine.SCHEME_VALUE).nth(index),
      scheme_Rs_input: (index) => this.page.locator(searchAndAddMedicine.SCHEME_VALUE).locator("input").nth(index),
      scheme_percent_field: (index) => this.page.locator(searchAndAddMedicine.SCHEME_PERCENT).nth(index),
      scheme_percent_input: (index) => this.page.locator(searchAndAddMedicine.SCHEME_PERCENT).locator("input").nth(index),
      free_field: (index) => this.page.locator(searchAndAddMedicine.FREE).nth(index),
      free: (index) => this.page.locator(searchAndAddMedicine.FREE).locator("input").nth(index),
      barcode_field: (index) => this.page.locator(searchAndAddMedicine.BARCODE).nth(index),
      barcode_Input: (index) => this.page.locator(searchAndAddMedicine.BARCODE).locator("input").nth(index),
      cess: this.page.locator(searchAndAddMedicine.CESS).locator("input").nth(1),
      column_button: this.page.getByRole('button', { name: searchAndAddMedicine.COLUMN_BUTTON }),
      column_sr_no: this.page.locator(searchAndAddMedicine.COLUMN_SR_NO),
      column_option: this.page.locator(searchAndAddMedicine.COLUMN_OPTIONS),
      column_checkbox: this.page.locator(searchAndAddMedicine.COLUMN_CHECKBOX),
      columns: this.page.locator(searchAndAddMedicine.COLUMNS),
      column_header: this.page.locator(searchAndAddMedicine.COLUMN_HEADER),
      select_all: this.page
        .locator(searchAndAddMedicine.COLUMN_CHECKBOX)
        .first(),
      net_cp: this.page.locator(searchAndAddMedicine.NET_CP).nth(1),
      product_checkbox: this.page.locator(
        searchAndAddMedicine.PRODUCT_CHECKBOX
      ),
      gross_total_checkbox: this.page.getByRole("checkbox", {
        name: searchAndAddMedicine.GROSS_TOTAL_CHECKBOX,
      }),
      margin: this.page.locator(searchAndAddMedicine.MARGIN_FIELD).nth(1),
      tabHeaderName: this.page.locator(searchAndAddMedicine.TAB_HEADER_NAME),
      manufacturerName: this.page.locator(searchAndAddMedicine.MANUFACTURER_NAME),
      add_new_product_logo: this.page.locator(searchAndAddMedicine.NEW_PRODUCT_LOGO),
      add_new_product_text: this.page.locator(searchAndAddMedicine.NEW_PRODUCT_LOGO).locator('xpath=parent::div'),
      new_medicine_search: this.page.locator(searchAndAddMedicine.NEW_MEDICINE_SEARCH),
      current_stock: this.page.locator(searchAndAddMedicine.CURRENT_STOCK),
      row_locator: (rowId) => this.page.locator(`${searchAndAddMedicine.ROWLOCATOR} div[row-id='${rowId}']`),
      sourceProductField: (index) => this.page.locator(searchAndAddMedicine.SOURCE_PRODUCT_FIELD).nth(index),
    };
  };

  getBatchLocators = () => {
    return {
      batch_in_context: this.page
        .locator(batchSelectors.BATCHES_IN_CONTEXT)
        .nth(0),
      expiry_in_context: this.page
        .locator(batchSelectors.EXPIRY_IN_CONTEXT)
        .nth(0),
      stock_in_context: this.page
        .locator(batchSelectors.STOCK_IN_CONTEXT)
        .nth(0),
      loose_in_context: this.page
        .locator(batchSelectors.LOOSE_IN_CONTEXT)
        .nth(0),
      rack_in_context: this.page.locator(batchSelectors.RACK_IN_CONTEXT).nth(0),
      mrp_in_context: this.page.locator(batchSelectors.MRP_IN_CONTEXT).nth(0),
      aging_in_context: this.page
        .locator(batchSelectors.AGING_IN_CONTEXT)
        .nth(0),
      landingPrice_in_context: this.page
        .locator(batchSelectors.LANDING_IN_CONTEXT)
        .nth(0),
    };
  };

  getFooterLocators = () => {
    return {
      distributor: this.page.locator(distributorSelectors.DISTRIBUTOR),
      bill_details: this.page.locator(footerSelectors.BILLDETAILS),
      upload_csv_button: this.page.locator(footerSelectors.UPLOAD_CSV),
      upload_csv_input: this.page
        .locator(footerSelectors.UPLOAD_CSV)
        .locator("input"),
      first_row: this.page.locator(footerSelectors.FIRST_ROW),
      last_row: this.page.locator(footerSelectors.LAST_ROW),
      date_of_bill: this.page.getByPlaceholder(footerSelectors.DATE),
      date_picker: this.page.getByTestId(footerSelectors.DATE_PICKER),
      disabled_date: this.page.locator(footerSelectors.DISABLED_DATE).first(),
      rounded_total: this.page.locator(footerSelectors.ROUNDED_TOTAL).first(),
      delete_button: this.page.locator(footerSelectors.DELETE_BUTTON),
      bill_summary: this.page.locator(footerSelectors.BILL_SUMMARY_DETAILS),
      extra_discount: this.page.locator(footerSelectors.EXTRA_DISCOUNT),
      bill_level_cdpercent: this.page.locator(
        footerSelectors.BILL_LEVEL_DISCOUNT
      ),
      invoice_no: this.page.getByPlaceholder(footerSelectors.INVOICE_NO),
      billing_mode: this.page.locator(footerSelectors.BILLING_MODE),
      billing_mode_options: this.page.locator(footerSelectors.BILLING_MODE_OPTION),
      no_button: this.page.locator(footerSelectors.NO_BUTTON),
      yes_button: this.page.locator(footerSelectors.YES_BUTTON),
      add_distributor_logo: this.page.locator(
        distributorSelectors.ADD_DUSTRIBUTOR_LOGO
      ),
      add_button: this.page.getByRole("button", {
        name: footerSelectors.ADD_BUTTON,
        exact: true,
      }),
      exit_button: this.page.locator(footerSelectors.EXIT_BUTTON),
      close_tab: this.page.locator(footerSelectors.CLOSE_TAB),
      tcs_field: this.page.locator(footerSelectors.TCS_FIELD).nth(1),
      tcs_toggle: this.page.locator(footerSelectors.TCS_TOGGLE),
      remarks: this.page.getByPlaceholder(footerSelectors.REMARKS),
      purchase_order_id: this.page.getByPlaceholder(
        footerSelectors.PURCHASE_ORDER_ID
      ),
      credit_note: this.page.locator(footerSelectors.CREDIT_NOTE),
      save_and_generate_barcode: this.page.locator(
        footerSelectors.SAVE_AND_GENERATE_BARCODE
      ),
      item_level_discount: this.page
        .locator(footerSelectors.ITEM_LEVEL_DISCOUNT)
        .nth(1),
      selling_price: this.page.locator(footerSelectors.SELLING_PRICE).nth(1),
      force_sp_checkbox: this.page
        .locator(footerSelectors.FORCE_SP_CHECKBOX)
        .nth(1),
      set_details_button: this.page.locator(footerSelectors.SET_DETAILS_BUTTON),
      editDistributorIcon: this.page.locator(footerSelectors.EDIT_DISTRIBUTOR_ICON),
      creditNotePlusIcon: this.page.locator(footerSelectors.CREDIT_NOTE_PLUS_ICON),
      invoiceNoInput: this.page.getByTestId(footerSelectors.INVOICE_NO_INPUT),
    }
  }

  getFooterLabelLocators = () => {
    return {
      distributor_label: this.page.locator(
        footerLabelSelectors.DISTRIBUTOR_LABEL
      ),
      invoice_no_label: this.page.locator(
        footerLabelSelectors.INVOICE_NO_LABEL
      ),
      extra_discount_label: this.page.locator(
        footerLabelSelectors.EXTRA_DISCOUNT_LABEL
      ),
      cd_percent_label: this.page.locator(
        footerLabelSelectors.CD_PERCENT_LABEL
      ),
      remarks_label: this.page.locator(footerLabelSelectors.REMARKS_LABEL),
      upload_csv_label: this.page
        .locator(footerLabelSelectors.UPLOAD_CSV_LABEL)
        .first(),
      po_id_label: this.page.locator(footerLabelSelectors.PO_ID_LABEL),
    };
  };

  getBillSummaryLocators = () => {
    return {
      billSummaryContainer: this.page.locator(billSummarySelectors.BILL_SUMMARY_CONTAINER),
      expiryAlertImage: this.page.locator(billSummarySelectors.EXPIRY_ALERT_IMAGE),
      moreDetailsButton: this.page.getByRole('button', { name: billSummarySelectors.MORE_DETAILS_BUTTON }),
      lessDetailsButton: this.page.getByRole('button', { name: billSummarySelectors.LESS_DETAILS_BUTTON })
    }
  }

  getToastMessageLocators = () => {
    return {
      toast_error_message: this.page.locator(
        toastMessageSelector.TOAST_ERROR_MESSAGE
      ),
      warn_toast_message: this.page.locator(
        toastMessageSelector.TOAST_WARN_MESSAGE
      ),
      success_toast_message: this.page.locator(
        toastMessageSelector.TOAST_SUCCESS_MESSAGE
      ),
    };
  };

  getSalesTabLocators = () => {
    return {
      sales_tab: this.page.locator(salesTabSelectors.SALES_TAB),
      search_sale_medicine: this.page
        .locator(salesTabSelectors.SEARCH_SALE_MEDICINE)
        .nth(1),
      sale_medicine_details: this.page
        .locator(salesTabSelectors.FIRST_HIGHLIGHTED_SALE_MEDICINE)
        .nth(1),
      sales_selling_price: this.page.locator(salesTabSelectors.SALES_SP).nth(1),
      sales_level_discount: this.page
        .locator(salesTabSelectors.SALES_LEVEL_DISCOUNT)
        .nth(1),
    };
  };

  billSummaryLocators = () => {
    return {
      billSummaryFieldsAndValues: this.page.locator(BillSummarySelector.BILL_SUMMARY_FIELDS_AND_VALUES),
    };
  };

  getChallanBillLocators = () => {
    return {
      distributorNotSelectedError: this.page.getByTestId(
        challanBillLocators.DISTRIBUTOR_NOT_SELECTED_ERROR
      ).first(),
      createChallanShortcut: this.page.getByTestId(
        challanBillLocators.CREATE_CHALLAN_SHORTCUT
      ),
      useChallanShortcut: this.page.getByTestId(
        challanBillLocators.USE_CHALLAN_SHORTCUT
      ),
      challanBillModeToast: this.page.getByTestId(
        challanBillLocators.CHALLAN_BILL_MODE_TOAST
      ).first(),
      useChallanAutocomplete: this.page.getByTestId(
        challanBillLocators.USE_CHALLAN_AUTOCOMPLETE
      ),
      challanAutocompleteTitle: this.page.getByTestId(
        challanBillLocators.CHALLAN_AUTOCOMPLETE_TITLE
      ),
      challanPurchaseSuccessToast: this.page.getByTestId(
        challanBillLocators.CHALLAN_PURCHASE_SUCCESS_TOAST
      ).first(),
      purchaseActorsContainer: this.page.getByTestId(
        challanBillLocators.PURCHASE_ACTORS_CONTAINER
      ),
      useChallanErrorToast: this.page.getByTestId(
        challanBillLocators.USE_CHALLAN_ERROR_TOAST
      ).first(),
      challanMedicineApplyButton: this.page.getByTestId(
        challanBillLocators.CHALLAN_MEDICINE_APPLY_BUTTON
      ),
      challanMedicineApplyErrorToast: this.page.getByTestId(
        challanBillLocators.CHALLAN_MEDICINE_APPLY_ERROR_TOAST
      ),
      extraDiscountInput: this.page.getByTestId(
        challanBillLocators.EXTRA_DISCOUNT_INPUT
      ),
      cdPercentInput: this.page.getByTestId(
        challanBillLocators.CD_PERCENT_INPUT
      ),
      creditNoteInput: this.page.getByTestId(
        challanBillLocators.CREDIT_NOTE_INPUT
      ),
      paymentModesContainer: this.page.getByTestId(
        challanBillLocators.PAYMENT_MODES_CONTAINER
      ),
      orderIdInput: this.page.getByTestId(challanBillLocators.ORDER_ID_INPUT),
      challanModeOnErrorToast: this.page.getByTestId(
        challanBillLocators.CHALLAN_MODE_ON_ERROR_TOAST
      ),
      challanAutocompleteHeaderTitle: this.page.getByTestId(
        challanBillLocators.CHALLAN_AUTOCOMPLETE_TITLE
      ),
      configurationIconButton: this.page.getByTestId(
        challanBillLocators.CONFIGURATION_ICON_BUTTON
      ),
      configurationPasswordModelTextinput: this.page.getByTestId(
        challanBillLocators.CONFIGURATION_PASSWORD_MODEL_TEXTINPUT
      ),
      modalOkButton: this.page.getByTestId(challanBillLocators.MODAL_OK_BUTTON),
      purchaseConfigEnableChallanBillCheckbox: this.page.getByTestId(
        challanBillLocators.PURCHASE_CONFIG_ENABLE_CHALLAN_BILL_CHECKBOX
      ),
      challanListCell: this.page.locator(challanBillLocators.CHALLAN_LIST_CELL),
    };
  };

  getPurchaseLocators = () => {
    return {
      purchaseProductAutocompleteProductName: this.page.getByTestId(
        purchaseLocators.PURCHASE_PRODUCT_AUTOCOMPLETE_PRODUCT_NAME
      ),
      purchaseProductGridMedicineCell: this.page.getByTestId(
        purchaseLocators.PURCHASE_PRODUCT_GRID_MEDICINE_CELL
      ),
      purchaseDistributorInput: this.page.getByTestId(
        purchaseLocators.PURCHASE_DISTRIBUTOR_INPUT
      ),
      purchaseDistributorNameCell: this.page.locator(
        purchaseLocators.PURCHASE_DISTRIBUTOR_NAME_CELL
      ),
    };
  };

  async closeTab(tab: number) {
    await this.page.waitForLoadState("networkidle");
    await this.getFooterLocators().close_tab.nth(tab).click();
    await this.page.getByText("Discard", { exact: true }).click();
  }

  async enableChallanBill() {
    await this.page.waitForLoadState("networkidle");
    await this.getChallanBillLocators().configurationIconButton.click();
    await expect(
      this.getChallanBillLocators().configurationPasswordModelTextinput
    ).toBeVisible();
    await this.getChallanBillLocators()
      .configurationPasswordModelTextinput.locator("input")
      .fill(testData.CONFIGURATION_PASSWORD);

    await this.getChallanBillLocators().modalOkButton.click();
    await this.page.waitForLoadState("networkidle");
    await this.page.keyboard.press("Alt+3");

    const checkbox =
      this.getChallanBillLocators().purchaseConfigEnableChallanBillCheckbox;
    await checkbox.waitFor({ state: "visible" });
    const isChecked = await checkbox.isChecked();
    if (!isChecked) {
      await checkbox.click();
      await expect(checkbox).toBeChecked();
    }
    await this.page.waitForLoadState("networkidle");
    await this.closeTab(1);
  }

  getCreditNoteLocators = () => {
    return {
      creditAmount: this.page.locator(creditNoteSelectors.CREDIT_AMOUNT),
      amountCapturedColumn: this.page.locator(creditNoteSelectors.AMOUNT_CAPTURED_COLUMN),
      invoiceColumn: this.page.locator(creditNoteSelectors.INVOICE_COLUMN),
      dateColumn: this.page.locator(creditNoteSelectors.DATE_COLUMN),
      amountColumn: this.page.locator(creditNoteSelectors.AMOUNT_COLUMN),
      pendingAmountColumn: this.page.locator(creditNoteSelectors.PENDING_AMOUNT_COLUMN),
      resolvedColumn: this.page.locator(creditNoteSelectors.RESOLVED_COLUMN),
      invoiceRows: this.page.locator(creditNoteSelectors.INVOICE_ROWS),
      dateRows: this.page.locator(creditNoteSelectors.DATE_ROWS),
      amountRows: this.page.locator(creditNoteSelectors.AMOUNT_ROWS),
      pendingAmountRows: this.page.locator(creditNoteSelectors.PENDING_AMOUNT_ROWS),
      amountCapturedRows: this.page.locator(creditNoteSelectors.AMOUNT_CAPTURED_ROWS),
      resolvedSwitch: this.page.locator(creditNoteSelectors.RESOLVED_SWITCH),
      creditNoteRemark: this.page.locator(creditNoteSelectors.CREDIT_NOTE_REMARK),
      applySelectedButton: this.page.locator(creditNoteSelectors.APPLY_SELECTED_BUTTON),
      totalAmountText: this.page.getByText(creditNoteSelectors.TOTAL_AMOUNT_TEXT),
      totalAmountValue: this.page.locator(creditNoteSelectors.TOTAL_AMOUNT_VALUE),
    }
  }

  getInvoiceInfoDrawerLocators = () => {
    return {

      invoiceInfoContainer: this.page.locator(invoiceInfoDrawerSelectors.INVOICE_INFO_CONTAINER),
      distributorNameText: this.page.getByText(invoiceInfoDrawerSelectors.DISTRIBUTOR_NAME),
      typeText: this.page.getByText(invoiceInfoDrawerSelectors.TYPE),
      remarksText: this.page.getByText(invoiceInfoDrawerSelectors.REMARKS),
      invoiceDetailsValue: this.page.locator(invoiceInfoDrawerSelectors.INVOICE_DETAILS_VALUES),
      incoiceColumn: this.page.locator(invoiceInfoDrawerSelectors.PRODUCT_COLUMN),
      manufacturerColumn: this.page.locator(invoiceInfoDrawerSelectors.MANUFACTURER_COLUMN),
      batchNumberColumn: this.page.locator(invoiceInfoDrawerSelectors.BATCHNUMBER_COLUMN),
      quantityColumn: this.page.locator(invoiceInfoDrawerSelectors.QUANTITY_COLUMN),
      expiryColumn: this.page.locator(invoiceInfoDrawerSelectors.EXPIRY_COLUMN),
      costPriceColumn: this.page.locator(invoiceInfoDrawerSelectors.COSTPRICE_COLUMN),
      mrpColumn: this.page.locator(invoiceInfoDrawerSelectors.MRP_COLUMN),
      productRow: this.page.locator(invoiceInfoDrawerSelectors.PRODUCT_ROW),
      manufacturerRow: this.page.locator(invoiceInfoDrawerSelectors.MANUFACTURER_ROW),
      batchNumberRow: this.page.locator(invoiceInfoDrawerSelectors.BATCHNUMBER_ROW),
      quantityRow: this.page.locator(invoiceInfoDrawerSelectors.QUANTITY_ROW),
      expiryRow: this.page.locator(invoiceInfoDrawerSelectors.EXPIRY_ROW),
      costPriceRow: this.page.locator(invoiceInfoDrawerSelectors.COSTPRICE_ROW),
      mrpRow: this.page.locator(invoiceInfoDrawerSelectors.MRP_ROW),
    }
  }

  async search_for_medicine(userInput: string, lessThan3Char: boolean = false) {
    await this.getSearchAndAddMedicineLocator().search_product.waitFor({ state: 'visible' });
    await expect(
      this.getSearchAndAddMedicineLocator().search_product
    ).toBeFocused();
    if (lessThan3Char) {
      await this.getSearchAndAddMedicineLocator().search_product.fill("ab");
      await expect(
        this.getSearchAndAddMedicineLocator().medicine_list
      ).not.toBeVisible();
    }
    await this.getSearchAndAddMedicineLocator().search_product.fill(userInput);
    await expect(
      this.getSearchAndAddMedicineLocator().medicine_list
    ).toBeVisible();
    await expect(
      this.getSearchAndAddMedicineLocator().first_highlighted_medicine
    ).toBeVisible();
  }

  async get_medicine(medicineName: string) {
    await expect(
      this.getSearchAndAddMedicineLocator().medicine_details
    ).toHaveText(medicineName);
    await this.getSearchAndAddMedicineLocator().medicine_details.click();
    await expect(
      this.getSearchAndAddMedicineLocator().first_highlighted_medicine
    ).toHaveCSS("background-color", "rgb(253, 206, 87)");
    await this.page.keyboard.press("Enter");
    await this.getSearchAndAddMedicineLocator().added_product.click();
    await expect(
      this.getSearchAndAddMedicineLocator().product_name
    ).toHaveValue(medicineName);
  }

  async search_and_getmedicine(medicineName: string) {
    await this.search_for_medicine(medicineName);
    await this.getSearchAndAddMedicineLocator().medicine_details.click();
    await this.page.keyboard.press("Enter");
    await this.page.waitForLoadState("load");
  }


  async verify_default_column() {
    await this.getSearchAndAddMedicineLocator().search_product.hover();
    const initialColumns =
      await this.getSearchAndAddMedicineLocator().column_header.allInnerTexts();
    for (let i = 0; i < 5; i++) {
      // Adjust the number of iterations depending on the content width
      await this.page.mouse.wheel(2000, 0); // Scroll horizontally by 2000 pixels
      await this.page.waitForTimeout(100); // Small delay between scroll actions (if needed)
    }
    const columnsAfterScroll =
      await this.getSearchAndAddMedicineLocator().column_header.allInnerTexts();
    const allColumns = [...initialColumns, ...columnsAfterScroll];
    const clean = arr => arr.filter(Boolean).map(col => col.trim()).filter(Boolean);
    expect(new Set(clean(allColumns))).toEqual(new Set(clean(columns.defaultColumns)));
  }

  async batch_details(
    batch: string,
    expiry: string,
    stock: string,
    loose: string,
    rack: string,
    mrp: string,
    landingPrice: string
  ) {
    await expect(this.getSearchAndAddMedicineLocator().batch_input(1)).toBeFocused();
    await this.page.keyboard.press("ArrowDown");
    await expect(this.getBatchLocators().batch_in_context).toHaveText(batch);
    await expect(this.getBatchLocators().expiry_in_context).toHaveText(expiry);
    await expect(this.getBatchLocators().stock_in_context).toHaveText(stock);
    await expect(this.getBatchLocators().loose_in_context).toHaveText(loose);
    await expect(this.getBatchLocators().rack_in_context).toHaveText(rack);
    await expect(this.getBatchLocators().mrp_in_context).toHaveText(mrp);
    //await expect(this.getBatchLocators().aging_in_context).toBeVisible();
    // await expect(
    //   this.getBatchLocators().landingPrice_in_context
    // ).toHaveText(landingPrice);
    await this.getFooterLocators().exit_button.click();
  }

  async verify_expiry_date(error_toast_message: string) {
    await this.getSearchAndAddMedicineLocator().expiry_field(1).click();
    await expect(this.getSearchAndAddMedicineLocator().expiry_Input(1)).toBeFocused();

    // Test clearly different months
    const futureMonths = [0.5, 4]; // months ahead instead of days
    for (const monthsAhead of futureMonths) {
      const expiryDate = getExpiryDate(monthsAhead);
      // Function to get the expiry date in MM/YY format
      await this.getSearchAndAddMedicineLocator().expiry_Input(1).fill(expiryDate);
      await expect(this.getSearchAndAddMedicineLocator().expiry_Input(1)).toHaveValue(
        expiryDate);
      await this.page.locator('body').click();
      // if (monthsAhead === 1 || monthsAhead === 1.06) {
      if (monthsAhead === 0.5) {
        // close expiry validation
        //await expect(this.getSearchAndAddMedicineLocator().expiryBgLocator).toHaveCSS('background-color', 'rgb(247, 196, 196)');
        await expect(
          this.getToastMessageLocators().toast_error_message
        ).toContainText(error_toast_message);
        await this.getToastMessageLocators().toast_error_message.waitFor({ state: "hidden" });
      } else if (monthsAhead == 4) {
        // medium expiry validation
        await expect(this.getSearchAndAddMedicineLocator().expiryBgLocator).toHaveCSS(
          "background-color",
          "rgb(224, 224, 224)"
        );
      }
      await this.getSearchAndAddMedicineLocator().expiry_field(1).click();
    }
    // Test with 36 days (should be rejected)
  }

  async verify_rate_and_mrp(
    mrpValue: number,
    rateValue: number,
    qtyValue: number,
    error_toast_message: string
  ) {
    await this.getSearchAndAddMedicineLocator().added_product.click();
    await this.getSearchAndAddMedicineLocator().mrp_field(1).waitFor({ state: 'visible' });
    await this.getSearchAndAddMedicineLocator().mrp_field(1).click();
    await expect(this.getSearchAndAddMedicineLocator().mrp_Input(1)).toBeFocused();
    await this.getSearchAndAddMedicineLocator().mrp_Input(1).fill(mrpValue.toString()); // Set MRP value
    await this.getSearchAndAddMedicineLocator().gst_field(1).click(); //Click on GST
    await this.getSearchAndAddMedicineLocator().gst_input(1).fill("0"); //keep gst as 0

    // Attempt to enter a rate higher than MRP (Rate value = MRP + rateValue)
    await this.getSearchAndAddMedicineLocator().rate_field(1).click();
    await expect(this.getSearchAndAddMedicineLocator().rate_input(2)).toBeFocused();

    await this.getSearchAndAddMedicineLocator().rate_input(2).fill(
      (mrpValue + rateValue).toString()
    );
    await this.page.locator('body').press('Escape');
    // Enter rate higher than MRP

    await this.getSearchAndAddMedicineLocator().qty_field(1).click();
    await this.getSearchAndAddMedicineLocator().qty_Input(1).fill(qtyValue.toString());
    await this.page.locator('body').click();
    await expect(this.getToastMessageLocators().toast_error_message).toHaveText(
      error_toast_message
    );
    await this.getToastMessageLocators().toast_error_message.waitFor({
      state: "hidden",
    });

    // Enter rate exactly equal to MRP
    await this.getSearchAndAddMedicineLocator().rate_field(1).click();
    await this.getSearchAndAddMedicineLocator().rate_input(2).fill(mrpValue.toString());
    await expect(this.getSearchAndAddMedicineLocator().rate_input(2)).toHaveValue(
      mrpValue.toFixed(2)
    ); // Should be allowed with decimal .00
    await this.getSearchAndAddMedicineLocator().rate_input(2).press("Escape");
    await expect(
      this.getToastMessageLocators().toast_error_message
    ).not.toBeVisible();

    // Enter rate less than MRP
    await this.getSearchAndAddMedicineLocator().rate_field(1).click();
    await this.getSearchAndAddMedicineLocator().rate_input(2).fill(
      (mrpValue - 5).toString()
    );
    await expect(this.getSearchAndAddMedicineLocator().rate_input(2)).toHaveValue(
      (mrpValue - 5).toFixed(2)
    );
    await this.getSearchAndAddMedicineLocator().rate_input(2).press("Escape");
    // Should be allowed with decimal .00
    await this.page.keyboard.press("Enter");
    await expect(
      this.getToastMessageLocators().toast_error_message
    ).not.toBeVisible();
  }

  async verify_GST_values(
    ValidgstValue: number,
    InValid_GstValues: number,
    error_toast_message: string
  ) {
    await this.getSearchAndAddMedicineLocator().gst_field(1).click(); //Click on GST
    await this.getSearchAndAddMedicineLocator().gst_input(1).fill(
      InValid_GstValues.toString()
    );
    await this.page.keyboard.press("Enter");
    await expect(this.getToastMessageLocators().toast_error_message).toHaveText(
      error_toast_message
    );
    await this.getToastMessageLocators().toast_error_message.waitFor({
      state: "detached",
    });

    await this.getSearchAndAddMedicineLocator().gst_field(1).click(); //Click on GST
    await this.getSearchAndAddMedicineLocator().gst_input(1).fill(
      ValidgstValue.toString()
    );
    await this.page.keyboard.press("Enter");
    await expect(
      this.getToastMessageLocators().toast_error_message
    ).not.toBeVisible();
  }

  async verify_effective_NetCp(rate: number, qty: number, gst: number, cd: number, scheme: number) {
    await this.getSearchAndAddMedicineLocator().rate_field(1).click();
    await this.getSearchAndAddMedicineLocator().rate_input(2).fill(rate.toString());
    await this.page.keyboard.press('Escape');
    await this.getSearchAndAddMedicineLocator().qty_field(1).click();
    await this.getSearchAndAddMedicineLocator().qty_Input(1).fill(qty.toString());
    await this.getSearchAndAddMedicineLocator().gst_field(1).click(); //Click on GST
    await this.getSearchAndAddMedicineLocator().gst_input(1).fill(gst.toString());
    await this.getSearchAndAddMedicineLocator().cd_percent_field(1).click(); //Click on GST
    await this.getSearchAndAddMedicineLocator().cd_percent_input(1).fill(cd.toString());
    await this.getSearchAndAddMedicineLocator().scheme_Rs_field(1).click(); //Click on GST
    await this.getSearchAndAddMedicineLocator().scheme_Rs_input(1).fill(scheme.toString());
    await this.page.keyboard.press("Enter");
    const roundedTotal =
      await this.getFooterLocators().rounded_total.textContent();
    const netCp =
      await this.getSearchAndAddMedicineLocator().net_cp.textContent();
    return { roundedTotal, netCp };
  }

  async verify_rate_mrp_quantity(rate: number, mrp: number, quantity: number) {
    await this.getSearchAndAddMedicineLocator().rate_field(1).click();
    await this.getSearchAndAddMedicineLocator().rate_input(2).fill(rate.toString());
    await this.getSearchAndAddMedicineLocator().rate_input(2).press('Enter');
    await expect(this.getSearchAndAddMedicineLocator().mrp_Input(1)).toBeFocused();
    await this.getSearchAndAddMedicineLocator().mrp_Input(1).fill(mrp.toString());
    await this.getSearchAndAddMedicineLocator().mrp_Input(1).press('Escape');
    await this.getSearchAndAddMedicineLocator().qty_field(1).click();
    await this.getSearchAndAddMedicineLocator().qty_Input(1).fill(quantity.toString());
    await this.getSearchAndAddMedicineLocator().qty_Input(1).press('Enter');
  }

  async verify_batch_expiry_rate_mrp_quantity(batch: string, nextYearFormatted: string, rate: number, mrp: number, quantity: number) {
    //await this.page.locator('body').focus();
    await this.getSearchAndAddMedicineLocator().search_field(2).click();
    await this.getSearchAndAddMedicineLocator().added_product.click();
    await this.getSearchAndAddMedicineLocator().batch_field(1).waitFor({ state: 'visible' });
    await this.getSearchAndAddMedicineLocator().batch_field(1).click({ force: true });
    await this.getSearchAndAddMedicineLocator().batch_input(1).waitFor({ state: 'visible' });
    await this.getSearchAndAddMedicineLocator().batch_input(1).fill(batch);
    await this.getSearchAndAddMedicineLocator().batch_input(1).press('Enter');
    await this.getSearchAndAddMedicineLocator().expiry_Input(1).fill(`12/${nextYearFormatted}`);
    await this.verify_rate_mrp_quantity(rate, mrp, quantity);
  }


  async verify_free_gst_cdPer_schemePer(free: number, gst: number, discountPercent: number, schemeRupees: number, schemePercent: number) {
    await this.getSearchAndAddMedicineLocator().free_field(1).click();
    await this.getSearchAndAddMedicineLocator().free(1).fill(free.toString());
    await this.getSearchAndAddMedicineLocator().gst_field(1).click();
    await this.getSearchAndAddMedicineLocator().gst_input(1).fill(gst.toString());
    await this.getSearchAndAddMedicineLocator().cd_percent_field(1).click();
    await this.getSearchAndAddMedicineLocator().cd_percent_input(1).fill(discountPercent.toFixed(2));
    await this.page.keyboard.press("Enter");
    const discountRupees = await this.getSearchAndAddMedicineLocator().cd_rupees_input(1).inputValue();
    await this.getSearchAndAddMedicineLocator().scheme_Rs_field(1).click();
    await this.getSearchAndAddMedicineLocator().scheme_Rs_input(1).fill(schemeRupees.toFixed(2));
    await this.getSearchAndAddMedicineLocator().scheme_percent_field(1).click();
    await this.getSearchAndAddMedicineLocator().scheme_percent_input(1).fill(schemePercent.toFixed(2));
    return discountRupees
  }

  async verify_batch_error_message(batch_toast_message: string, batch: string) {
    await this.verify_batch_expiry_rate_mrp_quantity(batch, '', 0, 0, 0);
    await this.getSearchAndAddMedicineLocator().batch_field(1).click();
    await this.getSearchAndAddMedicineLocator().batch_input(1).press('Backspace');
    await this.getFooterLocators().save_and_generate_barcode.click();
    await expect(this.getToastMessageLocators().toast_error_message).toHaveText(batch_toast_message);
    await this.getToastMessageLocators().toast_error_message.waitFor({ state: "hidden" });
    await expect(this.getSearchAndAddMedicineLocator().batch_input(1)).toBeFocused();
    await this.getSearchAndAddMedicineLocator().batch_input(1).fill(batch);
    await this.page.keyboard.press("Enter");
    await this.getFooterLocators().save_and_generate_barcode.click();
    await expect(this.getToastMessageLocators().toast_error_message).not.toHaveText(batch_toast_message);
    await this.getToastMessageLocators().toast_error_message.waitFor({ state: "hidden" });
    await this.page.locator('body').press('Escape');
  }

  async verify_expiry_date_error_message(expiry_toast_message: string, batch: string, nextYearFormatted: string) {
    await this.verify_batch_expiry_rate_mrp_quantity(batch, '', 0, 0, 0);
    await this.getSearchAndAddMedicineLocator().expiry_field(1).click();
    await this.getSearchAndAddMedicineLocator().expiry_Input(1).press('Control+a');
    await this.getSearchAndAddMedicineLocator().expiry_Input(1).press('Backspace');
    await this.getSearchAndAddMedicineLocator().expiry_Input(1).press('Backspace');
    await this.getFooterLocators().save_and_generate_barcode.click();
    await expect(this.getToastMessageLocators().toast_error_message).toHaveText(expiry_toast_message);
    await this.getToastMessageLocators().toast_error_message.waitFor({ state: "hidden" });
    await expect(this.getSearchAndAddMedicineLocator().expiry_Input(1)).toBeFocused();
    await this.getSearchAndAddMedicineLocator().expiry_Input(1).fill(`12/${nextYearFormatted}`);
    await this.page.locator("body").click();
    await this.getFooterLocators().save_and_generate_barcode.click();
    await expect(this.getToastMessageLocators().toast_error_message).not.toHaveText(expiry_toast_message);
    await this.getToastMessageLocators().toast_error_message.waitFor({ state: "hidden" });
    await this.page.keyboard.press('Escape');
  }

  async verify_rate_error_message(
    rate_toast_message: string,
    batch: string,
    nextYearFormatted: string,
    rate: number
  ) {
    await this.verify_batch_expiry_rate_mrp_quantity(
      batch,
      nextYearFormatted,
      0,
      0,
      0
    );
    await this.getFooterLocators().save_and_generate_barcode.click();
    await expect(this.getToastMessageLocators().toast_error_message).toHaveText(rate_toast_message);
    await this.getToastMessageLocators().toast_error_message.waitFor({ state: "hidden" });
    await this.page.keyboard.press('Escape');
    await this.getSearchAndAddMedicineLocator().rate_field(1).click();
    await this.getSearchAndAddMedicineLocator().rate_input(2).fill(rate.toString());
    await this.getSearchAndAddMedicineLocator().rate_input(2).press('Escape');
    await this.getFooterLocators().save_and_generate_barcode.click();
    await expect(this.getToastMessageLocators().toast_error_message).not.toHaveText(rate_toast_message);
    await this.getToastMessageLocators().toast_error_message.waitFor({ state: "hidden" });

  }

  async verify_mrp_error_message(
    mrp_toast_message: string,
    batch: string,
    nextYearFormatted: string,
    rate: number,
    mrp: number
  ) {
    await this.verify_batch_expiry_rate_mrp_quantity(
      batch,
      nextYearFormatted,
      rate,
      0,
      0
    );
    await this.getFooterLocators().save_and_generate_barcode.click();
    await expect(this.getToastMessageLocators().toast_error_message).toHaveText(mrp_toast_message);
    await this.getToastMessageLocators().toast_error_message.waitFor({ state: "hidden" });
    await expect(this.getSearchAndAddMedicineLocator().mrp_Input(1)).toBeFocused();
    await this.getSearchAndAddMedicineLocator().mrp_Input(1).fill(mrp.toString());
    await this.page.locator("body").click();
    await this.getFooterLocators().save_and_generate_barcode.click();
    await expect(
      this.getToastMessageLocators().toast_error_message
    ).not.toHaveText(mrp_toast_message);
    await this.getToastMessageLocators().toast_error_message.waitFor({
      state: "hidden",
    });
  }

  async verify_quantity_error_message(
    qty_toast_message: string,
    batch: string,
    nextYearFormatted: string,
    rate: number,
    mrp: number,
    qty: number
  ) {
    await this.verify_batch_expiry_rate_mrp_quantity(
      batch,
      nextYearFormatted,
      rate,
      mrp,
      0
    );
    await this.getFooterLocators().save_and_generate_barcode.click();
    await expect(this.getToastMessageLocators().toast_error_message).toHaveText(qty_toast_message);
    await this.getToastMessageLocators().toast_error_message.waitFor({ state: "hidden" });
    await expect(this.getSearchAndAddMedicineLocator().qty_Input(1)).toBeFocused();
    await this.getSearchAndAddMedicineLocator().qty_Input(1).fill(qty.toString());
    await this.page.locator("body").click();
    await this.getFooterLocators().save_and_generate_barcode.click();
    await expect(
      this.getToastMessageLocators().toast_error_message
    ).not.toHaveText(qty_toast_message);
    await this.getToastMessageLocators().toast_error_message.waitFor({
      state: "hidden",
    });
  }


  async verify_product_bill(
    batch: string,
    nextYearFormatted: string,
    rate: number,
    mrp: number,
    quantity: number,
    gst: number,
    discountPercent: number,

  ) {
    //const rowLocator = this.page.locator(`//div[@class='ag-center-cols-container']//div[@row-id='${ rowId }']`)
    await this.verify_batch_expiry_rate_mrp_quantity(batch, nextYearFormatted, rate, mrp, quantity);
    await this.getSearchAndAddMedicineLocator().gst_field(1).click();
    await this.getSearchAndAddMedicineLocator().gst_input(1).fill(gst.toString());
    await this.getSearchAndAddMedicineLocator().cd_percent_field(1).click();
    await this.getSearchAndAddMedicineLocator().cd_percent_input(1).fill(discountPercent.toString());
    await this.getSearchAndAddMedicineLocator().cd_percent_input(1).press("Enter");
  }


  async verify_discount_CD(
    batch: string,
    nextYearFormatted: string,
    rate: number,
    mrp: number,
    quantity: number,
    gst: number,
    discountPercent: number) {
    await this.verify_product_bill(batch, nextYearFormatted, rate, mrp, quantity, gst, discountPercent);
    const cd_rupees = await this.getSearchAndAddMedicineLocator().cd_rupees_input(1).inputValue();
    const grossTotal = Number((rate * quantity).toFixed(2));
    const expectedCDRupees = (grossTotal! * discountPercent) / 100;
    expect(cd_rupees).toBe(expectedCDRupees.toString());
  }

  async verify_add_Distributor(
    distributor: string,
    success_toast_message: string
  ) {
    await this.page.keyboard.press("Alt+D");
    await this.getFooterLocators().distributor.fill(distributor);
    await this.getFooterLocators().add_distributor_logo.waitFor();
    await this.page.keyboard.press("Enter");
    await this.page.keyboard.press("Control+s");
    await expect(
      this.getToastMessageLocators().success_toast_message
    ).toHaveText(success_toast_message);
    await this.getToastMessageLocators().success_toast_message.waitFor({
      state: "hidden",
    });
  }

  async verify_upload_csv(filePath: string) {
    const fileInput = this.getFooterLocators().upload_csv_input;
    await Promise.all([fileInput.setInputFiles(filePath)]);
    await this.getFooterLocators().first_row.nth(0).waitFor();
    await expect(this.getFooterLocators().first_row.nth(0)).toBeVisible();
  }

  async verify_invalid_file(filePath: string, invalidFileErrorMessage: string) {
    const fileInput = this.getFooterLocators().upload_csv_input;
    await Promise.all([fileInput.setInputFiles(filePath)]);
    await expect(this.getToastMessageLocators().toast_error_message).toHaveText(invalidFileErrorMessage);

  }


  async verify_uploaded_csv(file: string) {
    await this.page.waitForLoadState('load');
    await expect(this.getFooterLocators().upload_csv_button).toHaveText(file);
  }

  async mapping_medicine(medicineName: string, batch: string) {
    for (let i = 1; i <= 4; i++) {
      await this.getSearchAndAddMedicineLocator().search_field(i).click();
      await this.getSearchAndAddMedicineLocator().product_name.fill(medicineName);
      await this.search_and_getmedicine(medicineName);
      // await this.getSearchAndAddMedicineLocator().batch_field(i).click();
      // await this.getSearchAndAddMedicineLocator().batch_input(1).fill(batch)
    }
  }


  async verify_date(date_error_message: string) {
    const dateInput = this.getFooterLocators().date_of_bill;
    const { yesterday, today, tomorrow } = getFormattedDate();

    // Fill yesterday
    await dateInput.press('Control+A');
    await dateInput.fill(yesterday);
    await expect(dateInput).toHaveValue(yesterday);
    await expect(
      this.getToastMessageLocators().toast_error_message
    ).not.toBeVisible();

    // Fill today
    await dateInput.press('Control+A');
    await dateInput.fill(today);
    await expect(dateInput).toHaveValue(today);
    await expect(
      this.getToastMessageLocators().toast_error_message
    ).not.toBeVisible();

    // Try tomorrow
    await dateInput.fill(tomorrow);
    await expect(this.getToastMessageLocators().toast_error_message).toHaveText(
      date_error_message
    );

    await this.getFooterLocators().date_picker.click();
    if (await this.getFooterLocators().disabled_date.isVisible()) {
      await expect(this.getFooterLocators().disabled_date).toBeDisabled();
    }
    await this.page.keyboard.press("Escape");
  }

  async verify_delete(
    delete_error_message: string,
    firstMedicine: string,
    secondMedicine: string
  ) {
    await this.getSearchAndAddMedicineLocator().search_field(1).click();
    await this.getFooterLocators().delete_button.click();
    await expect(this.getToastMessageLocators().warn_toast_message).toHaveText(
      delete_error_message
    );
    await this.page.keyboard.press("ArrowDown");
    await this.getFooterLocators().delete_button.click();
    await expect(
      this.page.getByText(firstMedicine, { exact: true })
    ).not.toBeVisible();
    await this.page.keyboard.press("Delete");
    await expect(
      this.page.getByText(secondMedicine, { exact: true })
    ).not.toBeVisible();
  }

  async verify_Bill_summary_details(
    billSummary: string,
    items: string,
    gross: string,
    scheme: string,
    cd: string,
    taxTotal: string,
    netTotal: string,
    roundoff: string,
    cess: string
  ) {
    await this.page.keyboard.press("Alt+F");
    const billSummaryDetails = [
      billSummary,
      items,
      gross,
      scheme,
      cd,
      taxTotal,
      netTotal,
      roundoff,
      cess,
    ];
    for (const row of billSummaryDetails) {
      await expect(this.getFooterLocators().bill_summary).toContainText(row);
    }
  }

  async verify_extra_discount(fakerData: any) {
    await this.verify_rate_mrp_quantity(fakerData.rate, fakerData.mrp, fakerData.quantity);
    // Make sure to get the text content as a string
    const totalText =
      (await this.getFooterLocators().rounded_total.textContent()) ?? "";
    const total = Number(totalText.replace("₹", "").replace(/,/g, ""));

    await this.getFooterLocators().extra_discount.fill(
      fakerData.extraDiscount.toString()
    );
    const total_with_discount = total - fakerData.extraDiscount;

    // Format the expected value to match the actual format (with currency symbol and commas)
    const formatter = new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
    });
    const formattedTotal = formatter.format(total_with_discount);

    // Now compare with the actual formatted value
    await expect(this.getFooterLocators().rounded_total).toHaveText(
      formattedTotal
    );
  }

  async save_medicine(
    purchaseBill: PurchaseBill,
    purchaseBillDistributor: PurchaseBillDistributorPage,
    distributor: string,
    invoiceNo: string,
    billingMode: string,
    success_toast_message: string,
    SetDetails: boolean = false
  ) {
    await purchaseBillDistributor.verifyAddAndGetDistributor(
      purchaseBill,
      distributor
    );

    await purchaseBillDistributor
      .getDistributorLocators()
      .distributorName.waitFor({ state: "hidden" });

    await this.getFooterLocators().invoice_no.fill(invoiceNo)
    await this.getFooterLocators().billing_mode.click()
    await this.page.getByRole('option', { name: billingMode }).click()
    const roundedtotal = await this.getFooterLocators().rounded_total.textContent();

    await this.page.keyboard.press("Control+s");
    await expect(
      this.getToastMessageLocators().success_toast_message
    ).toHaveText(success_toast_message)
    if (SetDetails) {
      await this.getFooterLocators().no_button.click()
    }
    return roundedtotal;
  }

  async verify_save_medicine(
    purchaseBill: PurchaseBill,
    purchaseBillDistributor: PurchaseBillDistributorPage,
    distributor: string,
    invoiceNo: string,
    billingMode: string,
    success_toast_message: string,
    filedownload_toast_message: string,
    SetDetails: boolean = false
  ) {
    const roundedTotal = await this.save_medicine(
      purchaseBill,
      purchaseBillDistributor,
      distributor,
      invoiceNo,
      billingMode,
      success_toast_message
    );

    if (!SetDetails) {
      await this.getFooterLocators().no_button.click();
      await this.getToastMessageLocators().warn_toast_message.waitFor();
      await expect(
        this.getToastMessageLocators().warn_toast_message
      ).toHaveText(filedownload_toast_message);
    }
    if (SetDetails) {
      await this.getFooterLocators().yes_button.click();
    }
    return roundedTotal;
  }

  async verify_save_and_generateBarcode(
    purchaseBill: PurchaseBill,
    purchaseBillDistributor: PurchaseBillDistributorPage,
    success_toast_message: string,
    filedownload_toast_message: string,
    SetDetails: boolean = false
  ) {
    const nextYear = (new Date().getFullYear() + 1).toString().slice(-2);
    const random = fakerUtils();
    await this.verify_product_bill(
      random.batch,
      nextYear,
      random.rate,
      random.mrp,
      random.quantity,
      random.gst,
      random.discountPercent
    );
    await this.verify_save_medicine(
      purchaseBill,
      purchaseBillDistributor,
      "DistributorOne",
      random.invoiceNo,
      random.billingMode,
      success_toast_message,
      filedownload_toast_message,
      SetDetails
    );
    return random;
  }

  async verify_add_Columns() {
    await this.page.keyboard.press("Alt+O");
    for (let i = 0; i < columns.columnOptions.length; i++) {
      // Common assertion for column text
      await expect(
        this.getSearchAndAddMedicineLocator().column_option.nth(i + 1)
      ).toHaveText(columns.columnOptions[i]);
      const checkboxLocator =
        this.getSearchAndAddMedicineLocator().column_checkbox.nth(i + 1);
      if (
        columns.disabledButCheckedColumns.includes(columns.columnOptions[i])
      ) {
        // Disabled but Checked
        await expect(checkboxLocator).toBeDisabled();
        await expect(checkboxLocator).toBeChecked();
      } else if (
        columns.enabledAndCheckedColumns.includes(columns.columnOptions[i])
      ) {
        // Enabled and Checked
        await expect(checkboxLocator).toBeEnabled();
        await expect(checkboxLocator).toBeChecked();
      } else if (columns.uncheckedColumns.includes(columns.columnOptions[i])) {
        // Enabled but Unchecked
        await expect(checkboxLocator).toBeEnabled();
        await expect(checkboxLocator).not.toBeChecked();
      }
    }
    await this.page.keyboard.press("Escape");
    const column =
      await this.getSearchAndAddMedicineLocator().column_header.allInnerTexts();
    // const columnHeaders = column.split("\n").map((header) => header.trim()).filter(Boolean);
    await expect(column).toEqual(
      expect.arrayContaining(columns.disabledButCheckedColumns)
    );
    await expect(column).toEqual(
      expect.arrayContaining(columns.enabledAndCheckedColumns)
    );
    await expect(column).not.toEqual(
      expect.arrayContaining(columns.uncheckedColumns)
    );
  }

  async verify_selectAll_add_columns() {
    await this.getSearchAndAddMedicineLocator().column_button.click();
    await this.getSearchAndAddMedicineLocator().select_all.waitFor({
      state: "attached",
    });
    await this.page.locator(commonLocator.LOADER).first().waitFor({ state: 'hidden' });
    await this.getSearchAndAddMedicineLocator().select_all.check();
    for (let i = 0; i < columns.columnOptions.length; i++) {
      const checkboxLocator =
        this.getSearchAndAddMedicineLocator().column_checkbox.nth(i + 1);
      if (columns.uncheckedColumns.includes(columns.columnOptions[i])) {
        await expect(checkboxLocator).toBeChecked();
      }
    }
    await this.page.keyboard.press("Escape");
    await this.getSearchAndAddMedicineLocator().sourceProductField(1).click();
    await expect(this.getSearchAndAddMedicineLocator().source_product_search).toBeFocused();
    const initialColumns =
      await this.getSearchAndAddMedicineLocator().column_header.allInnerTexts();
    await scrollHorizontally(this.page, 2000);
    const columnsAfterScroll =
      await this.getSearchAndAddMedicineLocator().column_header.allInnerTexts(); // Combine the initial and after-scroll columns (deduplicate if needed)
    const allColumns = [...initialColumns, ...columnsAfterScroll];
    expect(new Set(allColumns)).toEqual(new Set(columns.columnOptions));
    // await expect(allColumns).toEqual(
    //   expect.arrayContaining()
    // );
  }

  async verify_add_Medicine() {
    await this.page.waitForLoadState("load");
    await this.page.locator("body").click(); //to remove focus from search
    await expect(
      this.getSearchAndAddMedicineLocator().search_field(1)
    ).not.toBeFocused();
    await this.page.keyboard.press("Shift+Enter");
    await expect(
      this.getSearchAndAddMedicineLocator().search_product
    ).toBeFocused();
    await this.page.locator("body").click(); //to remove focus from search
    await this.getFooterLocators().add_button.click();
  }

  async verify_payment_mode(mode_1: string, mode_2: string, mode_3: string) {
    await expect(this.getFooterLocators().billing_mode).toHaveValue(mode_3);
    await this.getFooterLocators().billing_mode.click();
    await expect(this.getFooterLocators().billing_mode_options.nth(0)).toHaveText(mode_1);
    await expect(this.getFooterLocators().billing_mode_options.nth(1)).toHaveText(mode_2);
    await expect(this.getFooterLocators().billing_mode_options.nth(2)).toHaveText(mode_3);
    await this.getFooterLocators().billing_mode_options.nth(1).click();
    await expect(this.getFooterLocators().billing_mode).toHaveValue(mode_2);
  }
  async verify_remarks_and_PurchaseOrder(
    remark: string,
    purchase_order_id: string
  ) {
    await this.page.waitForLoadState("load");
    await this.page.keyboard.press("Alt+R");
    await this.getFooterLocators().remarks.fill(remark);
    await this.page.keyboard.press("Enter");
    await this.getFooterLocators().purchase_order_id.fill(purchase_order_id);
  }

  async verify_free_scheme(
    rate: number,
    mrp: number,
    quantity: number,
    free: number
  ) {
    await this.verify_rate_mrp_quantity(rate, mrp, quantity);
    await scrollHorizontally(this.page, 2000);
    await expect(this.getSearchAndAddMedicineLocator().scheme_Rs_field(1)).toHaveText('0');
    await this.getSearchAndAddMedicineLocator().free(1).fill(free.toString());
    await this.getSearchAndAddMedicineLocator().free(1).press('Enter');
    await this.getSearchAndAddMedicineLocator().gst_input(1).fill("0"); //keep gst as 0
    await this.getSearchAndAddMedicineLocator().gst_input(1).press('Enter');
    await this.page.locator(commonLocator.LOADER).first().waitFor({ state: 'hidden' });
    const scheme = await this.getSearchAndAddMedicineLocator().scheme_Rs_field(1).innerText();
    const expectedSchemeValue = rate * free;
    expect(scheme).toBe(expectedSchemeValue.toString());
  }

  async verify_discountRs_discountPercent(discountRs: number, discountPercent: number) {
    await this.getSearchAndAddMedicineLocator().gst_field(1).click();
    await this.getSearchAndAddMedicineLocator().gst_input(1).fill("0"); //keep gst as 0
    await this.getSearchAndAddMedicineLocator().gst_input(1).press('Enter');
    await scrollHorizontally(this.page, 2000);
    const netCp_beforeDiscount = await this.getSearchAndAddMedicineLocator().net_cp.innerText();
    await this.getSearchAndAddMedicineLocator().cd_rupees_field(1).click();
    await this.getSearchAndAddMedicineLocator().cd_rupees_input(1).fill(discountRs.toString());
    await this.getSearchAndAddMedicineLocator().cd_rupees_input(1).press('Enter');
    const netCp_AfterdiscountRs = parseFloat(netCp_beforeDiscount) - discountRs
    await expect(this.getSearchAndAddMedicineLocator().net_cp).toContainText(netCp_AfterdiscountRs.toString());

    await this.getSearchAndAddMedicineLocator().cd_percent_field(1).click();
    await this.getSearchAndAddMedicineLocator().cd_percent_input(1).fill(discountPercent.toString());
    await this.getSearchAndAddMedicineLocator().cd_percent_input(1).press('Enter');
    const netCp_before = parseFloat(netCp_beforeDiscount);
    let netCp_AfterdiscountPercent = netCp_before - (netCp_before * (discountPercent / 100));
    netCp_AfterdiscountPercent.toFixed(2).endsWith('0') ? netCp_AfterdiscountPercent.toFixed(2).slice(0, -1) : netCp_AfterdiscountPercent.toFixed(2);
    await expect(this.getSearchAndAddMedicineLocator().net_cp).toContainText(netCp_AfterdiscountPercent.toString());
  }

  async verify_billLevel_CdPercent(
    discountPercent: number,
    rate: number,
    quantity: number
  ) {
    await expect(this.getFooterLocators().bill_level_cdpercent).toHaveAttribute(
      "placeholder",
      "Enter CD%"
    );
    await scrollHorizontally(this.page, 2000);
    const netCp_beforeDiscount = parseFloat(await this.getSearchAndAddMedicineLocator().net_cp.innerText());
    await this.getFooterLocators().bill_level_cdpercent.fill(discountPercent.toString());
    await expect(this.getSearchAndAddMedicineLocator().cd_percent_field(1)).toHaveText(discountPercent.toString());
    await this.getSearchAndAddMedicineLocator().cd_rupees_field(1).click();
    const cd_rupees = await this.getSearchAndAddMedicineLocator().cd_rupees_input(1).inputValue();
    const grossTotal = Number((rate * quantity).toFixed(2));
    const expectedCDRupees = (grossTotal! * discountPercent) / 100;
    expect(cd_rupees).toBe(expectedCDRupees.toString());

    let netCp_AfterdiscountPercent =
      netCp_beforeDiscount - netCp_beforeDiscount * (discountPercent / 100);
    netCp_AfterdiscountPercent.toFixed(2).endsWith("0")
      ? netCp_AfterdiscountPercent.toFixed(2).slice(0, -1)
      : netCp_AfterdiscountPercent.toFixed(2);
    await expect(this.getSearchAndAddMedicineLocator().net_cp).toHaveText(
      netCp_AfterdiscountPercent.toFixed(2)
    );
  }

  async verify_Billing_Mode(billing_mode: string) {
    await expect(this.getFooterLocators().billing_mode).toHaveValue(
      billing_mode
    );
    await this.getFooterLocators().billing_mode.click();
    await expect(
      this.page.getByRole("option", { name: billing_mode, exact: true })
    ).toHaveAttribute("aria-selected", "true");
  }

  async verify_selectall_checkbox(request: APIRequestContext, token: string) {
    await this.getSearchAndAddMedicineLocator().search_field(1).click();
    const getSecondMedicine = await getRandomAvailableMedicine(request, token)
    await this.search_and_getmedicine(getSecondMedicine.medicineNameDetailed);
    await this.getSearchAndAddMedicineLocator().search_field(1).click();
    const getThirdMedicine = await getRandomAvailableMedicine(request, token)
    await this.search_and_getmedicine(getThirdMedicine.medicineNameDetailed);
    await this.getSearchAndAddMedicineLocator().search_field(1).click();
    const getFourthMedicine = await getRandomAvailableMedicine(request, token)
    await this.search_and_getmedicine(getFourthMedicine.medicineNameDetailed);
    await this.getSearchAndAddMedicineLocator().search_field(1).click();
    await scrollHorizontally(this.page, -400);
    const checkboxCount = await this.getSearchAndAddMedicineLocator().product_checkbox.count();
    await this.getSearchAndAddMedicineLocator().product_checkbox.nth(1).check();
    for (let i = 1; i < checkboxCount; i++) {
      const checkboxLocator =
        this.getSearchAndAddMedicineLocator().product_checkbox.nth(i);
      await expect(checkboxLocator).toBeChecked();
    }
    await this.getSearchAndAddMedicineLocator()
      .product_checkbox.nth(1)
      .uncheck();
    for (let i = 1; i < checkboxCount; i++) {
      const checkboxLocator =
        this.getSearchAndAddMedicineLocator().product_checkbox.nth(i);
      await expect(checkboxLocator).not.toBeChecked();
    }
  }

  async verify_product_checkbox(request: APIRequestContext, token: string) {
    await this.page.locator("body").focus();
    await this.page.locator("body").press("Control++");
    const getSecondMedicine = await getRandomAvailableMedicine(request, token);
    await this.search_and_getmedicine(getSecondMedicine.medicineNameDetailed);
    const checkboxCount =
      await this.getSearchAndAddMedicineLocator().product_checkbox.count();
    for (let i = 2; i < checkboxCount; i++) {
      const checkboxLocator =
        this.getSearchAndAddMedicineLocator().product_checkbox.nth(i);
      await expect(checkboxLocator).toBeChecked();
    }
  }

  async verify_footer_elements(
    distributor: string,
    invoiceNo: string,
    todayDate: string,
    extraDiscount: string,
    cdPercent: string,
    remarks: string,
    poId: string,
    upload_csv: string,
    saveAndGenerateBarcode: string
  ) {
    await expect(this.getFooterLabelLocators().distributor_label).toHaveText(
      distributor
    );
    await expect(this.getFooterLabelLocators().invoice_no_label).toHaveText(
      invoiceNo
    );
    await expect(this.getFooterLocators().date_of_bill).toHaveValue(todayDate);
    await expect(this.getFooterLabelLocators().extra_discount_label).toHaveText(
      extraDiscount
    );
    await expect(this.getFooterLabelLocators().cd_percent_label).toHaveText(
      cdPercent
    );
    await expect(this.getFooterLabelLocators().remarks_label).toHaveText(
      remarks
    );
    await expect(this.getFooterLabelLocators().po_id_label).toHaveText(poId);
    await expect(this.getFooterLabelLocators().upload_csv_label).toHaveText(
      upload_csv
    );
    await expect(this.getFooterLocators().save_and_generate_barcode).toHaveText(
      saveAndGenerateBarcode
    );
  }

  async verify_placeholder_of_footer_elements(
    distributor: string, invoiceNo: string, date: string, //billing_mode: string, 
    extraDiscount: string, remarks: string, poId: string) {
    await expect(this.getFooterLocators().distributor).toHaveAttribute('placeholder', distributor);
    await expect(this.getFooterLocators().invoice_no).toHaveAttribute('placeholder', invoiceNo);
    await expect(this.getFooterLocators().date_of_bill).toHaveAttribute('placeholder', date);
    //await expect(this.getFooterLocators().billing_mode).toHaveAttribute('placeholder', billing_mode);
    await expect(this.getFooterLocators().extra_discount).toHaveAttribute('placeholder', extraDiscount);
    await expect(this.getFooterLocators().remarks).toHaveAttribute('placeholder', remarks);
    await expect(this.getFooterLocators().purchase_order_id).toHaveAttribute('placeholder', poId);
  };

  async verify_schemeRs_schemePercent(schemeRs: number, schemePercent: number) {
    await this.getSearchAndAddMedicineLocator().gst_field(1).click();
    await this.getSearchAndAddMedicineLocator().gst_input(1).fill("0"); //keep gst as 0
    await this.getSearchAndAddMedicineLocator().gst_input(1).press('Enter');
    await scrollHorizontally(this.page, 2000);
    const netCp_beforeScheme = await this.getSearchAndAddMedicineLocator().net_cp.innerText();
    await this.getSearchAndAddMedicineLocator().scheme_Rs_field(1).click();
    await this.getSearchAndAddMedicineLocator().scheme_Rs_input(1).fill(schemeRs.toString());
    await this.getSearchAndAddMedicineLocator().scheme_Rs_input(1).press('Enter');
    const netCp_AfterSchemeRs = parseFloat(netCp_beforeScheme) - schemeRs
    await expect(this.getSearchAndAddMedicineLocator().net_cp).toContainText(netCp_AfterSchemeRs.toString());
    await scrollHorizontally(this.page, 2000);
    await this.getSearchAndAddMedicineLocator().scheme_Rs_field(1).click();
    await this.getSearchAndAddMedicineLocator().scheme_Rs_input(1).fill('0');
    await this.getSearchAndAddMedicineLocator().scheme_percent_field(1).click();
    await this.getSearchAndAddMedicineLocator().scheme_percent_input(1).fill(schemePercent.toString());
    await this.getSearchAndAddMedicineLocator().scheme_percent_input(1).press('Enter');
    const netCp_before = parseFloat(netCp_beforeScheme);
    let netCp_AfterSchemePercent = netCp_before - (netCp_before * (schemePercent / 100));
    netCp_AfterSchemePercent.toFixed(2).endsWith('0') ? netCp_AfterSchemePercent.toFixed(2).slice(0, -1) : netCp_AfterSchemePercent.toFixed(2);
    const formatted_netCp = netCp_AfterSchemePercent.toFixed(2);

    await expect(this.getSearchAndAddMedicineLocator().net_cp).toHaveText(formatted_netCp);
    // await expect(this.getSearchAndAddMedicineLocator().net_cp).toHaveText(netCp_AfterSchemePercent.toFixed(2));
  }

  async verify_item_level_discount(
    discountPercent: number,
    forceSp: Boolean = false
  ) {
    await expect(this.getFooterLocators().item_level_discount).toBeFocused();
    await this.getFooterLocators().item_level_discount.fill(discountPercent.toFixed(2));
    const mrp = parseFloat(await this.getSearchAndAddMedicineLocator().mrp_field(1).innerText());
    const expectedSellingPrice = parseFloat((mrp - (mrp * discountPercent / 100)).toFixed(2));
    const sellingPrice = parseFloat((await this.getFooterLocators().selling_price.textContent()) ?? "0");
    expect(sellingPrice).toBe(expectedSellingPrice);
    if (forceSp) {
      await this.getFooterLocators().force_sp_checkbox.check();
    }

    await this.getFooterLocators().set_details_button.click();
    return expectedSellingPrice;
  }

  async verify_force_SP(medicine: string, batch: string, expectedSellingPrice: number, fakerData: any) {
    await this.page.getByAltText('search').click();
    await this.page.getByAltText('search').press('F1') //to switch to purchase tab
    await this.getSalesTabLocators().search_sale_medicine.fill(medicine);
    await expect(
      this.getSearchAndAddMedicineLocator().medicine_list
    ).toBeVisible();
    await expect(
      this.getSalesTabLocators().sale_medicine_details
    ).toBeVisible();
    await this.getSalesTabLocators().sale_medicine_details.click();
    await this.page.getByText(batch).waitFor({ state: "visible" });
    await this.page.keyboard.press("ArrowRight");
    await this.page.getByText(batch, { exact: true }).click();
    await this.page.getByText(batch, { exact: true }).press("Enter");
    await this.page.locator('body').click();
    await scrollHorizontally(this.page, 2000);
    const salesSellingPrice = await this.getSalesTabLocators().sales_selling_price.innerText();
    expect(parseFloat(salesSellingPrice).toFixed(2)).toBe(expectedSellingPrice.toFixed(2));

    await expect(this.getSalesTabLocators().sales_level_discount).toHaveText(fakerData.discountPercent.toFixed(2));

  }

  async verify_margin_computation(
    margin: string, grossTotal: string, fakerData: any, mrpMargin: boolean = false) {
    await this.getSearchAndAddMedicineLocator().column_button.click();
    await this.page.getByRole("checkbox", { name: margin }).check();
    await this.page.getByRole("checkbox", { name: grossTotal }).check();
    await this.page.keyboard.press("Escape");
    await scrollHorizontally(this.page, 2000);
    await this.verify_rate_mrp_quantity(fakerData.rate, fakerData.mrp, fakerData.quantity);
    await this.getSearchAndAddMedicineLocator().gst_field(1).click();
    await this.getSearchAndAddMedicineLocator().gst_input(1).fill(fakerData.gst.toString());
    await this.page.keyboard.press('Enter');
    //const costPriceWithGST = rate + (rate * (gst+gst) / 100);
    if (mrpMargin) {
      await this.margin_calculation(fakerData.rate, fakerData.gst, fakerData.mrp);
    }
  }

  async verify_CD_percent_margin_computation(
    margin: string, grossTotal: string, fakerData: any) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().cd_percent_field(1).click();
    await this.getSearchAndAddMedicineLocator().cd_percent_input(1).fill(fakerData.discountPercent.toFixed(2));
    await this.page.keyboard.press('Enter');
    const effectiveRate = parseFloat((fakerData.rate * (1 - fakerData.discountPercent / 100)).toFixed(2));
    await this.margin_calculation(effectiveRate, fakerData.gst, fakerData.mrp)
  }

  async verify_CD_rupees_margin_computation(
    margin: string, grossTotal: string, fakerData: any) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().cd_rupees_field(1).click();
    await this.getSearchAndAddMedicineLocator().cd_rupees_input(1).fill(fakerData.discount.toString());
    await this.page.keyboard.press('Enter');
    const effectiveRate = parseFloat(((fakerData.rate * fakerData.quantity) - fakerData.discount).toFixed(2));
    const effectivemrp = fakerData.mrp * fakerData.quantity
    await this.margin_calculation(effectiveRate, fakerData.gst, effectivemrp)
  }

  async verify_free_margin_computation(
    margin: string, grossTotal: string, fakerData: any) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().free_field(1).click();
    await this.getSearchAndAddMedicineLocator().free(1).fill(fakerData.free.toString());
    await this.page.keyboard.press('Enter');
    const totalQty = fakerData.quantity + fakerData.free;
    const effectiveRate = parseFloat(((fakerData.rate * fakerData.quantity) / totalQty).toFixed(2));
    await this.margin_calculation(effectiveRate, fakerData.gst, fakerData.mrp)
  }

  async verify_scheme_percent_margin_computation(
    margin: string, grossTotal: string, fakerData: any) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().scheme_percent_field(1).click();
    await this.getSearchAndAddMedicineLocator().scheme_percent_input(1).fill(fakerData.schemePercent.toString());
    await this.page.keyboard.press('Enter');
    const effectiveRate = parseFloat((fakerData.rate * (1 - fakerData.schemePercent / 100)).toFixed(2));
    await this.margin_calculation(effectiveRate, fakerData.gst, fakerData.mrp)
  }

  async verify_scheme_rupees_margin_computation(
    margin: string, grossTotal: string, fakerData: any) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().scheme_Rs_field(1).click();
    await this.getSearchAndAddMedicineLocator().scheme_Rs_input(1).fill(fakerData.schemeRs.toString());
    await this.page.keyboard.press('Enter');
    const effectiveRate = parseFloat(((fakerData.rate * fakerData.quantity) - fakerData.schemeRs).toFixed(2));
    const effectivemrp = fakerData.mrp * fakerData.quantity
    await this.margin_calculation(effectiveRate, fakerData.gst, effectivemrp)
  }

  async verify_CDPer_free_margin_computation(
    margin: string, grossTotal: string, fakerData: any) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().free_field(1).click();
    await this.getSearchAndAddMedicineLocator().free(1).fill(fakerData.free.toString());
    await this.getSearchAndAddMedicineLocator().cd_percent_field(1).click();
    await this.getSearchAndAddMedicineLocator().cd_percent_input(1).fill(fakerData.discountPercent.toFixed(2));
    await this.page.keyboard.press('Enter');
    const totalQty = fakerData.quantity + fakerData.free;
    const rateWithFree = parseFloat(((fakerData.rate * fakerData.quantity) / totalQty).toFixed(2));
    const effectiveRate = parseFloat((rateWithFree * (1 - fakerData.discountPercent / 100)).toFixed(2));
    await this.margin_calculation(effectiveRate, fakerData.gst, fakerData.mrp)
  }

  async verify_CDRs_free_margin_computation(
    margin: string, grossTotal: string, fakerData: any) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().free_field(1).click();
    await this.getSearchAndAddMedicineLocator().free(1).fill(fakerData.free.toString());
    await this.getSearchAndAddMedicineLocator().cd_rupees_field(1).click();
    await this.getSearchAndAddMedicineLocator().cd_rupees_input(1).fill(fakerData.discount.toFixed(2));
    await this.page.keyboard.press('Enter');
    const totalQty = fakerData.quantity + fakerData.free;
    const rateWithFree = parseFloat(((fakerData.rate * fakerData.quantity) / totalQty).toFixed(2));
    const effectiveRate = parseFloat(((rateWithFree * fakerData.quantity) - fakerData.discount).toFixed(2));
    const effectivemrp = fakerData.mrp * fakerData.quantity
    await this.margin_calculation(effectiveRate, fakerData.gst, effectivemrp)
  }

  async verify_schemePer_free_margin_computation(
    margin: string, grossTotal: string, fakerData: any) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().free_field(1).click();
    await this.getSearchAndAddMedicineLocator().free(1).fill(fakerData.free.toString());
    await this.getSearchAndAddMedicineLocator().scheme_percent_field(1).click();
    await this.getSearchAndAddMedicineLocator().scheme_percent_input(1).fill(fakerData.schemePercent.toFixed(2));
    await this.page.keyboard.press('Enter');
    const totalQty = fakerData.quantity + fakerData.free;
    const rateWithFree = parseFloat(((fakerData.rate * fakerData.quantity) / totalQty).toFixed(2));
    const effectiveRate = parseFloat((rateWithFree * (1 - fakerData.schemePercent / 100)).toFixed(2));
    await this.margin_calculation(effectiveRate, fakerData.gst, fakerData.mrp)
  }

  async verify_schemeRs_free_margin_computation(
    margin: string, grossTotal: string, fakerData: any) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().free_field(1).click();
    await this.getSearchAndAddMedicineLocator().free(1).fill(fakerData.free.toString());
    await this.getSearchAndAddMedicineLocator().scheme_Rs_field(1).click();
    await this.getSearchAndAddMedicineLocator().scheme_Rs_input(1).fill(fakerData.schemeRs.toFixed(2));
    await this.page.keyboard.press('Enter');
    const totalQty = fakerData.quantity + fakerData.free;
    const rateWithFree = parseFloat(((fakerData.rate * fakerData.quantity) / totalQty).toFixed(2));
    const effectiveRate = parseFloat(((rateWithFree * fakerData.quantity) - fakerData.schemeRs).toFixed(2));
    const effectivemrp = fakerData.mrp * fakerData.quantity
    await this.margin_calculation(effectiveRate, fakerData.gst, effectivemrp)
  }

  async verify_CDper_schemePer_margin_computation(
    margin: string, grossTotal: string, fakerData: any) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().cd_percent_field(1).click();
    await this.getSearchAndAddMedicineLocator().cd_percent_input(1).fill(fakerData.discountPercent.toFixed(2));
    await this.getSearchAndAddMedicineLocator().scheme_percent_field(1).click();
    await this.getSearchAndAddMedicineLocator().scheme_percent_input(1).fill(fakerData.schemePercent.toFixed(2));
    await this.page.keyboard.press('Enter');
    const rateWithScheme = parseFloat((fakerData.rate * (1 - fakerData.schemePercent / 100)).toFixed(2));
    const effectiveRate = parseFloat((rateWithScheme * (1 - fakerData.discountPercent / 100)).toFixed(2));
    await this.margin_calculation(effectiveRate, fakerData.gst, fakerData.mrp)
  }

  async verify_CDRs_schemeRupees_margin_computation(
    margin: string, grossTotal: string, fakerData: any) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().cd_rupees_field(1).click();
    await this.getSearchAndAddMedicineLocator().cd_rupees_input(1).fill(fakerData.discount.toFixed(2));
    await this.getSearchAndAddMedicineLocator().scheme_Rs_field(1).click();
    await this.getSearchAndAddMedicineLocator().scheme_Rs_input(1).fill(fakerData.schemeRs.toFixed(2));
    await this.page.keyboard.press('Enter');
    const rateWithScheme = parseFloat(((fakerData.rate * fakerData.quantity) - fakerData.discount).toFixed(2));
    const effectiveRate = parseFloat((rateWithScheme - fakerData.schemeRs).toFixed(2));
    const effectivemrp = fakerData.mrp * fakerData.quantity
    await this.margin_calculation(effectiveRate, fakerData.gst, effectivemrp)
  }

  async verify_CDper_schemePer_free_margin_computation(
    margin: string, grossTotal: string, fakerData: any) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().free_field(1).click();
    await this.getSearchAndAddMedicineLocator().free(1).fill(fakerData.free.toString());
    await this.getSearchAndAddMedicineLocator().cd_percent_field(1).click();
    await this.getSearchAndAddMedicineLocator().cd_percent_input(1).fill(fakerData.discountPercent.toFixed(2));
    await this.getSearchAndAddMedicineLocator().scheme_percent_field(1).click();
    await this.getSearchAndAddMedicineLocator().scheme_percent_input(1).fill(fakerData.schemePercent.toFixed(2));
    await this.page.keyboard.press('Enter');
    const totalQty = fakerData.quantity + fakerData.free;
    const rateWithFree = parseFloat(((fakerData.rate * fakerData.quantity) / totalQty).toFixed(2));
    const ratewithDiscount = parseFloat((rateWithFree * (1 - fakerData.discountPercent / 100)).toFixed(2));
    const effectiveRate = parseFloat((ratewithDiscount * (1 - fakerData.schemePercent / 100)).toFixed(2));
    await this.margin_calculation(effectiveRate, fakerData.gst, fakerData.mrp)
  }

  async verify_CDper_schemeRs_free_margin_computation(margin: string, grossTotal: string, fakerData: any) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().free_field(1).click();
    await this.getSearchAndAddMedicineLocator().free(1).fill(fakerData.free.toString());
    await this.getSearchAndAddMedicineLocator().cd_percent_field(1).click();
    await this.getSearchAndAddMedicineLocator().cd_percent_input(1).fill(fakerData.discountPercent.toFixed(2));
    await this.getSearchAndAddMedicineLocator().scheme_Rs_field(1).click();
    await this.getSearchAndAddMedicineLocator().scheme_Rs_input(1).fill(fakerData.schemeRs.toFixed(2));
    await this.page.keyboard.press('Enter');
    const rateWithScheme = parseFloat(((fakerData.rate * fakerData.quantity) - fakerData.schemeRs).toFixed(2));
    const ratewithDiscountPer = parseFloat((rateWithScheme * (1 - fakerData.discountPercent / 100)).toFixed(2));
    const totalQty = fakerData.quantity + fakerData.free;
    const effectiveRate = parseFloat(((ratewithDiscountPer * fakerData.quantity) / totalQty).toFixed(2));
    const effectivemrp = fakerData.mrp * fakerData.quantity
    await this.margin_calculation(effectiveRate, fakerData.gst, effectivemrp)
  }

  async verify_CDRs_schemeRs_free_margin_computation(margin: string, grossTotal: string, fakerData: any) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().free_field(1).click();
    await this.getSearchAndAddMedicineLocator().free(1).fill(fakerData.free.toString());
    await this.getSearchAndAddMedicineLocator().cd_rupees_field(1).click();
    await this.getSearchAndAddMedicineLocator().cd_rupees_input(1).fill(fakerData.discount.toFixed(2));
    await this.getSearchAndAddMedicineLocator().scheme_Rs_field(1).click();
    await this.getSearchAndAddMedicineLocator().scheme_Rs_input(1).fill(fakerData.schemeRs.toFixed(2));
    await this.page.keyboard.press('Enter');
    const rateWithScheme = parseFloat(((fakerData.rate * fakerData.quantity) - fakerData.schemeRs).toFixed(2));
    const ratewithDiscount = parseFloat((rateWithScheme - fakerData.discount).toFixed(2));
    const totalQty = fakerData.quantity + fakerData.free;
    const effectiveRate = parseFloat(((ratewithDiscount * fakerData.quantity) / totalQty).toFixed(2));
    const effectivemrp = fakerData.mrp * fakerData.quantity
    await this.margin_calculation(effectiveRate, fakerData.gst, effectivemrp)
  }


  async verify_CDRs_schemePercent_free_margin_computation(margin: string, grossTotal: string, fakerData: any) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().free_field(1).click();
    await this.getSearchAndAddMedicineLocator().free(1).fill(fakerData.free.toString());
    await this.getSearchAndAddMedicineLocator().cd_rupees_field(1).click();
    await this.getSearchAndAddMedicineLocator().cd_rupees_input(1).fill(fakerData.discount.toFixed(2));
    await this.getSearchAndAddMedicineLocator().scheme_percent_field(1).click();
    await this.getSearchAndAddMedicineLocator().scheme_percent_input(1).fill(fakerData.schemePercent.toFixed(2));
    await this.page.keyboard.press('Enter');
    const rateWithScheme = parseFloat((fakerData.rate * (1 - fakerData.schemePercent / 100)).toFixed(2));
    const ratewithDiscount = parseFloat(((rateWithScheme * fakerData.quantity) - fakerData.discount).toFixed(2));
    const totalQty = fakerData.quantity + fakerData.free;
    const effectiveRate = parseFloat(((ratewithDiscount * fakerData.quantity) / totalQty).toFixed(2));
    const effectivemrp = fakerData.mrp * fakerData.quantity
    await this.margin_calculation(effectiveRate, fakerData.gst, effectivemrp)
  }

  async margin_calculation(effectiveRate: number, gst: number, mrp: number) {
    const rateIncludingGst = parseFloat(
      (effectiveRate + (effectiveRate * (gst + gst)) / 100).toFixed(2)
    );
    const profit = parseFloat((mrp - rateIncludingGst).toFixed(2));
    const calculatedmargin = parseFloat(((profit / mrp) * 100).toFixed(2));
    const marginField =
      await this.getSearchAndAddMedicineLocator().margin.innerText();
    expect(parseFloat(marginField)).toBeCloseTo(Number(calculatedmargin.toFixed(2)), 1);
  }

  async search_new_product(productName: string, newProductText: string) {
    await this.search_for_medicine(productName);
    await this.getSearchAndAddMedicineLocator().medicine_details.click();
    await expect(
      this.getSearchAndAddMedicineLocator().add_new_product_logo
    ).toBeVisible();
    await expect(
      this.getSearchAndAddMedicineLocator().add_new_product_text
    ).toContainText(newProductText);
    await this.page.keyboard.press("Enter");
    await this.page.waitForLoadState("load");
  }

  async product_quantity(medicineName: string) {
    await this.page.locator('body').click();
    await this.page.locator('body').press('Control+m');
    await this.getSearchAndAddMedicineLocator().new_medicine_search.fill(medicineName);
    await expect(this.page.getByRole('option', { name: `${medicineName}` })).toBeVisible();
    await this.page.keyboard.press('Enter');
    const medicineNameValue = await this.getSearchAndAddMedicineLocator().new_medicine_search.inputValue();
    // Verify that the search field contains at least a part of the expected medicine name
    await expect(this.getSearchAndAddMedicineLocator().new_medicine_search).toHaveValue(new RegExp(medicineNameValue.split(' ')[0], 'i'));
    await this.page.keyboard.press('Alt+2');
    const quantity = await this.getSearchAndAddMedicineLocator().current_stock.inputValue();
    await this.getFooterLocators().exit_button.click();
    return quantity;
  }

  async AddMedicineByAddingRemarkAndExtraDiscount(
    distributorName: string,
    invoiceNo: string,
    extraDiscount: number,
    remark: string,
  ) {
    const purchaseBill = new PurchaseBill(this.page);
    this.purchaseBillDistributor = new PurchaseBillDistributorPage(this.page);
    await this.purchaseBillDistributor.verifyAddAndGetDistributor(purchaseBill, distributorName
    );
    await this.getFooterLocators().invoice_no.fill(invoiceNo)
    await this.getFooterLocators().extra_discount.fill(extraDiscount.toString())
    await this.getFooterLocators().billing_mode.click()
    await this.getFooterLocators()
      .billing_mode_options.filter({ hasText: PaymentMode.CREDIT })
      .click()
    await this.getFooterLocators().remarks.fill(remark)
    const roundOffText = await this.billSummaryLocators()
      .billSummaryFieldsAndValues.nth(13)
      .textContent()
    const cleanedText = roundOffText?.replace(/[₹,]/g, '').trim()
    const roundOff = parseFloat(cleanedText ?? '');
    const roundedtotal = await this.getFooterLocators().rounded_total.textContent();

    // 👇 Wait for API before pressing Control+S
    const [saveResponse] = await Promise.all([
      this.page.waitForResponse((res) =>
        res.url().includes(APiEndpoints.PURCHASE_MEDICINE) && res.status() === 200
      ),
      this.page.keyboard.press('Control+s'),
      expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(successMessageList().getPurchasedMessage),
    ]);
    await this.getFooterLocators().no_button.click();
    // Extract data from the response
    const jsonResponse = await saveResponse.json();
    const resultData = jsonResponse.result;
    return { roundOff, roundedtotal, resultData }
  }

  async getRoundOffValueFromBillSummary() {
    const text = await this.billSummaryLocators().billSummaryFieldsAndValues.nth(13).textContent();
    return parseFloat(text?.trim() ?? '');
  }

  async verify_multiple_product_bill(
    index: number, faker: any, nextYearFormatted: string
  ) {


    await this.page.locator('body').focus();
    await this.getSearchAndAddMedicineLocator().batch_field(index).click({ force: true });
    await this.getSearchAndAddMedicineLocator().batch_input(1).fill(faker.batch);
    await this.getSearchAndAddMedicineLocator().batch_input(1).press('Enter');
    await this.getSearchAndAddMedicineLocator().expiry_Input(1).fill(`12 / ${nextYearFormatted}`);
    //await this.getSearchAndAddMedicineLocator().free(index).press("Enter");
    await this.getSearchAndAddMedicineLocator().rate_field(index).click();
    await this.getSearchAndAddMedicineLocator().rate_input(1).fill(faker.rate.toString());
    await this.getSearchAndAddMedicineLocator().rate_input(1).press('Enter');
    await this.getSearchAndAddMedicineLocator().mrp_Input(1).fill(faker.mrp.toString());
    await this.getSearchAndAddMedicineLocator().mrp_Input(1).press('Enter');
    await this.getSearchAndAddMedicineLocator().qty_Input(1).fill(faker.quantity.toString());
    await this.getSearchAndAddMedicineLocator().qty_Input(1).press('Enter');
    await this.getSearchAndAddMedicineLocator().gst_field(index).click();
    await this.getSearchAndAddMedicineLocator().gst_input(1).fill(faker.gst.toString());
    await this.getSearchAndAddMedicineLocator().gst_input(1).press("Enter");
    await this.getSearchAndAddMedicineLocator().cd_percent_field(index).click();
    await this.getSearchAndAddMedicineLocator().cd_percent_input(1).fill(faker.discountPercent.toString());
    await this.getSearchAndAddMedicineLocator().cd_percent_input(1).press("Enter");
    return await this.getSearchAndAddMedicineLocator().net_cp.allInnerTexts();

  }

  async getManufacturerName() {
    const rawText = await this.getSearchAndAddMedicineLocator().manufacturerName.textContent();
    const manufacturer = rawText!.split(":")[1]?.trim();
    return manufacturer;
  }

  async verifyCreditNoteDrawerNotOpenedForNewDistributor() {
    await this.getFooterLocators().creditNotePlusIcon.click();
    await expect(this.getCreditNoteLocators().creditAmount).not.toBeVisible();
  }

  async verifyCreditNoteModalClosesOnEscapeKeyPress() {
    await this.getFooterLocators().creditNotePlusIcon.click();
    await this.getCreditNoteLocators().amountCapturedColumn.nth(0).waitFor({ state: 'visible' });
    await expect(this.getCreditNoteLocators().amountCapturedColumn.nth(0)).toBeVisible();
    await this.page.keyboard.press('Escape');
    await expect(this.getCreditNoteLocators().creditAmount).not.toBeVisible();
  }

  async verifyCreditNoteModalClosesOnCloseIconClick() {
    await this.getFooterLocators().creditNotePlusIcon.click();
    await this.getCreditNoteLocators().amountCapturedColumn.nth(0).waitFor({ state: 'visible' });
    await expect(this.getCreditNoteLocators().amountCapturedColumn.nth(0)).toBeVisible();
    await this.commonFieldPage.getCommonLocators().autocompleteCloseIcon.click();
    await expect(this.getCreditNoteLocators().creditAmount).not.toBeVisible();
  }

  async verifyAmountCapturedUpdatesTotalAmount() {
    await this.getFooterLocators().creditNotePlusIcon.click();
    await this.commonFieldPage.getCommonLocators().autocompleteOpen.waitFor({ state: 'visible' });
    await this.getCreditNoteLocators().amountCapturedRows.nth(0).waitFor({ state: 'visible' });
    const creditInvoice = await this.getCreditNoteLocators().invoiceRows.nth(0).textContent();
    const pendingAmount = await this.getCreditNoteLocators().pendingAmountRows.nth(0).textContent();
    await this.getCreditNoteLocators().amountCapturedRows.nth(0).click();
    await this.getCreditNoteLocators().amountCapturedRows.nth(0).locator('input').fill(pendingAmount!);
    await this.page.keyboard.press('Tab');
    const totalAmount = await this.getCreditNoteLocators().totalAmountValue.textContent();
    const cleanvalue = cleanValue(totalAmount!);
    expect(cleanvalue).toBe(cleanValue(pendingAmount!));
    return { creditInvoice, totalAmount };

  }

  async AddAllDetailsOnSalesTab(
    purchaseBill: PurchaseBill,
    purchaseBillDistributor: PurchaseBillDistributorPage,
    distributor: string,
    invoiceNo: string,
    billingMode: string,
    success_toast_message: string,
    filedownload_toast_message: string,
    SetDetails: boolean = false
  ) {
    const roundedTotal = await this.save_medicine(
      purchaseBill,
      purchaseBillDistributor,
      distributor,
      invoiceNo,
      billingMode,
      success_toast_message
    )

    if (!SetDetails) {
      await this.getFooterLocators().no_button.click()
      await this.getToastMessageLocators().warn_toast_message.waitFor()
      await expect(
        this.getToastMessageLocators().warn_toast_message
      ).toHaveText(filedownload_toast_message)
    }
    if (SetDetails) {
      await this.getFooterLocators().yes_button.click()
    }
    return roundedTotal;
  }
  async addAnotherMedicine(request: APIRequestContext, token: string, fakerData: any, purchaseDistributor: PurchaseBillDistributorPage, nextYear: string) {
    const getSecondMedicine = await getRandomAvailableMedicine(request, token)
    await this.getSearchAndAddMedicineLocator().search_field(1).click();
    await this.search_and_getmedicine(getSecondMedicine.medicineNameDetailed);
    await this.verify_product_bill(
      fakerData.batch,
      nextYear,
      fakerData.rate,
      fakerData.mrp,
      fakerData.quantity,
      fakerData.gst,
      fakerData.discountPercent
    );
    await purchaseDistributor.verifyAddAndGetDistributor(
      this,
      "DistributorOne",
    );
    await purchaseDistributor.getDistributorLocators().distributorName.waitFor({ state: "hidden" });
  }

  async verifyRowsOnBillSummary(rowName: string) {
    const billsummary = await this.getBillSummaryLocators().billSummaryContainer.innerText();
    const billsummayfields = billsummary.split('\n').map(line => line.trim()).filter(Boolean);
    // Find index of "Extra Discount"
    const rowIndex = billsummayfields.findIndex(item => item === rowName);
    expect(rowIndex).not.toBe(-1); // Ensure the label exists
    const rowValue = billsummayfields[rowIndex + 1];
    return rowValue
  }

  async verifyDeletedMedicineInBillSummary() {
    await this.getSearchAndAddMedicineLocator().search_field(1).click();
    await this.page.keyboard.press("ArrowDown");
    await this.getFooterLocators().delete_button.click({ force: true });
    await expect(this.getSearchAndAddMedicineLocator().search_product).toBeFocused();
    await expect(await this.getFooterLocators().rounded_total).toHaveText("₹0.00", { timeout: 10000 });
    const totalAmount = await this.getFooterLocators().rounded_total.textContent();
    await expect(totalAmount).toEqual("₹0.00");
    const billsummay = await this.getBillSummaryLocators().billSummaryContainer.innerText();
    const billsummayfields = billsummay.split('\n').map(line => line.trim()).filter(Boolean);
    expect(new Set(billsummayfields)).toEqual(new Set(purchaseBillSummary));
  }

  async verifySumOfTwoMedicinesTotal(request: APIRequestContext, token: string, fakerData: any, purchaseDistributor: PurchaseBillDistributorPage, nextYear) {
    const totalAmount = await this.getFooterLocators().rounded_total.textContent();
    const firstTotalAmt = totalAmount!.replace(/[₹,]/g, '').trim();
    await this.getSearchAndAddMedicineLocator().qty_field(1).click();
    await this.getSearchAndAddMedicineLocator().qty_Input(1).fill("0");
    await this.addAnotherMedicine(request, token, fakerData, purchaseDistributor, nextYear);
    await this.verify_multiple_product_bill(2, fakerData, nextYear);
    await this.getSearchAndAddMedicineLocator().qty_field(1).click();
    await this.getSearchAndAddMedicineLocator().qty_Input(1).fill("0");
    await this.getSearchAndAddMedicineLocator().search_field(1).click();
    await expect(this.getSearchAndAddMedicineLocator().search_product).toBeFocused();
    const totalAmountTwo = await this.getFooterLocators().rounded_total.textContent();
    const secondTotalAmt = totalAmountTwo!.replace(/[₹,]/g, '').trim();
    const exactTotalAmt = parseFloat(firstTotalAmt) + parseFloat(secondTotalAmt);
    await expect(secondTotalAmt).toEqual(exactTotalAmt.toFixed(2));
  }

  async getAndFillDistributor(request: APIRequestContext, token: string) {
    const distributorDetailsResponse = await getDistributorDetails(
      request,
      token
    );
    await this.page.waitForLoadState("networkidle");
    await this.page.locator("body").press("Alt+d");
    const distributorInput =
      this.getPurchaseLocators().purchaseDistributorInput.locator("input");
    await distributorInput.fill(distributorDetailsResponse.distributorName);
    await this.getPurchaseLocators().purchaseDistributorNameCell.nth(2).click();
    await this.page.waitForLoadState("networkidle");
    await this.page.keyboard.press("Enter");
    return distributorDetailsResponse;
  }

  async enableChallanBillMode() {
    await this.page.locator("body").press("Control+h");
    await expect(this.getChallanBillLocators().challanBillModeToast).toHaveText(
      challanBillMessages.CHALLAN_ENABLE_MODE_TOAST
    );
  }

  async addMedicineToChallanBill(medicineName: string) {
    await this.page.waitForLoadState("networkidle");
    await this.page.keyboard.press("Control+h");
    await this.page.waitForLoadState("networkidle");
    const searchField = this.page.getByPlaceholder(
      searchConstants().PURCHASE_BILL_SEARCH_FIELD
    );
    await searchField.fill(medicineName);
    await this.page.waitForLoadState("networkidle");
    const productName =
      this.getPurchaseLocators().purchaseProductAutocompleteProductName.first();
    await expect(productName).toBeVisible();
    await productName.click();
    await this.page.keyboard.press("Enter");
    await expect(
      this.getPurchaseLocators().purchaseProductGridMedicineCell.nth(1)
    ).toHaveText(medicineName);
  }

  async fillBatchDetailsAndQuantity(
    batchNumber: string,
    quantity: number,
    batchExpiry: string
  ) {
    try {
      const batchNumberField = this.page
        .locator(`[col-id="batchNumber"] input`)
        .last();
      await batchNumberField.fill(batchNumber);
      const batchExpiryField = this.page
        .locator(`[col-id="batchExpiry"] .ag-editable-cell`)
        .last();
      await batchExpiryField.click();
      await this.page
        .locator(`[col-id="batchExpiry"] input`)
        .last()
        .fill(batchExpiry);
      const quantityField = this.page
        .locator('[col-id="quantity"] .ag-editable-cell')
        .last();
      await quantityField.click();
      await this.page
        .locator('[col-id="quantity"] input')
        .last()
        .fill(quantity.toString());
      await this.page
        .locator('[col-id="quantity"] input')
        .last()
        .press("Enter");
    } catch (error) {
      console.error("Error filling batch details:", error);
      throw error;
    }
  }

  async createChallanBill(request: APIRequestContext, token: string) {
    const medicine = await getRandomAvailableMedicine(request, token);
    if (parseFloat(medicine.costPrice) > parseFloat(medicine.mrp)) {
      return;
    }
    await this.addMedicineToChallanBill(medicine.medicineNameDetailed);
    await this.fillBatchDetailsAndQuantity(
      this.fakerData.batch,
      this.fakerData.quantity,
      this.fakerData.batchExpiry
    );
    await this.page.waitForLoadState("networkidle");
    const distributorDetailsResponse = await this.getAndFillDistributor(
      request,
      token
    );
    await this.getFooterLocators()
      .invoiceNoInput.locator("input")
      .fill(this.fakerData.invoiceNo);
    await this.page.waitForLoadState("networkidle");
    await this.page.keyboard.press("Control+s");
    await this.page.waitForLoadState("networkidle");
    await expect(
      this.getChallanBillLocators().challanPurchaseSuccessToast
    ).toHaveText(successMessageList().getPurchasedMessage);
    return distributorDetailsResponse;
  }

  async useChallanBill(
    request: APIRequestContext,
    token: string,
    isApply: boolean = false
  ) {
    const response = await this.createChallanBill(request, token);
    const distributorInput =
      this.getPurchaseLocators().purchaseDistributorInput.locator("input");
    await distributorInput.fill(response.distributorName);
    await this.page.waitForLoadState("networkidle");
    await this.getPurchaseLocators().purchaseDistributorNameCell.nth(2).click();
    await this.page.keyboard.press("Enter");
    await this.page.waitForLoadState("networkidle");
    await this.selectChallan(1);
    if (isApply) {
      await this.applyChallanMedicines();
    }

    return response;
  }

  async verifyAllFieldsDisabledInChallanMode() {
    await this.page.keyboard.press("Control+h");

    await expect(
      this.page.getByTestId(challanBillLocators.PAYMENT_MODES_CONTAINER).locator("input")
    ).toBeDisabled();
    await expect(
      this.page.getByTestId(challanBillLocators.EXTRA_DISCOUNT_INPUT).locator("input")
    ).toBeDisabled();
    await expect(
      this.page.getByTestId(challanBillLocators.CD_PERCENT_INPUT).locator("input")
    ).toBeDisabled();
    await expect(
      this.page.getByTestId(challanBillLocators.CREDIT_NOTE_INPUT).locator("input")
    ).toBeDisabled();
    await expect(
      this.page.getByTestId(challanBillLocators.ORDER_ID_INPUT).locator("input")
    ).toBeDisabled();
  }

  async selectChallan(challanIndex: number = 1) {
    await this.page.locator("body").press("Control+j");
    await this.page.waitForLoadState("networkidle");
    const invoiceCell =
      this.getChallanBillLocators().challanListCell.nth(challanIndex);
    await invoiceCell.waitFor({ state: "visible" });
    await expect(invoiceCell).toBeVisible();
    await invoiceCell.click();
    await this.page.waitForLoadState("networkidle");

    await this.page.keyboard.press("Enter");
    await this.page.waitForLoadState("networkidle");
  }

  async applyChallanMedicines() {
    await this.page.locator("body").press("Control+a");
    await this.page.waitForLoadState("networkidle");
    await this.page.keyboard.press("Escape");
    await this.page.waitForLoadState("networkidle");
    await this.getChallanBillLocators().challanMedicineApplyButton.click();
    await this.page.waitForLoadState("networkidle");
  }

  async verifyChallanNumberInChallanAutocomplete(
    request: APIRequestContext,
    token: string
  ) {
    await this.getAndFillDistributor(request, token);
    await this.page.waitForLoadState("networkidle");
    await this.page.locator("body").press("Control+j");
    const invoiceCell = this.getChallanBillLocators().challanListCell.nth(1);
    const challanInvoice = await invoiceCell.textContent();
    await invoiceCell.waitFor({ state: "visible" });
    await expect(invoiceCell).toBeVisible();
    await invoiceCell.press("Enter");
    const headerTitle =
      await this.getChallanBillLocators().challanAutocompleteHeaderTitle.textContent();
    expect(headerTitle?.trim()).toBe("Challan Details");
    expect(challanInvoice?.trim()).toBeTruthy();
    await expect(invoiceCell).toHaveText(challanInvoice?.trim() || "");
    await this.page.keyboard.press("Escape");
    await this.page.keyboard.press("Escape");
  }

  async verifyChallanBillMedicineNotSelected(request: APIRequestContext, token: string) {
    const responce = await this.createChallanBill(request, token);
    const distributorInput = this
      .getPurchaseLocators()
      .purchaseDistributorInput.locator("input");
    await distributorInput.fill(responce.distributorName);
    await this.page.waitForLoadState("networkidle");
    await this
      .getPurchaseLocators()
      .purchaseDistributorNameCell.nth(2)
      .click();
    await this.page.keyboard.press("Enter");
    await this.page.waitForLoadState("networkidle");
    await this.page.locator("body").press("Control+j");
    await this
      .getChallanBillLocators()
      .challanMedicineApplyButton.click();
    await this.page.waitForLoadState("networkidle");
    await expect(
      this.getChallanBillLocators().challanMedicineApplyErrorToast
    ).toHaveText(
      challanBillMessages.CHALLAN_MEDICINE_APPLY_ERROR_TOAST_MESSAGE
    );
    await this.page.keyboard.press("Escape");
  }

  async verifyChangePurchaseActorBackgroundColor() {
    const purchaseActorsPaper = this
      .getChallanBillLocators()
      .purchaseActorsContainer.locator("xpath=..");
    await expect(purchaseActorsPaper).toHaveCSS(
      "background-color",
      "rgb(224, 224, 224)"
    );
    await this.enableChallanBillMode();
    await this.page.waitForLoadState("networkidle");
    await expect(purchaseActorsPaper).toHaveCSS(
      "background-color",
      "rgb(226, 187, 242)"
    );
  }

  async verifyInvoiceNoLabelChange() {
    await expect(
      this.getFooterLocators().invoiceNoInput.locator("label")
    ).toHaveText(challanBillMessages.INVOICE_NO_LABEL_MESSAGE);

    await this.page.keyboard.press("Control+h");
    await expect(
      this.getFooterLocators().invoiceNoInput.locator("label")
    ).toHaveText(challanBillMessages.CHALLAN_NO_LABEL_MESSAGE);
  }

  async verifyInvoiceNoPlaceholderChange() {
    await expect(
      this.getFooterLocators().invoiceNoInput.locator("label")
    ).toHaveText(challanBillMessages.INVOICE_NO_LABEL_MESSAGE);
    await this.page.keyboard.press("Control+h");
    await expect(
      this.getFooterLocators().invoiceNoInput.locator("input")
    ).toHaveAttribute(
      "placeholder",
      challanBillMessages.CHALLAN_NO_PLACEHOLDER_MESSAGE
    );
  }

  async verifyAllFieldsEnabledInChallanMode(request: APIRequestContext, token: string) {
    await this.useChallanBill(request, token, true);
    await expect(
      this.page.getByTestId(challanBillLocators.PAYMENT_MODES_CONTAINER).locator("input")
    ).toBeEnabled();
    await expect(
      this.page.getByTestId(challanBillLocators.EXTRA_DISCOUNT_INPUT).locator("input")
    ).toBeEnabled();
    await expect(
      this.page.getByTestId(challanBillLocators.CD_PERCENT_INPUT).locator("input")
    ).toBeEnabled();
    await expect(
      this.page.getByTestId(challanBillLocators.CREDIT_NOTE_INPUT).locator("input")
    ).toBeEnabled();
    await expect(
      this.page.getByTestId(challanBillLocators.ORDER_ID_INPUT).locator("input")
    ).toBeEnabled();
  }

  async waitForNetworkResponse(locator: Locator, page: Page, endpoint: string,
    httpMethod = 'GET', httpStatus = 200) {
    const responsePromise = page.waitForResponse(response =>
      response.url().includes(endpoint) &&
      response.request().method() === httpMethod &&
      response.status() === httpStatus
    );
    await locator.click();
    await responsePromise
  }
}
