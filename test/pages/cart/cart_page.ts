import { $, $$, driver } from '@wdio/globals';
import { Gestures } from '../../../utils/gestures.ts';

class CartPage {
    private readonly cartContentSelector = '//*[@content-desc="test-Cart Content"]';

    public get cartHeader() {
        return $('//android.widget.TextView[@text="YOUR CART"]');
    }
    public get cartRows() {
        return $$(`${this.cartContentSelector}//*[@content-desc="test-Item"]`);
    }
    private get firstCartRow() {
        return this.cartRows[0];
    }
    public get cartList() {
        return $$('//*[@content-desc="test-Description"]/android.widget.TextView[1][following-sibling::android.widget.TextView]');
    }
    public get cartScrollView() {
        return $('//android.widget.ScrollView');
    }
    public get deleteBtn() {
        return $(`${this.cartContentSelector}//*[@content-desc="test-Delete"]`);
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
        await this.firstCartRow.waitForDisplayed();
        await Gestures.swipe(this.firstCartRow, 'left');
        await driver.waitUntil(
            async () => {
                if (await this.deleteBtn.isDisplayed()) return true;
                await Gestures.swipe(this.firstCartRow, 'left');
                return this.deleteBtn.isDisplayed();
            },
            { timeout: 5000, interval: 750, timeoutMsg: 'Swiping the first cart row did not reveal its delete button' }
        );
    }

    async clickDeleteProductButton() {
        await this.deleteBtn.click();
        await this.deleteBtn.waitForDisplayed({ reverse: true });
    }
}

export default new CartPage();
