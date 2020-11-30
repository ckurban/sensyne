import {helpers} from "../../../utils/helpers";
import {expect} from 'chai';

let obsTime;

const SELECTORS = {
    ASSERTION_ELEMENT: "[data-testid='header-patient-fullname']",
    NEXT_BUTTON: "#dataEntryNextBtn",
    SAVE_OBSERVATION_BUTTON: "[id='dataEntryBottomSaveBtn']",
    TIME: "time",
    DISPLAY_TIME: "now",
    TEMPERATURE: "temperature",
    BLOOD_PRESSURE: "bloodPressure",
    HEART_RATE: "heartRate",
    RESPIRATORY_RATE: "respiratoryRate",
    O2_SATURATION_PERCENTAGE: "o2Saturation",
    O2_THERAPY: "o2Therapy",
    O2_THERAPY_VALUE: "#obsReading_o2Therapy_readingValue",
    O2_THERAPY_SUB_LABEL: "#obsReading_o2Therapy_subLabel",
    ACVPU: "(//div[@role='tablist']//button[@type='button'])[contains(.,'ACVPU')]",
    ACVPU_READIN_VALUE: "consciousness",
    CONS_SUB_LABEL: "#obsReading_consciousness_subLabel",
    CLINICAL_CONCERN: "clinicalConcern",
    VALIDATION_TEXT: "validationErrorMessage_dataEntry",
    SAVE_AND_EXIT_BUTTON: "[id='dataEntrySaveBtn']",
    REFUSED_BUTTON: "#dataEntryRefusedBtn",
    REFUSED_ALL_CHECKBOX: '[data-testid="refuse-all-checkbox"]',
    REFUSE_OBS: "[data-testid='patient-refusal-checkbox-",
    REFUSED_UPDATE_BUTTON: '[id="patientRefusedUpdate"]',
    KEYPAD: "#dataEntrynumber",
    MASK_OPTION_KEYPAD: "#maskOptionsnumber",
    KEYPAD_SPECIAL_KEY: "(//button[@id='specialKey'])[1]",
    VALIDATION_ERROR: "[id^='validationErrorMessage']",
    DELETE_KEY: "(//button[@id='delete_key'])[1]",
    PLUS_BUTTON: "[data-testid='plus-btn']",
    FAB_BUTTONS: "section button[type='submit']",
    HAMBURGER_MENU: ".icon-hamburger",
    LOGOUT_BUTTON: ".icon-logout",
    TAKE_OBS_BUTTON: "[data-testid='takeObsButton']",
    PRINT_CHARTS_BUTTON: "[data-testid='print_charts_button']",
    FAB_MENU_HOLDER: "//section//button[@data-testid='print_charts_button']/..",
    PRINT_FAB_MENU_HOLDER: ".icon-print",
    CHANGE_O2_SCALE_BUTTON: "[data-testid='changeSpO2ScaleButton']",
    LOAD_PREVIOUS_ENC_BUTTON: "[data-testid='load-encounter-btn']",
    LOAD_PREVIOUS_ENC_SPINNER: "[data-testid='load-encounter']",
    LOAD_SPINNER: "[data-testid='chart-spinner']",
    ADVICE_OVERLAY_CLOSE_BUTTON: "div[role='document'] button[type='button']",
    OK_BUTTON_SPO2_CHANGE_WARN_MODAL: "[data-testid=scaleChangeOkButton]",
    BLOOD_PRESSURE_POSTURE: "[data-testid='blood-pressure-reading-icon-",
    HIGH_FLOW_MASK_OPTION_CONFIRM_BUTTON: "#maskOptionsConfirmBtn",
    CHANGE_MASK_BUTTON: "[data-testid=change_mask_button]",
    CHANGE_PERCENTAGE_BUTTON: "[data-testid=change_percentage_button]",
    SPO2_SCALE: "[data-testid='spo2Scale-chip']",
    SPO2_WARN_MODAL_BUTTON: "#confirm-spo2-warning-modal-btn",
    CHANGE_SPO2_SCALE_ONE: "//span[contains(text(),'Scale 1')]",
    CHANGE_SPO2_SCALE_TWO: "//span[contains(text(),'Scale 2')]",
    CONFIRM_SPO2_MODAL_BUTTON: "[data-testid=confirm-spo2-modal-btn]",
    CLOSE_ADVICE_MODAL_BUTTON: "[data-testid=closeButton]",
    EXIT_CHART_BUTTON: "[data-testid=header-link-admin]",
    PATIENT_BOOKMARK_BUTTON: "header div:nth-child(4)",
    PRINT_ENC_MODAL: "[data-testid='printPatientChart-modal-header']",
    PRINT_ENC_MODAL_EXIT_BUTTON: "[data-testid=printPatientChart-modal-header-exit-button]",
    YES_BUTTON_CANCEL_OBS: "[data-testid='obs-message-modal'] button:nth-child(2)",

};

