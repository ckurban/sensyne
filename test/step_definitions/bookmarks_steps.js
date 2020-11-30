import  {Given, When, Then}  from 'cucumber';
import  {searchPage}  from '../pages/frontend/send/searchPage';
import  {searchResultsPage}  from '../pages/frontend/send/searchResultsPage';
import  {navigation}  from '../utils/navigation';
import  {bookmarksPage}  from '../pages/frontend/send/bookmarksPage';
import  {chartPage}  from '../pages/frontend/send-entry/chartPage';
import  {wardPage}  from '../pages/frontend/send/wardPage';
import  postmanData  from '../config/env/dev/postmanData';
import  sessionStorage from "../session/sessionDataStore";
import {expect} from 'chai';


Given(/^I bookmark the patient from(.*)$/, (page) => {
    switch (page.trim().toLowerCase()) {
        case 'search':
            searchPage.search(postmanData.patient_hospitalNumber);
            searchResultsPage.addOrRemoveBookmark();
            break;
        case 'their chart':
            chartPage.bookmarkPatient();
            break;
        case 'the patient list':
            searchPage.search(postmanData.location_display_name);
            searchResultsPage.clickOnWard();
            wardPage.addOrRemoveBookmark();
            break;
        default:
            logger.error('==== Please define the page to bookmark from  !!!! ==== ' + page + ' not implemented');
            break;
    }
});
Given(/^I bookmark a ward from search result$/, () => {
    searchPage.search(postmanData.location_display_name);
    searchResultsPage.addOrRemoveBookmark();
});

Given(/^I bookmark a ward from Ward List$/, () => {
    wardPage.addBookmarkFromWardList();
});

Given(/^I remove a ward from bookmark$/, () => {
    searchPage.search(postmanData.location_display_name);
    searchResultsPage.addOrRemoveBookmark();
});

Then(/^I see that the patient is bookmarked$/, () => {
    navigation.navigate("send_bookmarks");
    bookmarksPage.clickOnPatientsTab();
    // click twice, to ensure the resulting order is descending and our patient on top of the list
    bookmarksPage.clickOnSortByAdmissionButton();
    bookmarksPage.clickOnSortByAdmissionButton();
    expect(bookmarksPage.getPatientsData().toString()).to.have.string(postmanData.patient_hospitalNumber);
});

Then(/^I see ward bookmarked in bookmarks wards tab$/, () => {
    navigation.navigate("send_bookmarks");
    bookmarksPage.clickOnWardsTab();
    expect(bookmarksPage.getWardsData().toString()).to.have.string(postmanData.location_display_name);
});

Then(/^I see that the ward is not bookmarked$/, () => {
    navigation.navigate("send_bookmarks");
    bookmarksPage.clickOnWardsTab();
    expect(bookmarksPage.getWardsData().toString()).to.not.have.string(postmanData.location_display_name);
});

Given(/^I remove the bookmark from the patient$/, () => {
    searchPage.search(postmanData.patient_hospitalNumber);
    searchResultsPage.addOrRemoveBookmark();
});

Then(/^I see that the patient is not bookmarked$/, () => {
    navigation.navigate("send_bookmarks");
    if ($(bookmarksPage.patientData).isExisting()) {
        expect(bookmarksPage.getPatientsData().toString()).to.not.have.string(postmanData.patient_hospitalNumber);
    }
});

Then(/^I see ward is bookmarked in bookmarks wards tab$/, () => {
    navigation.navigate("send_bookmarks");
    bookmarksPage.clickOnWardsTab();
    expect(bookmarksPage.getWardsData().toString()).to.have.string(sessionStorage.getData("ward_name"));
});
