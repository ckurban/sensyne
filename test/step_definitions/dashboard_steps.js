import {Then, When} from 'cucumber';
import {dashboardPage} from "../pages/frontend/send/dashboardPage";
import {wardPage} from '../pages/frontend/send/wardPage';
import {patientsPage} from '../pages/frontend/send/patientsPage';
import {expect} from 'chai'


When(/^I click on Ward List on side menu$/, () => {
    dashboardPage.clickOnWardList();
});

Then(/^I select a ward that has patient from the ward list$/, () => {
    wardPage.clickOnWardThatHasPatient();
});

Then(/^I click View Chart button of first patient$/, () => {
    patientsPage.clickOnViewChartForPatient();
});

Then(/^I see below sidebar menu options (.*)$/, (menuOptions) => {
    expect(dashboardPage.getSideBarMenuOptions()).to.include.members(menuOptions.split(','))
});