class ChartPage {

    get yesButtonCancelObs() {
        return $(SELECTORS.YES_BUTTON_CANCEL_OBS);
    }

    get printEncountersModalExitButton() {
        return $(SELECTORS.PRINT_ENC_MODAL_EXIT_BUTTON);
    }

    get printEncountersModal() {
        return $(SELECTORS.PRINT_ENC_MODAL);
    }

    get patientBookmarkButton() {
        return $(SELECTORS.PATIENT_BOOKMARK_BUTTON);
    }

    get exitChartButton() {
        return $(SELECTORS.EXIT_CHART_BUTTON);
    }

    get closeAdviceModalButton() {
        return $(SELECTORS.CLOSE_ADVICE_MODAL_BUTTON)
    }

    get confirmSpo2ModalButton() {
        return $(SELECTORS.CONFIRM_SPO2_MODAL_BUTTON)
    }

    get changeSpo2ScaleTwo() {
        return $(SELECTORS.CHANGE_SPO2_SCALE_TWO)
    }

    get changeSpo2ScaleOne() {
        return $(SELECTORS.CHANGE_SPO2_SCALE_ONE)
    }

    get spo2WarningModalButton() {
        return $(SELECTORS.SPO2_WARN_MODAL_BUTTON)
    }

    get spo2Scale() {
        return $(SELECTORS.SPO2_SCALE)
    }

    get changePercentageButton() {
        return $(SELECTORS.CHANGE_PERCENTAGE_BUTTON)
    }

    get changeMaskButton() {
        return $(SELECTORS.CHANGE_MASK_BUTTON)
    }

    get highFlowMaskOptionConfirmButton() {
        return $(SELECTORS.HIGH_FLOW_MASK_OPTION_CONFIRM_BUTTON)
    }

    get bloodPressurePosture() {
        return (SELECTORS.BLOOD_PRESSURE_POSTURE)
    }

    get okButtonOnSpO2ChangeWarningModal() {
        return $(SELECTORS.OK_BUTTON_SPO2_CHANGE_WARN_MODAL)
    }

    get adviceOverlayCloseButton() {
        return $(SELECTORS.ADVICE_OVERLAY_CLOSE_BUTTON)
    }

    get loadSpinner() {
        return $(SELECTORS.LOAD_SPINNER)
    }

    get loadPreviousEncounterSpinner() {
        return $(SELECTORS.LOAD_PREVIOUS_ENC_SPINNER)
    }

    get loadPreviousEncounterButton() {
        return $(SELECTORS.LOAD_PREVIOUS_ENC_BUTTON)
    }

    get changeSpo2ScaleButton() {
        return $(SELECTORS.CHANGE_O2_SCALE_BUTTON)
    }

    get fabMenuHolder() {
        return $(SELECTORS.FAB_MENU_HOLDER)
    }

    get printFabMenuHolder() {
        return $(SELECTORS.PRINT_FAB_MENU_HOLDER)
    }

    get printChartsButton() {
        return $(SELECTORS.PRINT_CHARTS_BUTTON)
    }

    get takeObsButton() {
        return $(SELECTORS.TAKE_OBS_BUTTON)
    }

    get logoutButton() {
        return $(SELECTORS.LOGOUT_BUTTON);
    }

    get hamburgerMenu() {
        return $(SELECTORS.HAMBURGER_MENU)
    }

    get fabButtons() {
        return $(SELECTORS.FAB_BUTTONS);
    }

    get plusButton() {
        return $(SELECTORS.PLUS_BUTTON);
    }

    get printPageHeader() {
        return $(SELECTORS.PRINT_ENC_MODAL);
    }

    get deleteKey() {
        return $(SELECTORS.DELETE_KEY)
    }

    get validationError() {
        return $(SELECTORS.VALIDATION_ERROR)
    }

    get keypadSpecialKey() {
        return (SELECTORS.KEYPAD_SPECIAL_KEY)
    }

    get maskOptionKeypad() {
        return (SELECTORS.MASK_OPTION_KEYPAD)
    }

