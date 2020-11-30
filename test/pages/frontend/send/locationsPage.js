import {helpers} from "../../../utils/helpers";
import {expect} from 'chai';

const SELECTORS = {

    HEADER: '[data-testid=filter-sub-header-title]',
    PROGRESS: '[data-testid=locations-progress]',
    ADD_NEW_BUTTON: '[data-testid=add-location-button]',
    FORM_FIELD_TYPE: '#select-locationType',
    FORM_TYPE_OPTION_HOSPITAL: '[data-testid=location-type-22232009]',
    FORM_TYPEOPTION_WARD: '[data-testid=location-type-225746001]',
    FORM_FIELD_HOSPITAL: '#select-hospital',
    FORM_HOSPITAL_OPTIONS: '[data-testid=hospital-option]',
    FORM_FIELD_NAME: '#newLocationNameTextField',
    FORM_FIELD_ODS_CODE: '#newLocationOdsCodeTextField',
    FORM_SAVE_BUTTON: '#deviceSubmitButton',
    LIST_HEADER_NAME: '[data-testid=table_header_Name]',
    LIST_TYPES: "//p[@data-testid='locations-table-type']",
    LIST_LOCALES: "//p[@data-testid='locations-table-locale']",
    LIST_NAMES: "//p[@data-testid='locations-table-display-name']",
    PAGINATE_LEFT: '[data-testid=paginate-left]',
    PAGINATE_LAST: '[data-testid=paginate-last]',
    FORM_EDIT_FIELD_NAME: '#editLocationNameTextField',
    DEACTIVATE_BUTTON: '#deactivateDeviceButton',
    CONFIRM_DEACTIVATE_BUTTON: '[data-testid=tcConfirmButton]',
    INACTIVE_TAB: '[data-testid=location-tab-inactive]',
    HOSPITAL_FILTER: '[data-testid=filter-sub-header-menu-btn]', 
    HOSPITAL_FILTER_OPTION_TEMPLATE: '[data-testid=location-menu-item-###]',
    HOSPITAL_FILTER_MENU: '[data-testid=location-menu-item]',
    FILTER_SNACKBAR: '#filterSnackbar',
    FILTER_SNACKBAR_CLEAR: '[data-testid=clear-filter-button]',
};

class LocationsPage {

    get filterSnackbarClear() {
        return $(SELECTORS.FILTER_SNACKBAR_CLEAR)
    }

    get filterSnackbar() {
        return $(SELECTORS.FILTER_SNACKBAR)
    }

    get hospitalFilterOptionTemplate() {
        return (SELECTORS.HOSPITAL_FILTER_OPTION_TEMPLATE)
    }

    get hospitalFilterMenu() {
        return $(SELECTORS.HOSPITAL_FILTER_MENU)
    }

    get hospitalFilter() {
        return $(SELECTORS.HOSPITAL_FILTER)
    }

    get inactiveTab() {
        return $(SELECTORS.INACTIVE_TAB)
    }

    get confirmDeactivateButton() {
        return $(SELECTORS.CONFIRM_DEACTIVATE_BUTTON)
    }

    get deactivateButton() {
        return $(SELECTORS.DEACTIVATE_BUTTON)
    }

    get formEditFieldName() {
        return $(SELECTORS.FORM_EDIT_FIELD_NAME)
    }

    get paginateLast() {
        return $(SELECTORS.PAGINATE_LAST)
    }

    get paginateLeft() {
        return $(SELECTORS.PAGINATE_LEFT)
    }

    get listNames() {
        return (SELECTORS.LIST_NAMES)
    }

    get listLocales() {
        return (SELECTORS.LIST_LOCALES)
    }

    get listTypes() {
        return (SELECTORS.LIST_TYPES)
    }

    get listHeaderName() {
        return $(SELECTORS.LIST_HEADER_NAME)
    }

    get formSaveButton() {
        return $(SELECTORS.FORM_SAVE_BUTTON)
    }

    get formFieldOdsCode() {
        return $(SELECTORS.FORM_FIELD_ODS_CODE)
    }

    get formFieldName() {
        return $(SELECTORS.FORM_FIELD_NAME)
    }

    get formHospitalOptions() {
        return $(SELECTORS.FORM_HOSPITAL_OPTIONS)
    }

    get formFieldHospital() {
        return $(SELECTORS.FORM_FIELD_HOSPITAL)
    }

    get formTypeOptionWard() {
        return $(SELECTORS.FORM_TYPEOPTION_WARD)
    }

    get formTypeOptionHospital() {
        return $(SELECTORS.FORM_TYPE_OPTION_HOSPITAL)
    }

    get formFieldType() {
        return $(SELECTORS.FORM_FIELD_TYPE)
    }

    get addNewButton() {
        return $(SELECTORS.ADD_NEW_BUTTON)
    }

