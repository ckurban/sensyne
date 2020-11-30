import {helpers} from "../../../utils/helpers";

const SELECTORS = {
    TANDCSMODALTITLE_INPUT: '[id="modal-title"]',
    TANDCSMODALOK_INPUT: '[data-testid="tcConfirmButton"]'
};

class TAndCsPage {
    /**
     * TandCs page
     */

    get tandcsmodalTitle() {
        return $(SELECTORS.TANDCSMODALTITLE_INPUT);
    }

    get tandcsmodalOk() {
        return $(SELECTORS.TANDCSMODALOK_INPUT);
    }

    get isTAndCsModalDisplayed() {
        helpers.waitElementAppear(this.tandcsmodalTitle);
        return helpers.isElementDisplayed(this.tandcsmodalTitle);
    }

    acceptTAndCsModalOK() {
        helpers.waitElementAppear(this.tandcsmodalOk);
        this.tandcsmodalOk.click();
    }

    get isTAndCsModalDisappeared() {
        helpers.waitElementDisappear(this.tandcsmodalOk); 
        return helpers.isElementDisplayed(this.tandcsmodalOk);
    }
};

export const tAndCsPage = new TAndCsPage();