    get keypad() {
        return (SELECTORS.KEYPAD)
    }

    get refusedUpdateButton() {
        return $(SELECTORS.REFUSED_UPDATE_BUTTON)
    }

    get refuseObservation() {
        return (SELECTORS.REFUSE_OBS)
    }

    get refusedAllCheckbox() {
        return $(SELECTORS.REFUSED_ALL_CHECKBOX)
    }

    get refusedButton() {
        return $(SELECTORS.REFUSED_BUTTON)
    }

    get saveAndExitButton() {
        return $(SELECTORS.SAVE_AND_EXIT_BUTTON)
    }

    get validationText() {
        return $(SELECTORS.VALIDATION_TEXT)
    }

    get clinicalConcern() {
        return (SELECTORS.CLINICAL_CONCERN)
    }

    get consciousnessSubLabel() {
        return (SELECTORS.CONS_SUB_LABEL)
    }

    get acvpuReadingValue() {
        return $(SELECTORS.ACVPU_READIN_VALUE)
    }

    get acvpu() {
        return $(SELECTORS.ACVPU)
    }

    get o2TherapySubLabel() {
        return $(SELECTORS.O2_THERAPY_SUB_LABEL)
    }

    get o2TherapyValue() {
        return $(SELECTORS.O2_THERAPY_VALUE)
    }

    get o2Therapy() {
        return (SELECTORS.O2_THERAPY)
    }

    get o2SaturationPercentage() {
        return (SELECTORS.O2_SATURATION_PERCENTAGE)
    }

    get respiratoryRate() {
        return (SELECTORS.RESPIRATORY_RATE)
    }

    get pageAssertionElement() {
        return $(SELECTORS.ASSERTION_ELEMENT)
    }

    get heartRate() {
        return (SELECTORS.HEART_RATE)
    }

    get nextButton() {
        return $(SELECTORS.NEXT_BUTTON)
    }

    get saveObservationButton() {
        return $(SELECTORS.SAVE_OBSERVATION_BUTTON)
    }

    get time() {
        return (SELECTORS.TIME)
    }

    get displayedTime() {
        return $(SELECTORS.DISPLAY_TIME)
    }

    get temperature() {
        return (SELECTORS.TEMPERATURE)
    }

    get bloodPressure() {
        return (SELECTORS.BLOOD_PRESSURE)
    }

    clickFabButton() {
        if (!this.plusButton.isDisplayed()) {
            this.plusButton.waitForDisplayed();
            this.plusButton.click();
        }
        this.plusButton.click();
        browser.pause(2000);
        if (this.fabButtons.isDisplayed() === false) {
            this.plusButton.click();
        }
    }

    logoutFromSend() {
        this.hamburgerMenu.click();
        this.logoutButton.click();
    }

    logoutFromSendEntry() {
        this.exitChartButton.click();
        this.yesButtonCancelObs.click();
        this.exitChartButton.click();
        this.logoutButton.click();
    }

    selectChangeSpo2Scale() {
        this.clickFabButton();
        this.changeSpo2ScaleButton.click();
    }

    confirmSpo2WarningModal(newScale) {
        if (newScale === "2") {
            this.spo2WarningModalButton.click();
        }
    }

    changeSpo2Scale(scale = "1") {
        let selector = this.changeSpo2ScaleOne;
        if (scale === "2") {
            selector = this.changeSpo2ScaleTwo;
        }
        selector.click();
        this.confirmSpo2ModalButton.click();
    }

    clickRefusedUpdateButton() {
        this.refusedUpdateButton.waitForEnabled();
        this.refusedUpdateButton.click();
    }

    bookmarkPatient() {
        this.patientBookmarkButton.waitForDisplayed();
        this.patientBookmarkButton.click();
    }

    clickNextButtonOnObservationPanel() {
        helpers.waitSpinnerDisappear();
        this.nextButton.waitForEnabled();
        this.nextButton.click();
    }

    saveObservation() {
        const saveButtonExisting = this.saveAndExitButton.isExisting();
        if (saveButtonExisting === true) {
            this.clickOnSaveAndExitButtonOnObsChart();
        } else {
            this.clickSaveObservationsButtonOnObservationPanel();
        }
    }

    clickSaveObservationsButtonOnObservationPanel() {
        helpers.waitSpinnerDisappear();
        this.saveObservationButton.click();
    }

