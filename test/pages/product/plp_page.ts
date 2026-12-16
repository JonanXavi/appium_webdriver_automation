import { $, $$ } from '@wdio/globals';
import { Gestures } from "../../../utils/gestures.ts";

class ProductListPage {
    public get menuBtn() { return $('~test-Menu'); }
    public get shoppingCartBtn() { return $('~test-Cart'); }
    public get cartCount() { return this.shoppingCartBtn.$('.//android.widget.TextView[@text]'); }
    public get productsHeader() { return $('//android.widget.TextView[@text=\"PRODUCTS\"]'); }
    public get productsItem() { return $$('~test-Item'); }
    public get dropZone() { return $('~test-Cart drop zone'); }

    private productTitleSelector(name: string) {
        return `//android.widget.TextView[@content-desc="test-Item title" and @text="${name}"]`;
    }

    public productNameFor(name: string) {
        return $(this.productTitleSelector(name));
    }

    public productPriceFor(name: string) {
        return $(`${this.productTitleSelector(name)}/ancestor::*[@content-desc="test-Item"][1]//android.widget.TextView[@content-desc="test-Price"]`);
    }

    public productDragHandleFor(name: string) {
        return $(`${this.productTitleSelector(name)}/ancestor::*[@content-desc="test-Item"][1]//*[@content-desc="test-Drag Handle"]`);
    }

    async clickMenuButton() {
        await this.menuBtn.click();
    }

    async clickShoppingCartButton() {
        await this.shoppingCartBtn.click();
    }

    async getTotalOfProductsOnCart() {
        return await this.cartCount.getText();
    }

    async getProductsList() {
        return await this.productsItem;
    }

    private async handleProductsAction(products: string[], action: (item: WebdriverIO.Element) => Promise<void>) {
        const items = await this.getProductsList();

        for (const item of items) {
            const titleText = await item.$('~test-Item title').getText();

            if (products.includes(titleText)) {
                const addToCartButton = await item.$('~test-ADD TO CART');
                await addToCartButton.scrollIntoView();
                await action(item);
            }
        }
    }

    async addProductsToCartFromPLP(products: string[]) {
        await this.handleProductsAction(products, async (item) => {
            const addToCartButton = await item.$('~test-ADD TO CART');
            await addToCartButton.click();
        });
    }

    async dragProductToCart(products: string[]) {
        await this.productsHeader.waitForDisplayed();
        for (const name of products) {
            await Gestures.dragAndDrop(this.productDragHandleFor(name), this.dropZone);
        }
    }

    async clickOnProduct(name: string) {
        const productName = this.productNameFor(name);
        await productName.scrollIntoView();
        await productName.click();
    }

}

export default new ProductListPage();