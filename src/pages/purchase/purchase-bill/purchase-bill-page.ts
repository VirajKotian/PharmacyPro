import { expect, Page } from "@playwright/test";
import { APIRequestContext } from "playwright";
import {
  searchAndAddMedicine,
  batchSelectors,
  footerSelectors,
  distributorSelectors,
  toastMessageSelector,
  footerLabelSelectors,
  salesTabSelectors,
  BillSummarySelector
} from "./locator";
import {
  getExpiryDate,
  getFormattedDate,
  scrollHorizontally,
  selectRandomOptionFromDropdown,
} from "../../../utils/user-data";
import { fakerUtils } from "../../../utils/faker";
import { columns } from "../../../constants/test-constant";
import { PurchaseBillDistributorPage } from "./purchase-distributor-page";
import { PaymentMode } from "../../../constants/test-data";
import { getRandomAvailableMedicine } from "../../../utils/medicine-api";

export class PurchaseBill {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  getSearchAndAddMedicineLocator = () => {
    return {
      search_product: this.page
        .locator(searchAndAddMedicine.SEARCH_PRODUCT)
        .nth(1),
      source_product_search: this.page.getByPlaceholder(
        searchAndAddMedicine.SOURCE_PRODUCT_SEARCH
      ),
      search_field: this.page.locator(searchAndAddMedicine.SEARCH_FIELD).nth(1),
      medicine_list: this.page.locator(
        searchAndAddMedicine.SEARCHED_MEDICINE_LIST
      ),
      medicine_details: this.page
        .locator(searchAndAddMedicine.FIRST_MEDICINE_DETAIL)
        .first(),
      added_product: this.page.locator(searchAndAddMedicine.ADDED_PRODUCT),
      product_name: this.page.locator(searchAndAddMedicine.ADDED_PRODUCT_NAME),
      first_highlighted_medicine: this.page.locator(
        searchAndAddMedicine.FIRST_HIGHLIGHTED_MEDICINE
      ),
      batch_field: this.page.locator(searchAndAddMedicine.BATCH).nth(1),
      batch_input: this.page
        .locator(searchAndAddMedicine.BATCH)
        .locator("input")
        .nth(1),
      expiry_Input: this.page
        .locator(searchAndAddMedicine.EXPIRY)
        .locator("input")
        .nth(1),
      expiryBgLocator: this.page.locator(
        searchAndAddMedicine.EXPIRY_RED_BACKGROUND
      ),
      expiry_field: this.page.locator(searchAndAddMedicine.EXPIRY).nth(1),
      mrp_field: this.page.locator(searchAndAddMedicine.MRP).nth(1),
      mrp_Input: this.page
        .locator(searchAndAddMedicine.MRP)
        .locator("input")
        .nth(1),
      gst_field: this.page.locator(searchAndAddMedicine.CGST).nth(1),
      gst_input: this.page
        .locator(searchAndAddMedicine.CGST)
        .locator("input")
        .nth(1),
      rate_field: this.page.locator(searchAndAddMedicine.RATE).nth(1),
      rate_input: this.page
        .locator(searchAndAddMedicine.RATE)
        .locator("input")
        .nth(1),
      qty_field: this.page.locator(searchAndAddMedicine.QUANTITY).nth(1),
      qty_Input: this.page
        .locator(searchAndAddMedicine.QUANTITY)
        .locator("input")
        .nth(1),
      cd_percent_field: this.page
        .locator(searchAndAddMedicine.CD_PERCENT)
        .nth(1),
      cd_percent_input: this.page
        .locator(searchAndAddMedicine.CD_PERCENT)
        .locator("input")
        .nth(1),
      cd_rupees_field: this.page.locator(searchAndAddMedicine.CD_VALUE).nth(1),
      cd_rupees_input: this.page
        .locator(searchAndAddMedicine.CD_VALUE)
        .locator("input")
        .nth(1),
      scheme_Rs_field: this.page
        .locator(searchAndAddMedicine.SCHEME_VALUE)
        .nth(1),
      scheme_Rs_input: this.page
        .locator(searchAndAddMedicine.SCHEME_VALUE)
        .locator("input")
        .nth(1),
      scheme_percent_field: this.page
        .locator(searchAndAddMedicine.SCHEME_PERCENT)
        .nth(1),
      scheme_percent_input: this.page
        .locator(searchAndAddMedicine.SCHEME_PERCENT)
        .locator("input")
        .nth(1),
      free_field: this.page.locator(searchAndAddMedicine.FREE).nth(1),
      free: this.page
        .locator(searchAndAddMedicine.FREE)
        .locator("input")
        .nth(1),
      cess: this.page
        .locator(searchAndAddMedicine.CESS)
        .locator("input")
        .nth(1),
      column_button: this.page.getByRole("button", {
        name: searchAndAddMedicine.COLUMN_BUTTON,
      }),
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
      distributor: this.page.getByPlaceholder(distributorSelectors.DISTRIBUTOR),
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
    };
  };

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

  async search_for_medicine(userInput: string, lessThan3Char: boolean = false) {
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
    await expect(allColumns).toEqual(
      expect.arrayContaining(columns.defaultColumns)
    );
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
    await expect(
      this.getSearchAndAddMedicineLocator().batch_input
    ).toBeFocused();
    await this.page.keyboard.press("ArrowDown");
    await expect(this.getBatchLocators().batch_in_context).toHaveText(batch);
    await expect(this.getBatchLocators().expiry_in_context).toHaveText(expiry);
    await expect(this.getBatchLocators().stock_in_context).toHaveText(stock);
    await expect(this.getBatchLocators().loose_in_context).toHaveText(loose);
    await expect(this.getBatchLocators().rack_in_context).toHaveText(rack);
    await expect(this.getBatchLocators().mrp_in_context).toHaveText(mrp);
    await expect(this.getBatchLocators().aging_in_context).toBeVisible();
    await expect(this.getBatchLocators().landingPrice_in_context).toHaveText(
      landingPrice
    );
    await this.getFooterLocators().exit_button.click();
  }

