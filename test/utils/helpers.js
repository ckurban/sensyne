import {loginPage} from '../pages/frontend/send/loginPage';
import moment from 'moment';
import {clinicianScanPage} from '../pages/frontend/send-entry/clinicianScanPage';
import {deviceActivationPage} from '../pages/frontend/send-entry/deviceActivationPage';
import {patientScanPage} from '../pages/frontend/send-entry/patientScanPage';
import postmanData from '../config/env/dev/postmanData';
import {navigation} from "./navigation";
import {expect} from 'chai';

let url = '', token, locationName;

const SELECTORS = {
    SPINNER: 'circle',
    ERROR: '[class="well well--message well--error"] div',
};

class Helpers {

    /**
     *  COMMON ACTIONS - STEPS
     */

    get spinner() {
        return $(SELECTORS.SPINNER)
    }

    get error() {
        return $(SELECTORS.ERROR)
    }

    getUrl() {
        return url;
    }

    assertElementByElementText(selector, expected, index = 1) {
        browser.waitUntil(() => {
            return expected == helpers.getElementTextFromListOfElements(selector, index), 30000, 'expected text to be different'});
    }

    assertPageByElementExisting(selector) {
        browser.waitUntil(() => {return selector.isExisting(), 30000, 'expected text to be different'});
    }

    assertPageTitle(expected) {
        browser.waitUntil(function () {
            const actual = browser.getTitle();
            return actual === expected
        }, envConfig.defaultWaitUntilTimeout, '\nExpected : ' + expected + '\nActual : ' + browser.getTitle(), envConfig.defaultPollingTime);
    }

    acceptCookie() {
        if (browser.isVisible(registrationPage.acceptCookie.value)) {
            helpers.click(registrationPage.acceptCookie.value);
        }
    }

    clearValue(selector) {
        // React doesn't like browser.clear() functions, so we need to send lots of backspaces.
        const oldValue = browser.getValue(selector);
        const backspaces = new Array(oldValue.length).fill('Backspace');
        browser.setValue(selector, backspaces)
    }

    setValue(selector, value) {
       for (let count = 0; count < value.length; count++) {
            //This is the line to avoid React JS state/props race conditions
            browser.keys(value[count]);
        }
    }

    scrollToBottom() {
        let height = browser.getViewportSize('height');
        browser.scroll(0, height);
    }

    scrollToTop() {
        browser.scroll(0, 0);
    }

    click(selector) {
        $(selector).waitForEnabled();
        $(selector).click();
    }

    elementToBeClickable(selector) {
        browser.waitUntil(function () {
            return browser.isExisting(selector) === true
        });

        browser.waitUntil(function () {
            return browser.isVisible(selector) === true
        });

        browser.waitUntil(function () {
            return browser.isEnabled(selector) === true
        });
    }

    waitForElementToBeInvisible(selector) {
        browser.waitUntil(function () {
            return selector.isExisting() === false || selector.isDisplayed() === false
        });
    }

    getCurrentDateTime() {
        return moment().toISOString();
    }

    getCurrentDateTimeFormatted() {
        return helpers.getCurrentDateTime().replace(/[^\d]*/g, '');
    }

    getRandomDate(start, end) {
        return moment(start.valueOf() + Math.random() * (end.valueOf() - start.valueOf()));
    }

    getRandomString(length) {
        let string = "";
        do {
            string = string + Math.random().toString(35).slice(2);
        } while (string.length <= length);

        return string.substring(0, length);
    }

    getRandomHospitalNumber() {
        return moment().valueOf().toString().slice(1);
    }

    getRandomNhsNumber() {
        return moment().valueOf().toString().slice(3);
    }

