import postmanData from '../../../config/env/dev/postmanData';
import {helpers} from '../../../utils/helpers';
import {expect} from 'chai';

const SELECTORS = {

    PAGE_ASSERTION_ELEMENT: '#login',
    PATIENT_ID_INPUT: "[id='patientID']",
    HEADER: 'h3',
    PATIENT_NAME: 'h4',
    LOGOUT_BUTTON: ".icon-logout",
    WARD_WARNING: "[data-testid='ward-warning'] p:nth-child(1)",
    EPR_WARNING: "[data-testid='epr-warning'] p:nth-child(1)",
    CONFIRM_PATIENT_YES_BUTTON: '#confirmPatientYesDialogBtn',
    ERROR_BAR: "//section[@id='login']//div//div[3]"
};

class PatientScanPage {

    get pageAssertionElement() {
        return $(SELECTORS.PAGE_ASSERTION_ELEMENT);
    }

    get patientIdInput() {
        return $(SELECTORS.PATIENT_ID_INPUT);
    }

    get header() {
        return $(SELECTORS.PAGE_ASSERTION_ELEMENT);
    }

    get patientName() {
        return (SELECTORS.PATIENT_NAME);
    }

    get wardWarning() {
        return $(SELECTORS.WARD_WARNING);
    }

    get eprWarning() {
        return $(SELECTORS.EPR_WARNING);
    }

    get confirmPatientYesButton() {
        return $(SELECTORS.CONFIRM_PATIENT_YES_BUTTON);
    }

    get errorBar() {
        return $(SELECTORS.ERROR_BAR);
    }

    get logoutButton() {
        return $(SELECTORS.LOGOUT_BUTTON);
    }

    assertPage() {
        helpers.assertPageByElementExisting(this.pageAssertionElement);
    }

    scanPatient(id) {
        if (typeof id === 'undefined' || id === null) {
            helpers.getPatientBarcode(postmanData.patient_hospitalNumber, postmanData.patient_nhsNumber);
        } else {
            this.patientIdInput.waitForExist();
            helpers.scanBarcode(this.patientIdInput, id);
        }
    }

    assertWardWarning() {
        const actual = this.wardWarning.getText();
        expect(actual).to.equal(i18n.__('conflictingWardWarning'));
    }

    assertAdmissionWarning() {
        const actual = this.eprWarning.getText();
        expect(actual).to.equal(i18n.__('notAdmittedWarning'))
    }

    assertErrorBar() {
        const actual = this.errorBar.getText();
        expect(actual).to.equal(i18n.__('patientScanPageErrorBar'))
    }

    confirmPatient(patientType) {
        if (patientType === "discharged") {
            helpers.assertElementByElementText(this.patientName, postmanData.discharged_patientFullName, 0);
        } else if (patientType === "non existing") {
            helpers.assertElementByElementText(this.patientName, postmanData.nonExisting_patientFullName, 0);
        } else {
            helpers.assertElementByElementText(this.patientName, postmanData.patientFullName, 0);
        }
        this.confirmPatientYesButton.click();
    }

    logout() {
        this.logoutButton.waitForEnabled();
        this.logoutButton.click();
    }

    confirmPatientClickYes() {
        this.confirmPatientYesButton.waitForDisplayed();
        this.confirmPatientYesButton.click();
    }

    isPatientScanBadgeExisting() {
        return this.patientIdInput.isExisting();
    }
}

export const patientScanPage = new PatientScanPage();
