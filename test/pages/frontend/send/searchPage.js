const SELECTORS = {
    SEARCH_BUTTON: "#search_button",
    SEARCH_INPUT_TEXT_BOX: "input#searchQuery",
};

class SearchPage {

    get searchButton() {
        return $(SELECTORS.SEARCH_BUTTON);
    }

    get searchInputTextBox() {
        return $(SELECTORS.SEARCH_INPUT_TEXT_BOX);
    }

    search(searchTerm) {
        this.searchButton.waitForEnabled();
        this.searchButton.click();
        this.searchInputTextBox.clearValue();
        this.searchInputTextBox.setValue(searchTerm);
        browser.keys('Enter');
    }

    waitForSearchButtonToDisplay() {
        this.searchButton.waitForDisplayed();
    }

}

export const searchPage = new SearchPage();
