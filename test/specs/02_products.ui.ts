import { expect } from '@wdio/globals'
import { AllureHelper, restartApp } from '../../utils/helpers.ts';
import AuthPage from '../pages/auth/auth_page.ts';
import ProductListPage from '../pages/product/plp_page.ts'
import ProductDetailPage from '../pages/product/pdp_page.ts'
import products from '../../data/products.json';

describe('Validate the correct behavior of the products on the app', () => {
    beforeEach(async () => {
        await restartApp();
        await AuthPage.login();
    })

    it('Confirm that all products are properly displayed on the Product Listing Page (PLP)', async () => {
        for (const product of products) {
            await AllureHelper.step(`Verify the listing name for ${product.name}`, async () => {
                const productName = ProductListPage.productNameFor(product.name);
                await productName.scrollIntoView({ percent: 0.4 });
                await expect(productName).toBeDisplayed();
                await expect(productName).toHaveText(product.name);
            })

            await AllureHelper.step(`Verify the listing price for ${product.name}`, async () => {
                const productPrice = ProductListPage.productPriceFor(product.name);
                await productPrice.scrollIntoView({ percent: 0.4 });
                await expect(productPrice).toBeDisplayed();
                await expect(productPrice).toHaveText(`$${product.price}`);
            })
        }
    })

    it('Confirm that product details are correctly displayed on the Product Detail Page (PDP)', async () => {
        for (const product of products) {
            await AllureHelper.step(`Click on ${product.name} to open its Product Detail Page (PDP)`, async () => {
                await ProductListPage.clickOnProduct(product.name);
            })

            await AllureHelper.step(`Verify the detail name for ${product.name}`, async () => {
                const productName = ProductDetailPage.productName;
                await expect(productName).toBeDisplayed();
                await expect(productName).toHaveText(product.name);
            })

            await AllureHelper.step(`Verify the detail description for ${product.name}`, async () => {
                const productDescription = ProductDetailPage.productDetail;
                await expect(productDescription).toBeDisplayed();
                await expect(productDescription).toHaveText(product.description);
            })

            await AllureHelper.step(`Verify the detail price for ${product.name}`, async () => {
                const productPrice = ProductDetailPage.productPrice;
                await expect(productPrice).toBeDisplayed();
                await expect(productPrice).toHaveText(`$${product.price}`);
            })

            await AllureHelper.step('Return to the Product Listing Page (PLP)', async () => {
                await ProductDetailPage.clickBackToProductButton();
            })
        }
    })
})
