export const commonLocator = {
  SEARCHED_MEDICINE_LIST: '//*[@id="autocomplete-overlay"]/div/div', //need data-testid for this
  NO_MEDICINE_FOUND_ICON: "no-medicine-found",
  AUTOCOMPLETE_CLOSE_ICON: "autocomplete-close-icon",
  SEARCH_INPUT_DIV: "sales-medicine-grid-search-input",
  TOAST_MESSAGE: "[class*=Toast_toast-title__]",
  TAB_NAME: "[class*=TabHeader_header-label__]", // __ this is required
  DISCARD_BUTTON: "DISCARD",
  MODAL_HEADER: '[class*="CommonModal_common-modal-title"]',
  MODAL_OK_BUTTON: "#modal_ok_button",
  AUTOCOMPLETE_OPEN: "autocomplete-content",
  SETTINGS_ICON: 'SettingsIcon',
  MODAL_PASSWORD: 'modal_password',
  CONFIGURATION_ICON_BUTTON: 'configuration-icon-button',
  CONFIGURATION_PASSWORD_MODEL_TEXTINPUT: 'configuration-password-model-textinput',
  CONFIGURATION_PASSWORD: 'PharmacyPr0@1',
};
export const globalShortcutsModalLocator = {
  MODAL: "global-shortcuts-modal",
  HEADER: "global-shortcuts-modal-header-container",
};
