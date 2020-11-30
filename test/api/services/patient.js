const apiClient = require('../apiClient');
const postmanData = require('../../config/env/dev/postmanData');

const patient = {

    createGdmPatient: (body) => {
        let url = envConfig.url.baseUrl + envConfig.api.dhosServices + envConfig.api.products.patient + "?type=GDM";
        let header = apiClient.headerWithToken(postmanData.clinician_jwt_token, "application/json");
        logger.info("header: ", header);
        return apiClient.makeRequest(url, header, 'POST', body, 200);
    },
};

module.exports = patient;
