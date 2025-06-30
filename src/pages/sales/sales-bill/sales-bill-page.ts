import { APIRequest, APIRequestContext, expect, Page } from '@playwright/test'
import {
  searchAndAddMedicine,
  toastMessageSelector,
  footerSelectors,
  paymentDetails,
  billSummarySelectors,
  configLocator,
  productInfoSelectors
} from './locator'
import { commonLocator } from '../../common/locator'
import {
  billSummary,
  errorMessageList,
  gstValues,
  multiPaymentModes,
  salesColumns,
  searchConstants,
  warnMessageList,
  patientConstants,
  constantData
} from '../../../constants/test-constant'
import { getFormattedDate, scrollHorizontally } from '../../../utils/user-data'
import { APiEndpoints } from '../../../constants/api-endpoints'
import {
  addBatchAutoComplete,
  salesGridLocator,
  salesBatchSelect,
  getMedicineStockSelector,
  salesPromiseOrderLocator,
  editPatientLocator,
  salesActorLocator,
  patientAutocompleteLocator,
  salesBillFooterSelectors,
  patientProfileSelector,
  doctorSelectors,
  addServiceItemSelectors,
  patientselectors,
  prescriptionSelectors,
  doctorLocator,
  searchSubstitueAutoComplete
} from './locator'
import {
  searchMessage,
  successMessageList,
  maximumDiscount
} from '../../../constants/test-constant'
import { fakerUtils } from '../../../utils/faker'
import { GSTVALUE, MODULE_NAME, PaymentMode } from '../../../constants/enums'
import { expectRoundedTextMatch } from '../../../utils/user-data'
import { CommonFieldPage } from '../../common/common-page'
import { faker } from '@faker-js/faker'
import { getDistributorDetails, getRandomAvailableMedicine, purchaseMedicine } from '../../../utils/medicine-api'
export class SalesBillPage {
  readonly page: Page
  readonly commonFieldPage: CommonFieldPage
  readonly discPer = 'discPer'
  readonly quantity = 'quantity'
  readonly medicineName = 'medicineNameDetailed'
  readonly loose = "loose";

  constructor(page: Page) {
    this.page = page
    this.commonFieldPage = new CommonFieldPage(page)
  }

  getCommonLocator = () => {
    return {
      toastOverlay: this.page.locator('#toast-overlay'),
      batchSearchField: this.page.getByPlaceholder('Search Batch here...'),
      homeDeliveryOption: this.page.getByRole('option', {
        name: 'Home Delivery'
      }),
      autocompleteCloseIcon: this.page.getByTestId(
        commonLocator.AUTOCOMPLETE_CLOSE_ICON
      )
    }
  }
  getSearchAndAddMedicineLocator = () => {
    return {
      source_product_search: this.page.getByPlaceholder(
        searchConstants().SALES_BILL_SEARCH_FIELD
      ),
      searchField: this.page.locator(searchAndAddMedicine.SEARCH_FIELD).nth(1),
      searchProduct: this.page.getByPlaceholder(
        searchAndAddMedicine.SEARCH_PRODUCT
      ),
      column_header: this.page.locator(searchAndAddMedicine.COLUMN_HEADER),
      medicineList: this.page.locator(
        searchAndAddMedicine.SEARCHED_MEDICINE_LIST
      ),
      first_highlighted_product: this.page
        .locator(searchAndAddMedicine.FIRST_HIGHLIGHTED_PRODUCT)
        .nth(1)
        .locator('..'),
      salesMedicineContainer: this.page
        .getByTestId(searchAndAddMedicine.SALES_MEDICINE_CONTAINER)
        .first(),
      added_product: this.page.locator(searchAndAddMedicine.ADDED_PRODUCT),
      product_name: this.page.locator(searchAndAddMedicine.ADDED_PRODUCT_NAME),
      medicine_details: this.page.getByTestId(
        searchAndAddMedicine.FIRST_MEDICINE_DETAIL
      ),
      add_new_batch: this.page.getByTestId(searchAndAddMedicine.ADD_NEW_BATCH),
      add_button: this.page.getByTestId(searchAndAddMedicine.ADD_BUTTON),
      batchSearchField: this.page.getByTestId(
        searchAndAddMedicine.BATCH_SEARCH_Field
      ),
      batchField: (index) =>
        this.page.locator(searchAndAddMedicine.BATCH).nth(index),
      batch_input: this.page
        .locator(searchAndAddMedicine.BATCH)
        .locator("input")
        .nth(1),
      qtyField: (index) =>
        this.page.locator(searchAndAddMedicine.QUANTITY).nth(index),
      qtyInput: this.page
        .locator(searchAndAddMedicine.QUANTITY)
        .locator("input")
        .nth(1),
      barCodeField: (index) =>
        this.page.locator(searchAndAddMedicine.BARCODE).nth(index),
      discountPercentfield: (index) => this.page.locator(searchAndAddMedicine.DISCOUNT_PERCENT).nth(index),
      discountPercentinput: this.page.locator(searchAndAddMedicine.DISCOUNT_PERCENT).locator("input").nth(1),
      expiryDateField: (index) =>
        this.page.locator(searchAndAddMedicine.EXPIRY).nth(index),
      mrpField: (index) =>
        this.page.locator(searchAndAddMedicine.MRP).nth(index),
      gstField: (index) =>
        this.page.locator(searchAndAddMedicine.GST).nth(index),
      sellingPriceField: (index) => this.page.locator(searchAndAddMedicine.SELLING_PRICE).nth(index),
      looseField: (index) => this.page.locator(searchAndAddMedicine.LOOSE).nth(index),
      column_checkbox: this.page.locator(searchAndAddMedicine.COLUMN_CHECKBOX),
      select_all: this.page
        .locator(searchAndAddMedicine.COLUMN_CHECKBOX)
        .first(),
      column_button: this.page.getByRole("button", {
        name: searchAndAddMedicine.COLUMN_BUTTON,
      }),
      search_substitute_medicine: this.page.getByRole("textbox", {
        name: searchAndAddMedicine.SEARCH_SUBSTITUTE_MEDICINE,
      }),
      newMedicineSearch: this.page.locator(
        searchAndAddMedicine.NEW_MEDICINE_SEARCH
      ),
      currentStock: this.page.locator(searchAndAddMedicine.CURRENT_STOCK),
      marginField: index =>
        this.page.locator(searchAndAddMedicine.MARGIN_FIELD(index)),
      first_highlighted_medicine: this.page
        .locator(searchAndAddMedicine.FIRST_HIGHLIGHTED_MEDICINE)
        .first(),
      batch_search_table: this.page.getByTestId(
        searchAndAddMedicine.BATCH_SEARCH_TABLE
      ),
      return_mode_toast: this.page.getByTestId(
        searchAndAddMedicine.RETURN_MODE_TOAST
      ),
      return_mode_toast_message: this.page.getByTestId(
        searchAndAddMedicine.RETURN_MODE_TOAST_MESSAGE
      ),
      selected_items_checkbox: this.page.locator(
        salesGridLocator.SELECTED_ITEMS_CHECKBOX
      ),
      selected_medicine_first_row: this.page.getByTestId(
        searchAndAddMedicine.SELECTED_MEDICINE_FIRST_ROW
      ),
      return_arrow_symbol: this.page.getByTestId(
        searchAndAddMedicine.RETURN_ARROW_SYMBOL
      ),
      sales_medicine_autocomplete: this.page.getByTestId(
        searchAndAddMedicine.SALES_MEDICINE_AUTOCOMPLETE
      ),
      checkbox: (index) => this.page.locator(searchAndAddMedicine.CHECKBOX).nth(index),
      srNo: this.page.locator(searchAndAddMedicine.SR_NO),
      orderList: this.page.locator(searchAndAddMedicine.ORDER_LIST),
      looseInput: this.page.locator(
        searchAndAddMedicine.LOOSE_INPUT
      ),
      quantityInput: this.page.locator(
        searchAndAddMedicine.QUANTITY_INPUT
      ),
      listbox: this.page.locator(searchAndAddMedicine.LISTBOX),
      productTotal: this.page.getByTestId(searchAndAddMedicine.PRODUCT_TOTAL),
      
    }
  }

  getBillSummaryLocators = () => {
    return {
      billSummaryContainer: this.page.getByTestId(
        billSummarySelectors.BILL_SUMMARY_CONTAINER
      ),
      expiryAlertImage: this.page.locator(
        billSummarySelectors.EXPIRY_ALERT_IMAGE
      ),
      billDetailButton: this.page.getByTestId(
        billSummarySelectors.BILL_DETAIL_BUTTON
      ),
      billSummaryFieldsAndValues: this.page.locator(
        billSummarySelectors.BILL_SUMMARY_FIELDS_AND_VALUES
      ),
      outstandingAmount: this.page.locator(
        billSummarySelectors.OUTSTANDING_AMOUNT
      ),
    };
  };

  getPaymentDetailsLocators = () => {
    return {
      viewPaymentModesButton: this.page.getByRole("button", {
        name: paymentDetails.VIEW_PAYMENT_MODES,
      }),
      paymentModeAmount: this.page
        .locator(paymentDetails.PAYMENT_MODE_AMOUNT)
        .nth(1),
      paymentModeInSalesOrder: this.page
        .locator(paymentDetails.SALES_ORDER_PAYMENT_MODE)
        .nth(1),
      refPaymentIdInsalesOrder: this.page
        .locator(paymentDetails.SALES_ORDER_REFERENCE_PAYMENT_ID)
        .nth(1),
      chequeNumber: this.page.getByRole('textbox', {
        name: paymentDetails.CHEQUE_NUMBER
      }),
      payeeName: this.page.getByRole('textbox', {
        name: paymentDetails.PAYEE_NAME
      }),
      bankName: this.page.getByRole('textbox', {
        name: paymentDetails.BANK_NAME
      }),
      chequeDate: this.page.getByRole('textbox', {
        name: paymentDetails.CHEQUE_DATE
      }),
      accountNumber: this.page.getByRole('textbox', {
        name: paymentDetails.ACCOUNT_NUMBER
      }),
      ifscCode: this.page.getByRole('textbox', {
        name: paymentDetails.IFSC_CODE
      }),
      multiPaymentMode: this.page.locator(paymentDetails.MULTI_PAYMENT_MODE),
      amountRecieved: this.page.getByRole("textbox", { name: paymentDetails.AMOUNT_RECIEVED }),
      multipaymentSaveButton: this.page.getByRole('button', { name: paymentDetails.PROCESS_PAYMENT_SAVE_BUTTON }),
      creditlimit: this.page.getByRole('textbox', { name: paymentDetails.CREDIT_LIMIT }),
      viewPaymentModes: this.page.locator(paymentDetails.VIEW_PAYMENT_MODES),
      salesOrderPaymentMode: this.page.locator(
        paymentDetails.SALES_ORDER_PAYMENT_MODE
      ),
      salesOrderReferencePaymentId: this.page.locator(
        paymentDetails.SALES_ORDER_REFERENCE_PAYMENT_ID
      ),
      patientContactNumber: this.page.locator(
        paymentDetails.PATIENT_CONTACT_NUMBER
      ),
      multiPaymentDeleteButton: (index) => this.page.locator(paymentDetails.MULTIPAYMENT_DELETE_BUTTON(index)),
      addPaymentRowButton: this.page.getByRole('button', { name: paymentDetails.ADD_PAYMENT_ROW_BUTTON })
    }
  }

  getToastMessageLocators = () => {
    return {
      errorToastMessage: this.page
        .locator(toastMessageSelector.TOAST_ERROR_MESSAGE)
        .locator('..'),
      warnToastMessage: this.page
        .locator(toastMessageSelector.TOAST_WARN_MESSAGE)
        .locator('..'),
      successToastMessage: this.page
        .locator(toastMessageSelector.TOAST_SUCCESS_MESSAGE)
        .locator('..')
    }
  }

  getFooterLocators = () => {
    return {
      returnButton: this.page.getByTestId(footerSelectors.RETURN_BUTTON),
      delete_button: this.page.locator(footerSelectors.DELETE_BUTTON),
      exit_button: this.page.locator(footerSelectors.EXIT_BUTTON),
      close_tab: this.page.locator(footerSelectors.CLOSE_TAB),
      paymentMode: this.page.locator(footerSelectors.PAYMENT_MODE),
      saveBill: this.page.getByTestId(footerSelectors.SAVEBILL),
      refPaymentId: this.page.locator(footerSelectors.REFERENCE_PAYMENT_ID),
      listbox: this.page.locator(footerSelectors.LISTBOX),
      extraDiscount: this.page.locator(footerSelectors.EXTRA_DISCOUNT),
      billLevelDiscountPercent: this.page.locator(footerSelectors.DISCOUNT_PERCENT),
      roundedTotal: this.page.locator(footerSelectors.ROUNDED_TOTAL),
      hashImage: this.page.locator(footerSelectors.BATCH_HASH_IMAGE),
      substituteButton: this.page.getByTestId(footerSelectors.SUBSTITUTE_BUTTON),
      productId: this.page.locator(footerSelectors.PRODUCT_ID),
      hsnCode: this.page.locator(footerSelectors.HSN_CODE),
      manufactureName: this.page.locator(footerSelectors.MFG_NAME),
      infoBarSelectedItemsQty: this.page.getByTestId(footerSelectors.INFOBAR_SELECTED_ITEM_QTY),
      infoBarMargin: this.page.getByTestId(footerSelectors.INFOBAR_MARGIN),
      infoBarTotal: this.page.getByTestId(footerSelectors.INFOBAR_TOTAL),



    }
  }

  getSalesMedicineGridLocator = () => {
    return {
      editableMedicineNameField: this.page.getByPlaceholder(
        'Search products you want to'
      )
    }
  }

  getSalesBatchSelectLocator = () => {
    return {
      batchSelectContainer: this.page.getByTestId(
        salesBatchSelect.BATCH_SELECT_CONTAINER
      ),
      batchSelectSearchTable: this.page.getByTestId(
        salesBatchSelect.BATCH_SELECT_SEARCH_TABLE
      ),
      batchSelectSearchTableGrid: this.page
        .getByTestId(salesBatchSelect.BATCH_SELECT_SEARCH_TABLE)
        .getByRole('grid'),
      substituteBatchSearch: this.page.getByPlaceholder(
        salesBatchSelect.SUBSTITUTE_BATCH_SEARCH)
    }
  }

  getAddBatchAutoCompleteLocator = () => {
    return {
      addBatchAutocomplete: this.page.getByTestId(
        addBatchAutoComplete.ADD_BATCH_AUTOCOMPLETE
      )
    }
  }

  getSalesActorLocator = () => {
    return {
      fulfillmentMethodInput: this.page.getByTestId(
        salesActorLocator.FULFILLMENT_METHOD_INPUT
      ),
      deliveryAgentInput: this.page.getByTestId(
        salesActorLocator.DELIVERY_AGENT_INPUT
      ),
      patient_input: this.page.getByTestId(salesActorLocator.PATIENT_INPUT),
      edit_patient_icon: this.page.getByTestId(
        salesActorLocator.EDIT_PATIENT_ICON
      ),
      discount_input: this.page.getByTestId(salesActorLocator.DISCOUNT_INPUT),
      save_bill_button: this.page.getByTestId(
        salesActorLocator.SAVE_BILL_BUTTON
      )
    }
  }

