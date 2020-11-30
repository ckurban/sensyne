import {Then} from 'cucumber';
import {searchPage} from '../pages/frontend/send/searchPage';
import {dashboardPage}  from '../pages/frontend/send/dashboardPage';
import {searchResultsPage} from '../pages/frontend/send/searchResultsPage';
import postmanData  from '../config/env/dev/postmanData';
import {helpers} from "../utils/helpers";

Then(/^I search for patient('s)? (.+)$/, (_, term) => {

    term = term.trim().toLowerCase();

    switch (term) {
        case 'mrn number':
            searchPage.search(postmanData.patient_hospitalNumber);
            break;
        case 'nhs number':
            searchPage.search(postmanData.patient_nhsNumber);
            break;
        case 'first name':
            searchPage.search(postmanData.patient_firstName);
            break;
        case 'last name':
            searchPage.search(postmanData.patient_lastName);
            break;
        case 'ward':
            searchPage.search(postmanData.location_display_name);
            break;
        default:
            searchPage.search(term);
            break;
    }
});

Then(/^I search first (.+) characters of patient's (.+)$/, (numberOfChars, term) => {
    numberOfChars = parseInt(numberOfChars);
    term = term.trim().toLowerCase();

    helpers.clickElementFromListOfElements(dashboardPage.sidebarPatientList, 1);

    switch (term) {
        case 'mrn number':
            searchPage.search(postmanData.patient_hospitalNumber.substring(0, numberOfChars));
            break;
        case 'nhs number':
            searchPage.search(postmanData.patient_nhsNumber.substring(0, numberOfChars));
            break;
        case 'first name':
            searchPage.search(postmanData.patient_firstName.substring(0, numberOfChars));
            break;
        case 'last name':
            searchPage.search(postmanData.patient_lastName.substring(0, numberOfChars));
            break;
        case 'ward':
            dashboardPage.sidebarWardlist.click();
            searchPage.search(postmanData.location_display_name.substring(0, numberOfChars));
            break;
        default:
            logger.error(" PLEASE CHECK YOUR SEARCH TERM - INCORRECT SEARCH TERM ENTERED !!!!");
            break;
    }
});

Then(/^I should see matching result for patient's (.*)$/, (term) => {

    term = term.trim().toLowerCase();

    switch (term) {
        case 'mrn number':
            searchResultsPage.verifySearchResult(searchResultsPage.mrnField, postmanData.patient_hospitalNumber);
            break;
        case 'nhs number':
            searchResultsPage.verifySearchResultForNHS(searchResultsPage.nhsField, postmanData.patient_nhsNumber);
            break;
        case 'first name':
            searchResultsPage.verifySearchResult(searchResultsPage.firstLastNameField, postmanData.patient_firstName);
            break;
        case 'last name':
            searchResultsPage.verifySearchResult(searchResultsPage.firstLastNameField, postmanData.patient_lastName);
            break;
        case 'ward':
            searchResultsPage.verifySearchResult(searchResultsPage.wardField, postmanData.location_display_name);
            break;
        default:
            logger.error(" PLEASE CHECK YOUR SEARCH TERM - INCORRECT SAERCH TERM ENTERED !!!!");
            break;
    }
    searchResultsPage.cancelButton.waitForEnabled();
    searchResultsPage.cancelButton.click();
});

Then(/^I should see no results$/, () => {
    searchResultsPage.assertNoResultsFound();
});
