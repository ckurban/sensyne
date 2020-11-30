import {tAndCsPage} from '../pages/frontend/send/tAndCsPage';
import {Then, When} from 'cucumber';
import {expect} from 'chai';

    Then(/^I see Terms and Conditions page$/,  () => {
        expect(tAndCsPage.isTAndCsModalDisplayed).to.be.true;
    });

    When(/^I accept Terms and Conditions$/, () => {
        tAndCsPage.acceptTAndCsModalOK();
    });

    Then(/^I see Terms and Conditions page disappeared$/, () => {
        expect(tAndCsPage.isTAndCsModalDisappeared).to.be.false;
    });
