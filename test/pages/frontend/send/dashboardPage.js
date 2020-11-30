import {helpers} from "../../../utils/helpers";

const SELECTORS = {
    AGREE_BUTTON: '[data-testid="tcConfirmButton"]',
    MENU_BUTTON: '#menu_button',
    LOGOUT_LINK: '[id="menuItem_logout"]',
    SIDEBAR_MENU_OPTIONS: '#withIdleTimeWrapper div[title] h6',
    SIDEBAR_PATIENT_LIST: 'i[class^="icon-patient-profile"]',
    SIDEBAR_WARDLIST: '[data-testid="ward list"]',
    SIDEBAR_BOOKMARK: '[data-testid="bookmarks"]',
    SEARCH_ICON: '.icon-search',

};

class DashboardPage {

    get agreeButton() {
        return $(SELECTORS.AGREE_BUTTON)
    }

    get menuButton() {
        return $(SELECTORS.MENU_BUTTON);
    }

    get logoutLink() {
        return $(SELECTORS.LOGOUT_LINK);
    }

    get sidebarMenuOptions() {
        return $$(SELECTORS.SIDEBAR_MENU_OPTIONS);
    }

    get sidebarPatientList() {
        return (SELECTORS.SIDEBAR_PATIENT_LIST);
    }

    get sidebarWardlist() {
        return $(SELECTORS.SIDEBAR_WARDLIST);
    }

    get sidebarBookmark() {
        return $(SELECTORS.SIDEBAR_BOOKMARK);
    }

    get searchIcon() {
        return $(SELECTORS.SEARCH_ICON);
    }

    getSideBarMenuOptions() {
        return helpers.getElementsTextAsList(SELECTORS.SIDEBAR_MENU_OPTIONS);
    }

    clickSearchIcon() {
        this.searchIcon.click();
    }

    clickOnPatientList() {
        this.sidebarPatientList.click();
    }

    clickOnWardList() {
        this.sidebarWardlist.waitForEnabled();
        this.sidebarWardlist.click();
    }

    clickOnBookmarkList() {
        this.sidebarBookmark.click();
    }

    clickCloseButtonOnAboutModal() {
        this.agreeButton.click();
    }

    clickAgreeButton() {
        this.agreeButton.click();
    }
}

export const dashboardPage = new DashboardPage();
