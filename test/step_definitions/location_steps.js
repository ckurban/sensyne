import {Given, When, Then} from 'cucumber';
import {locationsPage} from '../pages/frontend/send/locationsPage';
import {searchPage} from '../pages/frontend/send/searchPage';
import {navigation} from '../utils/navigation';
import postmanData  from '../config/env/dev/postmanData';
import {helpers} from "../utils/helpers";

Given(/^I navigate to the locations page$/, () => {
    searchPage.waitForSearchButtonToDisplay();
    navigation.navigate('locations');
    locationsPage.assertPage();
});

When(/^I add a new (.+)$/, (locationType) => {
    locationsPage.clickAddNewButton();
    locationsPage.formSelectLocationType(locationType);
    const locationName = `ZZZ-UITEST-${helpers.getCurrentDateTimeFormatted()}-${locationType}`;
    helpers.setLocationName(locationName);
    locationsPage.formFillInDetails(locationName);
    locationsPage.formClickSaveButton();
});

Then(/^I should see newly created (.+) in the list$/, (locationType) => {
    navigation.navigate('locations');
    locationsPage.assertPage();
    locationsPage.assertLocationIsInList(helpers.getLocationName());
});

When(/^I edit the (.+)$/, (locationType) => {
    const locationName = helpers.getLocationName();
    locationsPage.clickLocationInList(locationName);
    const editedLocationName = `${locationName}-edited`;
    helpers.setLocationName(editedLocationName);
    locationsPage.formEditName(editedLocationName);
    locationsPage.formClickSaveButton();
});

Then(/^I should see the (.+) has been updated in the list$/, (locationType) => {
    navigation.navigate('locations');
    locationsPage.assertPage();
    locationsPage.assertLocationIsInList(helpers.getLocationName());
});

When(/^I deactivate the (.+)$/, (locationType) => {
    const locationName = helpers.getLocationName();
    locationsPage.clickLocationInList(locationName);
    locationsPage.clickDeactivateButton();
    locationsPage.clickConfirmDeactivateButton();
    locationsPage.assertPage();
});

Then(/^I should see the (.+) under the inactive tab in the list$/, (locationType) => {
    navigation.navigate('locations');
    locationsPage.assertPage();
    locationsPage.clickInactiveTab();
    locationsPage.assertLocationIsInList(helpers.getLocationName())
});

When(/^I select a hospital$/, () => {
    $(locationsPage.listTypes).waitForDisplayed();
    locationsPage.filterToHospital(postmanData.hospital_display_name);
});

Then(/^I should see only the wards in that hospital$/, () => {
    locationsPage.assertFilteredToHospital(postmanData.hospital_display_name);
});