    clickCloseButtonOnAdviceModal() {
        this.adviceOverlayCloseButton.click();
        helpers.waitElementDisappear(this.adviceOverlayCloseButton);
    }

    clickOKButtonSpO2ScaleChangeWarningModalIfExist() {
        if (this.okButtonOnSpO2ChangeWarningModal.isDisplayed()) {
            this.okButtonOnSpO2ChangeWarningModal.click();
            helpers.waitElementDisappear(this.okButtonOnSpO2ChangeWarningModal);
        }
    }

    clickPostureButton(posture) {
        $(this.bloodPressurePosture + posture + "']").click();
    }

    setObsTime(time) {
        obsTime = time;
    }

    enterTime(time) {
        let selector = $(this.getObsElement(this.time));
        selector.click();
        this.findObsContainer(this.time);
        this.clearInput(time);
        this.clickKeypadValue(time);
        this.clickNextButtonOnObservationPanel();
    }

    enterTemperatureValue(temperature) {
        let selector = $(this.getObsElement(this.temperature));
        selector.click();
        this.findObsContainer(this.temperature);
        this.clickKeypadValue(temperature);
        this.clickNextButtonOnObservationPanel();
    }

    enterBloodPressure(systolic, diastolic, posture) {
        let selector = $(this.getObsElement(this.bloodPressure));
        selector.click();
        this.findObsContainer(this.bloodPressure);
        this.clickKeypadValue(`${systolic}/${diastolic}`);
        if (posture) this.clickPostureButton(posture);
        this.clickNextButtonOnObservationPanel();
    }

    enterHeartRate(heartRate) {
        let selector = $(this.getObsElement(this.heartRate));
        selector.click();
        this.findObsContainer(this.heartRate);
        this.clickKeypadValue(heartRate);
        this.clickNextButtonOnObservationPanel();
    }

    enterRespiratoryRate(respiratoryRate) {
        let selector = $(this.getObsElement(this.respiratoryRate));
        selector.click();
        this.findObsContainer(this.respiratoryRate);
        this.clickKeypadValue(respiratoryRate);
        this.clickNextButtonOnObservationPanel();
    }

    enterO2SaturationPercentage(o2SaturationPercentage) {
        let selector = $(this.getObsElement(this.o2SaturationPercentage));
        selector.click();
        this.findObsContainer(this.o2SaturationPercentage);
        this.clickKeypadValue(o2SaturationPercentage);
        this.clickNextButtonOnObservationPanel();
    }

    enterO2Therapy(mask_type, mask_type_secondary, o2_therapy_value) {
        let selector = $(this.getObsElement(this.o2Therapy));
        selector.click();
        this.findObsContainer(this.o2Therapy);
        $('#maskBtn_' + mask_type).click();

        switch (mask_type) {

            case "roomAir" :
                $('#maskBtn_roomAir').click();
                break;

            case "venturi":
                $('#maskOption_' + mask_type_secondary).click();
                this.clickKeypadValue(o2_therapy_value);
                break;

            case "humidified":
                $('#maskOption_' + mask_type_secondary).click();
                this.clickKeypadValue(o2_therapy_value);
                break;

            case "simple":
                this.clickKeypadValue(o2_therapy_value);
                break;

            case "nasal":
                this.clickKeypadValue(o2_therapy_value);
                break;

            case "resv":
                this.clickKeypadValue(o2_therapy_value);
                break;

            case "trach":
                this.clickKeypadValue(o2_therapy_value);
                break;

            case "cpap":
                this.clickKeypadValue(o2_therapy_value);
                break;

            case "niv":
                this.clickKeypadValue(o2_therapy_value);
                break;

            case "nebuliser":
                this.clickKeypadValue(o2_therapy_value);
                break;

            case "highFlow":
                this.clickKeypadValue(mask_type_secondary, this.maskOptionKeypad);
                this.highFlowMaskOptionConfirmButton.click();
                this.clickKeypadValue(o2_therapy_value);
                break;

            default:
                this.clickKeypadValue(o2_therapy_value);
                break;
        }
        this.clickNextButtonOnObservationPanel();
    }

    enterConsciousnessAvcpu(avcpuConsciousness) {
        this.acvpu.click();
        $('#buttonList_' + avcpuConsciousness).click();
        this.clickNextButtonOnObservationPanel();
    }

    enterNurseConcern(concern) {
        this.findObsContainer(this.clinicalConcern);
        helpers.click(`//div[@id='buttonList_${concern}']`);
    }

