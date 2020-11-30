import {helpers} from "../../../utils/helpers";

const SELECTORS = {


    TABLE_HEADER_ADMISSION: 'th[data-testid="table_header_Admission"]',
    WARDS_TAB: 'button[data-testid="menuWardsList"]',
    PATIENTS_TAB: 'button[data-testid="menuPatientList"]',
    WARDS_DATA: '[data-testid="ward-label-cell"] p',
    PATIENT_DATA: '[data-testid="patients-list-details-column"]',
    SORT_BY_ADMISSION_HEADER: '[data-testid="table_header_Admission"]'
}

class BookmarksPage {

    get tableHeaderAdmission() {
        return $(SELECTORS.TABLE_HEADER_ADMISSION)
    }

    get wardsTab() {
        return $(SELECTORS.WARDS_TAB)
    }

    get patientsTab() {
        return $(SELECTORS.PATIENTS_TAB)
    }

    get wardsData() {
        return (SELECTORS.WARDS_DATA)
    }

    get patientData() {
        return (SELECTORS.PATIENT_DATA)
    }

    get sortByAdmissionHeader() {
        return $(SELECTORS.SORT_BY_ADMISSION_HEADER)
    }

    clickOnWardsTab() {
        browser.refresh();
        bookmarksPage.wardsTab.waitForDisplayed();
        bookmarksPage.wardsTab.click();
    }

    clickOnPatientsTab() {
        bookmarksPage.patientsTab.click();
    }

    getPatientsData() {
        if ($(bookmarksPage.patientData).isExisting()) {
            return helpers.getElementsTextAsList(bookmarksPage.patientData);
        }
    }

    getWardsData() {
        bookmarksPage.wardsTab.waitForDisplayed();
        return helpers.getElementsTextAsList(bookmarksPage.wardsData);
    }

    clickOnSortByAdmissionButton() {
        bookmarksPage.sortByAdmissionHeader.click();
    }
};

export const bookmarksPage = new BookmarksPage();