    get header() {
        return $(SELECTORS.HEADER)
    }

    get progress() {
        return $(SELECTORS.PROGRESS)
    }

    assertPage() {
        const actual = this.header.getText();
        expect(actual).to.equal(i18n.__('locationsPageTitle'));
        helpers.waitForElementToBeInvisible(this.progress);
        this.listHeaderName.waitForDisplayed();
    }

    clickAddNewButton() {
        this.addNewButton.click();
    }

    formSelectLocationType(locationType) {
        this.formFieldType.waitForEnabled();
        this.formFieldType.click();
        if (locationType.toLowerCase() === "hospital") {
            this.formTypeOptionHospital.click();
        } else {
            this.formTypeOptionWard.click();
            helpers.isElementDisplayed(locationType);
            this.formFieldHospital.click();
            this.formHospitalOptions.waitForEnabled();
            this.formHospitalOptions.click();
        }
        helpers.isElementDisplayed(locationType)
    }

    formFillInDetails(locationName) {
        this.formFieldName.waitForEnabled();
        this.formFieldName.click();
        this.formFieldName.setValue(locationName);
        this.formFieldOdsCode.click();
        this.formFieldOdsCode.setValue(locationName);
    }

    formClickSaveButton() {
        this.formSaveButton.waitForEnabled();
        this.formSaveButton.click();
    }

    assertLocationIsInList(locationName) {
        this.paginateToLocation(locationName);
        const element = helpers.getElementFromListOfElementsWithExpectedValue(this.listNames, locationName);
        expect(element).to.not.be.a("null");
    }

    clickLocationInList(locationName) {
        const element = helpers.getElementFromListOfElementsWithExpectedValue(this.listNames, locationName);
        element.click();
    }

    paginateToLocation(locationName) {
        // Wait for page to finish loading.
        helpers.waitForElementToBeInvisible(this.progress);

        // Check location isn't on first page.
        let locationNameList = helpers.getElementsTextAsList(this.listNames);
        if (locationNameList.includes(locationName)) {
            return;
        }

        // Go to last page.
        this.paginateLast.waitForEnabled();
        this.paginateLast.click();
        helpers.waitForElementToBeInvisible(this.progress);

        // Iterate through pages, each TIME checking whether our location is present.
        while (true) {
            helpers.waitForElementToBeInvisible(this.progress);
            locationNameList = helpers.getElementsTextAsList(this.listNames);
            if (locationNameList.includes(locationName)) {
                break;
            }
            this.paginateLeft.waitForEnabled();
            this.paginateLeft.click();
        }
    }

    formEditName(newLocationName) {
        helpers.isElementDisplayed(newLocationName);
        this.formEditFieldName.waitForDisplayed();
        this.formEditFieldName.click();
        // Explicitly clear because React.
        this.formEditFieldName.clearValue();
        this.formEditFieldName.waitForEnabled();
        this.formEditFieldName.setValue(newLocationName);
    }

    clickDeactivateButton() {
        this.deactivateButton.click();
    }

    clickConfirmDeactivateButton() {
        this.confirmDeactivateButton.click();
    }

    clickInactiveTab() {
        this.inactiveTab.click();
        helpers.waitForElementToBeInvisible(this.progress);
    }

    filterToHospital(hospitalName) {
        helpers.waitElementDisappear(this.progress);
        this.hospitalFilter.waitForDisplayed();
        this.hospitalFilter.waitForEnabled();
        this.hospitalFilter.click();
        this.hospitalFilterMenu.waitForExist();
        const selector = this.hospitalFilterOptionTemplate.replace("###", hospitalName);
        const element = $(selector);
        element.moveTo();
        element.waitForDisplayed();
        element.waitForEnabled();
        element.click();
    }

    assertFilteredToHospital(hospitalName) {
        helpers.waitForElementToBeInvisible(this.progress);
        this.listHeaderName.waitForDisplayed();
        helpers.assertPageByElementExisting(this.filterSnackbar);
        const locationTypesList = helpers.getElementsTextAsList(this.listTypes);
        const locationNameList = helpers.getElementsTextAsList(this.listNames);
        const locationLocaleList = helpers.getElementsTextAsList(this.listLocales);
        for (let i = 0; i < locationNameList.length; i++) {
            if (locationTypesList[i].toLowerCase() === i18n.__('locationTypeHospital').toLowerCase()) {
                expect(locationNameList[i]).to.equal(hospitalName);
            } else {
                expect(locationLocaleList[i]).to.equal(hospitalName);
            }
        }
        this.filterSnackbarClear.click();
        helpers.waitForElementToBeInvisible(this.progress);
        helpers.waitForElementToBeInvisible(this.filterSnackbar);
    }
}

export const locationsPage = new LocationsPage();