    submitObservationSetFinal() {
        this.findObsContainer(this.clinicalConcern);
        this.clickNextButtonOnObservationPanel();
    }

    clickOnSaveAndExitButtonOnObsChart() {
        this.saveAndExitButton.click();
    }

    clickPatientRefusedButton() {
        this.refusedButton.waitForEnabled();
        this.refusedButton.click();
    }

    clickRefusedAllButton() {
        this.refusedAllCheckbox.waitForEnabled();
        browser.pause(2000);
        this.refusedAllCheckbox.click();
        browser.pause(2000);
    }

    clickChangeMask() {
        helpers.clickElementFromListOfElements(this.changeMaskButton, 0)
    }

    clickChangeMaskPercentage() {
        helpers.clickElementFromListOfElements(this.changeMaskButton, 0)
    }

    selectRefusedObservations(observation) {
        browser.pause(1000);
        $(this.refuseObservation + observation + "']").click();
    }

    findObsContainer(observation_type) {
        let selector = $('#obsReading_' + observation_type);
        selector.click();
    }

    clearInput(input) {
        let selector = this.deleteKey;
        for (let i = 0; i < input.length + 1; i++) {
            selector.click();
        }
    }

    clickKeypadValue(value, keypad = this.keypad, keypadSpecialKey = this.keypadSpecialKey) {
        for (let i = 0; i < value.length; i++) {
            let selector;
            if (value[i] === '/' || value[i] === '.') {
                selector = keypadSpecialKey;
            } else {
                selector = keypad + value[i];
            }
            $(selector).click();
        }
    }

    selectTakeObservations() {
        this.clickFabButton();
        this.takeObsButton.click();
    }

    selectPrintCharts() {
        this.clickFabButton();
        this.printFabMenuHolder.waitForExist();
        this.printFabMenuHolder.click();
        this.printEncountersModal.waitForExist();
    }

    closePrintChartsDialog() {
        helpers.waitElementEnabled(this.printEncountersModalExitButton);
        helpers.click(this.printEncountersModalExitButton);
        helpers.waitElementDisappear(this.printEncountersModal);
    }

    getObsElement(observationType) {
        return '#obsReading_' + observationType + '_readingValue';
    }

    //    VALIDATIONS

    assertPage() {
        helpers.assertPageByElementExisting(this.pageAssertionElement);
        helpers.waitSpinnerDisappear();
    }

    validateTime(time) {
        this.validateObsValueDisplay(this.time, time);
    }

    validateRefused(observation) {
        let selector;

        switch (observation) {
            case 'Time':
                break;
            case 'Temperature':
                selector = this.temperature;
                break;
            case 'Heart rate':
                selector = this.heartRate;
                break;
            case 'Blood pressure':
                selector = this.bloodPressure;
                break;
            case 'Respiratory rate':
                selector = this.respiratoryRate;
                break;
            case 'O2 saturation':
                selector = this.o2SaturationPercentage;
                break;
            case 'O2 therapy':
                selector = this.o2Therapy;
                break;
            default:
                selector = observation;
                break;
        }
        browser.pause(1000);
        this.validateObsValueDisplay(selector, i18n.__('rfd'));
    }

    validateTemperatureValue(temperature) {
        this.validateObsValueDisplay(this.temperature, temperature);
    }

    validateTemperatureBounds() {
        this.validateErrorDisplayed(i18n.__('temperature'))
    }

    validateBloodPressure(systolic, diastolic) {
        this.validateObsValueDisplay(this.bloodPressure, `${systolic}/${diastolic}`);
    }

    validateHeartRateValue(heartRate) {
        this.validateObsValueDisplay(this.heartRate, heartRate)
    }

    validateRespiratoryRateValue(respiratoryRate) {
        this.validateObsValueDisplay(this.respiratoryRate, respiratoryRate)
    }

    validateO2SaturationPercentage(o2SaturationPercentage) {
        this.validateObsValueDisplay(this.o2SaturationPercentage, o2SaturationPercentage)
    }

