import {Given} from 'cucumber';
import {productHubPage}  from '../pages/frontend/send/productHubPage';

Given(/^I select the product (.*)$/, (productType) => {
	productHubPage.selectProduct(productType);
});
