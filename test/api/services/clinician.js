import apiClient from '../apiClient';
import jwtToken from '../jwtToken';
import moment from 'moment';
import {helpers} from "../../utils/helpers";
import {expect} from 'chai';

let header, response;
let email = helpers.getCurrentDateTimeFormatted() + "@nhs.com";

class Clinician  {

    async createClinician () {
        let url = envConfig.url.baseUrl + envConfig.api.dhosServices;
        url = url + envConfig.api.products.clinician;
        const jwt = await jwtToken.generateSuperClinicianTokenWithAuth();
        header = apiClient.headerWithToken(jwt, 'application/json');
        let body = {
            "first_name": envConfig.testUser.firstName,
            "last_name": envConfig.testUser.lastName,
            "phone_number": envConfig.testUser.phoneNumber,
            "nhs_smartcard_number": envConfig.testUser.nhsSmartcardNumber,
            "email_address": email,
            "job_title": envConfig.testUser.jobTitle,
            "locations": ["L1", "L2"],
            "groups": ["SEND Clinician"],
            "login_active": true,
            "products": [
                {
                    "opened_date": envConfig.testUser.openedDate,
                    "product_name": envConfig.api.products.name
                }
            ],
            "contract_expiry_eod_date": moment().add(1, 'months').format("YYYY-MM-DD")
        };
        response = await apiClient.makeRequest(url, header, 'POST', body, 200);
        return response;
    }

    async updateClinicianPassword(email) {
        let url = envConfig.url.baseUrl + envConfig.api.dhosServices;
        url = url + envConfig.api.products.clinician + "?email=" + email;
        await jwtToken.generateSuperClinicianTokenWithAuth()
        header = apiClient.headerWithToken(null, 'application/json');
        let body = {
            "password": envConfig.api.defaultPassword
        };
        response = await apiClient.makeRequest(url, header, 'PATCH', body, 200);
        return response;
    }


    async getClinicianByEmail () {

        let body = '';
        let token = await apiClient.makeRequest('', 'POST', body, 200);

        logger.info(' ======= JWT TOKEN ======', token);
    }


    async getClinicianById () {

        let url = url + '/' + response.uuid;

        let body = '';
        let responseGetClinicianById = await apiClient.makeRequest(url, header, 'GET', body, 200, false);
        responseGetClinicianById = JSON.parse(responseGetClinicianById);


        expect(responseGetClinicianById.email_address).to.equal(email);
        expect(responseGetClinicianById.uuid).to.equal(response.uuid);
        expect(responseGetClinicianById.first_name).to.equal(envConfig.testUser.firstName);
        expect(responseGetClinicianById.last_name).to.equal(envConfig.testUser.lastName);
    }

    async updateClinicianById () {

        let body = '';
        let token = await apiClient.makeRequest('', 'POST', body, 200);

        logger.info(' ======= JWT TOKEN ======', token);
    }

    async loginClinician () {

        let body = '';
        let token = await apiClient.makeRequest('', 'POST', body, 200);

        logger.info(' ======= JWT TOKEN ======', token);
    }

    async createNewTermsForClinician () {

        let body = '';
        let token = await apiClient.makeRequest('', 'POST', body, 200);

        logger.info(' ======= JWT TOKEN ======', token);
    }

    async deleteClinician () {

        let body = '';
        let token = await apiClient.makeRequest('', 'POST', body, 200);

        logger.info(' ======= JWT TOKEN ======', token);
    }
}

export const clinician = new Clinician();
