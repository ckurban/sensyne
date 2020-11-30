import {Given, Then, When} from 'cucumber';
import {location} from '../api/services/location';
import {clinician} from '../api/services/clinician';
import {jwtToken} from '../api/jwtToken';
import {chartPage} from '../pages/frontend/send-entry/chartPage';
import {patientsPage} from '../pages/frontend/send/patientsPage';
import {locationRequestBody} from '../api/services/requestbody/locationReqBodies';
import {loginPage} from '../pages/frontend/send/loginPage';
import {searchPage} from '../pages/frontend/send/searchPage';
import {searchResultsPage} from '../pages/frontend/send/searchResultsPage';
import {productHubPage} from '../pages/frontend/send/productHubPage';
import {dashboardPage} from '../pages/frontend/send/dashboardPage';
import {clinicianScanPage} from '../pages/frontend/send-entry/clinicianScanPage';
import {patientScanPage} from '../pages/frontend/send-entry/patientScanPage';
import {userInformationPage} from '../pages/frontend/send/userInformationPage';
import sessionKeys from '../session/sessionKeys';
import sessionDataStorage from '../session/sessionDataStore';
import {helpers} from "../utils/helpers";
import {navigation} from "../utils/navigation";
import postmanData from '../config/env/dev/postmanData';

Given(/^the token is generated$/, async () => {
    browser.call(async function generate() {
        await jwtToken.generateToken();
    })
});

Given(/^I am a superClinician viewing a patient's chart in (.*)$/, (mode) => {
    mode = mode.trim().toLowerCase();
    switch (mode) {
        case "send":
            navigation.navigate('login');
            loginPage.login(envConfig.users.superClinician.username, envConfig.users.superClinician.password);
            productHubPage.selectProduct("SEND");
            searchPage.search(postmanData.patient_hospitalNumber);
            searchResultsPage.viewChart(postmanData.patient_hospitalNumber);
            chartPage.selectTakeObservations();
            break;
        case "send entry":

        default:
            // Send Entry or by default do send send Entry mode
            if (patientScanPage.isPatientScanBadgeExisting() === false) {
                helpers.loginToSendEntry();
                clinicianScanPage.scanBarcode(postmanData.wolrab_send_entry_identifier);
            }
            break;
    }
    patientScanPage.scanPatient(postmanData.patientBarcode);
    patientScanPage.confirmPatientClickYes();

});

Given(/^Admin removes SpO2 Scale change permission from below written clinicians$/, (userTypeList) => {
    userTypeList["rawTable"].forEach(element => {
        let userType = element[0];
        navigation.navigate('login');
        loginPage.login(envConfig.users.itAdmin.username, envConfig.users.itAdmin.password);
        searchPage.search(postmanData[`${userType}_firstName`]);
        searchResultsPage.selectUserByDisplayName();
        userInformationPage.clickSpo2ToggleSwitch();
        if (userInformationPage.saveButton.isEnabled() === false) {
            userInformationPage.clickSpo2ToggleSwitch();
            userInformationPage.clickSpo2ToggleSwitch();
        }
        userInformationPage.saveChanges();
    });
});

Given(/^I am on (.+) chart from SEND as (.*)$/, (patientType, userType) => {
    const hospitalNumber = helpers.getHospitalNumberForPatientType(patientType);
    navigation.navigate('login');
    loginPage.login(postmanData[`${userType}_emailAddress`], postmanData["clinicianPassword"]);
    searchPage.search(hospitalNumber);
    searchResultsPage.viewChart(hospitalNumber);
});

Given(/^I create clinician$/, async () => {
    browser.call(async function generate() {
        await clinician.createClinician();
        await clinician.getClinicianById();
    })
});

Given(/^I create location/, async () => {
    browser.call(async () => {
        const reqBody = locationRequestBody.getCreateLocationReqBody();
        const response = await location.createLocation(reqBody);
        sessionDataStorage.setData(sessionKeys.LOCATION_CREATE_RESPONSE, response);
        sessionDataStorage.setData(sessionKeys.LOCATION_REQ_BODY, reqBody);
    })
});

Given(/^I get locations$/, async () => {
    browser.call(async function getLocations() {
        await location.createLocation();
    })
});

