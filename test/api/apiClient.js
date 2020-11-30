import {helpers} from "../utils/helpers";
const client = require('request-promise');
import {expect} from 'chai';

const apiClient = {


    header: () => {

        return {
            'Content-Type': 'application/x-www-form-urlencoded',
        };
    },

    headerWithToken: (token, contentType) => {

        if (typeof token === 'undefined' || token === null) {
            token = helpers.getToken();

        }

        if (typeof contentType === 'undefined' || contentType === null) {
            contentType = '"Content-Type": "application/x-www-form-urlencoded"';

        }
        return {
            contentType,
            'Authorization': 'Bearer ' + token
        };
    },

    makeRequest: async (url, header, method, body, statusCode, json = true,  auth = false) => {

        if (typeof body === 'undefined' || body === null) {
            body = '';
        }
        let options = {
            uri: url,
            headers: header,
            method: method,
            body: body,
            json: json,
            auth: auth,
            time: true,
            rejectUnauthorized: false,
            resolveWithFullResponse: true,
        };
        logger.info(' === REQUEST ====', options);

        return await client(options)
            .then(function (response) {
                if (statusCode != null) {
                    expect(response.statusCode).to.equal(statusCode);
                }
                return response.body;
            })
            .catch(function (err) {
                logger.error('API Error : ' + err);
            });
    }
};

module.exports = apiClient;
