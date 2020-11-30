import {dashboardPage} from './dashboardPage';
import {productHubPage} from './productHubPage';
import {helpers} from "../../../utils/helpers";
import {expect} from 'chai';

const SELECTORS = {
    USERNAME_INPUT: '[id="username"]',
    PASSWORD_INPUT: '[id="password"]',
    LOGIN_BUTTON: '[id="btn-login"]',
    LOGIN_ERROR_MESSAGE: '[id="login-message"]'
};

class LoginPage {

    get usernameInput() {
        return $(SELECTORS.USERNAME_INPUT);
    }

    get passwordInput() {
        return $(SELECTORS.PASSWORD_INPUT);
    }

    get loginButton() {
        return $(SELECTORS.LOGIN_BUTTON);
    }

    get loginErrorMessage() {
        return $(SELECTORS.LOGIN_ERROR_MESSAGE);
    }

    // {fullLogin} : to accommodate for some scenarios to wait until steps is fully logged in as in some cases we do not
    // want fully login to the site and skip rest of the steps for certain reasons
    login(username, password, fullLogin = true) {
        if (typeof username === 'undefined' || username == null) {
            username = envConfig.users.superClinician.username
        }

        if (typeof password === 'undefined' || password == null) {
            password = envConfig.users.superClinician.password

        }
        this.usernameInput.setValue(username);
        this.passwordInput.setValue(password);
        this.loginButton.click();
        if (fullLogin === true) {
            helpers.waitElementDisappear(this.loginButton);
        }
    }

    assertLoginPage() {
        const loginPageTitle = browser.getTitle();
        expect(loginPageTitle).to.equal(i18n.__('loginPageTitle'));
    }

    assertLoginErrorMessage() {
        const loginError = helpers.getElementTextFromListOfElements(this.loginErrorMessage);
        expect(loginError).to.equal(i18n.__('errors.incorrectCredentialError'));
    }

    logoutFromSensyneHub() {
        productHubPage.logoutLink.click();
        this.usernameInput.waitForExist();
    }

    logoutViaMenu() {
        dashboardPage.menuButton.click();
        dashboardPage.logoutLink.waitForEnabled();
        dashboardPage.logoutLink.moveTo();
        dashboardPage.logoutLink.click();
        this.loginButton.waitForExist();
    }

    acceptTcIfDisplayed() {
        if (dashboardPage.agreeButton.isDisplayed()) {
            dashboardPage.clickAgreeButton();
        }
    }
}

export const loginPage = new LoginPage();
