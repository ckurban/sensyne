import {navigation} from '../../../utils/navigation';
import {helpers} from "../../../utils/helpers";
import sessionStorage from '../../../session/sessionDataStore';

const SELECTORS = {

    BOOKMARK_BUTTON: '[data-testid="bookmark-btn"]',
    BOOKMARK_HEADER: '[data-testid*="table_header_"]',
    BOOKMARK_PATIENT_BUTTON: 'button i.icon-bookmark',
    BOOKMARK_SORT_ASC_SELECTOR: '[data-testid*="table_header_"][aria-sort="ascending"]',
    BOOKMARK_SORT_DESC_SELECTOR: '[data-testid*="table_header_"][aria-sort="descending"]',
    LOCATIONS_DATA: '[data-testid="location-wards-column"] p',
    WARDS_DATA: '[data-testid="ward-label-cell"] p',
    NOT_BOOKMARKED_WARDS: '//i[@data-testid="bookmark-icon-isNotBookmarked"]//ancestor::div//following-sibling::div/td[@data-testid="ward-label-cell"]',
    NOT_BOOKMARKED_ICONS: '[data-testid="bookmark-icon-isNotBookmarked"]',
    PATIENTS_DATA_HEADER: '[data-testid="table_header_Patients"] span',
    PATIENTS_DATA_HEADER_SORTED: '[data-testid="table_header_Patients"][aria-sort="descending"]',
    PATIENTS_DATA: '[data-testid="patients-column-cell"] p',
    WARDS_TAB: 'button[data-testid="menuWardsList"]'
};

class WardPage {

    get wardsData() {
        return $(SELECTORS.WARDS_DATA);
    }
    get bookmarkButton() {
        return $(SELECTORS.BOOKMARK_BUTTON);
    }

    get bookmarkHeader() {
        return $(SELECTORS.BOOKMARK_HEADER);
    }

    get bookmarkPatientButton() {
        return $(SELECTORS.BOOKMARK_PATIENT_BUTTON);
    }

    get bookmarkSortAscOrder() {
        return $(SELECTORS.BOOKMARK_SORT_ASC_SELECTOR);
    }

    get bookmarkSortDescOrder() {
        return $(SELECTORS.BOOKMARK_SORT_DESC_SELECTOR);
    }

    get notBookmarkedIcons() {
        return (SELECTORS.NOT_BOOKMARKED_ICONS);
    }

    get notBookmarkedWards() {
        return (SELECTORS.NOT_BOOKMARKED_WARDS);
    }

    get patientsDataHeader() {
        return $(SELECTORS.PATIENTS_DATA_HEADER);
    }

    get patientsDataHeaderSorted() {
        return $(SELECTORS.PATIENTS_DATA_HEADER_SORTED);
    }

    get patientsData() {
        return (SELECTORS.PATIENTS_DATA);
    }

    get wardsTab() {
        return $(SELECTORS.WARDS_TAB);
    }

    addOrRemoveBookmark() {
        this.bookmarkPatientButton.waitForDisplayed();
        this.bookmarkPatientButton.click();
    }

    addBookmarkFromWardList() {
        this.wardsTab.click();
        const firstIndex = 0;
        navigation.navigate("send_wardlist");
        const wardName = helpers.getElementTextFromListOfElements(this.notBookmarkedWards, firstIndex);
        sessionStorage.setData("ward_name", wardName);

        helpers.clickElementFromListOfElements(this.notBookmarkedIcons, firstIndex);
    }

    clickOnWardThatHasPatient() {
        this.patientsDataHeader.waitForEnabled();
        this.patientsDataHeader.click();
        if (!this.patientsDataHeaderSorted.isDisplayed()) {
            this.patientsDataHeader.click();
        }
        $(this.patientsData).waitForDisplayed();
        let count = $$(this.patientsData).length;
        for (let index = 0; index < count; index++) {
            if (parseInt(helpers.getElementTextFromListOfElements(this.patientsData, index)) > 0) {
                this.wardsData.click();
                break;
            }
        }
    }
}

export const wardPage = new WardPage();
