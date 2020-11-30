import {Given, Then, When } from 'cucumber';
import {chartPage} from '../pages/frontend/send-entry/chartPage';
import {observationClient} from '../api/services/observation.js';
import {postmanData} from '../config/env/dev/postmanData.json';

When(/^I select print charts$/, () => {
    chartPage.selectPrintCharts();
});

When(/^I close print charts dialog$/, () => {
    chartPage.closePrintChartsDialog();
});

When(/^New observation is recorded for open encounter (\d+)$/, (encounterNumber) => {
    let encounters = JSON.parse(postmanData.multiple_encounters_list).filter(e => e.open);

    // in UI the most recent encounter has index 0, in postmanData index 0 the oldest one
    let encounterId = encounters.slice(-1 * encounterNumber)[0];
    browser.call(async () => {
		const response = await observationClient.createObservationSet(encounterId.uuid);
	})
});

Then(/^I see (\d+) (\w+) encounters?.*$/, (number, type) => {
    chartPage.validateNumberOfEncountersToPrint(type, parseInt(number));
});

Then(/^I see (\d+) observations for (\w+) encounter (\d+).*$/, (observations, type, encounterNumber) => {
    chartPage.validateNumberOfObservationsForPrintEncounter(observations, type, encounterNumber);
});

Then(/^The print button for (\w+) encounter (\d+) is (\w+).*$/, (type, encounterNumber, buttonState) => {
    chartPage.validatePrintEncounterButtonIsEnabled(type, encounterNumber, buttonState);
});
