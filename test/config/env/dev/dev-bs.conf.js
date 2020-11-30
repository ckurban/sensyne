const localIdentifier = `${Math.round(Math.random() * 100)}_${Date.now()}`;
const newman = require('newman');
const browserstack = require('browserstack-local');
const fs = require('fs');
const dotenv = require('dotenv').config();
const i18n = require("i18n");
const moment = require("moment");

exports.config = {
    runner: 'local',
    specs: [
        './test/features/scaleChange.feature',
        './test/features/printEncounters.feature',
        './test/features/observation.feature',
        './test/features/chart.feature',
        './test/features/manageLocations.feature',
        './test/features/searchPartial.feature',
        './test/features/searchFull.feature',
        './test/features/loginLogout.feature',
        './test/features/drawerMenu.feature',
    ],
    maxInstances: 1,
    sync: true,
    bail:0,
    coloredLogs: true,
    screenshotPath: './test/reports/screenShots/currentRun/errorShots/',
    waitforTimeout: 60000,
    waitforInterval: 2000,
    connectionRetryTimeout: 20000,
    connectionRetryCount: 3,
    deprecationWarnings: false,

    capabilities: [
        {
            'browserName': 'chrome',
            'browser_version': '78.0',
            'build': `${moment().format()}`,
            'project': 'SEND-Chrome-78.0-1280x800',
            'browserstack.timezone': 'London',
            'os': 'WINDOWS',
            'os_version': '8.1',
            maxInstances: 2,
            'browserstack.local': true,
            'browserstack.debug': false,
            'browserstack.networkLogs': false,
            'browserstack.localIdentifier': localIdentifier,
            'browserstack.idleTimeout': "300",
        }
    ],

    baseUrl: 'https://dev.sensynehealth.com/',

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
        tagExpression: '@send and not @wip and not @defect',
        timeout: 30000,     // <number> timeout for step definitions
        ignoreUndefinedDefinitions: true, // <boolean> Enable this config to treat undefined definitions as warnings.
    },
    logLevel: 'silent',
    reporters: ['spec'],
    reporterOptions: {
        allure: {
            outputDir: './test/reports/allure-results/',
        },
    },
    framework: 'cucumber',
    cleanScreenshotsFolder: {
        screenshotPath: './test/reports/screenShots/currentRun',
        pattern: '/**/*'
    },
    
    // port: '9515',
	// path: '/',
    //services: ['browserstack'],
    services: ['browserstack', 'visual-regression', 'screenshots-cleanup'],
    user: process.env.BROWSERSTACK_USER,
    key: process.env.BROWSERSTACK_KEY,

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
