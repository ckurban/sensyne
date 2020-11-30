import {Given, Then, When } from 'cucumber';
import {clinicianScanPage} from '../pages/frontend/send-entry/clinicianScanPage';
import {patientScanPage} from '../pages/frontend/send-entry/patientScanPage';
import {deviceActivationPage} from '../pages/frontend/send-entry/deviceActivationPage';
import postmanData from '../config/env/dev/postmanData';
import {navigation} from '../utils/navigation';
import {helpers} from "../utils/helpers";

Given(/^I am on clinician badge scan page$/, () => {
    helpers.loginToSendEntry();
});

Given(/^I scanned my (.*) badge on SEND Entry$/, (userType) => {
    let localStorageSize = 0;
    let actualUrl;
    do {
        browser.clearSessionStorage()
        browser.clearLocalStorage();

        navigation.navigate("activation");
        localStorageSize = browser.getLocalStorageSize();
        actualUrl = browser.getUrl();
        deviceActivationPage.enterActivationCode(envConfig.activationCode);
    } while (parseInt(localStorageSize) > 0 || actualUrl.toString().includes('404') == true || actualUrl.toString().includes('patientScan'));

    let clinicianId = `${userType}_sendEntryId`;
    clinicianScanPage.scanBarcode(postmanData[clinicianId]);
});

When(/^I scan (.*) patient wristband$/, (barcodeType) => {
    patientScanPage.assertPage();
    switch (barcodeType) {
        case "1D":
            patientScanPage.scanPatient(postmanData.patient_hospitalNumber);
            break;
        case "malformed":
            patientScanPage.scanPatient(postmanData.malformed_patientBarcode);
            break;
        case "discharged":
            patientScanPage.scanPatient(postmanData.discharged_patientBarcode);
            break;
        case "non existing":
            patientScanPage.scanPatient(postmanData.nonExisting_patientBarcode);
            break;
        default:
            patientScanPage.scanPatient(postmanData.patientBarcode);
            break;

    }
});

When(/^I scan patient wristband in a device that belongs to a different ward$/, () => {
    patientScanPage.assertPage();
    patientScanPage.scanPatient(postmanData.mismatchedWard_patientBarcode);
});

Then(/^I should be on patient scan page$/, () => {
    patientScanPage.assertPage();
});

Then(/^I confirm (.*) patient$/, (patientType) => {
    patientScanPage.confirmPatient(patientType);
});

Then(/^I should get mismatched ward warning$/, () => {
    patientScanPage.assertWardWarning();
});

Then(/^I should get not admitted warning$/, () => {
    patientScanPage.assertAdmissionWarning();
});

Then(/^I should not be on patient chart page$/, () => {
    patientScanPage.assertErrorBar();
});

Then(/^I should not be on patient scan page$/, () => {
    clinicianScanPage.assertErrorBar();
});

Then(/^I log out from patient scan page$/, () => {
    patientScanPage.logout();
});
