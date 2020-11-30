import {helpers} from "../../../utils/helpers";
import {expect} from 'chai';

const SELECTORS = {
    PAGE_ASSERTION_ELEMENT: "//img[@alt='Scan ID Card']", 
    BADGE_NUMBER_INPUT: "[id='badgeNumber']",
    WARD_NAME: "//i[@class='icon-location-pin']/following-sibling::p",
    ERROR_BAR: "[data-testid='login-input-error']"
};

class ClinicianScanPage {

    get pageAssertionElement(){
       return $(SELECTORS.PAGE_ASSERTION_ELEMENT);
    }

    get badgeNumberInput(){
        return $(SELECTORS.BADGE_NUMBER_INPUT);
    }

    get wardName(){
        return $(SELECTORS.WARD_NAME);
    }

    get errorBar(){
        return $(SELECTORS.ERROR_BAR);
    }

    assertPage() {
       helpers.waitElementAppear(this.pageAssertionElement);
    }

    assertWardName(expectedWardName) {
        helpers.waitElementAppear(this.wardName);
        const actual = this.wardName.getText();
        expect(actual).to.equal(expectedWardName);
    }

    assertErrorBar(){
        helpers.waitElementAppear(this.errorBar);
        const actual = this.errorBar.getText();
        expect(actual).to.equal(i18n.__('clinicianScanPageErrorBar'))
    }

    scanBarcode(id) {
        helpers.scanBarcode(this.badgeNumberInput, id);
    }
}

export const clinicianScanPage = new ClinicianScanPage();