  async verify_expiry_date(error_toast_message: string) {
    await this.getSearchAndAddMedicineLocator().batch_input.focus();
    await this.page.keyboard.press("Enter");
    await expect(
      this.getSearchAndAddMedicineLocator().expiry_Input
    ).toBeFocused();

    // Test clearly different months
    const futureMonths = [2, 3, 4]; // months ahead instead of days
    for (const monthsAhead of futureMonths) {
      const expiryDate = getExpiryDate(monthsAhead);
      // Function to get the expiry date in MM/YY format
      await this.getSearchAndAddMedicineLocator().expiry_Input.fill(expiryDate);
      await expect(
        this.getSearchAndAddMedicineLocator().expiry_Input
      ).toHaveValue(expiryDate);
      await this.page.keyboard.press("Enter");

      if (monthsAhead === 2 || monthsAhead === 3) {
        // close expiry validation
        //await expect(this.getSearchAndAddMedicineLocator().expiryBgLocator).toHaveCSS('background-color', 'rgb(247, 196, 196)');
        await expect(
          this.getToastMessageLocators().toast_error_message
        ).toHaveText(error_toast_message);
      } else if (monthsAhead == 4) {
        // medium expiry validation
        await expect(
          this.getSearchAndAddMedicineLocator().expiryBgLocator
        ).toHaveCSS("background-color", "rgb(253, 235, 164)");
      }
      await this.getSearchAndAddMedicineLocator().expiry_field.click();
    }
    // Test with 89 days (should be rejected)
  }

  async verify_rate_and_mrp(
    mrpValue: number,
    rateValue: number,
    qtyValue: number,
    error_toast_message: string
  ) {
    await this.getSearchAndAddMedicineLocator().mrp_field.waitFor();
    await this.getSearchAndAddMedicineLocator().mrp_field.click();
    await expect(this.getSearchAndAddMedicineLocator().mrp_Input).toBeFocused();
    await this.getSearchAndAddMedicineLocator().mrp_Input.fill(
      mrpValue.toString()
    ); // Set MRP value
    await this.getSearchAndAddMedicineLocator().gst_field.click(); //Click on GST
    await this.getSearchAndAddMedicineLocator().gst_input.fill("0"); //keep gst as 0

    // Attempt to enter a rate higher than MRP (Rate value = MRP + rateValue)
    await this.getSearchAndAddMedicineLocator().rate_field.click();
    await expect(
      this.getSearchAndAddMedicineLocator().rate_input
    ).toBeFocused();

    await this.getSearchAndAddMedicineLocator().rate_input.fill(
      (mrpValue + rateValue).toString()
    );
    // Enter rate higher than MRP

    await this.getSearchAndAddMedicineLocator().qty_field.click();
    await this.getSearchAndAddMedicineLocator().qty_Input.fill(
      qtyValue.toString()
    );
    await this.page.keyboard.press("Enter");
    await expect(this.getToastMessageLocators().toast_error_message).toHaveText(
      error_toast_message
    );
    await this.getToastMessageLocators().toast_error_message.waitFor({
      state: "detached",
    });

    // Enter rate exactly equal to MRP
    await this.getSearchAndAddMedicineLocator().rate_field.click();
    await this.getSearchAndAddMedicineLocator().rate_input.fill(
      mrpValue.toString()
    );
    await expect(this.getSearchAndAddMedicineLocator().rate_input).toHaveValue(
      mrpValue.toFixed(2)
    ); // Should be allowed with decimal .00
    await this.page.keyboard.press("Enter");
    await expect(
      this.getToastMessageLocators().toast_error_message
    ).not.toBeVisible();

    // Enter rate less than MRP
    await this.getSearchAndAddMedicineLocator().rate_field.click();
    await this.getSearchAndAddMedicineLocator().rate_input.fill(
      (mrpValue - 5).toString()
    );
    await expect(this.getSearchAndAddMedicineLocator().rate_input).toHaveValue(
      (mrpValue - 5).toFixed(2)
    ); // Should be allowed with decimal .00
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
    await this.getSearchAndAddMedicineLocator().gst_field.click(); //Click on GST
    await this.getSearchAndAddMedicineLocator().gst_input.fill(
      InValid_GstValues.toString()
    );
    await this.page.keyboard.press("Enter");
    await expect(this.getToastMessageLocators().toast_error_message).toHaveText(
      error_toast_message
    );
    await this.getToastMessageLocators().toast_error_message.waitFor({
      state: "detached",
    });

    await this.getSearchAndAddMedicineLocator().gst_field.click(); //Click on GST
    await this.getSearchAndAddMedicineLocator().gst_input.fill(
      ValidgstValue.toString()
    );
    await this.page.keyboard.press("Enter");
    await expect(
      this.getToastMessageLocators().toast_error_message
    ).not.toBeVisible();
  }

  async verify_effective_NetCp(
    rate: number,
    qty: number,
    gst: number,
    cd: number,
    scheme: number
  ) {
    await this.getSearchAndAddMedicineLocator().rate_field.click();
    await this.getSearchAndAddMedicineLocator().rate_input.fill(
      rate.toString()
    );
    await this.getSearchAndAddMedicineLocator().qty_field.click();
    await this.getSearchAndAddMedicineLocator().qty_Input.fill(qty.toString());
    await this.getSearchAndAddMedicineLocator().gst_field.click(); //Click on GST
    await this.getSearchAndAddMedicineLocator().gst_input.fill(gst.toString());
    await this.getSearchAndAddMedicineLocator().cd_percent_field.click(); //Click on GST
    await this.getSearchAndAddMedicineLocator().cd_percent_input.fill(
      cd.toString()
    );
    await this.getSearchAndAddMedicineLocator().scheme_Rs_field.click(); //Click on GST
    await this.getSearchAndAddMedicineLocator().scheme_Rs_input.fill(
      scheme.toString()
    );
    await this.page.keyboard.press("Enter");
    const roundedTotal =
      await this.getFooterLocators().rounded_total.textContent();
    const netCp =
      await this.getSearchAndAddMedicineLocator().net_cp.textContent();
    return { roundedTotal, netCp };
  }

  async verify_rate_mrp_quantity(rate: number, mrp: number, quantity: number) {
    await this.getSearchAndAddMedicineLocator().rate_field.click();
    await this.getSearchAndAddMedicineLocator().rate_input.fill(
      rate.toString()
    );
    await this.getSearchAndAddMedicineLocator().rate_input.press("Enter");
    await this.getSearchAndAddMedicineLocator().mrp_Input.fill(mrp.toString());
    await this.getSearchAndAddMedicineLocator().mrp_Input.press("Enter");
    await this.getSearchAndAddMedicineLocator().qty_Input.fill(
      quantity.toString()
    );
    await this.getSearchAndAddMedicineLocator().qty_Input.press("Enter");
  }

  async verify_batch_expiry_rate_mrp_quantity(
    batch: string,
    nextYearFormatted: string,
    rate: number,
    mrp: number,
    quantity: number
  ) {
    await this.page.locator("body").focus();
    await this.getSearchAndAddMedicineLocator().batch_field.click({
      force: true,
    });
    await this.getSearchAndAddMedicineLocator().batch_input.fill(batch);
    await this.getSearchAndAddMedicineLocator().batch_input.press("Enter");
    await this.getSearchAndAddMedicineLocator().expiry_Input.fill(
      `12/${nextYearFormatted}`
    );
    await this.verify_rate_mrp_quantity(rate, mrp, quantity);
  }

