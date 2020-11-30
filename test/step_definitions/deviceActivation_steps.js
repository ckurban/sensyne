import {Given, When, Then} from 'cucumber';
import {clinicianScanPage} from '../pages/frontend/send-entry/clinicianScanPage';
import {deviceActivationPage} from '../pages/frontend/send-entry/deviceActivationPage';
import postmanData from '../config/env/dev/postmanData.json';
import {navigation} from '../utils/navigation';

Given(/^I am on device activation page$/, () => {
	navigation.navigate(envConfig.url.activation);
	deviceActivationPage.assertPage();
});

When(/^I enter device activation code$/, () => {	
	deviceActivationPage.enterActivationCode(postmanData.device_activation);
});

Then(/^I should be redirected to clinical scan page$/, () => {
	clinicianScanPage.assertPage();
	clinicianScanPage.assertWardName(postmanData.location_display_name);
});
