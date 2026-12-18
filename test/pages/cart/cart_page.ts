import { $, $$ } from '@wdio/globals';
import { Gestures } from '../../../utils/gestures.ts';

class CartPage {
    public get cartHeader() {
        return $('//android.widget.TextView[@text="YOUR CART"]');
    }
    public get cartRows() {
        return $$('//*[@content-desc="test-Cart Content"]//*[@content-desc="test-Item"]');
    }
    public get cartList() {
        return $$('//*[@content-desc="test-Description"]/android.widget.TextView[1][following-sibling::android.widget.TextView]');
    }
    public get cartScrollView() {
        return $('//android.widget.ScrollView');
    }
    public get deleteBtn() {
        return $('~test-Delete');
    }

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

    async swipeProduct() {
        const element = $('(//android.view.ViewGroup[@content-desc="test-Item"])[1]');
        await Gestures.swipe(element, 'left');
    }

    async clickDeleteProductButton() {
        await this.deleteBtn.click();
    }
}

export default new CartPage();
