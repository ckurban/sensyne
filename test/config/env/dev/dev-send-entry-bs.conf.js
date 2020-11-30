const main = require('../main.conf');
const merge = require('deepmerge');
const localIdentifier = `${Math.round(Math.random() * 100)}_${Date.now()}`;
const moment = require('moment');
const fs = require('fs');
const i18n = require("i18n");
const browserstack = require('browserstack-local');
global.helpers = require('../../../utils/helpers');
const newman = require('newman');

let tags, tag;

exports.config = merge(main.config, {

    specs: [
        './test/features/barcodeScan.feature',
        './test/features/chart.feature',
        './test/features/observation.feature',
        './test/features/bookmark.feature',
    ],

    suites: {
        sideMenu: [
            './test/features/drawerMenu.feature',
        ],
        observation: [
            './test/features/observation.feature',
        ]
    },

    capabilities: [
        {
            'browserName': 'chrome',
            'browser_version': '76.0',
            'build' : `${moment().format()}`,
            'project' : 'SEND Entry',
            'browserstack.timezone' : 'London',
            platform: 'WINDOWS',
            maxInstances: 1,
            chromeOptions: {
                mobileEmulation: {
                    deviceMetrics: {
                        'width': 950,
                        'height': 1280
                    }
                },
            },
            'browserstack.local': true,
            'browserstack.debug': false,
            'browserstack.networkLogs': false,
            'browserstack.localIdentifier': localIdentifier,
            'browserstack.idleTimeout': "60",
        },
    ],

    logLevel: 'silent',
    baseUrl: 'https://dev.sensynehealth.com/',

    cucumberOpts: {
        tagExpression: '@send-entry and not @wip and not @defect',
    },

    services: ['browserstack'],
    user: process.env.BROWSERSTACK_USER,
    key: process.env.BROWSERSTACK_KEY,

    // Code to start browserstack local before start of test
    onPrepare: function (config, capabilities) {
        return new Promise((resolve) => {
            newman.run({
                collection: require('../../../utils/postman/SEND-collection.postman_collection.json'),
                environment: require('../../../utils/postman/SEND-dev.postman_environment.json'),
                reporters: 'cli'

            }).on('done', function (err, summary) {
                let environmentVariables = summary.environment.values;

                function parseEnvironmentVariables(list) {
                    let variables = {};
                    list.map(env => (variables[env.key] = env.value));
                    return JSON.stringify(variables)
                }

                fs.writeFileSync('./test/config/env/dev/postmanData.json', parseEnvironmentVariables(environmentVariables));
                resolve();
            });


        }).then(function () {
            return new Promise(function (resolve, reject) {
                console.log("Connecting BrowserStack Local...");
                exports.bs_local = new browserstack.Local();
                exports.bs_local.start({
                    'key': exports.config.key,
                    'force': 'true',
                    'localIdentifier': localIdentifier
                }, function (error) {
                    if (error) return reject(error);
                    resolve();
                });
            });
        });
    },

    before: function () { //eslint-disable-line object-shorthand
        i18n.configure({
            locales:['en', 'es'],
            directory: 'test/locales'
        });
        const chai = require('chai'); //eslint-disable-line no-var
        global.i18n = i18n;
        global.envConfig = require('../dev/testData');
        global.expect = chai.expect;
        global.assert = chai.assert;
        global.should = chai.should();
        global.scenarioTags = tags;
        global.scenarioTag = tag;
        global.logger = require('winston');
        browser.timeouts('implicit', 3000);
        browser.windowHandleMaximize();
    },
});
