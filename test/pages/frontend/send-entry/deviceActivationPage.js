import {helpers} from "../../../utils/helpers";

const SELECTORS = {
    HEADER: 'h3',
    CODE_INPUT: '#codeInput',
    SUBMIT_BUTTON: '#activationSubmitBtn',
    DEVICE_ACTIVATION_ERROR: '[class^="icon-error-alert"]',
};

class DeviceActivationPage {

    get header(){
        return (SELECTORS.HEADER);
    }

    get codeInput(){
        return $(SELECTORS.CODE_INPUT);
    }
    get submitButton(){
        return $(SELECTORS.SUBMIT_BUTTON);
    }
    get deviceActivationError(){
        return $(SELECTORS.DEVICE_ACTIVATION_ERROR);
    }

    assertPage() {
        helpers.assertElementByElementText(this.header, i18n.__('deviceActivationPageHeader'));
    }

    enterActivationCode(code){
        if (this.codeInput.isDisplayed()) {
            this.codeInput.click();
            helpers.setValue(this.codeInput, code);
            this.submitButton.click();
        }
    }

    selectInputField(selector){
        helpers.click(selector);
    }

    clickSubmitButton() {
        this.submitButton.click();
        helpers.waitElementDisappear(this.submitButton);
    }
}

export const deviceActivationPage = new DeviceActivationPage();
