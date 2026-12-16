import { $, $$ } from '@wdio/globals';
import { Gestures } from '../../../utils/gestures.ts';

class CartPage {
    public get cartList() { return $$('//*[@content-desc="test-Description"]/android.widget.TextView[1][following-sibling::android.widget.TextView]'); }
    public get cartScrollView() { return $('//android.widget.ScrollView'); }
    public get deleteBtn() { return $('~test-Delete'); }

    async getCartProductNames() {
        const namesByElementId = new Map<string, string>();
        let canScrollMore = true;

        while (true) {
            for (const productName of await this.cartList) {
                if (!namesByElementId.has(productName.elementId)) {
                    namesByElementId.set(productName.elementId, (await productName.getText()).trim());
                }
            }

            if (!canScrollMore) return [...namesByElementId.values()];

            canScrollMore = await Gestures.scroll(this.cartScrollView, 'down');
        }
    }

    async isProductInCart(productName: string){
        await new Promise(resolve => setTimeout(resolve, 2000));
        const product = await $(`//android.widget.TextView[@text="${productName}"]`);
        await product.scrollIntoView();
        return product.isDisplayed();
    }

    async swipeProduct() {
        const element = $('(//android.view.ViewGroup[@content-desc="test-Item"])[1]');
        await Gestures.swipe(element, 'left');
    }

    async clickDeleteProductButton() {
        await this.deleteBtn.click();
    }

    async isCartEmpty() {
        return await $('~test-Item').isDisplayed();
    }
}

export default new CartPage();