  async verify_free_gst_cdPer_schemePer(
    free: number,
    gst: number,
    discountPercent: number,
    schemeRupees: number,
    schemePercent: number
  ) {
    await this.getSearchAndAddMedicineLocator().free_field.click();
    await this.getSearchAndAddMedicineLocator().free.fill(free.toString());
    await this.getSearchAndAddMedicineLocator().gst_field.click();
    await this.getSearchAndAddMedicineLocator().gst_input.fill(gst.toString());
    await this.getSearchAndAddMedicineLocator().cd_percent_field.click();
    await this.getSearchAndAddMedicineLocator().cd_percent_input.fill(
      discountPercent.toFixed(2)
    );
    await this.page.keyboard.press("Enter");
    const discountRupees =
      await this.getSearchAndAddMedicineLocator().cd_rupees_input.inputValue();
    await this.getSearchAndAddMedicineLocator().scheme_Rs_field.click();
    await this.getSearchAndAddMedicineLocator().scheme_Rs_input.fill(
      schemeRupees.toFixed(2)
    );
    await this.getSearchAndAddMedicineLocator().scheme_percent_field.click();
    await this.getSearchAndAddMedicineLocator().scheme_percent_input.fill(
      schemePercent.toFixed(2)
    );
    return discountRupees;
  }

  async verify_batch_error_message(batch_toast_message: string, batch: string) {
    await this.verify_batch_expiry_rate_mrp_quantity(batch, "", 0, 0, 0);
    await this.getSearchAndAddMedicineLocator().batch_field.click();
    await this.getSearchAndAddMedicineLocator().batch_input.press("Backspace");
    await this.getFooterLocators().save_and_generate_barcode.click();
    await expect(this.getToastMessageLocators().toast_error_message).toHaveText(
      batch_toast_message
    );
    await this.getToastMessageLocators().toast_error_message.waitFor({
      state: "hidden",
    });
    await expect(
      this.getSearchAndAddMedicineLocator().batch_input
    ).toBeFocused();
    await this.getSearchAndAddMedicineLocator().batch_input.fill(batch);
    await this.page.keyboard.press("Enter");
    await this.getFooterLocators().save_and_generate_barcode.click();
    await expect(
      this.getToastMessageLocators().toast_error_message
    ).not.toHaveText(batch_toast_message);
    await this.getToastMessageLocators().toast_error_message.waitFor({
      state: "hidden",
    });
  }

  async verify_expiry_date_error_message(
    expiry_toast_message: string,
    batch: string,
    nextYearFormatted: string
  ) {
    await this.verify_batch_expiry_rate_mrp_quantity(
      batch,
      nextYearFormatted,
      0,
      0,
      0
    );
    await this.getSearchAndAddMedicineLocator().expiry_field.click();
    await this.getSearchAndAddMedicineLocator().expiry_Input.press("Control+a");
    await this.getSearchAndAddMedicineLocator().expiry_Input.press("Backspace");
    await this.getFooterLocators().save_and_generate_barcode.click();
    await expect(this.getToastMessageLocators().toast_error_message).toHaveText(
      expiry_toast_message
    );
    await this.getToastMessageLocators().toast_error_message.waitFor({
      state: "hidden",
    });
    await expect(
      this.getSearchAndAddMedicineLocator().expiry_Input
    ).toBeFocused();
    await this.getSearchAndAddMedicineLocator().expiry_Input.fill(
      `12/${nextYearFormatted}`
    );
    await this.page.keyboard.press("Enter");
    await this.getFooterLocators().save_and_generate_barcode.click();
    await expect(
      this.getToastMessageLocators().toast_error_message
    ).not.toHaveText(expiry_toast_message);
    await this.getToastMessageLocators().toast_error_message.waitFor({
      state: "hidden",
    });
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
    await expect(this.getToastMessageLocators().toast_error_message).toHaveText(
      rate_toast_message
    );
    await this.getToastMessageLocators().toast_error_message.waitFor({
      state: "hidden",
    });
    await expect(
      this.getSearchAndAddMedicineLocator().rate_input
    ).toBeFocused();
    await this.getSearchAndAddMedicineLocator().rate_input.fill(
      rate.toString()
    );
    await this.page.keyboard.press("Enter");
    await this.getFooterLocators().save_and_generate_barcode.click();
    await expect(
      this.getToastMessageLocators().toast_error_message
    ).not.toHaveText(rate_toast_message);
    await this.getToastMessageLocators().toast_error_message.waitFor({
      state: "hidden",
    });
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
    await expect(this.getToastMessageLocators().toast_error_message).toHaveText(
      mrp_toast_message
    );
    await this.getToastMessageLocators().toast_error_message.waitFor({
      state: "hidden",
    });
    await expect(this.getSearchAndAddMedicineLocator().mrp_Input).toBeFocused();
    await this.getSearchAndAddMedicineLocator().mrp_Input.fill(mrp.toString());
    await this.page.keyboard.press("Enter");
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
    await expect(this.getToastMessageLocators().toast_error_message).toHaveText(
      qty_toast_message
    );
    await this.getToastMessageLocators().toast_error_message.waitFor({
      state: "hidden",
    });
    await expect(this.getSearchAndAddMedicineLocator().qty_Input).toBeFocused();
    await this.getSearchAndAddMedicineLocator().qty_Input.fill(qty.toString());
    await this.page.keyboard.press("Enter");
    await this.getFooterLocators().save_and_generate_barcode.click();
    await expect(
      this.getToastMessageLocators().toast_error_message
    ).not.toHaveText(qty_toast_message);
    await this.getToastMessageLocators().toast_error_message.waitFor({
      state: "hidden",
    });
  }

  async verify_null_gst_error_message(gst_toast_message: string) {
    await this.getSearchAndAddMedicineLocator().gst_field.click(); //Click on GST
    await this.getSearchAndAddMedicineLocator().gst_input.press("Backspace");
    await this.getSearchAndAddMedicineLocator().gst_input.press("Enter");
    await expect(this.getToastMessageLocators().toast_error_message).toHaveText(
      gst_toast_message
    );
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
    discountPercent: number
  ) {
    await this.verify_batch_expiry_rate_mrp_quantity(
      batch,
      nextYearFormatted,
      rate,
      mrp,
      quantity
    );
    await this.getSearchAndAddMedicineLocator().free.press("Enter");
    await this.getSearchAndAddMedicineLocator().gst_input.fill(gst.toString());
    await this.getSearchAndAddMedicineLocator().gst_input.press("Enter");
    await this.getSearchAndAddMedicineLocator().cess.press("Enter");
    await this.getSearchAndAddMedicineLocator().cd_percent_input.fill(
      discountPercent.toString()
    );
    await this.getSearchAndAddMedicineLocator().cd_percent_input.press("Enter");
  }

