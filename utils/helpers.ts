import { driver, expect } from '@wdio/globals';
import AuthPage from '../test/pages/auth/auth_page.ts';
import ProductListPage from '../test/pages/product/plp_page.ts';
import { ENV } from './env';
import allure from '@wdio/allure-reporter';

export async function restartApp() {
    const appPackage = ENV.PACKAGE;

    // @ts-ignore
    await driver.terminateApp(appPackage);
    // @ts-ignore
    await driver.activateApp(appPackage);
}

export async function prepareLogin() {
    const appId = ENV.PACKAGE;
    if (!appId) throw new Error('APP_PACKAGE is required to reset the Android test app');

    await driver.execute('mobile: clearApp', { appId });
    await driver.execute('mobile: activateApp', { appId });

    await expect(AuthPage.loginBtn).toBeDisplayed();
    await expect(AuthPage.usernameInput).toHaveAttribute('showing-hint', 'true');
    await expect(AuthPage.passwordInput).toHaveAttribute('showing-hint', 'true');
}

export async function prepareCatalog() {
    await prepareLogin();
    await AuthPage.login();

    await expect(ProductListPage.productsHeader).toBeDisplayed();
    await expect(ProductListPage.shoppingCartBtn).toBeDisplayed();
    await expect(ProductListPage.cartCount).not.toBeExisting();
}

export class AllureHelper {
    static async step(description: string, fn: () => Promise<void>) {
        allure.startStep(description);
        try {
            await fn();
            // @ts-ignore
            allure.endStep('passed');
        } catch (err) {
            // @ts-ignore
            allure.endStep('failed');
            throw err;
        }
    }
}