    /** Return random integer between `min` and `max`, both inclusive. */
    getRandomInteger(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    getFormattedText(seperator, actualText) {
        return actualText.replace(seperator, '');
    }

    getHospitalNumberForPatientType(patientType) {
        patientType = patientType.replace(/\s+/g, "_");
        return postmanData[`${patientType}_hospitalNumber`];
    }

    shiftCurrentTime(minutes) {
        return moment().subtract(minutes, 'minutes').format('HHmm');
    }

    navigate(pageToNavigate, parameter) {
        let url = helpers.getUrl();

        pageToNavigate = pageToNavigate.toLowerCase();

        if (typeof parameter === 'undefined' || parameter === null) {
            parameter = '';
        }

        switch (pageToNavigate) {

            case 'login':
                browser.url(url + envConfig.url.send);
                if (browser.isExisting(loginPage.usernameInput.value)) {
                    loginPage.assertLoginPage();
                }
                break;

            default:
                logger.info('==== Please define the page to navigate !!!! ====');
                break;
        }
    }

    login(username, password) {
        helpers.navigate('login');
        if (browser.isVisible(loginPage.usernameInput)) {
            loginPage.login(username, password);
        }
    }

    loginToSendEntry() {
        navigation.navigate(envConfig.url.activation);
        deviceActivationPage.assertPage();
        deviceActivationPage.enterActivationCode(envConfig.activationCode);
        clinicianScanPage.assertPage();
    }

    scanBarcode(selector, id) {
        selector.waitForExist();
        selector.waitForEnabled();
        browser.keys(id);
        browser.keys('Enter');
    }

    getText(selector) {
        browser.waitUntil(function () {
            return $(selector).isExisting() === true;
        }, envConfig.defaultWaitUntilTimeout, 'Could not find element after: ' + envConfig.defaultWaitUntilTimeout, envConfig.defaultPollingTime);

        return $(selector).getText();
    }

    getPatientBarcode(mrnNumber, hospitalNumber) {

        return "W1|" + mrnNumber + "|" + hospitalNumber + "Young|Jesse|12/12/1987|M";
    }

    clinicianOnChart() {
        helpers.loginToSendEntry();
        clinicianScanPage.scanBarcode(envConfig.sendEntryId);
        patientScanPage.assertPage();
        patientScanPage.scanPatient(envConfig.sendEntryPatientId);
        patientScanPage.confirmPatient();
    }

    setToken(tkn) {
        token = tkn;
    }

    getToken() {
        return token;
    }

    getLocationName() {
        return locationName;
    }

    setLocationName(name) {
        locationName = name;
    }

    // Note:
    // use function getTextViaHTML when element you are selecting is not adhering to interactable definition (https://www.w3.org/TR/webdriver/#element-interactability)
    // that must be satisfied when using browser.getText(selector)
    getTextViaHTML(selector) {
        browser.waitForExist(selector, envConfig.defaultWaitUntilTimeout);
        return browser.getHTML(selector, false);
    }

    filter(array, expectedValue) {
        return array.filter(function (item) {
            return item[0] === expectedValue;
        });
    }

    verifyElementNotExist(selector) {
        const element = selector.isExisting();
        expect(element).to.equal(false);
    }

    /**
     *
     *  COMMON ACTIONS FOR ELEMENT FROM LIST OF ELEMENTS
     */

    getElementTextFromListOfElements(selector, itemIndex) {
        let elements, element;

        browser.waitUntil(function () {
            return $$(selector).length !== 0
        });

        elements = $$(selector);
        element = elements[itemIndex];
        return element.getText();
    }

    getElementsTextAsList(selector) {
        let elementsText = [];
        browser.waitUntil(function () {
            return $$(selector).length !== 0
        });

        $$(selector).forEach(elem => {
            elementsText.push(elem.getText().trim())
        });
        return elementsText;
    }

    getElementAttributeValueFromListOfElements(selector, itemIndex, attributeName) {
        let elements, element;

        if (typeof attributeName === 'undefined' || attributeName === null) {
            attributeName = 'value';
        }

        browser.waitUntil(function () {
            return $$(selector).length !== 0
        });

        elements = $$(selector);
        element = elements[itemIndex];
        return element.getAttribute(attributeName);
    }

    getElementFromListOfElementsWithExpectedValue(selector, expectedValue) {
        let elements, elem, found = false;

        expectedValue = expectedValue.toLowerCase();

        browser.waitUntil(function () {
            return $$(selector).length !== 0
        });

        elements = $$(selector);
        elements.forEach((element) => {

            let actual = element.getText();
            actual = actual.toLowerCase().trim();

            if (actual === expectedValue && found === false) {

                found = true;
                elem = element;
                return element;
            }
        });
        return elem;
    }

    /** Return selected option text for list matched by `selector` */
    getSelectedListOptionText(selector) {
        return browser.elements(selector + " option").value
            .filter(e => browser.elementIdAttribute(e.ELEMENT, "selected").value === "true")
            .map(f => browser.elementIdText(f.ELEMENT).value)
            .pop();
    }

    getSelectedCheckboxLabelText(xPath) {
        let input = xPath.replace(new RegExp('//p', 'g'), '//p//input');
        return browser.elements(input).value
            .filter(e => browser.elementIdProperty(e.ELEMENT, "value").value)
            .map(f => browser.elementIdText(browser.elements(xPath).value[f.index].ELEMENT).value)
            .pop();
    }

    getLastElementFromListOfElements(selector) {
        let elements, lastElementIndex;

        browser.waitUntil(function () {
            return (browser.elements(selector).value).length !== 0
        });

        elements = browser.elements(selector);
        lastElementIndex = elements.value.length - 1;

        return elements.value[lastElementIndex];
    }

    getFirstElementFromListOfElements(selector) {
        let elements;

        browser.waitUntil(function () {
            return (browser.elements(selector).value).length !== 0
        });
        elements = browser.elements(selector);
        return elements.value[0];
    }

    getElementCounts(selector) {
        browser.waitUntil(function () {
            return (browser.elements(selector).value).length !== 0
        });
        return (browser.elements(selector).value).length;
    }

    waitSpinnerDisappear(selector = this.spinner) {
        browser.waitUntil(function () {
            return selector.isDisplayed() === false
        });
    }

    waitElementDisappear(selector) {
        browser.waitUntil(function () {
            return selector.isDisplayed() === false
        });
    }

    waitElementAppear(selector) {
        browser.waitUntil(function () {
            return selector.isExisting() === true
        });
    }

    waitElementEnabled(selector) {
        $(selector).waitForDisplayed();
        $(selector).waitForEnabled();
    }

    waitUntilElementTextEqualTo(selector, expectedText) {
        try {
            browser.waitUntil(function () {
                return selector.getText === expectedText;
            });
        } catch (e) {
            browser.waitUntil(function () {
                return selector.getText() === expectedText;
            });
        }
    }

    waitErrorDisappear() {
        browser.waitUntil(function () {
            return helpers.error.isDisplayed() === false
        }, envConfig.defaultWaitUntilTimeout, '\n === ELEMENT IS STILL VISIBLE === \n', envConfig.defaultPollingTime);
    }

    clickElementFromListOfElements(selector, itemIndex) {
        let elements, element;

        browser.waitUntil(function () {
            return $$(selector).length !== 0
        });

        elements = $$(selector);
        element = elements[itemIndex];

        browser.waitUntil(function () {
            return (element).isEnabled() === true;
        });

        element.moveTo();
        element.click();
    }

    clickElementFromListOfElementsByValue(selector, value) {
        const values = helpers.getListOfElementsBySelector(selector).map(v => v.trim());
        const index = values.indexOf(value.toString());
        assert(index > -1, "element not found in the list");
        helpers.clickElementFromListOfElements(selector, index);
    }

    setValueToElementFromListOfElements(selector, itemIndex, string) {
        let elements, element;
        elements = browser.elements(selector);
        element = elements.value[itemIndex];

        browser.elementIdClear(element.ELEMENT);
        browser.elementIdValue(element.ELEMENT, string);
    }

    selectLastItemOnDropDown(selector) {
        let element = helpers.getLastElementFromListOfElements(selector);
        browser.elementIdClick(element.ELEMENT);
    }

    isElementPresentInList(selector, searchMode, value) {
        let isMatch, array = [];

        browser.waitUntil(function () {
            return (browser.elements(selector).value).length !== 0
        });

        array = helpers.getListOfElementsBySelector(selector);

        switch (searchMode) {
            case envConfig.searchMode.find:
                isMatch = array.indexOf(value) !== -1;
                break;
            case envConfig.searchMode.pattern:
                isMatch = array.some(function (item) {
                    return item.match(value);
                });
                break;
        }
        return isMatch;
    }


    isElementDisplayed(selector) {
        return selector.isDisplayed()
    }

    getUserData(userType) {
        // use testData users by default but also allow users to be dynamically set in postmanData
        if (`${userType}_emailAddress` in postmanData) {
            return ({
                uuid: postmanData[`${userType}_uuid`],
                username: postmanData[`${userType}_emailAddress`],
                password: postmanData[`${userType}_password`]
            });
        } else if (userType in envConfig.users) {
            return ({
                username: envConfig.users[userType].username,
                password: envConfig.users[userType].password
            });
        }
    }

    getListOfElementsBySelector(selector) {
        let elements, array = [];

        browser.waitUntil(function () {
            return (browser.elements(selector).value).length !== 0
        });
        elements = browser.elements(selector).value;

        for (let index = 0; index < elements.length; index++) {
            array[index] = helpers.getElementTextFromListOfElements(selector, index);
        }
        return array;
    }

    getProductName() {
        return helpers.getElementAttributeValueFromListOfElements("meta[name='description']", 0, "content");
    }

    paginateToRecord(selector, expected, nextPageButtonSelector) {
        let count = 0;
        do {
            $(selector).waitForDisplayed();
            let found = helpers.getElementsTextAsList(selector).filter(s => s.includes(expected));
            if (found.length > 0) {
                break;
            }

            $(nextPageButtonSelector).click();
            $(nextPageButtonSelector).waitForDisplayed();
        } while (helpers.isPaginateEnabled(nextPageButtonSelector) && ++count < envConfig.maximumPaginationTries);
    }

    scrollToRecord(selector, expected, rootElement) {
        if (rootElement.isExisting() === true) {
            rootElement.waitForEnabled();
        }

        for (let i = 0; i < envConfig.maximumPaginationTries; i++) {
            let allValues = $$(selector);
            if (allValues.length > 0) {
                const found = allValues.map(e => e.getText().trim())
                    .filter(s => s.includes(expected));
                if (found.length > 0) {
                    break;
                }
                // Note: moveTo() will be deprecated in wdio 5.x and replaced with action API. However; this will not be implemented in 4.x
                // currently used by this library. See https://github.com/webdriverio/webdriverio/issues/2140 for more details.
                const last = allValues.pop();
                last.moveTo(); // scroll to last element in the list, which may not be visible
            }
        }
    }

    isPaginateEnabled(nextPageButtonSelector) {
        return !helpers.getElementAttributeValueFromListOfElements(nextPageButtonSelector, 0, "disabled") === true;
    }

    formatToBoolean(displayedFlag) {
        switch (displayedFlag) {
            case 'should':
                return true;
            case 'should not':
                return false;
            default:
                return displayedFlag;
        }
    }

    scrollToAndAssertElementValue(selector, expectedValue) {
        helpers.waitElementAppear(selector);
        browser.scroll(selector);
        let actualValue = browser.getValue(selector);
        actualValue = actualValue.replace(/ +/g, "");
        expectedValue = expectedValue.replace(/ +/g, "");
        expect(actualValue).to.equal(expectedValue);
    }

    getRandomElementFromListOfElements(selector) {
        let elements = browser.elements(selector).value;
        let random = Math.floor(Math.random() * elements.length);
        return elements[random];
    }
}

export const helpers = new Helpers();
