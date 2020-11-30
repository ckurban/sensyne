const localIdentifier = `${Math.round(Math.random() * 100)}_${Date.now()}`;
const browserstack = require('browserstack-local');
const moment = require('moment');
const fs = require('fs');
const dotenv = require('dotenv').config();
const i18n = require("i18n");
const newman = require('newman');

global.helpers = require('../../../utils/helpers');
global.envConfig = require('./testData');
global.navigation = require('../../../utils/navigation');

let path = require('path');
let VisualRegressionCompare = require('wdio-visual-regression-service/compare');

function getScreenshotName(basePath) {
    return function (context) {
        let stepName = context.step.name;
        let scenarioName = context.step.scenario.name;
        let resolution = context.desiredCapabilities.resolution;
        let browserVersion = parseInt(/\d+/.exec(context.desiredCapabilities.browser_version)[0]);
        let browserName = context.browser.name;
        return path.join(basePath, `${scenarioName}_${stepName}_${browserName}_v${browserVersion}.png`);
    };
}

exports.config = {

    specs: [
        './test/features/scaleChange.feature',
        './test/features/manageLocations.feature',
        './test/features/searchFull.feature',
        './test/features/searchPartial.feature',
        './test/features/drawerMenu.feature',
        './test/features/loginLogout.feature',
        './test/features/chart.feature',
        './test/features/observation.feature',
        './test/features/printEncounters.feature',
    ],
    sync: true,
    coloredLogs: true,
    screenshotPath: './test/reports/screenShots/currentRun/errorShots/',
    waitforTimeout: 60000,
    waitforInterval: 2000,
    connectionRetryTimeout: 20000,
    connectionRetryCount: 10,
    deprecationWarnings: false,

    capabilities: [
        {
            'browserName': 'IE',
            'browser_version': '11.0',
            'build': `${moment().format()}`,
            'project': 'SEND Desktop - IE 11.0 - 1280x800',
            'browserstack.timezone': 'London',
            'resolution': '1280x800',
            'os': 'WINDOWS',
            'os_version': '8.1',
            maxInstances: 2,
            'browserstack.local': true,
            'browserstack.debug': false,
            'browserstack.networkLogs': false,
            'browserstack.localIdentifier': localIdentifier,
            'browserstack.idleTimeout': "300",
        },
    ],

    logLevel: 'silent',
    baseUrl: 'https://dev.sensynehealth.com/',

    cucumberOpts: {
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
        timeout: 600000,     // <number> timeout for step definitions
        ignoreUndefinedDefinitions: true, // <boolean> Enable this config to treat undefined definitions as warnings.
    },

    services: ['browserstack', 'visual-regression', 'screenshots-cleanup'],
    user: process.env.BROWSERSTACK_USER,
    key: process.env.BROWSERSTACK_KEY,

    reporters: ['spec', 'allure'],
    reporterOptions: {
        allure: {
            outputDir: './test/reports/allure-results/',
        },
        junit: {
            outputDir: './test/reports/junit/'
        }
    },

    visualRegression: {
        compare: new VisualRegressionCompare.LocalCompare({
            referenceName: getScreenshotName(path.join(process.cwd(), './test/reports/screenShots/reference')),
            screenshotName: getScreenshotName(path.join(process.cwd(), './test/reports/screenShots/currentRun/actual')),
            diffName: getScreenshotName(path.join(process.cwd(), './test/reports/screenShots/currentRun/diff')),
            misMatchTolerance: 10.0,
        }),
        viewportChangePause: 1000,
        viewports: [{
            width: 1280,
            height: 800
        }],
        orientations: ['landscape'],
    },

    framework: 'cucumber',
    cleanScreenshotsFolder: {
        folder: './test/reports/screenShots/currentRun',
        pattern: '/**/*'
    },
    // Code to start browserstack local before start of test
    onPrepare: function () {

        require('babel-register')({
            blacklist: [
                'regenerator',
            ],
        });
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
            locales: ['en', 'es'],
            directory: 'test/locales'
        });
        const chai = require('chai'); //eslint-disable-line no-var
        global.i18n = i18n;
        global.envConfig = require('../dev/testData');
        global.expect = chai.expect;
        global.assert = chai.assert;
        global.should = chai.should();
        global.logger = require('winston');
        browser.timeouts('implicit', 3000);
    },
};
