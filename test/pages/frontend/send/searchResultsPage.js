import {helpers} from "../../../utils/helpers";
import {assert, expect} from 'chai';

const SELECTORS = {
    VIEW_CHART_BUTTON: 'button[id="patientViewChartButton"]',
    // There are no testids on individual rows, only on header row. Get the header row index and use it for finding list cells that contain patient data.
    FIRST_LAST_NAME_FIELD: '//tbody/tr/td[(1+count(//thead//*[@data-testid="table_header_Patient"]/preceding-sibling::*))]//p[1]',
    MRN_FIELD: '//tr//td[4]//div[1]//p[3]',
    NHS_FIELD: '//tr//td[4]//div[1]//p[4]',
    WARD_FIELD: '//*[@data-testid="ward-label-cell"]/p',
    WARD_LIST_HOLDER: '*[aria-label="grid"]',
    CANCEL_BUTTON: '//span[contains(text(),"Cancel")]',
    DISPLAY_NAME: '[data-testid="user-table-display-name"]',
    ADD_TO_BOOKMARK: 'button i[class*="icon-bookmark"]',
    RESULT_WARD: 'td[data-testid="ward-label-cell"] p',
    PROGRESS_BAR: '*[role="progressbar"]',
    NO_RESULT_HOLDER: '.dhos-search-no-result',
    PAGINATE_RIGHT_BUTTON: "//*[contains(@data-testid, 'paginate-right')]/../.."
};

class SearchResultsPage {

    get viewChartButton() {
        return $(SELECTORS.VIEW_CHART_BUTTON)
    }

    get firstLastNameField() {
        return (SELECTORS.FIRST_LAST_NAME_FIELD)
    }

    get mrnField() {
        return (SELECTORS.MRN_FIELD)
    }

    get nhsField() {
        return (SELECTORS.NHS_FIELD)
    }

    get wardField() {
        return (SELECTORS.WARD_FIELD)
    }

    get wardListHolder() {
        return $(SELECTORS.WARD_LIST_HOLDER)
    }

    get cancelButton() {
        return $(SELECTORS.CANCEL_BUTTON)
    }

    get displayName() {
        return $(SELECTORS.DISPLAY_NAME)
    }

    get addToBookmark() {
        return $(SELECTORS.ADD_TO_BOOKMARK)
    }

    get resultWard() {
        return $(SELECTORS.RESULT_WARD)
    }

    get progressBar() {
        return $(SELECTORS.PROGRESS_BAR)
    }

    get noResultHolder() {
        return $(SELECTORS.NO_RESULT_HOLDER)
    }

    get paginateRightButton() {
        return (SELECTORS.PAGINATE_RIGHT_BUTTON)
    }

    viewChart() {
        this.viewChartButton.waitForDisplayed();
        this.viewChartButton.click();
    }

    selectUserByDisplayName() {
        this.displayName.waitForDisplayed();
        this.displayName.click();
    }

    verifySearchResult(selector, expected) {
        helpers.waitForElementToBeInvisible(this.progressBar);

        if ($(this.paginateRightButton).isExisting()) {
            // search with pagination enabled
            helpers.paginateToRecord(selector, expected, this.paginateRightButton);
        } else {
            // just scroll the page until the record is found
            helpers.scrollToRecord(selector, expected, this.wardListHolder);
        }
        let found = helpers.getElementsTextAsList(selector).filter(s => s.includes(expected));
        assert.isAtLeast(found.length, 1, 'Search should return at least 1 result');
    }

    assertNoResultsFound() {
        expect(this.noResultHolder.isDisplayed()).to.be.true;
    }

    verifySearchResultForNHS(selector, expected) {
        let actual = helpers.getElementTextFromListOfElements(selector, 0);
        actual = helpers.getFormattedText(/-/g, actual);
        expect(actual).to.includes(expected);
    }

    addOrRemoveBookmark() {
        this.addToBookmark.waitForDisplayed();
        this.addToBookmark.click();
    }

    clickOnWard() {
        this.resultWard.waitForDisplayed();
        this.resultWard.click();
    }
}

export const searchResultsPage = new SearchResultsPage();
