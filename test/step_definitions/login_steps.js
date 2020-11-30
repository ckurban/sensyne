import {Given, Then, When} from 'cucumber';
import {loginPage} from '../pages/frontend/send/loginPage';
import {chartPage} from '../pages/frontend/send-entry/chartPage';
import {productHubPage} from '../pages/frontend/send/productHubPage';
import {dashboardPage} from '../pages/frontend/send/dashboardPage';
import {navigation} from '../utils/navigation';
import {helpers} from "../utils/helpers";

Given(/^I am on login page$/, () => {
    navigation.navigate('login');
});

Given(/^I am logged in as (.+) user$/, (userType) => {
    navigation.navigate('login');
    loginPage.login(envConfig.users[userType].username, envConfig.users[userType].password);
});

Given(/^I am logged in as (.+) user to (.+)$/, (userType, product) => {
    const userCredentials = helpers.getUserData(userType);
    navigation.navigate('login');
    if (loginPage.usernameInput.isExisting()) {
        loginPage.login(userCredentials.username, userCredentials.password);
        helpers.waitElementDisappear(loginPage.loginButton);
        if ((productHubPage.sendProduct.isDisplayed())) {
            productHubPage.selectProduct(product);
        }
    }
});

Given(/^I am a (.*) viewing my bookmarks$/, (userType) => {
    navigation.navigate('login');
    loginPage.login(envConfig.users[userType].username, envConfig.users[userType].password);
    helpers.waitElementDisappear(loginPage.loginButton);
    helpers.waitElementAppear(productHubPage.sendProduct);
    navigation.navigate('send_Bookmarks')
});

Given(/^I view my bookmarks on SEND Desktop$/, () => {
    navigation.navigate('login');
    loginPage.login(envConfig.users.superClinician.username, envConfig.users.superClinician.password);
    helpers.waitElementDisappear(loginPage.loginButton);
    helpers.waitElementAppear(productHubPage.sendProduct);
    helpers.click(productHubPage.sendProduct);
    dashboardPage.clickOnBookmarkList();
});

When(/^I enter username (.+) password (.+)$/, (username, password) => {
    loginPage.login(username, password, false);
});

When(/^I log out from Sensyne Hub page$/, function () {
    loginPage.logoutFromSensyneHub();
});

When(/^I log out via the Dashboard menu$/, function () {
    loginPage.logoutViaMenu();
});

When(/^I log out from (.*) via the Chart page$/, function (mode) {
    mode = mode.trim().toLowerCase();
    switch (mode) {
        case "send":
            chartPage.logoutFromSend();
            break;
        case "send entry":
            chartPage.logoutFromSendEntry();
            break;
        default:
            chartPage.logoutFromSend();
            break;
    }
});

Then(/^I should be logged in on Dashboard page$/, () => {
    loginPage.acceptTcIfDisplayed();
    helpers.assertPageTitle(i18n.__('desktopDashboardTitle'));
});

Then(/^I should be logged in on Sensyne Hub page$/, () => {
    helpers.assertPageTitle(i18n.__('sensyneHubTitle'));
});

Then(/^I should be redirected to login page$/, () => {
    loginPage.assertLoginPage();
});

Then(/^I should be shown error message$/, () => {
    loginPage.assertLoginErrorMessage();
});