  async verify_discount_CD(
    batch: string,
    nextYearFormatted: string,
    rate: number,
    mrp: number,
    quantity: number,
    gst: number,
    discountPercent: number
  ) {
    await this.verify_product_bill(
      batch,
      nextYearFormatted,
      rate,
      mrp,
      quantity,
      gst,
      discountPercent
    );
    const cd_rupees =
      await this.getSearchAndAddMedicineLocator().cd_rupees_input.inputValue();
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
    await this.getFooterLocators().first_row.waitFor();
    await expect(this.getFooterLocators().first_row).toBeVisible();
  }

  async verify_uploaded_csv(file: string) {
    await this.getFooterLocators().first_row.hover();
    await this.page.mouse.wheel(0, 10000);
    await this.page.waitForLoadState("load");
    await expect(this.getFooterLocators().last_row).toBeChecked();
    await expect(this.getFooterLocators().upload_csv_button).toHaveText(file);
  }

  async verify_date(date_error_message: string) {
    const dateInput = this.getFooterLocators().date_of_bill;
    const { yesterday, today, tomorrow } = getFormattedDate();

    // Fill yesterday
    await dateInput.fill(yesterday);
    await expect(dateInput).toHaveValue(yesterday);
    await expect(
      this.getToastMessageLocators().toast_error_message
    ).not.toBeVisible();

    // Fill today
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
    await this.getSearchAndAddMedicineLocator().search_field.click();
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
    tcsRs: string,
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
      tcsRs,
      netTotal,
      roundoff,
      cess,
    ];
    for (const row of billSummaryDetails) {
      await expect(this.getFooterLocators().bill_summary).toContainText(row);
    }
  }

  async verify_extra_discount(fakerData: any) {
    await this.verify_rate_mrp_quantity(
      fakerData.rate,
      fakerData.mrp,
      fakerData.quantity
    );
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
    await purchaseBillDistributor.verify_add_and_get_Distributor(
      purchaseBill,
      distributor
    );
    await purchaseBillDistributor
      .getDistributorLocators()
      .distributor_name.waitFor({ state: "hidden" });

    await this.getFooterLocators().invoice_no.fill(invoiceNo);
    await this.getFooterLocators().billing_mode.click();
    await this.page.getByRole("option", { name: billingMode }).click();

    await this.page.keyboard.press("Control+s");
    await expect(
      this.getToastMessageLocators().success_toast_message
    ).toHaveText(success_toast_message);
    if (SetDetails) {
      await this.getFooterLocators().no_button.click();
    }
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
    await this.save_medicine(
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
    await this.getSearchAndAddMedicineLocator().select_all.check();
    for (let i = 0; i < columns.columnOptions.length; i++) {
      const checkboxLocator =
        this.getSearchAndAddMedicineLocator().column_checkbox.nth(i + 1);
      if (columns.uncheckedColumns.includes(columns.columnOptions[i])) {
        await expect(checkboxLocator).toBeChecked();
      }
    }
    await this.page.keyboard.press("Escape");
    await this.getSearchAndAddMedicineLocator().source_product_search.hover();
    const initialColumns =
      await this.getSearchAndAddMedicineLocator().column_header.allInnerTexts();
    await scrollHorizontally(this.page, 2000);
    const columnsAfterScroll =
      await this.getSearchAndAddMedicineLocator().column_header.allInnerTexts(); // Combine the initial and after-scroll columns (deduplicate if needed)
    const allColumns = [...initialColumns, ...columnsAfterScroll];
    await expect(allColumns).toEqual(
      expect.arrayContaining(columns.columnOptions)
    );
  }

  async verify_add_Medicine() {
    await this.page.waitForLoadState("load");
    await this.page.locator("body").click(); //to remove focus from search
    await expect(
      this.getSearchAndAddMedicineLocator().search_field
    ).not.toBeFocused();
    await this.page.keyboard.press("Shift+Enter");
    await expect(
      this.getSearchAndAddMedicineLocator().search_product
    ).toBeFocused();
    await this.page.locator("body").click(); //to remove focus from search
    await this.getFooterLocators().add_button.click();
  }

  async verify_Tcs(fakerData: any) {
    await expect(this.getFooterLocators().tcs_toggle).not.toBeChecked();
    let defaultColumns =
      await this.getSearchAndAddMedicineLocator().column_header.allInnerTexts();
    await expect(defaultColumns).not.toContain("TCS ₹");
    await this.getFooterLocators().tcs_toggle.check();
    defaultColumns =
      await this.getSearchAndAddMedicineLocator().column_header.allInnerTexts();
    await expect(defaultColumns).toContain("TCS ₹");
    let tcsValue = Number(await this.getFooterLocators().tcs_field.innerText());
    expect(tcsValue).toBe(0);
    await this.verify_rate_mrp_quantity(
      fakerData.rate,
      fakerData.mrp,
      fakerData.quantity
    );
    tcsValue = Number(await this.getFooterLocators().tcs_field.innerText());
    expect(tcsValue).toBeGreaterThan(0);
  }

  async verify_billing_mode(
    placeholder: string,
    mode_1: string,
    mode_2: string
  ) {
    await expect(this.getFooterLocators().billing_mode).toHaveValue(mode_1);
    await expect(this.getFooterLocators().billing_mode).toHaveAttribute(
      "placeholder",
      placeholder
    );
    await this.getFooterLocators().billing_mode.click();
    await expect(
      this.getFooterLocators().billing_mode_options.nth(0)
    ).toHaveText(mode_1);
    await expect(
      this.getFooterLocators().billing_mode_options.nth(1)
    ).toHaveText(mode_2);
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
    await expect(
      this.getSearchAndAddMedicineLocator().scheme_Rs_field
    ).toHaveText("0");
    await this.getSearchAndAddMedicineLocator().free.fill(free.toString());
    await this.getSearchAndAddMedicineLocator().free.press("Enter");
    await this.getSearchAndAddMedicineLocator().gst_input.fill("0"); //keep gst as 0
    await this.getSearchAndAddMedicineLocator().gst_input.press("Enter");
    const scheme =
      await this.getSearchAndAddMedicineLocator().scheme_Rs_field.innerText();
    const expectedSchemeValue = rate * free;
    expect(scheme).toBe(expectedSchemeValue.toString());
  }

  async verify_discountRs_discountPercent(
    discountRs: number,
    discountPercent: number
  ) {
    await this.getSearchAndAddMedicineLocator().gst_field.click();
    await this.getSearchAndAddMedicineLocator().gst_input.fill("0"); //keep gst as 0
    await this.getSearchAndAddMedicineLocator().gst_input.press("Enter");
    await scrollHorizontally(this.page, 2000);
    const netCp_beforeDiscount =
      await this.getSearchAndAddMedicineLocator().net_cp.innerText();
    await this.getSearchAndAddMedicineLocator().cd_rupees_field.click();
    await this.getSearchAndAddMedicineLocator().cd_rupees_input.fill(
      discountRs.toString()
    );
    await this.getSearchAndAddMedicineLocator().cd_rupees_input.press("Enter");
    const netCp_AfterdiscountRs = parseFloat(netCp_beforeDiscount) - discountRs;
    await expect(this.getSearchAndAddMedicineLocator().net_cp).toHaveText(
      netCp_AfterdiscountRs.toString()
    );

    await this.getSearchAndAddMedicineLocator().cd_percent_field.click();
    await this.getSearchAndAddMedicineLocator().cd_percent_input.fill(
      discountPercent.toString()
    );
    await this.getSearchAndAddMedicineLocator().cd_percent_input.press("Enter");
    const netCp_before = parseFloat(netCp_beforeDiscount);
    let netCp_AfterdiscountPercent =
      netCp_before - netCp_before * (discountPercent / 100);
    netCp_AfterdiscountPercent.toFixed(2).endsWith("0")
      ? netCp_AfterdiscountPercent.toFixed(2).slice(0, -1)
      : netCp_AfterdiscountPercent.toFixed(2);
    await expect(this.getSearchAndAddMedicineLocator().net_cp).toHaveText(
      netCp_AfterdiscountPercent.toString()
    );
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
    const netCp_beforeDiscount = parseFloat(
      await this.getSearchAndAddMedicineLocator().net_cp.innerText()
    );
    await this.getFooterLocators().bill_level_cdpercent.fill(
      discountPercent.toString()
    );
    await expect(
      this.getSearchAndAddMedicineLocator().cd_percent_field
    ).toHaveText(discountPercent.toString());
    await this.getSearchAndAddMedicineLocator().cd_rupees_field.click();
    const cd_rupees =
      await this.getSearchAndAddMedicineLocator().cd_rupees_input.inputValue();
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
    await this.page.keyboard.press("Control++");
    const getSecondMedicine = await getRandomAvailableMedicine(request, token);
    await this.search_and_getmedicine(getSecondMedicine.medicineNameDetailed);
    await this.page.keyboard.press("Control++");
    const getThirdMedicine = await getRandomAvailableMedicine(request, token);
    await this.search_and_getmedicine(getThirdMedicine.medicineNameDetailed);
    await this.page.keyboard.press("Control++");
    const getFourthMedicine = await getRandomAvailableMedicine(request, token);
    await this.search_and_getmedicine(getFourthMedicine.medicineNameDetailed);
    const checkboxCount =
      await this.getSearchAndAddMedicineLocator().product_checkbox.count();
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
    distributor: string,
    invoiceNo: string,
    date: string,
    billing_mode: string,
    extraDiscount: string,
    remarks: string,
    poId: string
  ) {
    await expect(this.getFooterLocators().distributor).toHaveAttribute(
      "placeholder",
      distributor
    );
    await expect(this.getFooterLocators().invoice_no).toHaveAttribute(
      "placeholder",
      invoiceNo
    );
    await expect(this.getFooterLocators().date_of_bill).toHaveAttribute(
      "placeholder",
      date
    );
    await expect(this.getFooterLocators().billing_mode).toHaveAttribute(
      "placeholder",
      billing_mode
    );
    await expect(this.getFooterLocators().extra_discount).toHaveAttribute(
      "placeholder",
      extraDiscount
    );
    await expect(this.getFooterLocators().remarks).toHaveAttribute(
      "placeholder",
      remarks
    );
    await expect(this.getFooterLocators().purchase_order_id).toHaveAttribute(
      "placeholder",
      poId
    );
  }

  async verify_schemeRs_schemePercent(schemeRs: number, schemePercent: number) {
    await this.getSearchAndAddMedicineLocator().gst_field.click();
    await this.getSearchAndAddMedicineLocator().gst_input.fill("0"); //keep gst as 0
    await this.getSearchAndAddMedicineLocator().gst_input.press("Enter");
    await scrollHorizontally(this.page, 2000);
    const netCp_beforeScheme =
      await this.getSearchAndAddMedicineLocator().net_cp.innerText();
    await this.getSearchAndAddMedicineLocator().scheme_Rs_field.click();
    await this.getSearchAndAddMedicineLocator().scheme_Rs_input.fill(
      schemeRs.toString()
    );
    await this.getSearchAndAddMedicineLocator().scheme_Rs_input.press("Enter");
    const netCp_AfterSchemeRs = parseFloat(netCp_beforeScheme) - schemeRs;
    await expect(this.getSearchAndAddMedicineLocator().net_cp).toHaveText(
      netCp_AfterSchemeRs.toString()
    );
    await scrollHorizontally(this.page, 2000);
    await this.getSearchAndAddMedicineLocator().scheme_Rs_field.click();
    await this.getSearchAndAddMedicineLocator().scheme_Rs_input.fill("0");
    await this.getSearchAndAddMedicineLocator().scheme_percent_field.click();
    await this.getSearchAndAddMedicineLocator().scheme_percent_input.fill(
      schemePercent.toString()
    );
    await this.getSearchAndAddMedicineLocator().scheme_percent_input.press(
      "Enter"
    );
    const netCp_before = parseFloat(netCp_beforeScheme);
    let netCp_AfterSchemePercent =
      netCp_before - netCp_before * (schemePercent / 100);
    netCp_AfterSchemePercent.toFixed(2).endsWith("0")
      ? netCp_AfterSchemePercent.toFixed(2).slice(0, -1)
      : netCp_AfterSchemePercent.toFixed(2);
    const formatted_netCp = parseFloat(
      netCp_AfterSchemePercent.toFixed(2)
    ).toString();
    await expect(this.getSearchAndAddMedicineLocator().net_cp).toHaveText(
      formatted_netCp
    );
    // await expect(this.getSearchAndAddMedicineLocator().net_cp).toHaveText(netCp_AfterSchemePercent.toFixed(2));
  }

  async verify_item_level_discount(
    discountPercent: number,
    forceSp: Boolean = false
  ) {
    await expect(this.getFooterLocators().item_level_discount).toBeFocused();
    await this.getFooterLocators().item_level_discount.fill(
      discountPercent.toFixed(2)
    );
    const mrp = parseFloat(
      await this.getSearchAndAddMedicineLocator().mrp_field.innerText()
    );
    const expectedSellingPrice = parseFloat(
      (mrp - (mrp * discountPercent) / 100).toFixed(2)
    );
    const sellingPrice = parseFloat(
      (await this.getFooterLocators().selling_price.textContent()) ?? "0"
    );
    expect(sellingPrice).toBe(expectedSellingPrice);
    if (forceSp) {
      await this.getFooterLocators().force_sp_checkbox.check();
    }

    await this.getFooterLocators().set_details_button.click();
    return expectedSellingPrice;
  }

  async verify_force_SP(
    medicine: string,
    batch: string,
    expectedSellingPrice: number
  ) {
    await this.getSalesTabLocators().sales_tab.click();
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
    await this.page.waitForLoadState("load");
    await scrollHorizontally(this.page, 2000);
    const salesSellingPrice =
      await this.getSalesTabLocators().sales_selling_price.innerText();
    expect(parseFloat(salesSellingPrice).toFixed(2)).toBe(
      expectedSellingPrice.toFixed(2)
    );
    await expect(this.getSalesTabLocators().sales_level_discount).toHaveText(
      "0.00"
    );
  }

  async verify_margin_computation(
    margin: string,
    grossTotal: string,
    fakerData: any,
    mrpMargin: boolean = false
  ) {
    await this.getSearchAndAddMedicineLocator().column_button.click();
    await this.page.getByRole("checkbox", { name: margin }).check();
    await this.page.getByRole("checkbox", { name: grossTotal }).check();
    await this.page.keyboard.press("Escape");
    await scrollHorizontally(this.page, 2000);
    await this.verify_rate_mrp_quantity(
      fakerData.rate,
      fakerData.mrp,
      fakerData.qty
    );
    await this.getSearchAndAddMedicineLocator().gst_field.click();
    await this.getSearchAndAddMedicineLocator().gst_input.fill(
      fakerData.gst.toString()
    );
    await this.page.keyboard.press("Enter");
    //const costPriceWithGST = rate + (rate * (gst+gst) / 100);
    if (mrpMargin) {
      await this.margin_calculation(
        fakerData.rate,
        fakerData.gst,
        fakerData.mrp
      );
    }
  }

  async verify_CD_percent_margin_computation(
    margin: string,
    grossTotal: string,
    fakerData: any
  ) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().cd_percent_field.click();
    await this.getSearchAndAddMedicineLocator().cd_percent_input.fill(
      fakerData.discountPercent.toFixed(2)
    );
    await this.page.keyboard.press("Enter");
    const effectiveRate = parseFloat(
      (fakerData.rate * (1 - fakerData.discountPercent / 100)).toFixed(2)
    );
    await this.margin_calculation(effectiveRate, fakerData.gst, fakerData.mrp);
  }

  async verify_CD_rupees_margin_computation(
    margin: string,
    grossTotal: string,
    fakerData: any
  ) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().cd_rupees_field.click();
    await this.getSearchAndAddMedicineLocator().cd_rupees_input.fill(
      fakerData.discountRupees.toString()
    );
    await this.page.keyboard.press("Enter");
    const effectiveRate = parseFloat(
      (fakerData.rate * fakerData.qty - fakerData.discountRupees).toFixed(2)
    );
    const effectivemrp = fakerData.mrp * fakerData.qty;
    await this.margin_calculation(effectiveRate, fakerData.gst, effectivemrp);
  }

  async verify_free_margin_computation(
    margin: string,
    grossTotal: string,
    fakerData: any
  ) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().free_field.click();
    await this.getSearchAndAddMedicineLocator().free.fill(
      fakerData.free.toString()
    );
    await this.page.keyboard.press("Enter");
    const totalQty = fakerData.qty + fakerData.free;
    const effectiveRate = parseFloat(
      ((fakerData.rate * fakerData.qty) / totalQty).toFixed(2)
    );
    await this.margin_calculation(effectiveRate, fakerData.gst, fakerData.mrp);
  }

  async verify_scheme_percent_margin_computation(
    margin: string,
    grossTotal: string,
    fakerData: any
  ) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().scheme_percent_field.click();
    await this.getSearchAndAddMedicineLocator().scheme_percent_input.fill(
      fakerData.schemePercent.toString()
    );
    await this.page.keyboard.press("Enter");
    const effectiveRate = parseFloat(
      (fakerData.rate * (1 - fakerData.schemePercent / 100)).toFixed(2)
    );
    await this.margin_calculation(effectiveRate, fakerData.gst, fakerData.mrp);
  }

  async verify_scheme_rupees_margin_computation(
    margin: string,
    grossTotal: string,
    fakerData: any
  ) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().scheme_Rs_field.click();
    await this.getSearchAndAddMedicineLocator().scheme_Rs_input.fill(
      fakerData.schemeRupees.toString()
    );
    await this.page.keyboard.press("Enter");
    const effectiveRate = parseFloat(
      (fakerData.rate * fakerData.qty - fakerData.schemeRupees).toFixed(2)
    );
    const effectivemrp = fakerData.mrp * fakerData.qty;
    await this.margin_calculation(effectiveRate, fakerData.gst, effectivemrp);
  }

  async verify_CDPer_free_margin_computation(
    margin: string,
    grossTotal: string,
    fakerData: any
  ) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().free_field.click();
    await this.getSearchAndAddMedicineLocator().free.fill(
      fakerData.free.toString()
    );
    await this.getSearchAndAddMedicineLocator().cd_percent_field.click();
    await this.getSearchAndAddMedicineLocator().cd_percent_input.fill(
      fakerData.discountPercent.toFixed(2)
    );
    await this.page.keyboard.press("Enter");
    const totalQty = fakerData.qty + fakerData.free;
    const rateWithFree = parseFloat(
      ((fakerData.rate * fakerData.qty) / totalQty).toFixed(2)
    );
    const effectiveRate = parseFloat(
      (rateWithFree * (1 - fakerData.discountPercent / 100)).toFixed(2)
    );
    await this.margin_calculation(effectiveRate, fakerData.gst, fakerData.mrp);
  }

  async verify_CDRs_free_margin_computation(
    margin: string,
    grossTotal: string,
    fakerData: any
  ) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().free_field.click();
    await this.getSearchAndAddMedicineLocator().free.fill(
      fakerData.free.toString()
    );
    await this.getSearchAndAddMedicineLocator().cd_rupees_field.click();
    await this.getSearchAndAddMedicineLocator().cd_rupees_input.fill(
      fakerData.discountRupees.toFixed(2)
    );
    await this.page.keyboard.press("Enter");
    const totalQty = fakerData.qty + fakerData.free;
    const rateWithFree = parseFloat(
      ((fakerData.rate * fakerData.qty) / totalQty).toFixed(2)
    );
    const effectiveRate = parseFloat(
      (rateWithFree * fakerData.qty - fakerData.discountRupees).toFixed(2)
    );
    const effectivemrp = fakerData.mrp * fakerData.qty;
    await this.margin_calculation(effectiveRate, fakerData.gst, effectivemrp);
  }

  async verify_schemePer_free_margin_computation(
    margin: string,
    grossTotal: string,
    fakerData: any
  ) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().free_field.click();
    await this.getSearchAndAddMedicineLocator().free.fill(
      fakerData.free.toString()
    );
    await this.getSearchAndAddMedicineLocator().scheme_percent_field.click();
    await this.getSearchAndAddMedicineLocator().scheme_percent_input.fill(
      fakerData.schemePercent.toFixed(2)
    );
    await this.page.keyboard.press("Enter");
    const totalQty = fakerData.qty + fakerData.free;
    const rateWithFree = parseFloat(
      ((fakerData.rate * fakerData.qty) / totalQty).toFixed(2)
    );
    const effectiveRate = parseFloat(
      (rateWithFree * (1 - fakerData.schemePercent / 100)).toFixed(2)
    );
    await this.margin_calculation(effectiveRate, fakerData.gst, fakerData.mrp);
  }

  async verify_schemeRs_free_margin_computation(
    margin: string,
    grossTotal: string,
    fakerData: any
  ) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().free_field.click();
    await this.getSearchAndAddMedicineLocator().free.fill(
      fakerData.free.toString()
    );
    await this.getSearchAndAddMedicineLocator().scheme_Rs_field.click();
    await this.getSearchAndAddMedicineLocator().scheme_Rs_input.fill(
      fakerData.schemeRs.toFixed(2)
    );
    await this.page.keyboard.press("Enter");
    const totalQty = fakerData.qty + fakerData.free;
    const rateWithFree = parseFloat(
      ((fakerData.rate * fakerData.qty) / totalQty).toFixed(2)
    );
    const effectiveRate = parseFloat(
      (rateWithFree * fakerData.qty - fakerData.schemeRs).toFixed(2)
    );
    const effectivemrp = fakerData.mrp * fakerData.qty;
    await this.margin_calculation(effectiveRate, fakerData.gst, effectivemrp);
  }

  async verify_CDper_schemePer_margin_computation(
    margin: string,
    grossTotal: string,
    fakerData: any
  ) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().cd_percent_field.click();
    await this.getSearchAndAddMedicineLocator().cd_percent_input.fill(
      fakerData.discountPercent.toFixed(2)
    );
    await this.getSearchAndAddMedicineLocator().scheme_percent_field.click();
    await this.getSearchAndAddMedicineLocator().scheme_percent_input.fill(
      fakerData.schemePercent.toFixed(2)
    );
    await this.page.keyboard.press("Enter");
    const rateWithScheme = parseFloat(
      (fakerData.rate * (1 - fakerData.schemePercent / 100)).toFixed(2)
    );
    const effectiveRate = parseFloat(
      (rateWithScheme * (1 - fakerData.discountPercent / 100)).toFixed(2)
    );
    await this.margin_calculation(effectiveRate, fakerData.gst, fakerData.mrp);
  }

  async verify_CDRs_schemeRupees_margin_computation(
    margin: string,
    grossTotal: string,
    fakerData: any
  ) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().cd_rupees_field.click();
    await this.getSearchAndAddMedicineLocator().cd_rupees_input.fill(
      fakerData.discountRupees.toFixed(2)
    );
    await this.getSearchAndAddMedicineLocator().scheme_Rs_field.click();
    await this.getSearchAndAddMedicineLocator().scheme_Rs_input.fill(
      fakerData.schemeRupees.toFixed(2)
    );
    await this.page.keyboard.press("Enter");
    const rateWithScheme = parseFloat(
      (fakerData.rate * fakerData.qty - fakerData.discountRupees).toFixed(2)
    );
    const effectiveRate = parseFloat(
      (rateWithScheme - fakerData.schemeRupees).toFixed(2)
    );
    const effectivemrp = fakerData.mrp * fakerData.qty;
    await this.margin_calculation(effectiveRate, fakerData.gst, effectivemrp);
  }

  async verify_CDper_schemePer_free_margin_computation(
    margin: string,
    grossTotal: string,
    fakerData: any
  ) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().free_field.click();
    await this.getSearchAndAddMedicineLocator().free.fill(
      fakerData.free.toString()
    );
    await this.getSearchAndAddMedicineLocator().cd_percent_field.click();
    await this.getSearchAndAddMedicineLocator().cd_percent_input.fill(
      fakerData.discountPercent.toFixed(2)
    );
    await this.getSearchAndAddMedicineLocator().scheme_percent_field.click();
    await this.getSearchAndAddMedicineLocator().scheme_percent_input.fill(
      fakerData.schemePercent.toFixed(2)
    );
    await this.page.keyboard.press("Enter");
    const totalQty = fakerData.qty + fakerData.free;
    const rateWithFree = parseFloat(
      ((fakerData.rate * fakerData.qty) / totalQty).toFixed(2)
    );
    const ratewithDiscount = parseFloat(
      (rateWithFree * (1 - fakerData.discountPercent / 100)).toFixed(2)
    );
    const effectiveRate = parseFloat(
      (ratewithDiscount * (1 - fakerData.schemePercent / 100)).toFixed(2)
    );
    await this.margin_calculation(effectiveRate, fakerData.gst, fakerData.mrp);
  }

  async verify_CDper_schemeRs_free_margin_computation(
    margin: string,
    grossTotal: string,
    fakerData: any
  ) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().free_field.click();
    await this.getSearchAndAddMedicineLocator().free.fill(
      fakerData.free.toString()
    );
    await this.getSearchAndAddMedicineLocator().cd_percent_field.click();
    await this.getSearchAndAddMedicineLocator().cd_percent_input.fill(
      fakerData.discountPercent.toFixed(2)
    );
    await this.getSearchAndAddMedicineLocator().scheme_Rs_field.click();
    await this.getSearchAndAddMedicineLocator().scheme_Rs_input.fill(
      fakerData.schemeRupees.toFixed(2)
    );
    await this.page.keyboard.press("Enter");
    const rateWithScheme = parseFloat(
      (fakerData.rate * fakerData.qty - fakerData.schemeRupees).toFixed(2)
    );
    const ratewithDiscountPer = parseFloat(
      (rateWithScheme * (1 - fakerData.discountPercent / 100)).toFixed(2)
    );
    const totalQty = fakerData.qty + fakerData.free;
    const effectiveRate = parseFloat(
      ((ratewithDiscountPer * fakerData.qty) / totalQty).toFixed(2)
    );
    const effectivemrp = fakerData.mrp * fakerData.qty;
    await this.margin_calculation(effectiveRate, fakerData.gst, effectivemrp);
  }

  async verify_CDRs_schemeRs_free_margin_computation(
    margin: string,
    grossTotal: string,
    fakerData: any
  ) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().free_field.click();
    await this.getSearchAndAddMedicineLocator().free.fill(
      fakerData.free.toString()
    );
    await this.getSearchAndAddMedicineLocator().cd_rupees_field.click();
    await this.getSearchAndAddMedicineLocator().cd_rupees_input.fill(
      fakerData.discountRupees.toFixed(2)
    );
    await this.getSearchAndAddMedicineLocator().scheme_Rs_field.click();
    await this.getSearchAndAddMedicineLocator().scheme_Rs_input.fill(
      fakerData.schemeRupees.toFixed(2)
    );
    await this.page.keyboard.press("Enter");
    const rateWithScheme = parseFloat(
      (fakerData.rate * fakerData.qty - fakerData.schemeRupees).toFixed(2)
    );
    const ratewithDiscount = parseFloat(
      (rateWithScheme - fakerData.discountRupees).toFixed(2)
    );
    const totalQty = fakerData.qty + fakerData.free;
    const effectiveRate = parseFloat(
      ((ratewithDiscount * fakerData.qty) / totalQty).toFixed(2)
    );
    const effectivemrp = fakerData.mrp * fakerData.qty;
    await this.margin_calculation(effectiveRate, fakerData.gst, effectivemrp);
  }

  async verify_CDRs_schemePercent_free_margin_computation(
    margin: string,
    grossTotal: string,
    fakerData: any
  ) {
    await this.verify_margin_computation(margin, grossTotal, fakerData);
    await this.getSearchAndAddMedicineLocator().free_field.click();
    await this.getSearchAndAddMedicineLocator().free.fill(
      fakerData.free.toString()
    );
    await this.getSearchAndAddMedicineLocator().cd_rupees_field.click();
    await this.getSearchAndAddMedicineLocator().cd_rupees_input.fill(
      fakerData.discountRupees.toFixed(2)
    );
    await this.getSearchAndAddMedicineLocator().scheme_percent_field.click();
    await this.getSearchAndAddMedicineLocator().scheme_percent_input.fill(
      fakerData.schemePercent.toFixed(2)
    );
    await this.page.keyboard.press("Enter");
    const rateWithScheme = parseFloat(
      (fakerData.rate * (1 - fakerData.schemePercent / 100)).toFixed(2)
    );
    const ratewithDiscount = parseFloat(
      (rateWithScheme * fakerData.qty - fakerData.discountRupees).toFixed(2)
    );
    const totalQty = fakerData.qty + fakerData.free;
    const effectiveRate = parseFloat(
      ((ratewithDiscount * fakerData.qty) / totalQty).toFixed(2)
    );
    const effectivemrp = fakerData.mrp * fakerData.qty;
    await this.margin_calculation(effectiveRate, fakerData.gst, effectivemrp);
  }

  async margin_calculation(effectiveRate: number, gst: number, mrp: number) {
    const rateIncludingGst = parseFloat(
      (effectiveRate + (effectiveRate * (gst + gst)) / 100).toFixed(2)
    );
    const profit = parseFloat((mrp - rateIncludingGst).toFixed(2));
    const calculatedmargin = parseFloat(((profit / mrp) * 100).toFixed(2));
    const marginField =
      await this.getSearchAndAddMedicineLocator().margin.innerText();
    expect(parseFloat(marginField).toFixed(2)).toBe(
      calculatedmargin.toFixed(2)
    );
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
    await this.page.locator("body").click();
    await this.page.locator("body").press("Control+m");
    await this.getSearchAndAddMedicineLocator().new_medicine_search.fill(
      medicineName
    );
    // await this.page.getByRole('option', { name: `${medicineName}`}).waitFor({state:"visible"})
    await expect(
      this.page.getByRole("option", { name: `${medicineName}` })
    ).toBeVisible();
    await this.page.keyboard.press("Enter");
    await expect(
      this.getSearchAndAddMedicineLocator().new_medicine_search
    ).toHaveValue(medicineName);
    await this.page.keyboard.press("Alt+2");
    const quantity =
      await this.getSearchAndAddMedicineLocator().current_stock.inputValue();
    await this.getFooterLocators().exit_button.click();
    return quantity;
  }

  async AddMedicineByAddingRemarkAndExtraDiscount(
    distributorName: string,
    invoiceNo: string,
    extraDiscount: number,
    billingFormat: PaymentMode,
    remark: string,
    success_toast_message: string,
    filedownload_toast_message: string
  ) {
    const billingModeToIndex: Record<PaymentMode, number> = {
      [PaymentMode.CASH]: 0,
      [PaymentMode.CHEQUE]: 1,
      [PaymentMode.CREDIT]: 2,
    };

    const optionIndex = billingModeToIndex[billingFormat];

    await this.page.keyboard.press("Alt+D");
    await this.getFooterLocators().distributor.fill(distributorName);
    await this.getFooterLocators().bill_details.waitFor({ state: "attached" });
    await this.getFooterLocators().distributor.click();
    await this.page.keyboard.press("Enter");
    await this.getFooterLocators().invoice_no.fill(invoiceNo);
    await this.getFooterLocators().extra_discount.fill(extraDiscount.toString());
    await this.getFooterLocators().billing_mode.click();
    await this.getFooterLocators().billing_mode_options.filter({ hasText: PaymentMode.CREDIT }).click();
    await this.getFooterLocators().remarks.fill(remark);
    const roundOffText = await this.billSummaryLocators().billSummaryFieldsAndValues.nth(13).textContent();
    const cleanedText = roundOffText?.replace(/[₹,]/g, '').trim();
    const roundOff = parseFloat(cleanedText ?? '');

    await this.page.keyboard.press("Control+s");
    await expect(
      this.getToastMessageLocators().success_toast_message
    ).toHaveText(success_toast_message);
    await this.getFooterLocators().no_button.click();
    await this.getToastMessageLocators().warn_toast_message.waitFor();
    await expect(this.getToastMessageLocators().warn_toast_message).toHaveText(
      filedownload_toast_message
    );
    return roundOff;
  }

  async getRoundOffValueFromBillSummary() {
    const text = await this.billSummaryLocators().billSummaryFieldsAndValues.nth(13).textContent();
    return parseFloat(text?.trim() ?? '');
  }


  async getManufacturerName() {
    const rawText = await this.getSearchAndAddMedicineLocator().manufacturerName.textContent();
    const manufacturer = rawText!.split(":")[1]?.trim();
    return manufacturer;
  }
}
