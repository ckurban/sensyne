import {navigation} from "../utils/navigation";
import {Given} from 'cucumber';
import {setData, getData} from '../session/sessionDataStore';
import CREATE_CLINICIAN_RESPONSE from '../session/sessionKeys';
import {clinician} from '../api/services/clinician';
import {loginPage} from '../pages/frontend/send/loginPage';


    Given(/^I create clinician with API$/, () => {
        browser.call(async function generate() {
            let createClinicianResponse = await clinician.createClinician();
            setData(CREATE_CLINICIAN_RESPONSE, createClinicianResponse);
            await clinician.updateClinicianPassword(createClinicianResponse.email_address);
        });
    });

    Given(/^I am logged in as clinician to SEND Desktop$/, () => {
        let clinicianResponse = getData(CREATE_CLINICIAN_RESPONSE);
        navigation.navigate('login');
        loginPage.login(clinicianResponse.email_address, envConfig.api.defaultPassword);
    });
