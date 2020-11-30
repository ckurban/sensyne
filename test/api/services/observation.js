const moment = require('moment');
const apiClient = require('../apiClient');
const jwtToken = require('../jwtToken');

const url = envConfig.url.baseUrl + envConfig.api.dhosObservations + 'observation_set';

const observation = {

    createObservationSet: async (encounterId) => {
        await jwtToken.generateToken();
        let header = apiClient.headerWithToken();

        let date = moment().toISOString();
        let body = {
            "encounter_id": encounterId,
            "record_time": date,
            "score_system": "news2",
            "observations": [
                {
                    "observation_type": "temperature",
                    "patient_refused": false,
                    "observation_unit": "celsius",
                    "observation_value": 38,
                    "measured_time": date        
                }
            ]
        };

        let response = await apiClient.makeRequest(url, header, 'POST', body, 200);
        logger.info("created observation set", response.uuid);
    }
};

module.exports = observation;