When(/^I take below obs in chart (page|but patient refuses)$/, (action, data) => {
    if (action === 'but patient refuses') {
        action = false;
        chartPage.clickPatientRefusedButton();
    }
    helpers.waitElementDisappear(chartPage.loadPreviousEncounterSpinner);
    data.raw().map((subarray) => {
        let observation = subarray[0];

        switch (observation) {
            case 'Time':
                let time = helpers.shiftCurrentTime(envConfig.timeShift);
                chartPage.enterTime(time);
                break;
            case 'Temperature':
                if (action === false) {
                    chartPage.selectRefusedObservations(chartPage.temperature)
                } else {
                    chartPage.enterTemperatureValue(envConfig.temperature);
                }
                break;
            case 'Heart rate':
                if (action === false) {
                    chartPage.selectRefusedObservations(chartPage.heartRate)
                } else {
                    chartPage.enterHeartRate(envConfig.heartRate);
                }
                break;
            case 'Blood pressure':
                if (action === false) {
                    chartPage.selectRefusedObservations(chartPage.bloodPressure)
                } else {
                    chartPage.enterBloodPressure(envConfig.bloodPressureSystolic, envConfig.bloodPressureDiastolic, envConfig.bloodPressurePosture);
                }
                break;
            case 'Respiratory rate':
                if (action === false) {
                    chartPage.selectRefusedObservations(chartPage.respiratoryRate)
                } else {
                    chartPage.enterRespiratoryRate(envConfig.respiratoryRate);
                }
                break;
            case 'O2 saturation':
                if (action === false) {
                    chartPage.selectRefusedObservations(chartPage.o2SaturationPercentage)
                } else {
                    chartPage.enterO2SaturationPercentage(envConfig.o2SaturationPercentage);
                }
                break;
            case 'O2 therapy':
                if (action === false) {
                    chartPage.selectRefusedObservations(chartPage.o2Therapy)
                } else {
                    chartPage.enterO2Therapy(envConfig.maskType, envConfig.maskTypeSecondary, envConfig.o2TherapyValue);
                }
                break;
            case 'Consciousness':
                if (action === false) {
                    chartPage.selectRefusedObservations(chartPage.consciousnessSubLabel)
                } else {
                    chartPage.enterConsciousnessAvcpu(envConfig.avcpuConsciousness);
                }
                break;
            case 'Clinical concern':
                if (action === false) {
                    chartPage.selectRefusedObservations(chartPage.clinicalConcern)
                } else {
                    chartPage.enterNurseConcern(envConfig.clinicianConcern);
                }
                break;
            default:
                logger.info(` OBSERVATION "${observation}" NOT FOUND  !!!!!`);
                break;
        }
    });

    if (action === false) {
        chartPage.clickRefusedUpdateButton();
        chartPage.clickOnSaveAndExitButtonOnObsChart()
    } else {
        chartPage.saveObservation();
    }
    chartPage.setObsTime(helpers.shiftCurrentTime(envConfig.timeShift));
    chartPage.clickOKButtonSpO2ScaleChangeWarningModalIfExist();
    chartPage.clickCloseButtonOnAdviceModal();
});

When(/^I enter invalid input for below obs I should see error message displayed$/, (data) => {
    data.raw().map((subarray) => {
        let observation = subarray[0];

        switch (observation) {
            case 'Time':
                let time = helpers.shiftCurrentTime(envConfig.invalidTimeShift);
                chartPage.enterTime(time);
                chartPage.timeValidateErrorDisplayed(i18n.__('timeValidationErrorText'));
                chartPage.clearInput(time);
                break;

            case 'Temperature':
                chartPage.enterTemperatureValue(envConfig.invalidTemperature);
                chartPage.validateErrorDisplayed(i18n.__('temperatureValidationErrorText'));
                chartPage.clearInput(envConfig.invalidTemperature);
                break;

            case 'Heart rate':
                chartPage.enterHeartRate(envConfig.invalidHeartRate);
                chartPage.validateErrorDisplayed(i18n.__('heartRateValidationErrorText'));
                chartPage.clearInput(envConfig.invalidHeartRate);
                break;

            case 'Blood pressure':
                chartPage.enterBloodPressure(envConfig.invalidBloodPressureSystolic, envConfig.invalidBloodPressureDiastolic, envConfig.bloodPressurePosture);
                chartPage.validateErrorDisplayed(i18n.__('bloodPressureValidationErrorText'));
                chartPage.clearInput(envConfig.invalidBloodPressureSystolic);
                break;

            case 'Respiratory rate':
                chartPage.enterRespiratoryRate(envConfig.invalidRespiratoryRate);
                chartPage.validateErrorDisplayed(i18n.__('respiratoryRateValidationErrorText'));
                chartPage.clearInput(envConfig.invalidRespiratoryRate);
                break;

            case 'O2 saturation':
                chartPage.enterO2SaturationPercentage(envConfig.invalidO2SaturationPercentage);
                chartPage.validateErrorDisplayed(i18n.__('o2SaturationValidationErrorText'));
                chartPage.clearInput(envConfig.invalidO2SaturationPercentage);
                break;

            case 'O2 therapy':
                chartPage.enterO2Therapy(envConfig.maskType, envConfig.maskTypeSecondary, envConfig.invalidO2TherapyValue);
                chartPage.validateErrorDisplayed(i18n.__('o2TherapyValidationErrorText'));
                chartPage.clearInput(envConfig.invalidO2TherapyValue);
                break;

            default:
                logger.info(` OBSERVATION "${observation}" NOT FOUND  !!!!!`);
                break;
        }
    });
});

