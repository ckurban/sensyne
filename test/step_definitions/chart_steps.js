import {Given, When, Then} from'cucumber';
import {chartPage} from '../pages/frontend/send-entry/chartPage';

Then(/^the chart should be loaded$/, () => {
	chartPage.assertPage();
});

Then(/^I should see Load previous encounter button$/, ()=> {
	chartPage.assertPage();
});
