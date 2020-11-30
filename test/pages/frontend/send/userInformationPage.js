import {helpers} from "../../../utils/helpers";

const SELECTORS = {

    SPO2_TOGGLE_SWITCH: "[data-testid='changeSpO2StatusEnabled']",
    SAVE_BUTTON: "#deviceSubmitButton"
};

class UserInformationPage {

    get spo2ToggleSwitch() {
        return $(SELECTORS.SPO2_TOGGLE_SWITCH);
    }

    get saveButton() {
        return $(SELECTORS.SAVE_BUTTON);
    }

    clickSpo2ToggleSwitch() {
        this.spo2ToggleSwitch.click();
    }

    saveChanges() {
        this.saveButton.click();
        helpers.waitElementDisappear(this.saveButton);
    }
}

export const userInformationPage = new UserInformationPage();