When(/^I enter invalid input for below mask type I should see error message displayed$/, (data) => {
    data.raw().map((subarray) => {
        let maskType = subarray[0];
        let percentage, min, max, error;

        switch (maskType) {

            case 'venturi':
            case 'humidified':
                ({percentages} = envConfig.oxygenMasks[maskType]);
                percentages.map((currentPercentage) => {
                    ({min, max, percentage, error} = currentPercentage);
                    chartPage.testInvalidMaskInputs([min.invalid, max.invalid], maskType, percentage, error)
                });
                break;

            case 'simple':
            case 'nasal':
            case 'resv':
            case 'cpap':
            case 'niv':
                ({min, max, percentage, error} = envConfig.oxygenMasks[maskType]);
                chartPage.testInvalidMaskInputs([min.invalid, max.invalid], maskType, percentage, error);
                break;

            case 'highFlow':
                ({min, max, percentage, error} = envConfig.oxygenMasks[maskType]);
                chartPage.testInvalidMaskInputs([min.invalid, max.invalid], maskType, percentage, error);
                break;

            default:
                logger.info(` Mask type "${maskType}" NOT FOUND  !!!!!`);
                break;
        }
    });
});

When(/^I click on patient number (.+) from the patients list$/, (patientListOrderNumber) => {
    patientsPage.clickOnViewChartForPatient(patientListOrderNumber)
});

When(/^I search patient by (mrn number|nhs number|first name|last name) on search page$/, (searchTerm) => {
    dashboardPage.clickSearchIcon();
    searchPage.enterSearchTerm(postmanData.patient_hospitalNumber);
    searchPage.hitEnter();
    helpers.waitElementAppear(searchPage.searchResultsHeader);
    searchPage.clickViewChartButton();
});

When(/^I am on obs chart$/, () => {
    chartPage.assertPage()
});

When(/^I attempt to take observations but patient refuses all observations$/, () => {
    chartPage.clickPatientRefusedButton();
    chartPage.clickRefusedAllButton();
    chartPage.clickRefusedUpdateButton();
    chartPage.saveObservation();
    chartPage.clickCloseButtonOnAdviceModal();
});

When(/^I change SpO2 Scale from (.*) to (.*)$/, (previousScale, newScale) => {
    chartPage.selectChangeSpo2Scale();
    chartPage.confirmSpo2WarningModal(newScale);
    patientScanPage.confirmPatientClickYes();
    chartPage.changeSpo2Scale(newScale);
});

When(/^I click on FAB button$/, () => {
    chartPage.clickFabButton();
});

Then(/^I should not see the SpO2 scale button$/, () => {
    helpers.verifyElementNotExist(chartPage.changeSpo2ScaleButton);
});

Then(/^Scale should change to (.*)$/, (scale) => {
    let selector = chartPage.spo2Scale;
    switch (scale) {
        case "1":
            helpers.waitElementDisappear(selector);
            break;
        case "2":
            helpers.waitElementAppear(selector);
            break;
        default:
            break;
    }
});

Then(/^All obs should show RFD sign$/, () => {
    chartPage.validateAllObsFieldHasRFDSign();
});

Then(/^Below obs should show RFD sign$/, (data) => {
    data.raw().map((subarray) => {
        let observation = subarray[0];
        chartPage.validateRefused(observation);
    });
});

Then(/^I see all observations saved$/, () => {
    chartPage.validateObsValueDisplay(chartPage.temperature, envConfig.temperature);
    chartPage.validateObsValueDisplay(chartPage.heartRate, envConfig.heartRate);
    chartPage.validateObsValueDisplay(chartPage.bloodPressure, `${envConfig.bloodPressureSystolic}/${envConfig.bloodPressureDiastolic}`);
    chartPage.validateObsValueDisplay(chartPage.respiratoryRate, envConfig.respiratoryRate);
    chartPage.validateObsValueDisplay(chartPage.o2SaturationPercentage, envConfig.o2SaturationPercentage);
    chartPage.validateO2Therapy(envConfig.maskType, envConfig.maskTypeSecondary, envConfig.o2TherapyValue);
    chartPage.validateNurseConcern(envConfig.clinicianConcern);
    chartPage.validateConsciousnessDisplayed(envConfig.avcpuConsciousness);
});

Then(/^I should see partial observations saved$/, () => {
    chartPage.validateObsValueDisplay(chartPage.temperature, envConfig.temperature);
    chartPage.validateObsValueDisplay(chartPage.respiratoryRate, envConfig.respiratoryRate);
    chartPage.validateObsValueDisplay(chartPage.o2SaturationPercentage, envConfig.o2SaturationPercentage);
});
