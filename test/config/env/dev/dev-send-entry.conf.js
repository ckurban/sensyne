const newman = require('newman');
const fs = require('fs');
const dotenv = require('dotenv').config();
const i18n = require("i18n");

exports.config = {
    runner: 'local',
    specs: [
        './test/features/barcodeScan.feature',
        './test/features/chart.feature',
        './test/features/observation.feature',
        './test/features/bookmark.feature',
    ],

    capabilities: [
        {
            browserName: 'chrome',
            maxInstances: 1,
            'goog:chromeOptions': {
                mobileEmulation: { deviceName: 'iPad' },
            },
        },
    ],

    logLevel: 'silent',
    baseUrl: process.env.BASE_URL || 'https://dev.sensynehealth.com/',
    cucumberOpts: {
        requireModule: ['@babel/register'],
        require: ['./test/step_definitions/**/*.js'],   // <string[]> (file/dir) require files before executing features
        backtrace: true,   // <boolean> show full backtrace for errors
        compiler: [],       // <string[]> ("extension:module") require files with the given EXTENSION after requiring MODULE (repeatable)
        dryRun: false,      // <boolean> invoke formatters without executing steps
        failFast: false,    // <boolean> abort the run on first failure
        format: ['pretty'], // <string[]> (type[:path]) specify the output format, optionally supply PATH to redirect formatter output (repeatable)
        colors: true,       // <boolean> disable colors in formatter output
        snippets: false,     // <boolean> hide step definition snippets for pending steps
        source: false,       // <boolean> hide source uris
        profile: [],        // <string[]> (name) specify the profile to use
        strict: false,      // <boolean> fail if there are any undefined or pending steps
        tagExpression: '@send-entry and not @wip and not @defect and not @gui',
        timeout: 30000,     // <number> timeout for step definitions
        ignoreUndefinedDefinitions: true, // <boolean> Enable this config to treat undefined definitions as warnings.
    },

    framework: 'cucumber',
    services: ['selenium-standalone'],

    onPrepare: function () {

        let currentApp = process.env.APP || 'send-entry';
        let environmentPath;
        if (currentApp === 'send') {
            environmentPath = '../../../utils/postman/SEND-dev.postman_environment.json';
        } else {
            environmentPath = '../../../utils/postman/SEND-ENTRY-dev.postman_environment.json';
        }
        return new Promise((resolve) => {
            newman.run({
                collection: require('../../../utils/postman/SEND-collection.postman_collection.json'),
                environment: require(environmentPath),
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
            })
        })
    },

    before: function () {
        i18n.configure({
            locales: ['en', 'es'],
            directory: 'test/locales',
            objectNotation: true
        });
        global.i18n = i18n;
        global.envConfig = require('./testData');
        global.logger = require('winston');
    },

};