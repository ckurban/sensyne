import {helpers} from "../utils/helpers";

const apiClient = require('./apiClient');
const jwtTokenReqBody = require('../api/services/requestbody/jwtReqBody')

const jwtToken = {
    generateToken: async () => {
        let token = await apiClient.makeRequest(envConfig.url.sandBox, apiClient.header(), 'POST', jwtTokenReqBody.getReqBody(), 200);
        helpers.setToken(token.access_token);
    },
    generateSuperClinicianTokenWithAuth: async () => {
        const jwtUrl = envConfig.url.baseUrl +  envConfig.api.dhosJanitor + envConfig.api.products.clinician + '/jwt';
        let auth = {
            user: envConfig.users.superClinician.username,
            pass: envConfig.users.superClinician.password
        };
        let token = await apiClient.makeRequest(jwtUrl, null, 'GET', null, 200, false, auth)
            .then(function (result) {
                return result;
            });
        helpers.setToken(JSON.parse(token).access_token);
    },

};

module.exports = jwtToken;
