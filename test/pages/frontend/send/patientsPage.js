import {helpers} from "../../../utils/helpers";

const SELECTORS = {
    VIEW_CHART: '#patientViewChartButton',
};

class PatientsPage {

    get viewChart(){
        return $(SELECTORS.VIEW_CHART)
    }

    clickOnViewChartForPatient() {
        this.viewChart.waitForDisplayed();
        this.viewChart.click();
    }
}

export const patientsPage= new PatientsPage();