  getPatientEditLocator = () => {
    return {
      editPatientContainer: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_CONTAINER
      ),
      editPatientGeneralTab: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_GENERAL_TAB
      ),
      editPatientNameInput: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_NAME_INPUT
      ),
      editPatientNumberInput: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_NUMBER_INPUT
      ),
      editPatientDiscountInput: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_DISCOUNT_INPUT
      ),
      editPatientAddressInput: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_ADDRESS_INPUT
      ),
      editPatientIdentifierInput: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_IDENTIFIER_INPUT
      ),
      editPatientEmailInput: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_EMAIL_INPUT
      ),
      editPatientGstinInput: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_GSTIN_INPUT
      ),
      editPatientGenderInput: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_GENDER_INPUT
      ),
      editPatientDobInput: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_DOB_INPUT
      ),
      editPatientAgeInput: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_AGE_INPUT
      ),
      editPatientCreditLimitInput: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_CREDIT_LIMIT_INPUT
      ),
      editPatientSaveButton: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_SAVE_BUTTON
      ),
      editPatientTbDetailsCheckbox: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_TB_DETAILS_CHECKBOX
      ),
      editPatientTbDetailsTab: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_TB_DETAILS_TAB
      ),
      editPatientFatherHusbandInput: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_FATHER_HUSBAND_INPUT
      ),
      editPatientRegistrationNoInput: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_REGISTRATION_NO_INPUT
      ),
      editPatientDiagnosedOnInput: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_DIAGNOSED_ON_INPUT
      ),
      editPatientTreatmentFromInput: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_TREATMENT_FROM_INPUT
      ),
      editPatientPrescriptionDateInput: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_PRESCRIPTION_DATE_INPUT
      ),
      editPatientDispensingMediumInput: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_DISPENSING_MEDIUM_INPUT
      ),
      editPatientDispensingDaysInput: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_DISPENSING_DAYS_INPUT
      ),
      editPatientTreatingMedicalInput: this.page.getByTestId(
        editPatientLocator.EDIT_PATIENT_TREATING_MEDICAL_INPUT
      ),
       creditLimitInput: this.page.getByTestId(
        editPatientLocator.CREDIT_LIMIT_INPUT),
    }
  }

  getPatientAutocompleteLocator = (personName?: string) => {
    return {
      patient_autocomplete: this.page.getByTestId(
        patientAutocompleteLocator.PATIENT_AUTOCOMPLETE
      ),
      patient_search_table_add_option: this.page.getByRole("gridcell", {
        name: `+Add ${personName}`,
      }),
      no_patient_details_container: this.page.getByTestId(
        patientAutocompleteLocator.NO_PATIENT_DETAILS_CONTAINER
      ),
      new_patient_text: this.page.getByTestId(
        patientAutocompleteLocator.NEW_PATIENT_TEXT
      ),
      new_patient_image: this.page.getByTestId(
        patientAutocompleteLocator.NEW_PATIENT_IMAGE
      ),
      highlighted_patient: this.page.getByTestId(
        patientAutocompleteLocator.HIGHLIGHTED_PATIENT
      ),
      patient_partial_details_value_address: this.page.getByTestId(
        patientAutocompleteLocator.PATIENT_PARTIAL_DETAILS_VALUE_ADDRESS
      ),
      patient_partial_details_value_email: this.page.getByTestId(
        patientAutocompleteLocator.PATIENT_PARTIAL_DETAILS_VALUE_EMAIL
      ),  
      patient_partial_details_value_gender: this.page.getByTestId(
        patientAutocompleteLocator.PATIENT_PARTIAL_DETAILS_VALUE_GENDER
      ),
      patient_partial_details_value_dob: this.page.getByTestId(
        patientAutocompleteLocator.PATIENT_PARTIAL_DETAILS_VALUE_DOB
      ),
    };
  };

  getDoctorLocator = () => {
    return {
      doctor_search_field: this.page.getByTestId(
        doctorLocator.SEARCH_DOCTOR_FIELD
      ),
      doctor_search_autocomplete: this.page.getByTestId(
        doctorLocator.SEARCH_DOCTOR_AUTOCOMPLETE
      ),
      doctor_details: this.page.getByTestId(doctorLocator.DOCTOR_DETAILS),
      new_doctor_message: this.page.getByTestId(
        doctorLocator.NEW_DOCTOR_MESSAGE
      ),
      first_highlighted_doctor: this.page.getByTestId(
        doctorLocator.FIRST_HIGHLIGHTED_DOCTOR
      ),
      edit_doctor_button: this.page.getByTestId(
        doctorLocator.EDIT_DOCTOR_BUTTON
      ),
      save_doctor_button: this.page.getByTestId(
        doctorLocator.SAVE_DOCTOR_BUTTON
      ),
      doctor_name_input: this.page.getByTestId(doctorLocator.DOCTOR_NAME_INPUT),
      doctor_address_input: this.page.getByTestId(
        doctorLocator.DOCTOR_ADDRESS_INPUT
      ),
      doctor_pincode_input: this.page.getByTestId(
        doctorLocator.DOCTOR_PINCODE_INPUT
      ),
      doctor_mobile_input: this.page.getByTestId(
        doctorLocator.DOCTOR_MOBILE_INPUT
      ),
      doctor_hospital_input: this.page.getByTestId(
        doctorLocator.DOCTOR_HOSPITAL_INPUT
      ),
      doctor_qualification_input: this.page.getByTestId(
        doctorLocator.DOCTOR_QUALIFICATION_INPUT
      ),
      doctor_licence_no_input: this.page.getByTestId(
        doctorLocator.DOCTOR_LICENCE_NO_INPUT
      ),
      doctor_speciality_input: this.page.getByTestId(
        doctorLocator.DOCTOR_SPECIALITY_INPUT
      ),
      add_doctor_autocomplete: this.page.getByTestId(
        doctorLocator.ADD_DOCTOR_AUTOCOMPLETE
      ),
      add_doctor_button: this.page.getByTestId(doctorLocator.ADD_DOCTOR_BUTTON),
      doctor_update_success_toast: this.page.getByTestId(
        doctorLocator.DOCTOR_UPDATE_SUCCESS_TOAST
      ),
      edit_doctor_save_button: this.page.getByTestId(
        doctorLocator.EDIT_DOCTOR_SAVE_BUTTON
      ),
      edit_doctor_mobile_input: this.page.getByTestId(
        doctorLocator.EDIT_DOCTOR_MOBILE_INPUT
      )
    }

  }
  getSalesBillFooterLocators = () => {
    return {
      patientName: this.page.locator(salesBillFooterSelectors.PATIENT_NAME),
      doctorName: this.page.locator(salesBillFooterSelectors.DOCTOR_NAME),
      discountPercent: this.page.locator(
        salesBillFooterSelectors.DISCOUNT_PERCENT
      ),
      extraDiscount: this.page.locator(salesBillFooterSelectors.EXTRA_DISCOUNT),
      invoiceNumber: this.page.locator(salesBillFooterSelectors.INVOICE_NUMBER),
      date: this.page.locator(salesBillFooterSelectors.DATE),
      fulfillmentMethod: this.page.locator(
        salesBillFooterSelectors.FULLFILLMENT_METHOD
      ),
      remarks: this.page.locator(salesBillFooterSelectors.REMARKS),
      nextOrderDays: this.page.locator(
        salesBillFooterSelectors.NEXT_ORDER_DAYS
      ),
      paymentMode: this.page.locator(salesBillFooterSelectors.PAYMENT_MODE),
      paymentModeOptions: this.page.locator(
        salesBillFooterSelectors.PAYMENT_MODE_OPTIONS
      ),
      prescription: this.page.locator(salesBillFooterSelectors.PRESCRIPTION),
      scheduleOrder: this.page.locator(salesBillFooterSelectors.SCHEDULE_ORDER),
      additionalShortcutLabels: this.page.locator(
        salesBillFooterSelectors.ADDITIONAL_SHORTCUT_LABELS
      ),
      patientProfile: this.page.locator(
        salesBillFooterSelectors.PATIENT_PROFILE
      ),
      lastSavedBill: this.page.locator(
        salesBillFooterSelectors.LAST_SAVED_BILL
      ),
      datePicker: this.page.getByTestId(salesBillFooterSelectors.DATE_PICKER),
      disabledDate: this.page.locator(salesBillFooterSelectors.DISABLED_DATE),
      saveBillButton: this.page.getByTestId(
        salesBillFooterSelectors.SAVE_BILL_BUTTON
      ),
      patientEditIcon: this.page.locator(salesBillFooterSelectors.PATIENT_EDIT_ICON),
      serviceItemAddButton: this.page.getByTestId(
        salesBillFooterSelectors.SERVICE_ITEM_ADD_BUTTON
      ),

    };
  };

  getPatientLocators = () => {
    return {
      patientSearch: this.page.locator(patientselectors.PATIENTSEARCH),
      patientContextMenu: this.page.locator(
        patientselectors.PATIENT_CONTEXT_MENU
      ),
      progressBar: index =>
        this.page.locator(patientselectors.PROGRESS_BAR).nth(index),
      firstAddedPatient: this.page.locator(
        patientselectors.FIRST_ADDED_PATIENT
      ),
      addPatientLogo: this.page.locator(patientselectors.ADD_PATIENT_LOGO),
      patientSaveButton: this.page.locator(
        patientselectors.PATIENT_SAVE_BUTTON
      ),
      salesOrderPayeeName: this.page
        .locator(patientselectors.SALES_ORDER_PAYEE_NAME)
        .nth(1),
      salesOrderBankName: this.page
        .locator(patientselectors.SALES_ORDER_BANK_NAME)
        .nth(1),
      salesOrderNetTotal: (index) =>
        this.page.locator(patientselectors.SALES_ORDER_NET_TOTAL).nth(index),
      patientDetailsValue: this.page.locator(
        patientselectors.PATIENT_DETAIL_VALUES
      ),
    };
  };

  getPatientProfileLocators = () => {
    return {
      header: this.page.locator(patientProfileSelector.HEADER),
      headerSectionsLabels: this.page.locator(
        patientProfileSelector.HEADER_SECTIONS_LABELS
      ),
      shortcutLabels: this.page.locator(patientProfileSelector.SHORTCUT_LABELS),
      columnsList: this.page.locator(patientProfileSelector.COLUMNS_LIST),
      doctorList: this.page.locator(patientProfileSelector.DOCTOR_LIST),
      invoiceNumberList: this.page.locator(
        patientProfileSelector.INVOICE_NUMBER_LIST
      ),
      roundOffList: this.page.locator(patientProfileSelector.ROUND_OFF_LIST),
      extraDiscountList: this.page.locator(
        patientProfileSelector.EXTRA_DISCOUNT_LIST
      ),
      discountList: this.page.locator(patientProfileSelector.DISCOUNT_LIST),
      orderDateList: this.page.locator(patientProfileSelector.ORDER_DATE_LIST),
      paymentMode: this.page.locator(patientProfileSelector.PAYMENT_MODE),
      netAmount: this.page.locator(patientProfileSelector.NET_AMOUNT),
      remarksList: this.page.locator(patientProfileSelector.REMARKS_LIST),
      scheduleOrderId: this.page.locator(
        patientProfileSelector.SCHEDULE_ORDER_ID
      ),
      scheduleStartDate: this.page.locator(
        patientProfileSelector.SCHEDULE_START_DATE
      ),
      scheduleEndDate: this.page.locator(
        patientProfileSelector.SCHEDULE_END_DATE
      ),
      scheduleProduct: this.page.locator(
        patientProfileSelector.SCHEDULE_PRODUCTS
      ),
      productList: this.page.locator(patientProfileSelector.PRODUCT_LIST),
      soldQuantityList: this.page.locator(
        patientProfileSelector.SOLD_QUANTITY_LIST
      ),
      lastPurchaseDateList: this.page.locator(
        patientProfileSelector.LAST_PURCHASE_DATE_LIST
      ),
      frequencyList: this.page.locator(patientProfileSelector.FREQUENCY_LIST),
      last5Invoice: this.page.locator(patientProfileSelector.LAST_5_INVOICE),
      quantity: this.page.locator(patientProfileSelector.QUANTITY),
      loose: this.page.locator(patientProfileSelector.LOOSE),
      status: this.page.locator(patientProfileSelector.STATUS),
      promiseOrderDate: this.page.locator(
        patientProfileSelector.PROMISE_ORDER_DATE
      ),
      promiseOrderCheckbox: this.page.locator(
        patientProfileSelector.PROMISE_ORDER_CHECKBOX
      ),
      salesPatientAddButton: this.page.getByTestId(
        patientProfileSelector.SALES_PATIENT_ADD_BUTTON
      )
    }
  }

  getDoctorLocators = () => {
    return {
      doctorSpeciality: this.page.locator(doctorSelectors.DOCTOR_SPECIALITY),
      firstAddedDoctor: this.page.locator(doctorSelectors.FIRST_ADDED_DOCTOR),
      addDoctorLogo: this.page.locator(doctorSelectors.ADD_DOCTOR_LOGO),
    };
  };

  getAddServiceItemLocators = () => {
    return {
      addServiceItemLabels: this.page.locator(
        addServiceItemSelectors.ADD_SERVICE_ITEM_LABELS
      ),
      addServiceItemValues: this.page.locator(
        addServiceItemSelectors.ADD_SERVICE_ITEM_VALUES
      ),
      serviceItemDropdown: this.page.locator(
        addServiceItemSelectors.SERVICE_ITEM_DROPDOWN
      ),
      addRowButton: this.page.locator(addServiceItemSelectors.ADD_ROW_BUTTON),
      saveButton: this.page.locator(addServiceItemSelectors.SAVE_BUTTON),
      mrp: this.page.locator(addServiceItemSelectors.MRP),
      gst: this.page.locator(addServiceItemSelectors.GST),
      serviceItemOptions: this.page.locator(
        addServiceItemSelectors.SERVICE_ITEM_OPTIONS
      ),
    };
  };

  getPrescriptionLocators = () => {
    return {
      staticPrescription: this.page.locator(
        prescriptionSelectors.STATIC_PRESCRIPTION
      ),
      noPrescriptionTitle: this.page.locator(
        prescriptionSelectors.NO_PRESCRIPTION_TITLE
      ),
      noPrescriptionSubTitle: this.page.locator(
        prescriptionSelectors.NO_PRESCRIPTION_SUB_TITLE
      ),
      uploadPrescriptionButton: this.page.locator(
        prescriptionSelectors.UPLOAD_PRESCRIPTION_BUTTON
      ),
      captureSnapshotButton: this.page.locator(
        prescriptionSelectors.CAPTURE_SNAPSHOT_BUTTON
      ),
      fileInput: this.page.locator(prescriptionSelectors.FILE_INPUT),
      addSelectedButton: this.page.locator(
        prescriptionSelectors.ADD_SELECTED_BUTTON
      ),
      prescriptionCount: this.page.locator(
        prescriptionSelectors.PRESCRIPTION_COUNT
      ),
      prescriptionPreview: this.page.locator(
        prescriptionSelectors.PRESCRIPTION_PREVIEW
      ),
      selectedCheckbox: this.page.locator(
        prescriptionSelectors.SELECTED_CHECKBOX
      ),
    };
  };

  getProductInfoLocators = () => {
    return {
      productInfoHeader: this.page.locator(productInfoSelectors.PRODUCT_INFO_HEADER),
      mergeProductHeader: this.page.locator(productInfoSelectors.MERGE_PRODUCT_HEADER),
      medicineDiscount: this.page.locator(productInfoSelectors.MEDICINE_DISCOUNT),
      medicineMaxDiscount: this.page.locator(productInfoSelectors.MEDICINE_MAX_DISCOUNT),
      medicineHSNCode: this.page.locator(productInfoSelectors.MEDICINE_HSN_CODE),
      medicineMarkupPrice: this.page.locator(productInfoSelectors.MEDICINE_MARKUP_PRICE),
      medicineSellingPrice: this.page.locator(productInfoSelectors.MEDICINE_SELLING_PRICE),
      productItemType: this.page.locator(productInfoSelectors.PRODUCT_ITEM_TYPE),
      productPackingQuantity: this.page.locator(productInfoSelectors.PRODUCT_PACKING_QUANTITY),
      productShortCode: this.page.locator(productInfoSelectors.PRODUCT_SHORT_CODE),
      productGST: this.page.locator(productInfoSelectors.PRODUCT_GST),
      productCess: this.page.locator(productInfoSelectors.PRODUCT_CESS),
      productDeduction: this.page.locator(productInfoSelectors.PRODUCT_DEDUCTION),
      productRack: this.page.locator(productInfoSelectors.PRODUCT_RACK),
      productMinStock: this.page.locator(productInfoSelectors.PRODUCT_MIN_STOCK),
      productMaxStock: this.page.locator(productInfoSelectors.PRODUCT_MAX_STOCK),
      productSalesIncentive: this.page.locator(productInfoSelectors.PRODUCT_SALES_INCENTIVE),
      productIsLooseCheckbox: this.page.locator(productInfoSelectors.PRODUCT_IS_LOOSE_CHECKBOX),
      mergeSourceMedicine: this.page.locator(productInfoSelectors.MERGE_SOURCE_MEDICINE),
      mergeTargetMedicine: this.page.locator(productInfoSelectors.MERGE_TARGET_MEDICINE),
      mergeProductButton: this.page.locator(productInfoSelectors.MERGE_PRODUCT_BUTTON),
      columnList: this.page.locator(productInfoSelectors.COLUMN_LIST),
      distributorColumn: this.page.locator(productInfoSelectors.DISTRIBUTOR_COLUMN),
      landingPriceColumn: this.page.locator(productInfoSelectors.LANDING_PRICE_COLUMN),
      mrpColumn: this.page.locator(productInfoSelectors.MRP_COLUMN),
      invoiceColumn: this.page.locator(productInfoSelectors.INVOICE_COLUMN),
      distributorRows: this.page.locator(productInfoSelectors.DISTRIBUTOR_ROWS),
      landingPriceRows: this.page.locator(productInfoSelectors.LANDING_PRICE_ROWS),
      mrpRows: this.page.locator(productInfoSelectors.MRP_ROWS),
      invoiceRows: this.page.locator(productInfoSelectors.INVOICE_ROWS),
      productRows: this.page.locator(productInfoSelectors.PRODUCT_ROWS),
      manufacturerRows: this.page.locator(productInfoSelectors.MANUFACTURER_ROWS),
      packRows: this.page.locator(productInfoSelectors.PACK_ROWS),
      categoryRows: this.page.locator(productInfoSelectors.CATEGORY_ROWS),
      rackRows: this.page.locator(productInfoSelectors.RACK_ROWS),
      expiryRows: this.page.locator(productInfoSelectors.EXPIRY_ROWS),
      stockRows: this.page.locator(productInfoSelectors.STOCK_ROWS),

    };
  };

  getSalesPromiseOrderLocators = () => {
    return {
      promiseOrderWrapper: this.page.getByTestId(
        salesPromiseOrderLocator.PROMISE_ORDER_WRAPPER
      ),
      promiseOrderHeaderContainer: this.page.getByTestId(
        salesPromiseOrderLocator.PROMISE_ORDER_HEADER_CONTAINER
      ),
      promiseOrderHeader: this.page.getByTestId(
        salesPromiseOrderLocator.PROMISE_ORDER_HEADER
      ),
      autocompleteCloseIcon: this.page.getByTestId(
        salesPromiseOrderLocator.AUTOCOMPLETE_CLOSE_ICON
      ),
      promiseOrderProductInput: this.page.getByTestId(
        salesPromiseOrderLocator.PROMISE_ORDER_PRODUCT_INPUT
      ),
      promiseOrderPatientName: this.page.getByTestId(
        salesPromiseOrderLocator.PROMISE_ORDER_PATIENT_NAME
      ),
      promiseOrderDeleteButton: this.page.getByTestId(
        salesPromiseOrderLocator.PROMISE_ORDER_DELETE_BUTTON
      ),
      promiseOrderAddButton: this.page.getByTestId(
        salesPromiseOrderLocator.PROMISE_ORDER_ADD_BUTTON
      ),
      promiseOrderRemark: this.page.getByTestId(
        salesPromiseOrderLocator.PROMISE_ORDER_REMARK
      ),
      promiseOrderSaveButton: this.page.getByTestId(
        salesPromiseOrderLocator.PROMISE_ORDER_SAVE_BUTTON
      ),
      promiseOrderContainer: this.page.getByTestId(
        salesPromiseOrderLocator.PROMISE_ORDER_CONTAINER
      ),
      promiseOrderSaveProductError: this.page.getByTestId(
        salesPromiseOrderLocator.PROMISE_ORDER_SAVE_PRODUCT_ERROR
      ),
      promiseOrderProductGridFirstRow: this.page.getByTestId(
        salesPromiseOrderLocator.PROMISE_ORDER_PRODUCT_GRID_FIRST_ROW
      ),
      promiseOrderMedicineGridFirstRow: this.page.getByTestId(
        salesPromiseOrderLocator.PROMISE_ORDER_MEDICINE_GRID_FIRST_ROW
      ),
    };
  };

  getErrorList() {
    return {
      fatherHusbandNameErrorMessage:
        errorMessageList().getFatherHusbandNameErrorMessage,
      registrationNoErrorMessage:
        errorMessageList().getRegistrationNoErrorMessage,
      diagnosedOnErrorMessage: errorMessageList().getDiagnosedOnErrorMessage,
      treatmentFromErrorMessage:
        errorMessageList().getTreatmentFromErrorMessage,
      prescriptionDateErrorMessage:
        errorMessageList().getPrescriptionDateErrorMessage,
      dispensingMediumErrorMessage:
        errorMessageList().getDispensingMediumErrorMessage,
      dispensingDaysErrorMessage:
        errorMessageList().getDispensingDaysErrorMessage,
      treatingMedicalErrorMessage:
        errorMessageList().getTreatingMedicalErrorMessage,
      invalidGstinErrorMessage:
        errorMessageList().getInvalidGstinErrorMessage,
    }
  }

  getPatientConstants = () => {
    return {
      new_patient_text: patientConstants.NEW_PATIENT_TEXT
    }
  }

  getConfigLocator = () => {
    return {
      configSalesMaxSalesQuantity: this.page.getByTestId(
        configLocator.CONFIG_SALES_MAX_SALES_QUANTITY
      ),
      configSalesEnableMultiPaymentCheckbox: this.page.getByTestId(
        configLocator.CONFIG_SALES_ENABLE_MULTI_PAYMENT_CHECKBOX
      ),
      configSalesAllowReturnCheckbox: this.page.getByTestId(
        configLocator.CONFIG_SALES_ALLOW_RETURN_CHECKBOX
      ),
      configSalesAllowPromiseOrderCheckbox: this.page.getByTestId(
        configLocator.CONFIG_SALES_ALLOW_PROMISE_ORDER_CHECKBOX
      ),
      promiseOrderShortcut: this.page.getByTestId(
        configLocator.PROMISE_ORDER_SHORTCUT
      ),
      salesBillPaymentMode: this.page.getByTestId(
        configLocator.SALES_BILL_PAYMENT_MODE
      ),
      configSalesDiscountSettings: this.page.getByTestId(
        configLocator.CONFIG_SALES_DISCOUNT_SETTINGS
      ),
      configSalesEditAdditionalDiscount: this.page.getByTestId(
        configLocator.CONFIG_SALES_EDIT_ADDITIONAL_DISCOUNT
      ),
      salesAdditionalDiscountInput: this.page.getByTestId(
        configLocator.SALES_ADDITIONAL_DISCOUNT_INPUT
      ),
      salesBillAdditionalDiscount: this.page.getByTestId(
        configLocator.SALES_BILL_ADDITIONAL_DISCOUNT
      ),
      configSalesDiscountSettingsModal: this.page.getByTestId(
        configLocator.CONFIG_SALES_DISCOUNT_SETTINGS_MODAL
      ),
      configSalesEnableOnlineOrdersCheckbox: this.page.getByTestId(
        configLocator.CONFIG_SALES_ENABLE_ONLINE_ORDERS_CHECKBOX
      ),
      configSalesEnableHomeDeliveryCheckbox: this.page.getByTestId(
        configLocator.CONFIG_SALES_ENABLE_HOME_DELIVERY_CHECKBOX
      ),
      configSalesMedicineGridBarcodeAutocomplete: this.page.getByTestId(
        configLocator.SALES_MEDICINE_GRID_BARCODE_AUTOCOMPLETE
      ),
      configSalesMedicineGridRow3: this.page.getByTestId(
        configLocator.SALES_MEDICINE_GRID_ROW_3
      ),
      configSalesPasswordOnSalesBill: this.page.getByTestId(
        configLocator.PASSWORD_ON_SALES_BILL
      ),
      forcePatientName: this.page.getByTestId(
        configLocator.FORCE_PATIENT_NAME
      ),
      configSalesEnableServiceItems: this.page.getByTestId(
        configLocator.CONFIG_SALES_ENABLE_SERVICE_ITEMS
      ),
      strictValidationPhoneNumber: this.page.getByTestId(
        configLocator.STRICT_VALIDATION_PHONE_NUMBER
      ),
      salesInLooseQuantity: this.page.getByTestId(
        configLocator.SALES_IN_LOOSE_QUANTITY
      ),
      forcePatientNameOnReturn: this.page.getByTestId(
        configLocator.SALES_FORCE_PATIENT_ON_RETURN
      ),
      salesForcePrintBill: this.page.getByTestId(
        configLocator.SALES_FORCE_PRINT_BILL
      ),
      salesAllowCreditSales: this.page.getByTestId(
        configLocator.SALES_CREDIT_ALLOW_CHECKBOX
      ),     
    }
  }

  async verifyAddNewBatchOption(medicineName: string) {
    await this.getSearchAndAddMedicineLocator().sales_medicine_autocomplete.waitFor()
    await expect(
      this.getSearchAndAddMedicineLocator().medicine_details
    ).toHaveText(medicineName)
    await this.getSearchAndAddMedicineLocator().medicine_details.click()
    await expect(
      this.getSearchAndAddMedicineLocator().first_highlighted_medicine
    ).toHaveCSS('background-color', 'rgb(253, 206, 87)')
    await this.page.keyboard.press('ControlOrMeta+b')
    await expect(
      this.getSearchAndAddMedicineLocator().add_new_batch
    ).toBeVisible()
  }

  async getPurchasedBatchNo(batchNo: any) {
    await this.getSearchAndAddMedicineLocator().batchField(1).click()
    await this.getSalesBatchSelectLocator().batchSelectContainer.waitFor({
      state: 'visible'
    })
    await this.page.waitForResponse(response => {
      return (
        response.url().includes(APiEndpoints.BATCH_ID_DETAILS) &&
        response.status() === 200
      );
    });
    await expect(
      this.getSearchAndAddMedicineLocator().batchField(1)
    ).toBeVisible();
    await this.getSearchAndAddMedicineLocator()
      .batchSearchField.getByRole("gridcell", { name: `${batchNo}` })
      .click();
    await this.getSearchAndAddMedicineLocator().batchSearchField.press("Enter");
  }

  async getSalesDefaultColumn() {
    await this.getSearchAndAddMedicineLocator().searchField.click();
    const initialColumns =
      await this.getSearchAndAddMedicineLocator().column_header.allInnerTexts();
    await scrollHorizontally(this.page, 2000);
    await this.page.waitForLoadState("domcontentloaded");
    const columnsAfterScroll =
      await this.getSearchAndAddMedicineLocator().column_header.allInnerTexts();
    const allColumns = [...initialColumns, ...columnsAfterScroll];
    const clean = (arr) =>
      arr
        .filter(Boolean)
        .map((col) => col.trim())
        .filter(Boolean);
    expect(new Set(clean(allColumns))).toEqual(
      new Set(clean(salesColumns.defaultColumns))
    );
  }

  async verifySelectAllFunctionality() {
    await this.getSearchAndAddMedicineLocator().column_button.click();
    await this.getSearchAndAddMedicineLocator().select_all.waitFor({
      state: "attached",
    });
    await this.getSearchAndAddMedicineLocator().select_all.check();
    for (let i = 0; i < salesColumns.columnOptions.length; i++) {
      const checkboxLocator =
        this.getSearchAndAddMedicineLocator().column_checkbox.nth(i + 1);
      if (
        salesColumns.uncheckedColumns.includes(salesColumns.columnOptions[i])
      ) {
        await expect(checkboxLocator).toBeChecked();
      }
    }
    await this.page.keyboard.press("Escape");
    await this.getSearchAndAddMedicineLocator().source_product_search.hover();
    const initialColumns =
      await this.getSearchAndAddMedicineLocator().column_header.allInnerTexts();
    await scrollHorizontally(this.page, 2000);
    await this.page.waitForLoadState("domcontentloaded");
    const columnsAfterScroll =
      await this.getSearchAndAddMedicineLocator().column_header.allInnerTexts(); // Combine the initial and after-scroll columns (deduplicate if needed)
    const allColumns = [...initialColumns, ...columnsAfterScroll];
    const clean = (arr) =>
      arr
        .filter(Boolean)
        .map((col) => col.trim())
        .filter(Boolean);
    expect(new Set(clean(allColumns))).toEqual(
      new Set(clean(salesColumns.columnOptions))
    );
  }

  async verifyByDefaultColumns() {
    await this.getSearchAndAddMedicineLocator().column_button.click();
    await this.getSearchAndAddMedicineLocator().select_all.waitFor({
      state: "attached",
    });
    await this.getSearchAndAddMedicineLocator().select_all.check();
    await this.getSearchAndAddMedicineLocator().select_all.uncheck();
    await this.page.keyboard.press("Escape");
    await this.getSearchAndAddMedicineLocator()
      .column_header.last()
      .waitFor({ state: "attached" });
    const initialColumns =
      await this.getSearchAndAddMedicineLocator().column_header.allInnerTexts();
    await scrollHorizontally(this.page, 2000);
    await this.page.waitForLoadState("domcontentloaded");
    const columnsAfterScroll =
      await this.getSearchAndAddMedicineLocator().column_header.allInnerTexts(); // Combine the initial and after-scroll columns (deduplicate if needed)
    const allColumns = [...initialColumns, ...columnsAfterScroll];
    const clean = (arr) =>
      arr
        .filter(Boolean)
        .map((col) => col.trim())
        .filter(Boolean);
    expect(new Set(clean(allColumns))).toEqual(
      new Set(clean(salesColumns.byDefaultColumns))
    );
  }
  async verifyAddButton() {
    await this.getSearchAndAddMedicineLocator().add_button.click()
    await expect(
      this.getSearchAndAddMedicineLocator().source_product_search
    ).toBeFocused()
  }

  async openBatchSearchField([
    batch_name,
    expiry_date,
    margin_percentage,
    stock,
    loose,
    rack,
    mrp,
    landing_price,
  ]) {
    await this.getSearchAndAddMedicineLocator().medicine_details.click();
    await this.page.keyboard.press("ArrowRight");
    const fieldsToCheck = [
      batch_name,
      expiry_date,
      margin_percentage,
      stock,
      loose,
      rack,
      mrp,
      landing_price
    ]
    for (const field of fieldsToCheck) {
      await expect(
        this.getSearchAndAddMedicineLocator().batch_search_table.getByText(
          field
        )
      ).toBeVisible()
    }
    await this.page.keyboard.press('Escape')
    await this.page.keyboard.press('Escape')
  }

  async verifyReturnModeOn() {
    await this.getSearchAndAddMedicineLocator().source_product_search.click()
    await expect(
      this.getSearchAndAddMedicineLocator().source_product_search
    ).toBeFocused()
    await this.page.keyboard.press('ControlOrMeta+r')
    await expect(
      this.getSearchAndAddMedicineLocator().return_mode_toast
    ).toBeVisible()
    await expect(
      this.getSearchAndAddMedicineLocator().return_mode_toast_message
    ).toHaveText(warnMessageList().getReturnModeErrorMessage);
  }

  async verifyAddBatchAutoCompleteMedicineAutoPopulated(medicineName?: string) {
    const batchInput = this.page.getByTestId(addBatchAutoComplete.BATCH_NUMBER)
    await this.page.waitForLoadState('networkidle')
    await this.page.keyboard.press('Control+b')
    await expect(
      this.getAddBatchAutoCompleteLocator().addBatchAutocomplete
    ).toBeVisible()
    if (medicineName) {
      await expect(batchInput).toHaveValue(medicineName)
    } else {
      await expect(batchInput).toHaveValue('')
    }
  }

  async verifyToastMessage(message: string) {
    await expect(this.getCommonLocator().toastOverlay).toContainText(message)
  }

  private async verifyFieldValidation(
    fieldId: string,
    expectedMessage: string | null,
    needsDivLocator = false
  ) {
    const field = this.page.getByTestId(fieldId)
    const targetElement = needsDivLocator ? field.locator('div') : field
    await targetElement.click()
    await targetElement.press('Tab')
    if (expectedMessage) {
      await this.verifyToastMessage(expectedMessage)
    }
  }

  async verifyAddBatchAutoCompleteErrorToastMessage() {
    await this.page.waitForLoadState('networkidle')
    await this.page.keyboard.press('Control+b')
    const fieldValidations = [
      {
        id: 'medicine-add-batch-product-name',
        message: 'Please enter product name',
        needsDiv: false
      },
      {
        id: 'medicine-add-batch-number',
        message: 'Please enter batch number',
        needsDiv: true
      },
      {
        id: 'medicine-add-batch-quantity',
        message: 'Please enter batch quantity',
        needsDiv: true
      },
      {
        id: 'medicine-add-batch-loose',
        message: null,
        needsDiv: true
      },
      {
        id: 'medicine-add-batch-mrp',
        message: 'Please enter mrp',
        needsDiv: true
      },
      {
        id: 'medicine-add-batch-cost-price',
        message: 'Please enter cost price',
        needsDiv: true
      },
      {
        id: 'medicine-add-batch-expiry',
        message: 'Please enter batch expiry',
        needsDiv: true
      },
      {
        id: 'medicine-add-batch-gst',
        message: 'Please enter gst',
        needsDiv: false
      }
    ]

    for (const validation of fieldValidations) {
      await this.verifyFieldValidation(
        validation.id,
        validation.message,
        validation.needsDiv
      )
    }
    await this.page.keyboard.press('Escape')
  }

  async verifyBatchSelectModalAppearsOnEnter(medicineName: string) {
    await this.page.getByText(medicineName).click()
    await this.getSalesMedicineGridLocator().editableMedicineNameField.press(
      'Enter'
    )
    await this.page.waitForLoadState('networkidle')
    await expect(
      this.getSalesBatchSelectLocator().batchSelectContainer
    ).toBeVisible()
  }

  async verifyBatchSelectModalCloseOnCrossIconClick(medicineName: string) {
    await this.verifyBatchSelectModalAppearsOnEnter(medicineName)
    await this.getCommonLocator().autocompleteCloseIcon.click()
    await expect(
      this.getSalesBatchSelectLocator().batchSelectContainer
    ).toBeHidden()
  }

  async verifyBatchDetailsByBatchNumber(batchNumber: string) {
    await this.page.waitForLoadState('networkidle')
    await this.getCommonLocator().batchSearchField.click()
    await this.getCommonLocator().batchSearchField.fill(batchNumber)
    await expect(
      this.getSalesBatchSelectLocator().batchSelectSearchTableGrid
    ).toContainText(batchNumber)
    await this.getCommonLocator().autocompleteCloseIcon.click()
  }

  async verify_selected_items_checkbox() {
    await this.getSearchAndAddMedicineLocator().selected_items_checkbox.check()
    await this.page.locator(salesGridLocator.SELECTED_ITEMS_CHECKBOX).check()
    await expect(
      this.page.getByTestId(salesGridLocator.SELECTED_ITEMS_QUANTITY)
    ).toBeVisible()
    await expect(
      this.page.getByTestId(salesGridLocator.SELECTED_ITEMS_TOTAL)
    ).toBeVisible()
  }

  async verifyColurAndReturnArrowSymbol() {
    await expect(
      this.getSearchAndAddMedicineLocator().selected_medicine_first_row
    ).toHaveCSS('background-color', 'rgb(67, 77, 249)')
    await this.page.keyboard.press('ArrowUp')
    await this.page.waitForLoadState('domcontentloaded')
    const row =
      this.getSearchAndAddMedicineLocator().selected_medicine_first_row
    const bgColor = await row.evaluate(
      el => getComputedStyle(el).backgroundColor
    )

    expect([
      'rgb(67, 77, 249)',
      'rgb(227, 129, 58)',
      'rgb(228, 131, 59)',
      'rgb(227, 130, 58)'
    ]).toContain(bgColor)
    await expect(
      this.getSearchAndAddMedicineLocator().return_arrow_symbol
    ).toBeVisible()
  }

  async addMedicineReturnMode() {
    const autoComplete =
      this.getSearchAndAddMedicineLocator().sales_medicine_autocomplete
    await autoComplete.waitFor({ state: 'visible' })
    await this.getSearchAndAddMedicineLocator().medicine_details.click()
    await this.page.keyboard.press('Enter')
    await this.getSearchAndAddMedicineLocator().selected_medicine_first_row.click()
    await expect(
      this.getSearchAndAddMedicineLocator().selected_medicine_first_row
    ).toHaveCSS('background-color', 'rgb(253, 206, 87)')
    await this.page.keyboard.press('Control+r')
    await expect(
      this.page.getByTestId('sales-medicine-grid-row-3')
    ).toBeVisible()
  }
  async testDeleteToast(expectedMessage: string) {
    await this.page.waitForLoadState('domcontentloaded')
    await this.page.getByTestId(searchAndAddMedicine.DELETE_BUTTON).click()
    await expect(this.page.locator('#toast-overlay')).toContainText(
      expectedMessage
    )
  }

  async testDeleteLabel() {
    await this.getSearchAndAddMedicineLocator().medicine_details.click()
    await this.page.keyboard.press('Enter')
    await expect(this.page.getByLabel('', { exact: true })).toBeVisible()
    await this.page.getByLabel('', { exact: true }).check()
    await expect(
      this.page.getByRole('button', { name: 'Del Delete Selected' })
    ).toBeVisible()
  }

  async testSpecificProductDelete() {
    await this.getSearchAndAddMedicineLocator().medicine_details.click()
    await this.page.keyboard.press('Enter')
    await expect(this.page.getByLabel('', { exact: true })).toBeVisible()
    await this.page.getByLabel('', { exact: true }).check()
    await this.page.getByTestId(searchAndAddMedicine.DELETE_BUTTON).click()
    await expect(
      this.getSearchAndAddMedicineLocator().source_product_search
    ).toBeFocused()
  }

  async testDeleteProductButton() {
    await this.getSearchAndAddMedicineLocator().medicine_details.click()
    await this.page.keyboard.press('Enter')
    await expect(
      this.getSearchAndAddMedicineLocator().first_highlighted_medicine
    ).toHaveCSS('background-color', 'rgb(253, 206, 87)')
    await this.page.getByTestId(searchAndAddMedicine.DELETE_BUTTON).click()
    await expect(
      this.getSearchAndAddMedicineLocator().source_product_search
    ).toBeFocused()
  }

  async testDeleteProductKeyboard() {
    await this.getSearchAndAddMedicineLocator().medicine_details.click()
    await this.page.keyboard.press('Enter')
    await expect(
      this.getSearchAndAddMedicineLocator().first_highlighted_medicine
    ).toHaveCSS('background-color', 'rgb(253, 206, 87)')
    await this.page
      .getByRole('gridcell', { name: 'searchSearch products you' })
      .locator('div')
      .first()
      .click()
    await this.page.keyboard.press('ArrowDown')
    await this.page.keyboard.press('Delete')
    await expect(
      this.getSearchAndAddMedicineLocator().source_product_search
    ).toBeFocused()
  }

  async verifyDeliveryAgentField() {
    await this.getSalesActorLocator().fulfillmentMethodInput.click()
    await this.getCommonLocator().homeDeliveryOption.click()
    await expect(this.getSalesActorLocator().deliveryAgentInput).toBeVisible()
  }

  async verifyToastMessageWithPatientWhoseContactNumberIsNotPresentAndHomeDelivery() {
    await this.page.waitForLoadState('networkidle')
    await this.verifyDeliveryAgentField()
    await this.verifyPatientNameAutoPopulated()
    await this.getPatientEditLocator().editPatientSaveButton.click()
    await this.page.waitForLoadState('networkidle')
    await this.getSalesActorLocator().save_bill_button.click()
    await expect(
      this.page.getByText('Please enter patient phone number.')
    ).toBeVisible()
  }

  async verifyAddPatientOptionAvailableOnPatientSearchTable() {
    const personName = fakerUtils().personName
    await this.verifyPatientAutocompleteOpens(personName)
    await expect(
      this.getPatientAutocompleteLocator(personName)
        .patient_search_table_add_option
    ).toBeVisible()
  }

  async verifyPatientNameAutoPopulated() {
    const personName = fakerUtils().personName;
    await this.getSalesActorLocator().patient_input.click();
    await this.getSalesActorLocator().patient_input.fill(personName);
    await this.getPatientAutocompleteLocator(
      personName
    ).patient_search_table_add_option.press("Enter");
    await this.getPatientEditLocator().editPatientGeneralTab.waitFor({
      state: "visible",
    });
    await expect(
      this.getPatientEditLocator().editPatientNameInput
    ).toBeVisible();
    await expect(
      this.getPatientEditLocator().editPatientNameInput
    ).toHaveValue(personName);
  }

  async verifyToastMessageWithoutPatientAndHomeDelivery() {
    await this.page.waitForLoadState("networkidle");
    await this.verifyDeliveryAgentField();
    await this.getSalesActorLocator().save_bill_button.click();
    await this.verifyToastMessage(
      warnMessageList().getPatientRequiredErrorMessage
    );
  }

  async verifyToastMessageWithPatientWhoseAddressIsNotPresentAndHomeDelivery() {
    const contact = fakerUtils().personContact;
    await this.page.waitForLoadState("networkidle");
    await this.verifyDeliveryAgentField();
    await this.savePatient(undefined, contact, undefined);
    await this.page.waitForLoadState("networkidle");
    await this.getSalesActorLocator().save_bill_button.click();
    await this.verifyToastMessage(
      warnMessageList().getPatientAddressRequiredErrorMessage
    );
  }

  async verifyPatientAutocompleteOpens(personName?: string) {
    if (!personName) {
      personName = fakerUtils().threeLetterName;
    }
    await this.getSalesActorLocator().patient_input.click();
    await this.getSalesActorLocator().patient_input.fill(personName);
    await expect(
      this.getPatientAutocompleteLocator().patient_autocomplete
    ).toBeVisible();
  }

  async testBillSummaryVisible() {
    await this.page
      .getByTestId('sales-medicine-grid-show-details-button')
      .click()
    await this.page
      .getByTestId('sales-medicine-grid-show-details-button')
      .click()
    await this.page.waitForTimeout(1000)
    await expect(
      this.page.getByTestId('sales-medicine-grid-sales-bill')
    ).toBeVisible()
  }

  async verifyBatchDetailsOnMedicineGrid() {
    await this.verifyGridField(salesGridLocator.BATCH_NUMBER, /^[A-Z0-9]+$/);
    await this.verifyGridField(
      salesGridLocator.BATCH_EXPIRY,
      /^(0[1-9]|1[0-2])\/\d{2}$/
    );
  }

  async verifyStockCountDecrement() {
    const stockElement = await this.page
      .getByTestId(salesGridLocator.MEDICINE_STOCK)
      .first()
    const stockId = await stockElement.getAttribute('data-testid')
    const stockNumber = stockId?.match(/\d+/)?.[0] || '0'

    const initialStockText = await stockElement.textContent()
    const initialStock = parseInt(initialStockText || '0', 10)

    await this.page.getByTestId(getMedicineStockSelector(stockNumber)).click()
    await this.page.keyboard.press('Enter')

    const quantityElement = await this.page
      .getByTestId(salesGridLocator.MEDICINE_QUANTITY)
      .first()
    const quantityId = await quantityElement.getAttribute('data-testid')
    const quantityNumber = quantityId?.match(/\d+/)?.[0] || '0'

    const quantityText = await quantityElement.textContent()
    const quantity = parseInt(quantityText || '0', 10)

    expect(initialStock - quantity).toBe(1)
  }

  async verifyMedicineChange(
    request: any,
    token: string,
    getMedicineResponse: any
  ) {
    const commonFieldPage = new CommonFieldPage(this.page)
    await commonFieldPage.searchMedicine(
      searchConstants().SALES_BILL_SEARCH_FIELD,
      getMedicineResponse.medicineNameNospace
    )
    await this.page.waitForLoadState('networkidle')
    const autoComplete =
      this.getSearchAndAddMedicineLocator().sales_medicine_autocomplete
    await this.getSearchAndAddMedicineLocator().medicine_details.click()
    await autoComplete.waitFor({ state: 'visible' })
    await this.page.keyboard.press('Enter')
    const previousMedicineId = getMedicineResponse.medicineId
    await this.page
      .getByTestId(salesGridLocator.MEDICINE_ROW)
      .getByTestId(salesGridLocator.MEDICINE_SEARCH_INPUT)
      .click()
    await this.page.keyboard.press('Escape')
    const newMedicine = await getRandomAvailableMedicine(request, token)
    const searchInput = this.page
      .getByTestId(salesGridLocator.MEDICINE_ROW)
      .getByTestId(salesGridLocator.MEDICINE_SEARCH_INPUT)
      .locator('input')
    await searchInput.click()
    await searchInput.fill(newMedicine.medicineNameNospace)
    await this.page.waitForLoadState('networkidle')
    await this.getSearchAndAddMedicineLocator().medicine_details.click()
    await this.page.keyboard.press('Enter')

    const newMedicineId = newMedicine.medicineId
    if (previousMedicineId === newMedicineId) {
      console.warn(errorMessageList().medicineIDNotMatch)
      return
    }
    expect(previousMedicineId).not.toEqual(newMedicineId)
  }

  async generateIndianPhoneNumber() {
    const firstDigit = faker.helpers.arrayElement(['6', '7', '8', '9'])
    const remainingDigits = faker.number
      .int({ min: 100000000, max: 999999999 })
      .toString()
    return firstDigit + remainingDigits
  }
  async verifyPromiseOrderModelOpen() {
    const patient = await this.addAndGetPatientWithContactNumber(
      faker.person.firstName(),
      await this.generateIndianPhoneNumber()
    );
    await this.page.waitForLoadState("networkidle");
    await this.page.getByTestId(doctorLocator.SEARCH_DOCTOR_FIELD).click();
    await this.page
      .getByTestId(doctorLocator.SEARCH_DOCTOR_FIELD)
      .press("Alt+M");
    await this.page.waitForLoadState("networkidle");
    await expect(
      this.page.getByTestId(
        salesPromiseOrderLocator.PROMISE_ORDER_HEADER_CONTAINER
      )
    ).toBeVisible()
    await expect(
      this.page.getByTestId(salesPromiseOrderLocator.PROMISE_ORDER_HEADER)
    ).toHaveText('Promise Order')
    return patient
  }
  async openDoctorList(doctorName: string, randomName?: boolean) {
    await this.getDoctorLocator().doctor_search_field.click()
    await this.getDoctorLocator().doctor_search_field.fill(
      randomName ? doctorName : doctorName.slice(0, 3)
    )
    await this.getDoctorLocator().doctor_search_autocomplete.waitFor({
      state: 'visible'
    })
    await expect(
      this.getDoctorLocator().doctor_search_autocomplete
    ).toBeVisible()
    if (randomName) {
      await expect(this.getDoctorLocator().doctor_details).toBeVisible()
      await expect(this.getDoctorLocator().new_doctor_message).toHaveText(
        searchMessage().getDoctorMessage
      )
    }
  }
  async verifyDoctorNameInDoctorField(doctorName: string) {
    await this.getDoctorLocator().doctor_search_field.click()
    await this.getDoctorLocator().doctor_search_field.fill(doctorName)
    await this.getDoctorLocator().doctor_search_autocomplete.waitFor({
      state: 'visible'
    })
    await this.page.getByText(doctorName, { exact: true }).first().click()
    await this.page.keyboard.press('Enter')
    await this.page.waitForLoadState('networkidle')
    await expect(this.getDoctorLocator().doctor_search_field).toHaveValue(
      doctorName
    )
  }
  async verifyDoctorDetailsInList({
    doctorName,
    doctorHospital,
    speciality,
    doctorAddress,
    qualification,
    licenceNo,
  }) {
    await this.getDoctorLocator().doctor_search_field.click();
    await this.getDoctorLocator().doctor_search_field.fill(doctorName);
    await this.getDoctorLocator().doctor_search_autocomplete.waitFor({
      state: "visible",
    });
    await expect(this.getDoctorLocator().doctor_details).toBeVisible();
    const doctorDetails = [
      { locator: doctorLocator.DOCTOR_HOSPITAL, expectedText: doctorHospital },
      { locator: doctorLocator.DOCTOR_SPECIALITY, expectedText: speciality },
      {
        locator: doctorLocator.DOCTOR_QUALIFICATION,
        expectedText: qualification
      },
      {
        locator: doctorLocator.DOCTOR_LICENCE_NO,
        expectedText: licenceNo || 'NA'
      },
      {
        locator: doctorLocator.DOCTOR_ADDRESS,
        expectedText: doctorAddress
      },
      {
        locator: doctorLocator.TOTAL_BILL_AMOUNT,
        expectedText: 'NA'
      },
      {
        locator: doctorLocator.AVERAGE_BILL_AMOUNT,
        expectedText: 'NA'
      }
    ]
    for (const detail of doctorDetails) {
      await expect(this.page.getByTestId(detail.locator)).toHaveText(
        detail.expectedText
      )
    }
    await expect(
      this.page.getByTestId(doctorLocator.NO_PRESCRIPTION_MESSAGE)
    ).toHaveText(searchMessage().getNoPrescriptionMessage)
    await this.page.keyboard.press('Escape')
  }
  async firstHighlightedDoctor(doctorName: string) {
    await this.getDoctorLocator().doctor_search_field.click()
    await this.getDoctorLocator().doctor_search_field.fill(doctorName)
    await this.getDoctorLocator().doctor_search_autocomplete.waitFor({
      state: 'visible'
    })
    await expect(
      this.page.locator(doctorLocator.HIGHLIGHTED_DOCTOR).first()
    ).toHaveCSS('background-color', 'rgb(253, 206, 87)')
  }

  async addDoctorAutoComplete(doctorName?: string) {
    await this.openDoctorList(
      doctorName ? doctorName : fakerUtils().personName,
      true
    );
    await this.getDoctorLocator().add_doctor_button.click();
    await this.page.keyboard.press("Enter");
    await this.page.waitForLoadState("networkidle");
    await expect(this.getDoctorLocator().add_doctor_autocomplete).toBeVisible();
  }

  async verifySearchTermInDoctorName(doctorName?: string) {
    await this.addDoctorAutoComplete(
      doctorName ? doctorName : fakerUtils().personName
    )
    const fullText =
      await this.getDoctorLocator().add_doctor_button.textContent()
    const searchTerm = fullText?.replace(/^\+Add\s*/, '').trim()
    const inputValue = await this.getDoctorLocator()
      .doctor_name_input.locator('input')
      .inputValue()
    await expect(this.getDoctorLocator().doctor_search_field).toHaveValue(
      inputValue
    )
  }

  async saveDoctorIfNotPresent(doctor?: string, verifyToast?: boolean) {
    const doctorName = doctor ? doctor : fakerUtils().personName
    if (!verifyToast) {
      await this.verifySearchTermInDoctorName(doctorName)
    }
    const formData = {
      [doctorLocator.DOCTOR_SPECIALITY_INPUT]: fakerUtils().speciality,
      [doctorLocator.DOCTOR_MOBILE_INPUT]: fakerUtils().personContact,
      [doctorLocator.DOCTOR_HOSPITAL_INPUT]: fakerUtils().companyName,
      [doctorLocator.DOCTOR_LICENCE_NO_INPUT]: fakerUtils().licenseNo,
      [doctorLocator.DOCTOR_ADDRESS_INPUT]: fakerUtils().address,
      [doctorLocator.DOCTOR_PINCODE_INPUT]: fakerUtils().pincode,
      [doctorLocator.DOCTOR_QUALIFICATION_INPUT]:
        fakerUtils().doctorQualification
    }
    await Promise.all(
      Object.entries(formData).map(([locator, value]) =>
        this.page.getByTestId(locator).locator('input').fill(value)
      )
    )

    await this.getDoctorLocator().save_doctor_button.click()
    await this.page.waitForLoadState('networkidle')
    await expect(this.getDoctorLocator().doctor_search_field).toHaveValue(
      doctorName
    )
    await expect(
      this.getDoctorLocator().doctor_update_success_toast
    ).toHaveText(successMessageList().getDoctorUpdatedSuccessMessage)
  }
  async verifyEditAutocomplete(isClose?: boolean) {
    await this.page.waitForLoadState('networkidle')
    await expect(this.getDoctorLocator().edit_doctor_button).toBeVisible()
    await this.getDoctorLocator().edit_doctor_button.click()
    await this.page.waitForLoadState('networkidle')
    await expect(
      this.page.getByTestId(commonLocator.AUTOCOMPLETE_OPEN)
    ).toBeVisible()
    if (isClose) {
      await this.page.waitForLoadState('networkidle')
      await this.page.getByTestId(commonLocator.AUTOCOMPLETE_CLOSE_ICON).click()
    }
  }
  async verifyEditDoctorDetails(saveDoctorResponse: any, isEdit?: boolean) {
    await this.page.waitForLoadState('networkidle')
    const fieldVerifications = [
      {
        locator: this.getDoctorLocator().doctor_name_input,
        value: saveDoctorResponse.doctorName
      },
      {
        locator: this.getDoctorLocator().doctor_hospital_input,
        value: saveDoctorResponse.doctorHospital
      },
      {
        locator: this.getDoctorLocator().doctor_speciality_input,
        value: saveDoctorResponse.speciality
      },
      {
        locator: this.getDoctorLocator().doctor_qualification_input,
        value: saveDoctorResponse.qualification
      },
      {
        locator: this.getDoctorLocator().doctor_licence_no_input,
        value: saveDoctorResponse.licenceNo || ''
      },
      {
        locator: this.getDoctorLocator().doctor_address_input,
        value: saveDoctorResponse.doctorAddress
      },
      {
        locator: this.getDoctorLocator().doctor_pincode_input,
        value: saveDoctorResponse.pincode
      },
      {
        locator: this.getDoctorLocator().doctor_mobile_input,
        value: saveDoctorResponse.doctorPhone
      }
    ]
    await Promise.all(
      fieldVerifications.map(({ locator, value }) =>
        expect(locator.locator('input')).toHaveValue(value)
      )
    )
    if (isEdit) {
      const doctorName = fakerUtils().personName
      await this.getDoctorLocator().doctor_name_input.click()
      await this.getDoctorLocator()
        .doctor_name_input.locator('input')
        .fill(doctorName)
      await this.page.waitForLoadState('networkidle')
      await this.getDoctorLocator().save_doctor_button.click()
      await this.page.waitForLoadState('networkidle')
      await expect(this.getDoctorLocator().doctor_search_field).toHaveValue(
        doctorName
      )
    }
  }
  async verifyNewSalesBill() {
    const autoComplete =
      this.getSearchAndAddMedicineLocator().sales_medicine_autocomplete
    await autoComplete.waitFor({ state: 'visible' })
    await this.getSearchAndAddMedicineLocator().medicine_details.click()
    await this.page.keyboard.press('Enter')
    await this.page.waitForLoadState('networkidle')
    const row = this.page.getByTestId('sales-medicine-grid-row-3')
    await row.waitFor({ state: 'visible' })
    const checkbox = row.getByLabel('')
    await checkbox.waitFor({ state: 'visible' })
    await checkbox.click()
    await this.page.waitForLoadState('networkidle')
    await this.getSalesActorLocator().save_bill_button.click()
    await this.page.waitForLoadState('networkidle')
  }

  async verifyWarningMsgForMaximumDiscount(
    discountPercent: string,
    msg: string
  ) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: 'hidden'
    })
    await this.getSalesBillFooterLocators().discountPercent.isVisible()
    await this.getSalesBillFooterLocators().discountPercent.fill(
      discountPercent
    )
    await this.page.keyboard.press('Control+S')
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: 'visible'
    })
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(
      msg
    )
  }

  async verifyCurrentDateIsSelected(expectedDate: string) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.getSalesBillFooterLocators().date.isVisible();
    const currentdate =
      await this.getSalesBillFooterLocators().date.getAttribute("value");
    expect(currentdate).toBe(expectedDate);
  }

  async verifyWarningMsgForFutureDate(futureDate: string, msg: string) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.getSalesBillFooterLocators().date.isVisible();
    await this.getSalesBillFooterLocators().date.fill(futureDate);
    await this.page.keyboard.press("Control+S");
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "visible",
    });
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(
      msg
    );
  }

  async verifyWarningMsgToSelectPatient(msg: string) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.getSalesBillFooterLocators().prescription.isVisible();
    await this.page.keyboard.press("Alt+E");
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "visible",
    });
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(
      msg
    );
  }

  async verifyNextOrderAndScheduleIsEnabled(
    patient: string,
    contactNumber: string
  ) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await expect(this.getSalesBillFooterLocators().nextOrderDays).toBeVisible();
    await expect(this.getSalesBillFooterLocators().scheduleOrder).toBeVisible();
    await expect(
      this.getSalesBillFooterLocators().nextOrderDays
    ).toBeDisabled();
    await expect(
      this.getSalesBillFooterLocators().scheduleOrder
    ).toBeDisabled();
    await this.addAndGetPatient(patient);
    await expect(this.getSalesBillFooterLocators().nextOrderDays).toBeEnabled();
    await expect(this.getSalesBillFooterLocators().scheduleOrder).toBeEnabled();
  }

  async verifyPaymentModeDropdownOptions(options: string[]) {
    await this.getSalesBillFooterLocators().paymentMode.isVisible();
    await this.getSalesBillFooterLocators().paymentMode.click();
    const paymentModelist =
      this.getSalesBillFooterLocators().paymentModeOptions;
    const paymentModelistCount = await paymentModelist.count();
    expect(paymentModelistCount).toBeGreaterThan(0);
    for (let i = 0; i < paymentModelistCount; i++) {
      const paymentMode = await paymentModelist.nth(i).textContent();
      expect(paymentMode).toBe(options[i]);
    }
    await this.page.keyboard.press("Escape");
  }

  async verifyCashIsSelectedByDefault(paymentMode: string) {
    await this.getSalesBillFooterLocators().paymentMode.isVisible();
    const cashValue =
      await this.getSalesBillFooterLocators().paymentMode.getAttribute("value");
    expect(cashValue).toBe(paymentMode);
  }

  async verifyAdditionalShortcutLabelsIsDisplayed(options: string[]) {
    const additionalShortcutLabels =
      this.getSalesBillFooterLocators().additionalShortcutLabels;
    const additionalShortcutLabelsCount =
      await additionalShortcutLabels.count();
    expect(additionalShortcutLabelsCount).toBeGreaterThan(0);
    for (let i = 0; i < additionalShortcutLabelsCount; i++) {
      await expect(
        this.getSalesBillFooterLocators().additionalShortcutLabels.nth(i)
      ).toBeVisible();
      const additionalShortcutText = await additionalShortcutLabels
        .nth(i)
        .textContent();
      expect(additionalShortcutText).toBe(options[i]);
    }
  }

  async verifyDataOnAddServiceItem(options: string[]) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.keyboard.press("Alt+N");

    const addServiceItemLabelslist =
      this.getAddServiceItemLocators().addServiceItemLabels;
    const addServiceItemLabelslistCount =
      await addServiceItemLabelslist.count();
    expect(addServiceItemLabelslistCount).toBeGreaterThan(0);
    for (let i = 0; i < addServiceItemLabelslistCount; i++) {
      await expect(
        this.getAddServiceItemLocators().addServiceItemLabels.nth(i)
      ).toBeVisible();
      const addServiceItemLabelsText = await addServiceItemLabelslist
        .nth(i)
        .textContent();
      expect(addServiceItemLabelsText).toBe(options[i]);
    }
    expect(this.getAddServiceItemLocators().addRowButton).toBeVisible();
    expect(this.getAddServiceItemLocators().saveButton).toBeVisible();
    expect(this.getAddServiceItemLocators().serviceItemDropdown).toBeVisible();
    expect(this.getAddServiceItemLocators().mrp).toBeVisible();
    expect(this.getAddServiceItemLocators().gst).toBeVisible();
    await this.page.keyboard.press("Escape");
  }

  async verifyDiscountIsAppliedOnRowLevel(discPercent: number) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.waitForSelector(salesBillFooterSelectors.DISCOUNT_PERCENT, {
      state: "visible",
    });
    await this.getSalesBillFooterLocators().discountPercent.isVisible();
    await this.getSalesBillFooterLocators().discountPercent.click();
    await this.getSalesBillFooterLocators().discountPercent.fill(
      discPercent.toString()
    );
    await this.page.keyboard.press("Tab");
    const discPer = await this.getSearchAndAddMedicineLocator()
      .orderList.locator(searchAndAddMedicine.ORDER_LIST_COLUMN(this.discPer))
      .innerText();
    expectRoundedTextMatch(discPer, discPercent, {
      removeTrailingZeros: true,
      roundTo: 2,
    });
  }

  async verifyExtraDiscountAppliedOnBillSummary(extraDiscount: number) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.waitForSelector(salesBillFooterSelectors.EXTRA_DISCOUNT, {
      state: "visible",
    });
    await this.getSalesBillFooterLocators().extraDiscount.isVisible();
    await this.getSalesBillFooterLocators().extraDiscount.click();
    await this.getSalesBillFooterLocators().extraDiscount.fill(
      extraDiscount.toString()
    );
    await this.page.keyboard.press("Tab");
    const extraDisc = await this.getBillSummaryLocators()
      .billSummaryFieldsAndValues.nth(7)
      .textContent();
    const extraDiscText = extraDisc?.replace(/[^\d.]/g, "").trim();
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.waitForSelector(salesBillFooterSelectors.EXTRA_DISCOUNT, {
      state: "visible",
    });
    await this.getSalesBillFooterLocators().extraDiscount.isVisible();
    await this.getSalesBillFooterLocators().extraDiscount.click();
    await this.getSalesBillFooterLocators().extraDiscount.fill(
      extraDiscount.toString()
    );
    await this.page.keyboard.press("Tab");
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.waitForSelector(salesBillFooterSelectors.EXTRA_DISCOUNT, {
      state: "visible",
    });
    await this.getSalesBillFooterLocators().extraDiscount.isVisible();
    await this.getSalesBillFooterLocators().extraDiscount.click();
    await this.getSalesBillFooterLocators().extraDiscount.fill(
      extraDiscount.toString()
    );
    await this.page.keyboard.press("Tab");
    expectRoundedTextMatch(extraDiscText, extraDiscount, {
      removeTrailingZeros: true,
      roundTo: 2,
    });
  }

  async verifyAltPlusDIsWorking() {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.waitForSelector(salesBillFooterSelectors.DISCOUNT_PERCENT, {
      state: "visible",
    });
    await this.page.keyboard.press("Alt+D");
    await expect(
      this.getSalesBillFooterLocators().discountPercent
    ).toBeFocused();
  }

  async verifyAltPlusRIsWorking() {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.waitForSelector(salesBillFooterSelectors.REMARKS, {
      state: "visible",
    });
    await this.page.keyboard.press("Alt+R");
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.waitForSelector(salesBillFooterSelectors.DISCOUNT_PERCENT, {
      state: "visible",
    });
    await this.page.keyboard.press("Alt+D");
    await expect(
      this.getSalesBillFooterLocators().discountPercent
    ).toBeFocused();
  }

  async verifyAltPlusPIsWorking() {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.waitForSelector(salesBillFooterSelectors.PATIENT_NAME, {
      state: "visible",
    });
    await this.page.keyboard.press("Alt+P");
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.waitForSelector(salesBillFooterSelectors.PATIENT_NAME, {
      state: "visible",
    });
    await this.page.keyboard.press("Alt+P");
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.waitForSelector(salesBillFooterSelectors.PATIENT_NAME, {
      state: "visible",
    });
    await this.page.keyboard.press("Alt+P");
    await expect(this.getSalesBillFooterLocators().patientName).toBeFocused();
  }

  async verifyAltPlusTIsWorking() {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.waitForSelector(salesBillFooterSelectors.DOCTOR_NAME, {
      state: "visible",
    });
    await this.page.keyboard.press("Alt+T");
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.waitForSelector(salesBillFooterSelectors.DOCTOR_NAME, {
      state: "visible",
    });
    await this.page.keyboard.press("Alt+T");
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.waitForSelector(salesBillFooterSelectors.DOCTOR_NAME, {
      state: "visible",
    });
    await this.page.keyboard.press("Alt+T");
    await expect(this.getSalesBillFooterLocators().doctorName).toBeFocused();
  }

  async verifyDefaultQuantityOneIsSet() {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.keyboard.press("Tab");
    const expectedQuantity = await this.getSearchAndAddMedicineLocator()
      .orderList.locator(searchAndAddMedicine.ORDER_LIST_COLUMN(this.quantity))
      .textContent();
    expect(expectedQuantity).toBe("1");
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.keyboard.press("Tab");
    expect(expectedQuantity).toBe("1");
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
  }

  async getGstColumn() {
    await this.getSearchAndAddMedicineLocator().column_button.click();
    await this.getSearchAndAddMedicineLocator().select_all.waitFor({
      state: "attached",
    });
    await this.getSearchAndAddMedicineLocator().select_all.check();
    await this.page.keyboard.press("Escape");
    await scrollHorizontally(this.page, 2000);
    await expect(
      this.getSearchAndAddMedicineLocator().gstField(1)
    ).toBeVisible();
  }

  async salesQuantity(medicineName: string) {
    await this.page.locator("body").click();
    await this.page.locator("body").press("Control+m");
    await this.getSearchAndAddMedicineLocator().newMedicineSearch.fill(
      medicineName
    );
    // await this.page.getByRole('option', { name: `${medicineName}`}).waitFor({state:"visible"})
    await expect(
      this.page.getByRole("option", { name: `${medicineName}` })
    ).toBeVisible();
    await this.page.keyboard.press("Enter");
    await expect(
      this.getSearchAndAddMedicineLocator().newMedicineSearch
    ).toHaveValue(medicineName);
    await this.page.keyboard.press("Alt+2");
    const quantity =
      await this.getSearchAndAddMedicineLocator().currentStock.inputValue();
    await this.getFooterLocators().exit_button.click();
    return quantity;
  }

  async verifyReturnInSalesOrder(patientName: string, paymentMode: string) {
    await this.getFooterLocators().returnButton.click();
    await this.addAndGetPatient(patientName);
    const totalNegativeAmount = await this.addPaymentMode(paymentMode);
    await expect(totalNegativeAmount).toContain(`-`);
    await this.getFooterLocators().saveBill.click({ force: true });
    await this.getSearchAndAddMedicineLocator().searchProduct.waitFor({
      state: "attached",
    });
    await expect(
      this.getSearchAndAddMedicineLocator().searchProduct
    ).toBeFocused();
    await this.openPaymentDetailsInSalesOrder(patientName, totalNegativeAmount);
    return totalNegativeAmount;
  }

  async openPaymentDetailsInSalesOrder(patientName: string, totalAmt: string) {
    const todayDate = await getFormattedDate().today;
    await this.page.locator("body").focus();
    await this.page.locator('body').press('ControlOrMeta+F1');
    await expect(this.page.getByTitle('SALES ORDER')).toBeVisible();
    await this.page.locator('body').press('Alt+r');
    await this.page.getByRole("gridcell", { name: patientName }).first().click();
    await this.page.getByRole("gridcell", { name: patientName }).first().press('ControlOrMeta+i');
    await this.getPaymentDetailsLocators().viewPaymentModesButton.click();
    await expect(this.page.getByRole('gridcell', { name: todayDate, exact: true })).toBeVisible();
    await expect(this.getPaymentDetailsLocators().paymentModeAmount).toHaveText(totalAmt.toString());

  }

  async viewBillSummary() {
    await this.getSearchAndAddMedicineLocator().salesMedicineContainer.click();
    await this.getSearchAndAddMedicineLocator().salesMedicineContainer.press(
      "Alt+f"
    );
    await expect(this.getBillSummaryLocators().billSummaryContainer).toBeVisible();
  }

  async getTotalAmount() {
    await expect(this.getSearchAndAddMedicineLocator().qtyInput).toBeFocused();
    const totalAmount =
      await this.getFooterLocators().roundedTotal.textContent();
    const reqAmount = totalAmount!.replace(/[₹,]/g, "").trim();
    return reqAmount;
  }

  async purchaseMultipleMedicine(request: APIRequestContext, token) {
    const getMedicineResponse = await getRandomAvailableMedicine(
      request,
      token
    );
    const distributorDetailsResponse = await getDistributorDetails(
      request,
      token
    );
    const purchaseMedicineResponse = await purchaseMedicine(
      request,
      token,
      getMedicineResponse.medicineId,
      distributorDetailsResponse.distributorId
    );
    return {
      medicine: getMedicineResponse,
      purchase: purchaseMedicineResponse,
    };
  }

  async verifyRowsOnBillSummary(rowName: string) {
    const billsummay =
      await this.getBillSummaryLocators().billSummaryContainer.innerText();
    const billsummayfields = billsummay
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    // Find index of "Extra Discount"
    const rowIndex = billsummayfields.findIndex((item) => item === rowName);
    expect(rowIndex).not.toBe(-1); // Ensure the label exists
    const rowValue = billsummayfields[rowIndex + 1];
    return rowValue;
  }

  async verifyExtraDiscountOnTotal(fakerData: any, totalAmt: string) {
    await this.page.waitForSelector(footerSelectors.EXTRA_DISCOUNT, {
      state: "visible",
    });
    await this.getFooterLocators().extraDiscount.click();
    await this.getFooterLocators().extraDiscount.fill(
      fakerData.discount.toString()
    );
    await this.page.keyboard.press("Tab");
    const discountedTotal =
      parseFloat(totalAmt) - parseFloat(fakerData.discount);
    const totalAmount =
      await this.getFooterLocators().roundedTotal.textContent();
    const reqAmount = totalAmount!.replace(/[₹,]/g, "").trim();
    await expect(reqAmount).toEqual(discountedTotal.toFixed(2));
  }

  async verifySumOfTwoMedicinesTotal(
    request: APIRequestContext,
    token: string
  ) {
    const firstTotalAmt = await this.getTotalAmount();
    await this.getSearchAndAddMedicineLocator().qtyInput.fill("0");
    const { medicine: medicineOne } = await this.purchaseMultipleMedicine(
      request,
      token
    );
    await this.searchAndGetmedicine(medicineOne.medicineNameNospace);
    const secondTotalAmt = await this.getTotalAmount();
    await this.getSearchAndAddMedicineLocator().qtyField(1).click();
    await this.getSearchAndAddMedicineLocator().qtyInput.fill("1");
    await this.getSearchAndAddMedicineLocator().qtyInput.press("Enter");
    await this.getSearchAndAddMedicineLocator().searchField.click();
    await expect(this.getSearchAndAddMedicineLocator().searchProduct).toBeFocused();
    const exactTotalAmt = parseFloat(firstTotalAmt) + parseFloat(secondTotalAmt);
    const totalAmount = await this.getFooterLocators().roundedTotal.textContent();
    const reqAmount = totalAmount!.replace(/[₹,]/g, '').trim();
    await expect(reqAmount).toEqual(exactTotalAmt.toFixed(2));
  }

  async verifyDeletedMedicineInBillSummary() {
    await this.getSearchAndAddMedicineLocator().searchField.click();
    await this.page.keyboard.press("ArrowDown");
    await this.page.keyboard.press("Delete");
    await expect(
      this.getSearchAndAddMedicineLocator().searchProduct
    ).toBeFocused();
    await expect(await this.getFooterLocators().roundedTotal).toHaveText(
      "₹0.00",
      { timeout: 10000 }
    );
    const totalAmount =
      await this.getFooterLocators().roundedTotal.textContent();
    await expect(totalAmount).toEqual("₹0.00");
    const billsummay =
      await this.getBillSummaryLocators().billSummaryContainer.innerText();
    const billsummayfields = billsummay
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    expect(new Set(billsummayfields)).toEqual(new Set(billSummary));
  }

  async verifyDiscountpercentInBillSummary(fakerData: any) {
    const originalTotalElement =
      await this.getFooterLocators().roundedTotal.textContent();
    const originalTotal = parseFloat(
      originalTotalElement!.replace(/[₹,]/g, "").trim()
    );
    await this.getFooterLocators().billLevelDiscountPercent.click();
    await this.getFooterLocators().billLevelDiscountPercent.fill(
      fakerData.discountPercent.toFixed(2)
    );
    await this.getFooterLocators().billLevelDiscountPercent.press("Enter");
    const discountedTotalElement =
      await this.getFooterLocators().roundedTotal.textContent();
    const discountedTotal = parseFloat(
      discountedTotalElement!.replace(/[₹,]/g, "").trim()
    );
    const discountPercent = parseFloat(fakerData.discountPercent.toFixed(2));
    const discountAmount = originalTotal * (discountPercent / 100);
    const expectedTotal = originalTotal - discountAmount;
    expect(discountedTotal).toEqual(Math.round(expectedTotal));
  }

  async add_substitute_medicine() {
    await this.page
      .getByTestId("sales-medicine-grid-substitutes-button")
      .click();
    await this.page.waitForResponse(
      (resp) =>
        resp.url().includes(APiEndpoints.SUBSTITUTE_DETAILS) &&
        resp.status() === 200
    );
    await this.page.locator("body").press("Escape");
  }
  async search_substitute_medicine() {
    await this.add_substitute_medicine();
    await this.getSearchAndAddMedicineLocator().search_substitute_medicine.fill(
      "###"
    );
  }

  async substituteMedicineResponse() {
    await this.getFooterLocators().substituteButton.click();
    await this.getSearchAndAddMedicineLocator().medicineList.waitFor({ state: "visible" });
    const substituteResponse = await this.page.waitForResponse(response =>
      response.url().includes(APiEndpoints.SUBSTITUTE_DETAILS) &&
      response.status() === 200
    );
    const substituteMedicineData = await substituteResponse.json();
    const result = substituteMedicineData.result;
    return result;
  }

  async addSubstituteMedicine() {
    const result = await this.substituteMedicineResponse();
    if (result?.substitute && result.substitute.length > 0) {
      await expect(this.getSearchAndAddMedicineLocator().first_highlighted_product).toBeVisible();
      const substituteMedicineName = await this.getSearchAndAddMedicineLocator().added_product.nth(0).textContent();
      await this.getFooterLocators().hashImage.waitFor({ state: "visible" });
      await this.getSearchAndAddMedicineLocator().medicineList.press("Enter");
      await this.getSearchAndAddMedicineLocator().added_product.click();
      await expect(this.getSearchAndAddMedicineLocator().product_name).toHaveValue(substituteMedicineName!);
    }
    else {
      await this.page.waitForLoadState("load");
      await this.getFooterLocators().exit_button.click()
    }
  }

  async addSubstituteByBatch(search: boolean = false) {
    const result = await this.substituteMedicineResponse();
    if (result?.substitute && result.substitute.length > 0) {
      await expect(this.getSearchAndAddMedicineLocator().first_highlighted_product).toBeVisible();
      await this.getFooterLocators().hashImage.waitFor({ state: "visible" });

      await expect(this.getSearchAndAddMedicineLocator().batchField(1)).toContainText('AUTO');
      await this.getSearchAndAddMedicineLocator().medicineList.press('ArrowRight');
      await expect(this.getSalesBatchSelectLocator().substituteBatchSearch).toBeFocused();
      const batchNo = await this.getSearchAndAddMedicineLocator().batchField(1).textContent();
      if (search) {
        await this.getSalesBatchSelectLocator().substituteBatchSearch.fill(batchNo!);
      }
      await this.getSearchAndAddMedicineLocator().medicineList.press('Enter');
      await this.getSearchAndAddMedicineLocator().added_product.click();
      await expect(this.getSearchAndAddMedicineLocator().batchField(1)).toHaveText(batchNo!);
    }
    else {
      await this.page.waitForLoadState("load");
      await this.getFooterLocators().exit_button.click()
    }
  }

  async fillRequiredQuantity(quantity: any) {
    await this.getSearchAndAddMedicineLocator().qtyField(1).click();
    await this.getSearchAndAddMedicineLocator().qtyInput.fill(quantity);
    await this.getSearchAndAddMedicineLocator().qtyInput.press('Enter');
  }


  async addSubstituteManually(request: APIRequestContext, token: string) {
    const { medicine: medicineOne } = await this.purchaseMultipleMedicine(request, token);
    await this.getSearchAndAddMedicineLocator().added_product.click();
    await this.getSearchAndAddMedicineLocator().product_name.fill(medicineOne.medicineNameNospace);
    await expect(this.getSearchAndAddMedicineLocator().medicineList).toBeVisible();
    await expect(this.getSearchAndAddMedicineLocator().first_highlighted_product).toBeVisible();
    await this.getSearchAndAddMedicineLocator().medicine_details.click();
    await this.getSearchAndAddMedicineLocator().medicineList.press("Enter")
    await this.getSearchAndAddMedicineLocator().added_product.click();
    await expect(this.getSearchAndAddMedicineLocator().product_name).toHaveValue(medicineOne.medicineNameDetailed);
  }

  async addAndGetPatient(PatientName: string) { //please add patient without space eg: PatientOne
    await this.page.waitForLoadState('load')
    await this.getPatientLocators().patientSearch.click();
    await this.getPatientLocators().patientSearch.fill(PatientName);
    const PatientResponse = await this.page.waitForResponse((response) =>
      response.url().includes(`/service/protected/v0/patient/search?query=${PatientName}`) && response.status() === 200
    );
    const PatientResponseData = await PatientResponse.json();
    if (PatientResponseData.result.count > 0) {
      await this.getPatientLocators().progressBar(0).waitFor({ state: "visible" });
      await this.getPatientLocators().firstAddedPatient.click();
      await this.page.keyboard.press("Enter");
    }
    else if (PatientResponseData.result.count === 0) {
      await this.getPatientLocators().addPatientLogo.waitFor({ state: 'visible' });
      await this.page.keyboard.press("Enter");
      await this.page.keyboard.press('Control+S');
      await this.getToastMessageLocators().successToastMessage.waitFor({ state: "hidden" });
    }
  }

  async addAndGetDoctor(DoctorName: string) {
    await this.page.waitForLoadState("load");
    await this.getSalesBillFooterLocators().doctorName.click();
    await this.getSalesBillFooterLocators().doctorName.fill(DoctorName);
    const encodedName = encodeURIComponent(DoctorName);
    const doctorResponse = await this.page.waitForResponse(
      (response) =>
        response
          .url()
          .includes(
            `/service/protected/v0/doctor/search?query=${encodedName}`
          ) && response.status() === 200
    );
    const doctorResponseData = await doctorResponse.json();
    if (doctorResponseData.result.count > 0) {
      await this.getDoctorLocators().doctorSpeciality.waitFor({
        state: "visible",
      });
      await this.getDoctorLocators().firstAddedDoctor.click();
      await this.page.keyboard.press("Enter");
    } else if (doctorResponseData.result.count === 0) {
      await this.getDoctorLocators().addDoctorLogo.waitFor({
        state: "visible",
      });
      await this.getDoctorLocators().firstAddedDoctor.click();
      await this.page.keyboard.press("Enter");
      await this.page.keyboard.press("Control+S");
      await this.commonFieldPage
        .getCommonLocators()
        .toastMsg.waitFor({ state: "hidden" });
    }
  }

  async verifyPatientProfileIsDisplayed(
    patient: string,
    contactNumber: string
  ) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await expect(
      this.getSalesBillFooterLocators().patientProfile
    ).not.toBeVisible();
    await this.addAndGetPatient(patient);
    await expect(
      this.getSalesBillFooterLocators().patientProfile
    ).toBeVisible();
  }

  async verifyPatientProfileDrawerIsOpen(
    patient: string,
    contactNumber: string,
    options: string[],
    shortcutLabels: string[]
  ) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await expect(
      this.getSalesBillFooterLocators().patientProfile
    ).not.toBeVisible();
    await this.addAndGetPatient(patient);
    await this.page.waitForSelector(salesBillFooterSelectors.PATIENT_PROFILE, {
      state: "visible",
    });
    await expect(
      this.getSalesBillFooterLocators().patientProfile
    ).toBeVisible();
    await this.page.keyboard.press("Alt+5");
    await this.page.waitForSelector(patientProfileSelector.HEADER, {
      state: "visible",
    });
    await expect(this.getPatientProfileLocators().header).toBeVisible();

    const sectionLabellist =
      this.getPatientProfileLocators().headerSectionsLabels;
    const sectionLabellistCount = await sectionLabellist.count();
    expect(sectionLabellistCount).toBeGreaterThan(0);
    for (let i = 0; i < sectionLabellistCount; i++) {
      const sectionLabel = await sectionLabellist.nth(i).textContent();
      expect(sectionLabel).toBe(options[i]);
    }
    const shortcutLabelslist = this.getPatientProfileLocators().shortcutLabels;
    const shortcutLabelslistCount = await shortcutLabelslist.count();
    expect(shortcutLabelslistCount).toBeGreaterThan(0);
    for (let i = 0; i < shortcutLabelslistCount; i++) {
      const shortcutLabel = await shortcutLabelslist.nth(i).textContent();
      expect(shortcutLabel).toBe(shortcutLabels[i]);
    }
    await this.page.keyboard.press("Escape");
  }

  async salesMedicineWithAllInputFields(
    patient: string,
    doctor: string,
    discountPercent: string,
    extraDiscount: number,
    remarks: string,
    successMsg: string
  ) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.addAndGetPatient(patient);
    await this.addAndGetDoctor(doctor);
    await this.getSalesBillFooterLocators().discountPercent.isVisible();
    await this.getSalesBillFooterLocators().discountPercent.fill(
      discountPercent
    );
    await this.getSalesBillFooterLocators().extraDiscount.isVisible();
    await this.getSalesBillFooterLocators().extraDiscount.click();
    await this.getSalesBillFooterLocators().extraDiscount.fill(
      extraDiscount.toString()
    );
    await this.getSalesBillFooterLocators().remarks.isVisible();
    await this.getSalesBillFooterLocators().remarks.fill(remarks);
    const saveResponsePromise = this.page.waitForResponse(
      (response) =>
        response.url().includes("/service/private/v0/oms/save/v1") &&
        response.status() === 200
    );
    await this.page.keyboard.press("Control+S");
    const saveResponse = await saveResponsePromise;
    const saveResponseData = await saveResponse.json();
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "visible",
    });
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(
      successMsg
    );
    return saveResponseData.result;
  }

  async verifyColumnsOnOrderDetails(options: string[]) {
    await this.page.waitForSelector(patientProfileSelector.COLUMNS_LIST, {
      state: "visible",
    });
    const columnHeaders = this.getPatientProfileLocators().columnsList;
    const columnHeadersCount = await columnHeaders.count();
    expect(columnHeadersCount).toBeGreaterThan(0);
    for (let i = 0; i < columnHeadersCount; i++) {
      const columnHeader = await columnHeaders.nth(i).textContent();
      expect(columnHeader).toBe(options[i]);
    }
  }

  async verifyValuesOnOrderDetails(
    invoiceNumber: string,
    doctorName: string,
    roundOffAmount: number,
    discountAmount: number,
    orderDate: string,
    paymentMode: string,
    netTotalAmount: number,
    remarks: string
  ) {
    await this.getPatientProfileLocators().doctorList.nth(0).click();
    const InvoiceNumber = await this.getPatientProfileLocators()
      .invoiceNumberList.nth(0)
      .textContent();
    expect(InvoiceNumber).toBe(invoiceNumber.trim());
    const DoctorName = await this.getPatientProfileLocators()
      .doctorList.nth(0)
      .textContent();
    expect(DoctorName).toBe(doctorName.trim());
    const RoundOffAmount = await this.getPatientProfileLocators()
      .roundOffList.nth(0)
      .textContent();
    const actualRoundOff = parseFloat(RoundOffAmount || "0");
    expect(actualRoundOff).toBeCloseTo(roundOffAmount, 2);
    const DiscountAmount = await this.getPatientProfileLocators()
      .discountList.nth(0)
      .textContent();
    expectRoundedTextMatch(DiscountAmount, discountAmount, {
      removeTrailingZeros: true,
      roundTo: 2,
    });
    const OrderDateText = await this.getPatientProfileLocators()
      .orderDateList.nth(0)
      .textContent();
    const actualDate = OrderDateText?.split(" ")[0];
    expect(actualDate).toBe(orderDate.trim());
    const PaymentMode = await this.getPatientProfileLocators()
      .paymentMode.nth(0)
      .textContent();
    expect(PaymentMode).toBe(paymentMode.trim());
    const NetTotalAmount = await this.getPatientProfileLocators()
      .netAmount.nth(0)
      .textContent();
    expectRoundedTextMatch(NetTotalAmount, netTotalAmount, {
      removeTrailingZeros: true,
      roundTo: 2,
    });
    const Remarks = await this.getPatientProfileLocators()
      .remarksList.nth(0)
      .textContent();
    expect(Remarks).toBe(remarks.trim());
  }

  async verifyFunctionalityOfControlPlusP(
    patient: string,
    successMsg: string,
    printSuccessMsg: string
  ) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.addAndGetPatient(patient);
    await this.page.keyboard.press("Control+P");
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "visible",
    });
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(
      successMsg
    );
    await this.page.keyboard.press("Escape");
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "visible",
    });
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(
      printSuccessMsg
    );
  }

  async verifyAltPlusIIsWorking() {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.waitForSelector(salesBillFooterSelectors.INVOICE_NUMBER, {
      state: "visible",
    });
    await this.page.keyboard.press("Alt+I");
    await expect(this.getSalesBillFooterLocators().invoiceNumber).toBeFocused();
  }

  async verifyInvoiceNumberIsDisabled() {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.waitForSelector(salesBillFooterSelectors.INVOICE_NUMBER, {
      state: "visible",
    });
    await expect(
      this.getSalesBillFooterLocators().invoiceNumber
    ).toBeDisabled();
  }

  async verifyLastSavedBillIsDisplayed(invoiceNumber: string) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.waitForSelector(salesBillFooterSelectors.LAST_SAVED_BILL, {
      state: "visible",
    });
    await expect(this.getSalesBillFooterLocators().lastSavedBill).toBeVisible();
    const expectedInvoiceNumber =
      await this.getSalesBillFooterLocators().lastSavedBill.textContent();
    expect(expectedInvoiceNumber).toBe(invoiceNumber);
  }

  async verifyProductFetchedAfterEnteringInvoice(
    invoiceNumber: string,
    medicineName: string
  ) {
    await this.page.waitForSelector(salesBillFooterSelectors.INVOICE_NUMBER, {
      state: "visible",
    });
    await expect(this.getSalesBillFooterLocators().invoiceNumber).toBeVisible();
    await this.getSalesBillFooterLocators().invoiceNumber.fill(invoiceNumber);
    await this.page.keyboard.press("Enter");
    await expect(
      this.getSearchAndAddMedicineLocator().orderList.locator(
        searchAndAddMedicine.ORDER_LIST_COLUMN(this.medicineName)
      )
    ).toBeVisible();
    const expectedMedicineName = await this.commonFieldPage
      .getCommonLocators()
      .searchField.nth(1)
      .textContent();
    const matched = expectedMedicineName!.match(/^(.*?)(\d+::\d+)?$/);
    const productName = matched?.[1].trim();
    expect(productName).toBe(medicineName);
    await this.commonFieldPage
      .getCommonLocators()
      .crossIconLocator(MODULE_NAME.SALES)
      .nth(1)
      .click();
    await this.commonFieldPage.getCommonLocators().discardButton.click();
  }

  async searchForSalesMedicine(userInput: string) {
    await this.commonFieldPage.getCommonLocators().searchField.nth(0).click();
    await this.commonFieldPage
      .getCommonLocators()
      .searchField.locator("input")
      .fill(userInput);
    await expect(
      this.getSearchAndAddMedicineLocator().medicine_details
    ).toBeVisible();
  }

  async searchAndGetmedicine(medicineName: string) {
    await this.searchForSalesMedicine(medicineName);
    await this.getSearchAndAddMedicineLocator().medicine_details.click();
    await this.page.keyboard.press("Enter");
    await this.page.waitForLoadState("load");
  }

  async verifyErrorMsgForScheduleOrder(
    patient: string,
    nextOrderDays: string,
    errorMsg: string
  ) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.addAndGetPatient(patient);
    await this.getSalesBillFooterLocators().nextOrderDays.fill(nextOrderDays);
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.keyboard.press("Control+S");
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "visible",
    });
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(
      errorMsg
    );
    await this.page.keyboard.press("Escape");
  }

  async addAndGetPatientWithContactNumber(
    PatientName: string,
    contactNumber: string
  ) {
    //please add patient without space eg: PatientOne
    await this.getPatientLocators().patientSearch.click();
    await this.getPatientLocators().patientSearch.fill(PatientName);
    const PatientResponse = await this.page.waitForResponse(
      (response) =>
        response
          .url()
          .includes(
            `/service/protected/v0/patient/search?query=${PatientName}`
          ) && response.status() === 200
    );
    const PatientResponseData = await PatientResponse.json();
    if (PatientResponseData.result.count > 0) {
      await this.getPatientLocators()
        .progressBar(0)
        .waitFor({ state: "visible" });
      await this.getPatientLocators().firstAddedPatient.click();
      await this.page.keyboard.press("Enter");
    } else if (PatientResponseData.result.count === 0) {
      await this.getPatientLocators().addPatientLogo.waitFor({
        state: "visible",
      });
      await this.page.keyboard.press("Enter");
      await this.getPaymentDetailsLocators().patientContactNumber.click();
      await this.getPaymentDetailsLocators().patientContactNumber.fill(
        contactNumber
      );
      await expect(
        this.getPaymentDetailsLocators().patientContactNumber
      ).toHaveValue(contactNumber);
      await this.page.keyboard.press("Control+S");
      await this.commonFieldPage
        .getCommonLocators()
        .toastMsg.waitFor({ state: "hidden" });
      return {
        patientName: PatientName,
        contactNumber: contactNumber,
      };
    }
  }

  async verifyScheduleOrderTabIsOpen(
    patientName: string,
    contactNumber: string,
    tabName: string
  ) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.addAndGetPatientWithContactNumber(patientName, contactNumber);
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.getSalesBillFooterLocators().nextOrderDays.click();
    await this.page.keyboard.press("Alt+C");
    await expect(this.commonFieldPage.getCommonLocators().tabName).toHaveCount(
      3
    );
    await expect(
      this.commonFieldPage.getCommonLocators().tabName.nth(2)
    ).toBeVisible();
    await expect(
      this.commonFieldPage.getCommonLocators().tabName.nth(2)
    ).toHaveText(tabName);
    await this.commonFieldPage
      .getCommonLocators()
      .crossIconLocator(MODULE_NAME.SCHEDULE_ORDER)
      .click();
    await this.commonFieldPage.getCommonLocators().discardButton.click();
  }

  async verifyFutureDateIsDisabledInCalender() {
    await this.getSalesBillFooterLocators().datePicker.click();
    if (
      await this.getSalesBillFooterLocators().disabledDate.first().isVisible()
    ) {
      await expect(
        this.getSalesBillFooterLocators().disabledDate.first()
      ).toBeDisabled();
    }
    await this.page.keyboard.press("Escape");
  }

  async verifyPrescriptionElementsVisibleAndSameText(
    patientName: string,
    options: string[]
  ) {
    await this.addAndGetPatient(patientName);
    await this.getSalesBillFooterLocators().patientName.click();
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.getSalesBillFooterLocators().prescription.click();
    await this.page.waitForSelector(
      prescriptionSelectors.UPLOAD_PRESCRIPTION_BUTTON,
      { state: "visible" }
    );
    await expect(
      this.getPrescriptionLocators().staticPrescription
    ).toBeVisible();
    await expect(
      this.getPrescriptionLocators().noPrescriptionTitle
    ).toBeVisible();
    await expect(this.getPrescriptionLocators().noPrescriptionTitle).toHaveText(
      options[0]
    );
    await expect(
      this.getPrescriptionLocators().noPrescriptionSubTitle
    ).toBeVisible();
    await expect(
      this.getPrescriptionLocators().noPrescriptionSubTitle
    ).toHaveText(options[1]);
    await expect(
      this.getPrescriptionLocators().uploadPrescriptionButton
    ).toBeVisible();
    await expect(
      this.getPrescriptionLocators().uploadPrescriptionButton
    ).toBeEnabled();
    await expect(
      this.getPrescriptionLocators().captureSnapshotButton
    ).toBeEnabled();
    await this.page.keyboard.press("Escape");
  }

  async verifyUploadPrescription(patientName: string) {
    await this.addAndGetPatient(patientName);
    await this.getSalesBillFooterLocators().patientName.click();
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.getSalesBillFooterLocators().prescription.click();
    await expect(
      this.getPrescriptionLocators().uploadPrescriptionButton
    ).toBeVisible();
    await expect(
      this.getPrescriptionLocators().uploadPrescriptionButton
    ).toBeEnabled();
    await this.getPrescriptionLocators().fileInput.setInputFiles(
      "./src/test-data/TestPrescription.jpg"
    );
    await expect(this.getPrescriptionLocators().selectedCheckbox).toBeVisible();
    await expect(
      this.getPrescriptionLocators().prescriptionPreview
    ).toBeVisible();
    await expect(
      this.getPrescriptionLocators().addSelectedButton
    ).toBeVisible();
    await expect(
      this.getPrescriptionLocators().prescriptionCount
    ).toBeVisible();
    await expect(this.getPrescriptionLocators().prescriptionCount).toHaveText(
      "1"
    );
    await this.getPrescriptionLocators().addSelectedButton.click();
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.getSalesBillFooterLocators().prescription.click();
    await expect(
      this.getPrescriptionLocators().prescriptionPreview
    ).toBeVisible();
    await this.page.keyboard.press("Escape");
  }

  async addPaymentMode(paymentMode: string) {
    await this.getFooterLocators().paymentMode.click();
    await this.page.getByRole("option", { name: paymentMode }).click();
    await expect(this.getFooterLocators().paymentMode).toHaveValue(paymentMode);
    const totalAmount =
      await this.getFooterLocators().roundedTotal.textContent();
    const reqAmount = totalAmount!.replace(/[₹,]/g, "").trim();
    return reqAmount;
  }

  async addPaymentModeAndSave(paymentMode: string) {
    const reqAmount = await this.addPaymentMode(paymentMode);
    await this.getFooterLocators().saveBill.click({ force: true });
    if (paymentMode === "MULTI") {
      await this.getPaymentDetailsLocators().amountRecieved.fill(reqAmount);
      await this.page.keyboard.press("Enter");
      await this.getPaymentDetailsLocators().multipaymentSaveButton.click();
    }
  }

  async addRefPaymentModeAndSave(paymentMode: string, fakerData: any) {
    const reqAmount = await this.addPaymentMode(paymentMode);
    await this.getFooterLocators().refPaymentId.click();
    await this.getFooterLocators().refPaymentId.fill(fakerData.paymentRefId);
    await expect(this.getFooterLocators().refPaymentId).toHaveValue(
      fakerData.paymentRefId
    );
    await this.page.keyboard.press("Enter");
    await this.getFooterLocators().saveBill.click({ force: true });
  }

  async addChequePaymentModeAndSave(paymentMode: string, fakerData: any) {
    const todayDate = await getFormattedDate().today;
    const reqAmount = await this.addPaymentMode(paymentMode);
    await this.getPaymentDetailsLocators().chequeNumber.fill(
      fakerData.chequeNumber
    );
    await this.getPaymentDetailsLocators().payeeName.click();
    await this.getPaymentDetailsLocators().payeeName.fill(fakerData.payeeName);
    await this.getPaymentDetailsLocators().bankName.click();
    await this.getPaymentDetailsLocators().bankName.fill(fakerData.bankName);
    await this.getPaymentDetailsLocators().chequeDate.fill(todayDate);
    await this.page.keyboard.press("Enter");
    await this.getFooterLocators().saveBill.click({ force: true });

  }

  async addOtherPaymentModeAndSave(paymentMode: string, fakerData: any) {
    const reqAmount = await this.addPaymentMode(paymentMode);
    await this.getFooterLocators().refPaymentId.fill(fakerData.paymentRefId);
    await this.getPaymentDetailsLocators().accountNumber.fill(
      fakerData.chequeNumber
    );
    await this.getPaymentDetailsLocators().ifscCode.fill(fakerData.ifscCode);
    await this.getPaymentDetailsLocators().bankName.fill(fakerData.bankName);
    await this.page.keyboard.press("Enter");
    await this.getFooterLocators().saveBill.click({ force: true });
   
  }

  async addCreditPaymentMode(paymentMode: string, fakerData: any) {
    const reqAmount = await this.addPaymentMode(paymentMode);
    await this.page.keyboard.press("Enter");
    await this.getFooterLocators().saveBill.click({ force: true });
    await this.page.getByRole("textbox", { name: "Credit Lmt ₹" }).click();
    await this.page
      .getByRole("textbox", { name: "Credit Lmt ₹" })
      .fill(reqAmount);
    await this.page.locator('[id="sales_edit_patient_save_button"]').click();
    await expect(
      this.getToastMessageLocators().successToastMessage
    ).toHaveText("Patient updated successfully");
    await this.getToastMessageLocators().successToastMessage.waitFor({
      state: "detached",
    });
    await this.page.waitForLoadState("load");
    await this.getFooterLocators().saveBill.click({ force: true });
    await this.getSearchAndAddMedicineLocator().searchProduct.waitFor({
      state: "attached",
    });
    await expect(
      this.getSearchAndAddMedicineLocator().searchProduct
    ).toBeFocused();
    await this.openPaymentDetailsInSalesOrder(fakerData.patientName, reqAmount);
    //await expect(this.getPatientLocators().refPaymentIdInsalesOrder).toHaveText(fakerData.paymentRefId);
    await expect(
      this.getPaymentDetailsLocators().paymentModeInSalesOrder
    ).toHaveText(paymentMode);
    await this.getFooterLocators().exit_button.click();
  }

  async multiPaymentModes(paymentMode: string) {
    const reqAmount = await this.addPaymentMode(paymentMode);
    await this.getFooterLocators().saveBill.click({ force: true });
    await this.page.locator("#row_item_0_0").click();
    await this.getPaymentDetailsLocators().multiPaymentMode.click();
    const paymentmodes =
      await this.getFooterLocators().listbox.allTextContents();
    for (const mode of multiPaymentModes) {
      if (mode !== "CASH") {
        await this.getPaymentDetailsLocators().multiPaymentMode.click();
        await this.page.getByRole("option", { name: mode }).click();
        await expect(
          this.getPaymentDetailsLocators().multiPaymentMode
        ).toHaveValue(mode);
        if (!["CASH", "CREDIT", "UPI", "CARD"].includes(mode)) {
          await expect(
            this.page.getByRole("textbox", { name: "Amount" })
          ).toHaveValue(reqAmount);
        if (!["CASH", "UPI", "CARD"].includes(mode)) {
          await expect(
            this.getPaymentDetailsLocators().amountRecieved).toHaveValue(reqAmount);
        }
      }
    }
    expect(paymentmodes).toEqual(multiPaymentModes);

    await this.getFooterLocators().exit_button.click();
  }
  }


  async savePatient(discount?: string, contact?: string, address?: string) {
    await this.verifyPatientNameAutoPopulated();
    if (discount) {
      await this.getPatientEditLocator().editPatientDiscountInput.fill(
        discount
      );
    }
    if (contact) {
      await this.getPatientEditLocator().editPatientNumberInput.fill(
        contact
      );
    }
    if (address) {
      await this.getPatientEditLocator().editPatientAddressInput.fill(
        address
      );
    }
    await this.getPatientEditLocator().editPatientSaveButton.click();
  }

  async verifyPatientNameErrorToastMessage() {
    await this.getPatientEditLocator().editPatientNameInput.click();
    await this.getPatientEditLocator().editPatientNameInput.fill("a");
    await this.page.keyboard.press("Backspace");
    await this.getPatientEditLocator().editPatientSaveButton.click();
    await this.verifyToastMessage(
      errorMessageList().getPatientNameErrorMessage
    );
  }

  async verifyPatientPhoneNumberErrorToastMessage() {
    const contact = fakerUtils().invalidContact.toString();
    await this.savePatient(undefined, contact, undefined);
    await this.verifyToastMessage(
      errorMessageList().getPatientPhoneNumberErrorMessage
    );
  }

  async verifyPatientLevelDiscountAutofilled() {
    const discount = fakerUtils().discount.toFixed(2);
    await this.savePatient(discount);
    await expect(this.getSalesActorLocator().discount_input).toHaveValue(
      discount
    );
  }

  async verifyTBDetailsErrorToastMessage() {
    const dateFields = [
      this.getPatientEditLocator().editPatientFatherHusbandInput,
      this.getPatientEditLocator().editPatientRegistrationNoInput,
      this.getPatientEditLocator().editPatientDispensingMediumInput,
      this.getPatientEditLocator().editPatientDispensingDaysInput,
      this.getPatientEditLocator().editPatientTreatingMedicalInput,
    ];
    const errorMessages = [
      this.getErrorList().fatherHusbandNameErrorMessage,
      this.getErrorList().registrationNoErrorMessage,
      this.getErrorList().dispensingMediumErrorMessage,
      this.getErrorList().dispensingDaysErrorMessage,
      this.getErrorList().treatingMedicalErrorMessage,
    ];
    for (let index = 0; index < dateFields.length; index++) {
      const field = dateFields[index];
      await expect(field).toBeVisible();
      await field.click();
      await this.page.keyboard.press("Tab");
      await this.verifyToastMessage(errorMessages[index]);
    }
  }

  async verifyDiagnosedOnTreatementFromAndPrescriptionDateFields() {
    const dateFields = [
      this.getPatientEditLocator().editPatientDiagnosedOnInput,
      this.getPatientEditLocator().editPatientTreatmentFromInput,
      this.getPatientEditLocator().editPatientPrescriptionDateInput,
    ];
    for (const field of dateFields) {
      await expect(field).toBeVisible();
      await field.click();
      await this.page.keyboard.press("Tab");
      await expect(field).toHaveValue(fakerUtils().todayDate);
    }
  }

  async closeTab(tab: number) {
    await this.getFooterLocators().close_tab.nth(tab).click();
    await this.page.getByText("Discard", { exact: true }).click();
  }

  async validateCountBecomesZeroOnDeselect(patientName: string) {
    await this.addAndGetPatient(patientName);
    await this.getSalesBillFooterLocators().patientName.click();
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.getSalesBillFooterLocators().prescription.click();
    await expect(
      this.getPrescriptionLocators().uploadPrescriptionButton
    ).toBeVisible();
    await expect(
      this.getPrescriptionLocators().uploadPrescriptionButton
    ).toBeEnabled();
    await this.getPrescriptionLocators().fileInput.setInputFiles(
      "./src/test-data/TestPrescription.jpg"
    );
    await expect(this.getPrescriptionLocators().selectedCheckbox).toBeVisible();
    await expect(
      this.getPrescriptionLocators().prescriptionPreview
    ).toBeVisible();
    await expect(
      this.getPrescriptionLocators().addSelectedButton
    ).toBeVisible();
    await expect(
      this.getPrescriptionLocators().prescriptionCount
    ).toBeVisible();
    await expect(this.getPrescriptionLocators().prescriptionCount).toHaveText(
      "1"
    );
    await this.page.keyboard.press("Space");
    await expect(
      this.getPrescriptionLocators().prescriptionCount
    ).not.toBeVisible();
    await this.getPrescriptionLocators().addSelectedButton.click();
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
  }

  async validatePrescriptionNotVisibleOnUncheck(patientName: string) {
    await this.addAndGetPatient(patientName);
    await this.getSalesBillFooterLocators().patientName.click();
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.getSalesBillFooterLocators().prescription.click();
    await expect(
      this.getPrescriptionLocators().uploadPrescriptionButton
    ).toBeVisible();
    await expect(
      this.getPrescriptionLocators().uploadPrescriptionButton
    ).toBeEnabled();
    await this.getPrescriptionLocators().fileInput.setInputFiles(
      "./src/test-data/TestPrescription.jpg"
    );
    await expect(this.getPrescriptionLocators().selectedCheckbox).toBeVisible();
    await expect(
      this.getPrescriptionLocators().prescriptionPreview
    ).toBeVisible();
    await expect(
      this.getPrescriptionLocators().addSelectedButton
    ).toBeVisible();
    await expect(
      this.getPrescriptionLocators().prescriptionCount
    ).toBeVisible();
    await expect(this.getPrescriptionLocators().prescriptionCount).toHaveText(
      "1"
    );
    await this.page.keyboard.press("Space");
    await expect(
      this.getPrescriptionLocators().prescriptionCount
    ).not.toBeVisible();
    await this.getPrescriptionLocators().addSelectedButton.click();
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.getSalesBillFooterLocators().prescription.click();
    await expect(
      this.getPrescriptionLocators().prescriptionPreview
    ).not.toBeVisible();
    await this.page.keyboard.press("Escape");
  }

  async takeAndValidateScreenshot(patientName: string) {
    await this.addAndGetPatient(patientName);
    await this.getSalesBillFooterLocators().patientName.click();
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.getSalesBillFooterLocators().prescription.click();
    await expect(
      this.getPrescriptionLocators().captureSnapshotButton
    ).toBeVisible();
    await expect(
      this.getPrescriptionLocators().captureSnapshotButton
    ).toBeEnabled();
    await this.getPrescriptionLocators().captureSnapshotButton.click();

    await this.page.keyboard.press("Enter");
    await this.page.waitForSelector(commonLocator.MODAL_HEADER, {
      state: "visible",
    });
    await expect(
      this.commonFieldPage.getCommonLocators().modal_header
    ).toHaveText(constantData.CAPTURE_SCREENSHOT_MODAL_HEADER_TEXT);
    await this.commonFieldPage.getCommonLocators().modalOKButton.click();
    await expect(this.getPrescriptionLocators().selectedCheckbox).toBeVisible();
    await expect(
      this.getPrescriptionLocators().prescriptionPreview
    ).toBeVisible();
    await expect(
      this.getPrescriptionLocators().addSelectedButton
    ).toBeVisible();
    await expect(
      this.getPrescriptionLocators().prescriptionCount
    ).toBeVisible();
    await expect(this.getPrescriptionLocators().prescriptionCount).toHaveText(
      "1"
    );
    await this.getPrescriptionLocators().addSelectedButton.click();
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.getSalesBillFooterLocators().prescription.click();
    await expect(
      this.getPrescriptionLocators().prescriptionPreview
    ).toBeVisible();
    await this.page.keyboard.press("Escape");
  }

  async validateFrequentlyBoughtProductColumns(options: string[]) {
    await this.page.keyboard.press("Alt+2");
    await this.page.waitForSelector(patientProfileSelector.COLUMNS_LIST, {
      state: "visible",
    });
    const columnHeaders = this.getPatientProfileLocators().columnsList;
    const columnHeadersCount = await columnHeaders.count();
    expect(columnHeadersCount).toBeGreaterThan(0);
    for (let i = 0; i < columnHeadersCount; i++) {
      const columnHeader = await columnHeaders.nth(i).textContent();
      expect(columnHeader).toBe(options[i]);
    }
  }

  async verifyValuesOnFrequentlyBoughtProduct(
    medicine: string,
    quantity: string,
    orderDate: string,
    frequencyQty: string,
    invoiceNumber: string
  ) {
    const medicineName = await this.getPatientProfileLocators()
      .productList.nth(0)
      .textContent();
    expect(medicineName).toBe(medicine.trim());
    const Quantity = await this.getPatientProfileLocators()
      .soldQuantityList.nth(0)
      .textContent();
    expect(Quantity).toBe(quantity.trim());
    const OrderDateText = await this.getPatientProfileLocators()
      .lastPurchaseDateList.nth(0)
      .textContent();
    const actualDate = OrderDateText?.split(" ")[0];
    expect(actualDate).toBe(orderDate.trim());
    const frequencyQuantity = await this.getPatientProfileLocators()
      .frequencyList.nth(0)
      .textContent();
    expect(frequencyQuantity).toBe(frequencyQty.trim());
    const InvoiceNumber = await this.getPatientProfileLocators()
      .last5Invoice.nth(0)
      .textContent();
    expect(InvoiceNumber).toBe(invoiceNumber.trim());
  }

  async salesMedicineWithScheduleDays(
    patient: string,
    contact: string,
    scheduleDays: number,
    successMsg: string
  ) {
    await this.addAndGetPatientWithContactNumber(patient, contact);
    await this.getSalesBillFooterLocators().nextOrderDays.isVisible();
    await this.getSalesBillFooterLocators().nextOrderDays.click();
    await this.getSalesBillFooterLocators().nextOrderDays.fill(
      scheduleDays.toString()
    );
    const saveResponsePromise = this.page.waitForResponse(
      (response) =>
        response.url().includes("/service/private/v0/scheduled/order/save") &&
        response.status() === 200
    );
    await this.page.keyboard.press("Control+S");
    const saveResponse = await saveResponsePromise;
    const saveResponseData = await saveResponse.json();
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "visible",
    });
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(
      successMsg
    );
    return saveResponseData.result;
  }

  async validateScheduleOrderColumns(options: string[]) {
    await this.page.keyboard.press("Alt+4");
    await this.page.waitForSelector(patientProfileSelector.COLUMNS_LIST, {
      state: "visible",
    });
    const columnHeaders = this.getPatientProfileLocators().columnsList;
    const columnHeadersCount = await columnHeaders.count();
    expect(columnHeadersCount).toBeGreaterThan(0);
    for (let i = 0; i < columnHeadersCount; i++) {
      const columnHeader = await columnHeaders.nth(i).textContent();
      expect(columnHeader).toBe(options[i]);
    }
  }

  async verifyValuesOnScheduleOrder(
    id: string,
    scheduleStartDate: string,
    scheduleEndDate: string,
    productName: string
  ) {
    const scheduleId = await this.getPatientProfileLocators()
      .scheduleOrderId.nth(0)
      .textContent();
    expect(scheduleId).toBe(id.trim());
    const ScheduleStartDate = await this.getPatientProfileLocators()
      .scheduleStartDate.nth(0)
      .textContent();
    const startDate = ScheduleStartDate?.split(" ")[0];
    expect(startDate).toBe(scheduleStartDate.trim());
    const ScheduleEndDate = await this.getPatientProfileLocators()
      .scheduleEndDate.nth(0)
      .textContent();
    const endDate = ScheduleEndDate?.split(" ")[0];
    expect(endDate).toBe(scheduleEndDate.trim());
    const scheduleProducts = await this.getPatientProfileLocators()
      .scheduleProduct.nth(0)
      .textContent();
    expect(scheduleProducts).toBe(productName.trim());
  }

  async verifyPromiseOrderMedicineSearch(medicineName: string) {
    await this.page
      .getByTestId(salesPromiseOrderLocator.PROMISE_ORDER_PRODUCT_INPUT)
      .fill(medicineName);
    await this.page
      .getByTestId(salesPromiseOrderLocator.PROMISE_ORDER_CONTAINER)
      .click();
    await this.page.waitForLoadState("networkidle");
    await this.page
      .getByTestId(
        salesPromiseOrderLocator.PROMISE_ORDER_PRODUCT_GRID_FIRST_ROW
      )
      .click();

    const medicineElement = this.page.getByTestId(
      salesPromiseOrderLocator.PROMISE_ORDER_MEDICINE_GRID_FIRST_ROW
    );
    await medicineElement.waitFor({ state: "visible" });
    const normalize = (s: string) =>
      s.replace(/[^0-9A-Za-z]/g, "").toUpperCase();

    const actualText = (await medicineElement.textContent()) ?? "";
    const expectedText = medicineName;

    expect(normalize(actualText)).toBe(normalize(expectedText));
  }

  async verifyColumnsOnActivePromiseOrder(options: string[]) {
    await this.page.keyboard.press("Alt+3");
    await this.page.waitForSelector(patientProfileSelector.COLUMNS_LIST, {
      state: "visible",
    });
    const columnHeaders = this.getPatientProfileLocators().columnsList;
    const columnHeadersCount = await columnHeaders.count();
    expect(columnHeadersCount).toBeGreaterThan(0);
    for (let i = 0; i < columnHeadersCount; i++) {
      const columnHeader = await columnHeaders.nth(i).textContent();
      expect(columnHeader).toBe(options[i]);
    }
  }

  async verifyValuesOnActivePromiseOrder(
    medicine: string,
    orderDate: string,
    quantity: string,
    looseQty: string,
    status: string
  ) {
    const medicineName = await this.getPatientProfileLocators()
      .productList.nth(0)
      .textContent()
    expect(medicineName).toBe(medicine.trim())
    const OrderDateText = await this.getPatientProfileLocators()
      .promiseOrderDate.nth(0)
      .textContent()
    const actualDate = OrderDateText?.split(' ')[0]
    expect(actualDate).toBe(orderDate.trim())
    const Quantity = await this.getPatientProfileLocators()
      .quantity.nth(0)
      .textContent()
    expect(Quantity).toBe(quantity.trim())
    const looseQuantity = await this.getPatientProfileLocators()
      .loose.nth(0)
      .textContent()
    expect(looseQuantity).toBe(looseQty.trim())
    const statusText = await this.getPatientProfileLocators()
      .status.nth(0)
      .textContent()
    expect(statusText).toBe(status.trim())
  }

  async verifyPromiseOrderWarningMsg(warningMsg: string) {
    await this.page.keyboard.press('Alt+3')
    await this.page.waitForSelector(patientProfileSelector.COLUMNS_LIST, {
      state: 'visible'
    })
    await this.getPatientProfileLocators().productList.nth(0).click()
    await this.page.keyboard.press('Control+S')
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: 'visible'
    })
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(
      warningMsg
    )
  }

  async verifyPromiseOrderResolveMsg(warningMsg: string) {
    await this.page.keyboard.press('Alt+3')
    await this.page.waitForSelector(patientProfileSelector.COLUMNS_LIST, {
      state: 'visible'
    })
    await this.getPatientProfileLocators().promiseOrderCheckbox.nth(1).click()
    await this.page.keyboard.press('Control+S')
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: 'visible'
    })
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(
      warningMsg
    )
  }

  async verifyPromiseOrderDeleteMsg(warningMsg: string) {
    await this.page.keyboard.press('Alt+3')
    await this.page.waitForSelector(patientProfileSelector.COLUMNS_LIST, {
      state: 'visible'
    })
    await this.getPatientProfileLocators().promiseOrderCheckbox.nth(1).click()
    await this.page.keyboard.press('Delete')
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: 'visible'
    })
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(
      warningMsg
    )
  }

  async verifyPromiseOrderWarningMsgForDelete(warningMsg: string) {
    await this.page.keyboard.press('Alt+3')
    await this.page.waitForSelector(patientProfileSelector.COLUMNS_LIST, {
      state: 'visible'
    })
    await this.getPatientProfileLocators().productList.nth(0).click()
    await this.page.keyboard.press('Delete')
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: 'visible'
    })
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(
      warningMsg
    )
  }
  private async verifyGridField(locator: string, regexPattern: RegExp) {
    const fieldLocator = this.page.locator(locator)
    await fieldLocator.first().waitFor({ state: 'attached' })
    await expect(fieldLocator).toHaveCount(1)
    const fieldValue = (await fieldLocator.first().textContent())!.trim()
    expect(fieldValue).toMatch(regexPattern)
  }

  async verifyBatchAndExpiryDetails() {
    await this.verifyGridField(salesGridLocator.BATCH_NUMBER, /^[A-Z0-9]+$/)
    await this.verifyGridField(
      salesGridLocator.BATCH_EXPIRY,
      /^(0[1-9]|1[0-2])\/\d{2}$/
    )
  }

  async verifySalesQuantityInputConfig(maxSalesQuantity: number) {
    const autoComplete =
      this.getSearchAndAddMedicineLocator().sales_medicine_autocomplete
    await autoComplete.waitFor({ state: 'visible' })
    await this.getSearchAndAddMedicineLocator().medicine_details.click()
    await this.page.keyboard.press('Enter')
    await this.page.waitForLoadState('networkidle')
    const qtyInput = this.getSearchAndAddMedicineLocator().qtyInput
    await qtyInput.click()
    await this.page.keyboard.press('Control+A')
    await this.page.keyboard.press('Backspace')
    await this.page.keyboard.type((maxSalesQuantity + 1).toString())
    await this.page.keyboard.press('Tab')
    await this.page.waitForLoadState('networkidle')
    await this.page.keyboard.press('Shift+Tab')
  }

  async verifyExtraDiscountConfig() {
    const viewDiscount = this.page.getByTestId(
      configLocator.CONFIG_SALES_DISCOUNT_SETTINGS
    )
    if (await viewDiscount.isChecked()) {
      const extraDiscount = this.page.getByTestId(
        configLocator.CONFIG_SALES_EDIT_ADDITIONAL_DISCOUNT
      )
      if (await extraDiscount.isChecked()) {
        return true
      } else {
        return false
      }
    } else {
      return false
    }
  }

  async enableExtraDiscountConfig(isExtraDiscountEnabled: boolean) {
    if (!isExtraDiscountEnabled) {
      const viewDiscount = this.page.getByTestId(
        configLocator.CONFIG_SALES_DISCOUNT_SETTINGS
      )
      if (await viewDiscount.isChecked()) {
        const extraDiscount = this.page.getByTestId(
          configLocator.CONFIG_SALES_EDIT_ADDITIONAL_DISCOUNT
        )
        if (!(await extraDiscount.isChecked())) {
          await extraDiscount.click({ force: true })
          await this.page.waitForLoadState('networkidle')
          await this.page
            .getByTestId(configLocator.CONFIG_SALES_DISCOUNT_SETTINGS_MODAL)
            .click()
        }
      } else {
        await viewDiscount.click({ force: true })
        await this.page.waitForLoadState('networkidle')
        await this.page
          .getByTestId(configLocator.CONFIG_SALES_DISCOUNT_SETTINGS_MODAL)
          .click()
        const extraDiscount = this.page.getByTestId(
          configLocator.CONFIG_SALES_EDIT_ADDITIONAL_DISCOUNT
        )
        if (!(await extraDiscount.isChecked())) {
          await extraDiscount.click({ force: true })
          await this.page.waitForLoadState('networkidle')
          await this.page
            .getByTestId(configLocator.CONFIG_SALES_DISCOUNT_SETTINGS_MODAL)
            .click()
        }
      }
    }
  }
  async extraDiscountOnSalesBill(discount: number) {
    await this.getConfigLocator().salesAdditionalDiscountInput.click()
    await this.getConfigLocator().salesAdditionalDiscountInput.fill(
      discount.toString()
    )
    await this.page.waitForLoadState('networkidle')
    await expect(
      this.getConfigLocator().salesBillAdditionalDiscount
    ).toHaveText('₹' + discount.toFixed(2))
  }
  async verifyExtraDiscountIsDeductedFromTotal(discount: number) {
    const autoComplete =
      this.getSearchAndAddMedicineLocator().sales_medicine_autocomplete
    await autoComplete.waitFor({ state: 'visible' })
    await this.getSearchAndAddMedicineLocator().medicine_details.click()
    await this.page.keyboard.press('Enter')
    await this.page.waitForLoadState('networkidle')
    const totalAmount = await this.getTotalAmount()
    await this.extraDiscountOnSalesBill(discount)
    const totalAmountAfterDiscount =
      await this.getFooterLocators().roundedTotal.textContent()
    const reqAmount = totalAmountAfterDiscount!.replace(/[₹,]/g, '').trim()
    expect(Number(reqAmount)).toBe(Number(totalAmount) - discount)
  }


  async verifyMaximumDiscountToastVisible(maximumDiscount: number) {
    await this.page.getByTestId(salesActorLocator.DISCOUNT_INPUT).click();
    await this.page
      .getByTestId(salesActorLocator.DISCOUNT_INPUT)
      .fill(`${maximumDiscount + 1}.00`);
    await expect(
      this.page
        .locator("div")
        .filter({ hasText: "Maximum discount cannot be" })
        .nth(2)
    ).toBeVisible();
  }


  async verifyInvoiceFieldtobeFocusedonAltIpress() {
    await this.page.getByTestId(salesActorLocator.INVOICE_INPUT).focus();
    await this.page.keyboard.down("Alt");
    await this.page.keyboard.press("i");
    await this.page.keyboard.up("Alt");
    await expect(
      this.page.getByTestId(salesActorLocator.INVOICE_INPUT)
    ).toBeFocused();
  }

  async verifySearchSubstituesSlideOpen() {
    await this.page.keyboard.down("Alt");
    await this.page.keyboard.press("s");
    await this.page.keyboard.up("Alt");
    await expect(
      this.page
        .getByTestId(searchSubstitueAutoComplete.SEARCH_SUBSTITUTE_AUTOCOMPLETE)
        .locator("div")
        .filter({ hasText: "Change BatchEnterQuick" })
        .first()
    ).toBeVisible();
  }

  async verifyapplyDiscountThroughInputField() {
    await this.page
      .getByTestId(searchAndAddMedicine.FIRST_MEDICINE_DETAIL)
      .click();
    await this.page.keyboard.press("Enter");
    const randomDiscount = Math.floor(Math.random() * 100);
    await this.page.getByTestId(salesActorLocator.DISCOUNT_INPUT).click();
    await this.page
      .getByTestId(salesActorLocator.DISCOUNT_INPUT)
      .fill(randomDiscount.toString());
    await this.page.getByTestId(salesActorLocator.DISCOUNT_INPUT).press("Tab");
    await expect(this.page.getByText(`${randomDiscount}.00`)).toBeVisible();
  }

  async verifySellingPriceCalculatedCorrectlyBasedOnDiscount() {
    const priceValueRaw = await this.page
      .getByTestId(salesGridLocator.SALES_MEDICINE_GRID_CELL)
      .nth(2)
      .textContent();
    if (!priceValueRaw) {
      throw new Error("Failed to read MRP from the grid.");
    }
    const priceValue = parseFloat(priceValueRaw.replace(/[^\d.]/g, ""));
    if (isNaN(priceValue)) {
      throw new Error("MRP is not a valid number.");
    }
    const randomDiscount = Math.floor(Math.random() * 100);
    await this.page.getByTestId(salesActorLocator.DISCOUNT_INPUT).click();
    await this.page
      .getByTestId(salesActorLocator.DISCOUNT_INPUT)
      .fill(randomDiscount.toString());
    await this.page.getByTestId(salesActorLocator.DISCOUNT_INPUT).press("Tab");
    const expectedSP = parseFloat(
      (priceValue * (1 - randomDiscount / 100)).toFixed(2)
    );
    const sellingPrice = await this.page
      .getByTestId(salesGridLocator.SELLING_PRICE)
      .textContent();
    expect(sellingPrice).toEqual(expectedSP.toFixed(2));
  }

  async verifyGridTotalMatchesBillSummary() {
    const gridTotalText = await this.page
      .getByTestId(salesGridLocator.SALES_MEDICINE_GRID_CELL)
      .nth(5)
      .textContent();
    const gridTotal = gridTotalText?.replace(/[^\d.]/g, "");
    const summaryTotalText = await this.page
      .getByTestId(billSummarySelectors.TOTAL_BILL_AMOUNT)
      .textContent();
    const summaryTotal = summaryTotalText?.replace(/[^\d.]/g, "");
    await expect(gridTotal).toEqual(summaryTotal);
  }

  async verifyPatientDetailsOnPatientAutocomplete(patient: any) {
    const gender = patient.gender === '1' ? 'Male' : patient.gender === '2' ? 'Female' : 'Other';
    const dob = new Date(patient.dob).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
    await this.getSalesActorLocator().patient_input.fill(patient.patientName);
    await expect(this.getPatientAutocompleteLocator().patient_partial_details_value_address).toContainText(patient.patientAddress);
    await expect(this.getPatientAutocompleteLocator().patient_partial_details_value_email).toContainText(patient.patientEmail);
    await expect(this.getPatientAutocompleteLocator().patient_partial_details_value_gender).toContainText(gender);
    await expect(this.getPatientAutocompleteLocator().patient_partial_details_value_dob).toContainText(dob);
  }

  async verifyPatientDetails(patient: any) {
    const gender = patient.gender === '1' ? 'Male' : patient.gender === '2' ? 'Female' : 'Other';
    const dob = new Date(patient.dob).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
    const fieldValidations = [
      { locator: this.getPatientEditLocator().editPatientNameInput, value: patient.patientName },
      { locator: this.getPatientEditLocator().editPatientNumberInput, value: patient.patientPhone },
      { locator: this.getPatientEditLocator().editPatientIdentifierInput, value: patient.patientIdentifier },
      { locator: this.getPatientEditLocator().editPatientEmailInput, value: patient.patientEmail },
      { locator: this.getPatientEditLocator().editPatientAddressInput, value: patient.patientAddress },
      { locator: this.getPatientEditLocator().editPatientGenderInput, value: gender },
      { locator: this.getPatientEditLocator().editPatientDobInput, value: dob },
      { locator: this.getPatientEditLocator().editPatientAgeInput, value: patient.age },
      { locator: this.getPatientEditLocator().editPatientGstinInput, value: patient.gstin },
      { locator: this.getPatientEditLocator().editPatientDiscountInput, value: patient.discPer.toFixed(2) },
      { locator: this.getPatientEditLocator().editPatientCreditLimitInput, value: patient.creditLimit.toString() }
    ];
    await Promise.all(
      fieldValidations.map(({ locator, value }) => 
        expect(locator).toHaveValue(value)
      )
    );
  }

  async verifyGstinValidation(gstin: string) {
    await this.verifyPatientNameAutoPopulated();
    await this.getPatientEditLocator().editPatientGstinInput.fill(gstin);
    await this.getPatientEditLocator().editPatientSaveButton.click();
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: 'visible' });
    await this.verifyToastMessage(this.getErrorList().invalidGstinErrorMessage);
  }


  async validateDoctorPhoneNumber(patientName: string) {
    await this.openDoctorList(
      patientName,
      true
    )
    await this.getDoctorLocator().add_doctor_button.click()
    await this.page.keyboard.press('Enter')
    await this.page.waitForLoadState('networkidle')
   await this.getDoctorLocator().edit_doctor_mobile_input.locator('input').click();
   await this.getDoctorLocator().edit_doctor_mobile_input.locator('input').fill('1000')
    await this.getDoctorLocator().edit_doctor_save_button.click();
   await expect(this.page.getByText(errorMessageList().getDoctorMobileErrorMessage)).toBeVisible();
   await this.page.keyboard.press('Escape')
   await this.page.keyboard.press('Escape')
  }

  async verifyProductTotalAfterDiscount(discPercent: number) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: "hidden", });
    await scrollHorizontally(this.page, 1000);
    await this.page.keyboard.press("Alt+F");
    await this.page.waitForSelector(salesBillFooterSelectors.DISCOUNT_PERCENT, { state: "visible", });
    await this.getSalesBillFooterLocators().discountPercent.isVisible();
    await this.getSalesBillFooterLocators().discountPercent.click();
    await this.getSalesBillFooterLocators().discountPercent.fill(discPercent.toString());
    await this.page.keyboard.press("Tab");
    const mrpText = await this.getSearchAndAddMedicineLocator().productTotal.nth(2).textContent();
    const mrpPrice = parseFloat(mrpText ?? '0');
    console.log('MRP Is: ', mrpPrice);
    const discountAmount = (mrpPrice * discPercent) / 100;
    const total = mrpPrice - discountAmount;
    console.log('Discount Amount: ', discountAmount);
    console.log('Total After Discount: ', total);
    const productTotal = await this.getSearchAndAddMedicineLocator().productTotal.nth(5).textContent();
    console.log('Product Total Is: ', productTotal);
    expectRoundedTextMatch(productTotal, total, {
      removeTrailingZeros: true,
      roundTo: 2,
    });
  }

  async verifyMaxDiscountIsSetFromProductInfo(maxDiscount: number) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: "hidden", });
    await this.page.keyboard.press("Control+I");
    await this.page.keyboard.press("Alt+4");
    await expect(this.getProductInfoLocators().medicineMaxDiscount).toBeVisible();
    await this.getProductInfoLocators().medicineMaxDiscount.click();
    await this.getProductInfoLocators().medicineMaxDiscount.fill(maxDiscount.toString());
    await expect(this.getProductInfoLocators().medicineMaxDiscount).toHaveValue(maxDiscount.toString());
    await this.page.keyboard.press("Control+S");
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.PRODUCT_UPDATE_SUCCESS_TOAST_MSG);
    await this.commonFieldPage.getCommonLocators().searchField.nth(1).click();
    await this.page.keyboard.press("Delete");
  }

  async verifyMedicineLevelDiscountIsAppliedOnRowLevel(discPercent: number) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.waitForSelector(salesBillFooterSelectors.DISCOUNT_PERCENT, {
      state: "visible",
    });
    await this.getSalesBillFooterLocators().discountPercent.isVisible();
    await this.getSalesBillFooterLocators().discountPercent.click();
    await this.getSalesBillFooterLocators().discountPercent.fill('15');
    await this.page.keyboard.press("Tab");
    const discPer = await this.getSearchAndAddMedicineLocator()
      .orderList.locator(searchAndAddMedicine.ORDER_LIST_COLUMN(this.discPer))
      .innerText();
    expectRoundedTextMatch(discPer, discPercent, {
      removeTrailingZeros: true,
      roundTo: 2,
    });
  }

  async verifyFieldIsDisabledOnMarginSection() {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: "hidden", });
    await this.page.keyboard.press("Control+I");
    await this.page.keyboard.press("Alt+4");
    await expect(this.getProductInfoLocators().medicineHSNCode).toBeVisible();
    await expect(this.getProductInfoLocators().medicineHSNCode).toBeEnabled();
    await expect(this.getProductInfoLocators().medicineMarkupPrice).toBeVisible();
    await expect(this.getProductInfoLocators().medicineMarkupPrice).toBeDisabled();
    await expect(this.getProductInfoLocators().medicineSellingPrice).toBeVisible();
    await expect(this.getProductInfoLocators().medicineSellingPrice).toBeDisabled();
    await expect(this.getProductInfoLocators().medicineDiscount).toBeVisible();
    await expect(this.getProductInfoLocators().medicineDiscount).toBeDisabled();
    await this.page.keyboard.press("Escape");
  }

  async verifyWarningMsgForMaximumStock() {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: "hidden", });
    await this.page.keyboard.press("Control+I");
    await this.page.keyboard.press("Alt+2");
    await expect(this.getProductInfoLocators().productMinStock).toBeVisible();
    await this.getProductInfoLocators().productMinStock.click();
    await this.getProductInfoLocators().productMinStock.fill('2');
    await this.getProductInfoLocators().productMaxStock.click();
    await this.getProductInfoLocators().productMaxStock.fill('1');
    await expect(this.getProductInfoLocators().productMaxStock).toHaveValue('1');
    await this.page.keyboard.press("Control+S");
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.MAXIMUM_STOCK_WARNING_MSG);
    await this.page.keyboard.press("Escape");
  }

  //This function will fail because i fetching the value from response and validation it  on UI ,since field is disabled ,value is not present in dom.
  async verifyDataOnMarginSection(hsn: string, markup: string, sp: string, discPer: string) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: "hidden", });
    await this.page.keyboard.press("Control+I");
    await this.page.keyboard.press("Alt+4");
    await this.page.waitForTimeout(1000); //If we dont wait for 1 sec it will fail
    const hsnCode = await this.getProductInfoLocators().medicineHSNCode.getAttribute("value");
    expect(hsnCode ?? "").toBe(hsn ?? "");

    const normalize = (val) => (val === "" || val == null) ? "0" : String(val);

    const markUp = await this.getProductInfoLocators().medicineMarkupPrice.inputValue();
    const expectedMarkup = markup ?? "";
    const normalizedMarkup = markUp === "Auto Detected" ? "" : markUp;
    expect(normalize(normalizedMarkup)).toBe(normalize(expectedMarkup));

    const sellingPrice = await this.getProductInfoLocators().medicineSellingPrice.inputValue();
    const expectedSellingPrice = sp ?? "";
    const normalizedSellingPrice = sellingPrice === "Auto Detected" ? "" : sellingPrice;
    expect(normalize(normalizedSellingPrice)).toBe(normalize(expectedSellingPrice));

    const discountPercent = await this.getProductInfoLocators().medicineDiscount.inputValue();
    const expectedDiscount = discPer ?? "";  // "" if null from API
    //  Normalize UI "Auto Detected" to "" if needed
    const normalizedDiscount = discountPercent === "Auto Detected" ? "" : discountPercent;
    expect(normalize(normalizedDiscount)).toBe(normalize(expectedDiscount));
    await this.page.keyboard.press("Escape");
  }

  async updateAndVerifyGeneralDetailsOfProduct(
    medicineName: string,
    shortName: string,
    gst: number,
    rack: string,
    minimumStock: number,
    maximumStock: number) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: "hidden", });
    await this.page.keyboard.press("Control+I");
    await this.page.keyboard.press("Alt+2");
    await this.getProductInfoLocators().productShortCode.fill(shortName);
    await expect(this.getProductInfoLocators().productShortCode).toHaveValue(shortName);
    await this.getProductInfoLocators().productGST.click();
    await this.getSalesBillFooterLocators().paymentModeOptions.nth(4).click();
    await this.getProductInfoLocators().productCess.fill(gst.toString());
    await this.getProductInfoLocators().productDeduction.fill(gst.toString());
    await this.getProductInfoLocators().productRack.fill(rack);
    await this.getProductInfoLocators().productMinStock.fill(minimumStock.toString());
    await this.getProductInfoLocators().productMaxStock.fill(maximumStock.toString());
    await this.getProductInfoLocators().productSalesIncentive.fill(gst.toString());
    await expect(this.getProductInfoLocators().productSalesIncentive).toHaveValue(gst.toString());
    await this.page.keyboard.press("Control+S");
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.PRODUCT_UPDATE_SUCCESS_TOAST_MSG);
    await this.commonFieldPage.getCommonLocators().searchField.nth(1).click();
    await this.page.keyboard.press("Delete");
    await this.searchAndGetmedicine(medicineName);
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: "hidden", });
    await this.page.keyboard.press("Control+I");
    await this.page.keyboard.press("Alt+2");
    await expect(this.getProductInfoLocators().productShortCode).toHaveValue(shortName);
    await expect(this.getProductInfoLocators().productGST).toHaveValue(`${GSTVALUE.NETGST}%`);
    await expect(this.getProductInfoLocators().productCess).toHaveValue(gst.toString());
    await expect(this.getProductInfoLocators().productDeduction).toHaveValue(gst.toString());
    await expect(this.getProductInfoLocators().productRack).toHaveValue(rack);
    await expect(this.getProductInfoLocators().productMinStock).toHaveValue(minimumStock.toString());
    await expect(this.getProductInfoLocators().productMaxStock).toHaveValue(maximumStock.toString());
    await expect(this.getProductInfoLocators().productSalesIncentive).toHaveValue(gst.toString());
    await this.page.keyboard.press("Escape");
  }

  async verifyProductDrawerNotOpenWithoutFocus() {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: "hidden", });
    await this.getSalesBillFooterLocators().doctorName.click();
    await this.page.keyboard.press("Control+I");
    await expect(this.getProductInfoLocators().productInfoHeader).not.toBeVisible();
  }

  async verifyProductItemTypeAndPackingQuantityDisabled() {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: "hidden", });
    await this.page.keyboard.press("Control+I");
    await this.page.keyboard.press("Alt+2");
    await expect(this.getProductInfoLocators().productItemType).toBeDisabled();
    await expect(this.getProductInfoLocators().productPackingQuantity).toBeDisabled();
    await this.page.keyboard.press("Escape");
  }

  async verifyLooseColumnEditableWhenCheckboxChecked(medicineName: string) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: "hidden", });
    await this.page.keyboard.press("Control+I");
    await this.page.keyboard.press("Alt+2");
    await expect(this.getProductInfoLocators().productIsLooseCheckbox).toBeVisible();
    //await this.page.waitForTimeout(1000); //If wait is not used this function will fail
    const checkbox = this.page.locator('#edit_product_is_loose');
    const isChecked = await checkbox.isChecked();
    if (!isChecked) {
      await this.getProductInfoLocators().productIsLooseCheckbox.click();
      await expect(checkbox).toBeChecked();
    }
    await this.page.keyboard.press('Control+S');
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.PRODUCT_UPDATE_SUCCESS_TOAST_MSG);
    await this.commonFieldPage.getCommonLocators().searchField.nth(1).click();
    await this.page.keyboard.press("Delete");
    await this.searchAndGetmedicine(medicineName);
    await expect(this.getSearchAndAddMedicineLocator().orderList.locator(searchAndAddMedicine.ORDER_LIST_COLUMN(this.loose))).toBeEditable();
  }

  async verifyLooseColumnIsDisabledWhenCheckboxUnchecked(medicineName: string) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: "hidden", });
    await this.page.keyboard.press("Control+I");
    await this.page.keyboard.press("Alt+2");
    await expect(this.getProductInfoLocators().productIsLooseCheckbox).toBeVisible();
    await this.page.waitForTimeout(1000);
    const checkbox = this.page.locator('#edit_product_is_loose');
    const isChecked = await checkbox.isChecked();
    if (isChecked) {
      await this.getProductInfoLocators().productIsLooseCheckbox.click();
      await expect(checkbox).not.toBeChecked();
    }
    await this.page.keyboard.press('Control+S');
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.PRODUCT_UPDATE_SUCCESS_TOAST_MSG);
    await this.commonFieldPage.getCommonLocators().searchField.nth(1).click();
    await this.page.keyboard.press("Delete");
    await this.searchAndGetmedicine(medicineName);
    await expect(this.getPatientProfileLocators().loose).not.toBeEditable();
  }

  async verifyDataOnMergeProduct(medicineName: string) {
    const medicine = await this.commonFieldPage.getCommonLocators().searchField.nth(1).allInnerTexts();
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: "hidden", });
    await this.page.keyboard.press("Control+I");
    await this.getProductInfoLocators().productInfoHeader.waitFor({ state: "visible" });
    await this.getProductInfoLocators().productInfoHeader.click();
    await this.page.keyboard.press("Control+G");
    await this.page.waitForSelector(productInfoSelectors.MERGE_PRODUCT_HEADER, { state: "visible", });
    await expect(this.getProductInfoLocators().mergeProductHeader).toHaveText(constantData.MERGE_PRODUCT_MODAL_TITLE);
    await expect(this.getProductInfoLocators().mergeSourceMedicine).toBeVisible();
    await expect(this.getProductInfoLocators().mergeSourceMedicine).toHaveValue(medicineName);
    await expect(this.getProductInfoLocators().mergeSourceMedicine).not.toBeEditable();
    await expect(this.getProductInfoLocators().mergeTargetMedicine).toBeVisible();
    await expect(this.getProductInfoLocators().mergeProductButton).toBeVisible();
  }

  async verifyDataAndColumnOnTransactionsSection(
    options: string[],
    distributorName: string[],
    landingPrice: number[],
    mrp: number[],
    invoice: string[]
  ) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: "hidden" });
    await this.page.keyboard.press("Control+I");
    await this.getProductInfoLocators().productInfoHeader.waitFor({ state: "visible" });
    // Verify column headers
    await expect(this.getProductInfoLocators().distributorColumn).toHaveText(options[0]);
    await expect(this.getProductInfoLocators().landingPriceColumn).toHaveText(options[1]);
    await expect(this.getProductInfoLocators().mrpColumn.first()).toHaveText(options[2]);
    await expect(this.getProductInfoLocators().invoiceColumn).toHaveText(options[3]);
    // Convert number arrays to string arrays
    const landingPriceStrings = landingPrice.map(p => p.toString());
    const mrpStrings = mrp.map(p => p.toString());
    // Verify rows (assuming equal length and order)
    await expect(this.getProductInfoLocators().distributorRows).toHaveText(distributorName);
    await expect(this.getProductInfoLocators().landingPriceRows).toHaveText(landingPriceStrings);
    const actualMrp = (await this.getProductInfoLocators().mrpRows.allTextContents()).slice(0, mrp.length).map(t => t.trim());
    expect(actualMrp).toEqual(mrpStrings);
    await expect(this.getProductInfoLocators().invoiceRows).toHaveText(invoice);
  }

  async verifyDataAndColumnOnSubstituteSection(
    options: string[],
    productName: string[],
    manufacturer: string[],
    packing: string[],
    category: string[],
    rack: string[],
    mrp: number[],
    batchExpiry: string[],
    currQuantity: number[],
  ) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: "hidden" });
    await this.page.keyboard.press("Control+I");
    await this.page.keyboard.press("Alt+3");
    await expect(this.getProductInfoLocators().columnList.first()).toBeVisible();

    const columnHeaders = this.getProductInfoLocators().columnList;
    const columnHeadersCount = await columnHeaders.count();
    expect(columnHeadersCount).toBeGreaterThan(0);
    for (let i = 0; i < columnHeadersCount; i++) {
      const columnHeader = await columnHeaders.nth(i).textContent();
      expect(columnHeader).toBe(options[i]);
    }
    // Normalize expected MRP: Convert number to string with 2 decimals, but '0' stays '0.00'
    const mrpStrings = mrp.map(p => (p === 0 ? '0.00' : p.toFixed(2)));
    // Normalize actual MRP from UI: Trim, force 2 decimals if needed
    const actualMrpRaw = await this.getProductInfoLocators().mrpRows.allTextContents();
    const actualMrp = actualMrpRaw.slice(0, mrp.length).map(text => {
      const t = text.trim();
      // Convert '0' or '0.00' in UI to '0.00' for consistent comparison
      if (t === '0' || t === '0.00') return '0.00';
      // Otherwise, parse float and format to 2 decimals
      const num = parseFloat(t);
      return isNaN(num) ? t : num.toFixed(2);
    });
    // Compare normalized arrays
    expect(actualMrp).toEqual(mrpStrings);
    // For product names and quantities, slice and trim like before
    const actualProductNames = (await this.getProductInfoLocators().productRows.allTextContents())
      .slice(0, productName.length)
      .map(text => text.trim());
    expect(actualProductNames).toEqual(productName);
    await expect(this.getProductInfoLocators().manufacturerRows).toHaveText(manufacturer);
    await expect(this.getProductInfoLocators().packRows).toHaveText(packing);
    await expect(this.getProductInfoLocators().categoryRows).toHaveText(category);
    await expect(this.getProductInfoLocators().rackRows).toHaveText(rack);
    const actualExpiry = (await this.getProductInfoLocators().expiryRows.allTextContents()).slice(0, batchExpiry.length).map(text => text.trim());
    expect(actualExpiry).toEqual(batchExpiry);
    const currQuantityStrings = currQuantity.map(p => p.toString());
    const actualCurrQty = (await this.getProductInfoLocators().stockRows.allTextContents())
      .slice(0, currQuantityStrings.length)
      .map(text => text.trim());
    expect(actualCurrQty).toEqual(currQuantityStrings);
  }

  async validateMergeProductDrawerIsOpen() {
    const medicine = await this.commonFieldPage.getCommonLocators().searchField.nth(1).allInnerTexts();
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: "hidden", });
    await this.page.keyboard.press("Control+I");
    await this.getProductInfoLocators().productInfoHeader.waitFor({ state: "visible" });
    await this.getProductInfoLocators().productInfoHeader.click();
    await this.page.keyboard.press("Control+G");
    await this.page.waitForSelector(productInfoSelectors.MERGE_PRODUCT_HEADER, { state: "visible", });
    await expect(this.getProductInfoLocators().mergeProductHeader).toHaveText(constantData.MERGE_PRODUCT_MODAL_TITLE);
    await this.page.keyboard.press("Escape");
  }

  async validateToastMsgForUpdateProduct() {
    const medicine = await this.commonFieldPage.getCommonLocators().searchField.nth(1).allInnerTexts();
    console.log('medicine Name Is: ', medicine);
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: "hidden", });
    await this.page.keyboard.press("Control+I");
    await this.getProductInfoLocators().productInfoHeader.waitFor({ state: "visible" });
    //await this.page.waitForTimeout(1000);  If wait is not used this function will fail
    await this.getProductInfoLocators().productInfoHeader.click();
    await this.page.keyboard.press("Control+S");
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.PRODUCT_UPDATE_SUCCESS_TOAST_MSG);
    await this.page.keyboard.press("Escape");
  }

  async validateToastMsgForShortbook() {
    const medicine = await this.commonFieldPage.getCommonLocators().searchField.nth(1).allInnerTexts();
    console.log('medicine Name Is: ', medicine);
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: "hidden", });
    await this.page.keyboard.press("Control+I");
    await this.getProductInfoLocators().productInfoHeader.waitFor({ state: "visible" });
    //await this.page.waitForTimeout(1000);  If wait is not used this function will fail
    await this.getProductInfoLocators().productInfoHeader.click();
    await this.page.keyboard.press("Control+O");
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.SHORT_BOOK_SUCCESS_TOAST_MSG);
    await this.page.keyboard.press("Escape");
  }

   async verifyProductInfoDrawerIsOpen(productName: string) {
    const medicine = await this.commonFieldPage.getCommonLocators().searchField.nth(1).allInnerTexts();
    console.log('medicine Name Is: ', medicine);
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: "hidden", });
    await this.page.keyboard.press("Control+I");
    await this.getProductInfoLocators().productInfoHeader.waitFor({ state: "visible" });
    await expect(this.getProductInfoLocators().productInfoHeader).toContainText(productName);
    await this.page.keyboard.press("Escape");
  }

  async validateToastForInvalidPrescriptionUpload(patientName: string) {
    await this.addAndGetPatient(patientName);
    await this.getSalesBillFooterLocators().patientName.click();
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.getSalesBillFooterLocators().prescription.click();
    await expect(
      this.getPrescriptionLocators().uploadPrescriptionButton
    ).toBeVisible();
    await expect(
      this.getPrescriptionLocators().uploadPrescriptionButton
    ).toBeEnabled();
    await this.getPrescriptionLocators().fileInput.setInputFiles(
      "./src/test-data/TestPrescription...jpg"
    );
    await expect(this.commonFieldPage.getCommonLocators().toastMsg).toHaveText(constantData.INVALID_PRESCRIPTION_TOAST_MSG);
    await this.page.keyboard.press("Escape");
  }

  async verifyUserIsAbleToSetCreditLimit(
  ) {
    await this.page.waitForLoadState("networkidle");
    await this.addPaymentMode(PaymentMode.CREDIT);
    const totalAmount =
      await this.getFooterLocators().roundedTotal.textContent();
    const totalAmountValue = totalAmount!.replace(/[₹,]/g, "").trim();
    const totalAmountNumber = parseFloat(totalAmountValue);
    const creditLimit = totalAmountNumber + 1000;
    await this.page.keyboard.press("Control+S");
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.getPatientEditLocator().creditLimitInput.isVisible();
    await this.getPatientEditLocator().creditLimitInput.click();
    await this.getPatientEditLocator().creditLimitInput.fill(
      creditLimit.toString()
    );
    await expect(this.getPatientEditLocator().creditLimitInput).toHaveValue(
      creditLimit.toString()
    );
    await this.page.keyboard.press("Control+S");
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, { state: "hidden", });
    await this.page.locator(commonLocator.SEARCH_INPUT_DIV).nth(1).waitFor({ state: "hidden" });
    await this.commonFieldPage.getCommonLocators().searchField.nth(0).click();
    await this.getSalesBillFooterLocators().patientEditIcon.click();
    //await this.page.waitForTimeout(1000);  If wait is not used this function will fail
    await this.getPatientEditLocator().creditLimitInput.isVisible();
    const CreditLimit = await this.getPatientEditLocator().creditLimitInput.getAttribute("value");
    const CreditValue = CreditLimit!.replace(/[₹,]/g, "").trim();
    expectRoundedTextMatch(CreditValue, creditLimit, {
      removeTrailingZeros: true,
      roundTo: 2,
    });
    await this.page.keyboard.press("Escape");
  }

  async verifyOutstandingAmountOnPatientDetails(
    medicineName: string,
    patientName: string
  ) {
    await this.page.waitForLoadState("networkidle");
    await this.addPaymentMode(PaymentMode.CREDIT);
    const totalAmount = await this.getFooterLocators().roundedTotal.textContent();
    const totalAmountValue = totalAmount!.replace(/[₹,]/g, "").trim();
    const totalAmountNumber = parseFloat(totalAmountValue);
    const creditLimit = totalAmountNumber + 1000;
    await this.page.keyboard.press("Control+S");
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.getPatientEditLocator().creditLimitInput.isVisible();
    await this.getPatientEditLocator().creditLimitInput.click();
    await this.getPatientEditLocator().creditLimitInput.fill(
      creditLimit.toString()
    );
    await expect(this.getPatientEditLocator().creditLimitInput).toHaveValue(
      creditLimit.toString()
    );
    await this.page.keyboard.press("Control+S");
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.getSalesBillFooterLocators().saveBillButton.click();
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.commonFieldPage.getCommonLocators().searchField.nth(0).click();
    await this.searchAndGetmedicine(medicineName);
    await this.getPatientLocators().patientSearch.click();
    await this.getPatientLocators().patientSearch.fill(patientName);
    const PatientResponse = await this.page.waitForResponse(
      (response) =>
        response
          .url()
          .includes(
            `/service/protected/v0/patient/search?query=${patientName}`
          ) && response.status() === 200
    );
    const PatientResponseData = await PatientResponse.json();
    if (PatientResponseData.result.count > 0) {
      await this.getPatientLocators()
        .progressBar(0)
        .waitFor({ state: "visible" });
      await expect(this.getPatientLocators().patientDetailsValue.nth(2)).toBeVisible();
      //await this.page.waitForTimeout(100);  If wait is not used this function will fail
      const OutstandingAmount = await this.getPatientLocators()
        .patientDetailsValue.nth(2)
        .textContent();
      const OutstandingValue = OutstandingAmount!.replace(/[₹,]/g, "").trim();
      expectRoundedTextMatch(OutstandingValue, totalAmountNumber, {
        removeTrailingZeros: true,
        roundTo: 2,
      });
      await this.page.keyboard.press("Escape");
    }
  }

  async verifyOutstandingAmountOnBillSummary(
    medicineName: string,
    patientName: string,
    contact: string
  ) {
    await this.page.waitForLoadState("networkidle");
    await this.addPaymentMode(PaymentMode.CREDIT);
    const totalAmount =
      await this.getFooterLocators().roundedTotal.textContent();
    const totalAmountValue = totalAmount!.replace(/[₹,]/g, "").trim();
    const totalAmountNumber = parseFloat(totalAmountValue);
    const creditLimit = totalAmountNumber + 1000;
    await this.page.keyboard.press("Control+S");
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.getPatientEditLocator().creditLimitInput.isVisible();
    await this.getPatientEditLocator().creditLimitInput.click();
    await this.getPatientEditLocator().creditLimitInput.fill(
      creditLimit.toString()
    );
    await expect(this.getPatientEditLocator().creditLimitInput).toHaveValue(
      creditLimit.toString()
    );
    await this.page.keyboard.press("Control+S");
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.getSalesBillFooterLocators().saveBillButton.click();
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.commonFieldPage.getCommonLocators().searchField.nth(0).click();
    await this.searchAndGetmedicine(medicineName);
    await this.addAndGetPatientWithContactNumber(patientName, contact);
    await this.getBillSummaryLocators().outstandingAmount.textContent();
    const OutstandingAmount =
      await this.getBillSummaryLocators().outstandingAmount.textContent();
    const OutstandingValue = OutstandingAmount!.replace(/[₹,]/g, "").trim();
    expectRoundedTextMatch(OutstandingValue, totalAmountNumber, {
      removeTrailingZeros: true,
      roundTo: 2,
    });
  }

  async verifyServiceChargeReflectOnBillSummary(
    serviceItems: string,
    serviceCharge: string
  ) {
    await this.page.waitForSelector(commonLocator.TOAST_MESSAGE, {
      state: "hidden",
    });
    await this.page.keyboard.press("Alt+N");
    await this.getAddServiceItemLocators().serviceItemDropdown.click();
    await this.getAddServiceItemLocators().serviceItemDropdown.fill(
      serviceItems
    );
    await this.page.waitForTimeout(2000);
    await this.getAddServiceItemLocators().serviceItemOptions.first().click();
    await this.page.keyboard.press("Control+S");
    const ServiceCharge = await this.getBillSummaryLocators()
      .billSummaryFieldsAndValues.nth(9)
      .textContent();
    const serviceChargeValue = ServiceCharge?.replace(/[^\d.]/g, "").trim();
    expectRoundedTextMatch(serviceChargeValue, serviceCharge, {
      removeTrailingZeros: true,
      roundTo: 2,
    });
  }

}

