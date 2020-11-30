import {helpers} from "../../../utils/helpers";

const SELECTORS = {

    SEND_PRODUCT: '#SEND_id',
    GDM_PRODUCT: '#GDM-Health_id',
    LOGOUT_LINK: '[id="menuItem_logout"]',
};

class ProductHubPage {

    get sendProduct() {
        return $(SELECTORS.SEND_PRODUCT);
    }

    get gdmProduct() {
        return $(SELECTORS.GDM_PRODUCT);
    }

    get logoutLink() {
        return $(SELECTORS.LOGOUT_LINK);
    }

    selectProduct(productName) {
        switch (productName.toUpperCase()) {
            case 'SEND DESKTOP':
            case 'SEND':
                this.sendProduct.waitForDisplayed();
                this.sendProduct.click();
                break;

            case 'GDM':
                this.gdmProduct.waitForDisplayed();
                this.gdmProduct.click();
                break;

            default:
                break;
            // do nothing when no product selected because by default few users has one product access
        }
    }
}

export const productHubPage = new ProductHubPage();