    validateO2Therapy(mask_type, mask_type_secondary, value) {

        switch (mask_type) {
            case 'roomAir':
                expect(this.o2TherapyValue.getText()).to.equal(i18n.__('roomAir'));
                break;

            case 'venturi':
                expect(this.o2TherapyValue.getText()).to.equal(`${value}L/min`);
                expect(this.o2TherapySubLabel.getText()).to.equal(i18n.__('venturi') + ` ${mask_type_secondary}%`);
                break;

            case 'humidified':
                expect(this.o2TherapyValue).getText().to.equal(`${value}L/min`);
                expect(this.o2TherapySubLabel.getText()).to.equal(i18n.__('humidified') + ` ${mask_type_secondary}%`);
                break;

            case 'simple':
                expect(this.o2TherapyValue.getText()).to.equal(`${value}L/min`);
                break;

            case 'nasal':
                expect(this.o2TherapyValue.getText()).to.equal(`${value}L/min`);
                break;

            case 'resv':
                expect(this.o2TherapyValue.getText()).to.equal(`${value}L/min`);
                break;

            case 'trach':
                expect(this.o2TherapyValue.getText()).to.equal(`${value}L/min`);
                break;

            case 'cpap':
                expect(this.o2TherapyValue.getText()).to.equal(`${value}L/min`);
                break;

            case 'niv':
                expect(this.o2TherapyValue.getText()).to.equal(`${value}L/min`);
                break;

            case 'nebuliser':
                expect(this.o2TherapyValue.getText()).to.equal(`${value}L/min`);
                break;

            case 'highFlow':
                expect(this.o2TherapyValue.getText()).to.equal(`${value}L/min`);
                expect(this.o2TherapySubLabel.getText()).to.equal(i18n.__('highFlow') + ` ${mask_type_secondary}%`);
                break;

            default:
                expect(this.o2TherapyValue.getText()).to.equal(value);

        }
    }

    validateNurseConcern(concern) {
        this.validateObsValueDisplay(this.clinicalConcern, i18n.__('yes'))
    }

    validateObsValueDisplay(observationType, expected) {
        let selector = $(this.getObsElement(observationType));
        expect(selector.getText()).to.equal(expected.toString());
    }

    validateConsciousnessAvcpu(avcpuConsciousness) {
        this.validateObsValueDisplay(this.acvpuReadingValue, avcpuConsciousness[0]);
    }

    validateConsciousnessDisplayed(expected) {
        expect($(this.consciousnessSubLabel).getText()).to.equal(expected);
    }

    validateErrorDisplayed(textContained, customError = "") {
        this.validationError.waitForDisplayed();
        const actual = this.validationError.getText();
        expect(actual).to.equal(textContained, customError);
    }

    timeValidateErrorDisplayed(text_contained) {
        this.validationError.waitForDisplayed();
        expect(this.validationError.getText()).to.equal(text_contained);
    }

    validateAllObsFieldHasRFDSign() {
        this.validateRefused(this.temperature);
        this.validateRefused(this.bloodPressure);
        this.validateRefused(this.heartRate);
        this.validateRefused(this.respiratoryRate);
        this.validateRefused(this.o2SaturationPercentage);
    }

    validateNumberOfEncountersToPrint(encounterType, number) {
        let selector = "[data-testid=" + encounterType + "-encounters-count]";
        $(selector).waitForExist();

        const encounter = encounterType;
        const encounterCapitalized = encounter.charAt(0).toUpperCase() + encounter.slice(1);

        let encounterRegexp = encounterCapitalized + " encounters ("+ number +")";
        const actual = $(selector).getText();
        expect(actual).to.equal(encounterRegexp);
    }

    validateNumberOfObservationsForPrintEncounter(count, encounterType, encounterNumber) {
        let selector = "[data-testid=" + encounterType + "-encounter-" + encounterNumber + "] " +
        "[data-testid='observation-info'] :nth-child(2)";

        const actual = $(selector).getText();
        expect(actual).to.equal(""+count);
    }

    validatePrintEncounterButtonIsEnabled(encounterType, encounterNumber, buttonState) {
        let selector = "[data-testid=" + encounterType + "-encounter-" + encounterNumber + "] " +
        "[data-testid='print-button']";

        let buttonStatus = $(selector).isEnabled();
        expect(buttonStatus).to.equal(buttonState === 'enabled');
    }

    testInvalidMaskInput(maskType, percentage, input, error) {
        this.enterO2Therapy(maskType, percentage, input);
        this.validateErrorDisplayed(error, `mask type:${maskType},  percentage:${percentage},  input:${input} expected error message: ${error}`);
        this.clearInput(input);
        this.clickChangeMask();
    }

    testInvalidMaskInputs(inputs = [], maskType, percentage, error) {
        inputs.map(input => {
            this.testInvalidMaskInput(maskType, percentage, input, error)
        })
    }
}

export const chartPage = new ChartPage();
