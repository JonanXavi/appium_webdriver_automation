import { $ } from '@wdio/globals';
import { Gestures } from '../../../utils/gestures.ts';

class ProductListPage {
    public get menuBtn() {
        return $('~test-Menu');
    }
    public get shoppingCartBtn() {
        return $('~test-Cart');
    }
    public get cartCount() {
        return this.shoppingCartBtn.$('.//android.widget.TextView[@text]');
    }
    public get productsHeader() {
        return $('//android.widget.TextView[@text=\"PRODUCTS\"]');
    }
    public get productList() {
        return $('//android.widget.ScrollView');
    }
    public get dropZone() {
        return $('~test-Cart drop zone');
    }

    private productTitleSelector(name: string) {
        return `//android.widget.TextView[@content-desc="test-Item title" and @text="${name}"]`;
    }

    public productNameFor(name: string) {
        return $(this.productTitleSelector(name));
    }

    public productPriceFor(name: string) {
        return $(
            `${this.productTitleSelector(name)}/ancestor::*[@content-desc="test-Item"][1]//android.widget.TextView[@content-desc="test-Price"]`
        );
    }

    public productAddButtonFor(name: string) {
        return $(`${this.productTitleSelector(name)}/ancestor::*[@content-desc="test-Item"][1]//*[@content-desc="test-ADD TO CART"]`);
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

    private async findProductControl(name: string, locateControl: () => ChainablePromiseElement) {
        for (const direction of ['up', 'down'] as const) {
            let canScrollMore: boolean;
            do {
                const control = locateControl();
                if (await control.isDisplayed()) return control;
                canScrollMore = await Gestures.scroll(this.productList, direction);
            } while (canScrollMore);
        }

        const control = locateControl();
        if (await control.isDisplayed()) return control;

        throw new Error(`Could not find a control for product "${name}" in the catalog`);
    }

    async addProductsToCartFromPLP(products: string[]) {
        for (const name of products) {
            const addButton = await this.findProductControl(name, () => this.productAddButtonFor(name));
            await addButton.click();
        }
    }

    async dragProductToCart(products: string[]) {
        await this.productsHeader.waitForDisplayed();
        for (const name of products) {
            const dragHandle = await this.findProductControl(name, () => this.productDragHandleFor(name));
            await Gestures.dragAndDrop(dragHandle, this.dropZone);
        }
    }

    async clickOnProduct(name: string) {
        const productName = this.productNameFor(name);
        await productName.scrollIntoView();
        await productName.click();
    }
}

export default new ProductListPage();
