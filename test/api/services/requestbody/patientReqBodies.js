const postmanData = require('../../../config/env/dev/postmanData');
const helpers = require('../../../utils/helpers');
const faker = require('faker');
const moment = require('moment');

const patientRequestBody = {
    getCreatePatientReqBody: () => {
        const dateFormat = "YYYY-MM-D";
        return  {
            "first_name": faker.name.firstName(),
            "last_name": faker.name.lastName(),
            "hospital_number": helpers.getRandomHospitalNumber(),
            "allowed_to_text": false,
            "allowed_to_email": false,
            "record": {
                "pregnancies": [],
                "diagnoses": [      
                    {
                        "sct_code": "11687002"
                    }
                ]
            },
            "phone_number": "01632 960901",
            "dob": moment().subtract(32, 'years').format(dateFormat),
            "email_address": faker.internet.email(),
            "sex": "248152002",
            "locations": [
                postmanData.locationUuid
            ],
            "accessibility_considerations": [],
            "nhs_number": helpers.getRandomNhsNumber(),
            "dh_products": [
                {
                    "product_name": "SEND",
                    "opened_date": moment().format(dateFormat)
                }
            ]
        };
    }
};

module.exports = patientRequestBody;
