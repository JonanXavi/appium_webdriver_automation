import { ENV } from './utils/env';
import { basename, resolve } from 'node:path';
import fs from 'node:fs';
import allure from '@wdio/allure-reporter';

const configuredPort = ENV.PORT?.trim();
const portText = configuredPort || '4723';
const port = Number(portText);

if (!/^\d+$/.test(portText) || port < 1 || port > 65535) {
    throw new Error(`APPIUM_PORT must be an integer between 1 and 65535. Received "${portText}".`);
}

if (!ENV.PACKAGE) {
    throw new Error('APP_PACKAGE must specify the Android application package.');
}

const appPath = resolve(__dirname, 'apps', ENV.APP?.trim() || 'android-saucelabs.apk');
try {
    if (!fs.statSync(appPath).isFile()) throw new Error('Expected a regular file.');
} catch (cause) {
    throw new Error(`APP must point to an existing APK file. Checked "${appPath}".`, { cause });
}

const videoDir = resolve(__dirname, 'videos');
if (!fs.existsSync(videoDir)) {
    fs.mkdirSync(videoDir, { recursive: true });
}

export const config: WebdriverIO.Config = {

    runner: 'local',
    tsConfigPath: './tsconfig.json',

    hostname: ENV.HOST,
    port,

    specs: [
        './test/specs/**/*.ts'
    ],
    exclude: [
        // 'path/to/excluded/files'
    ],

    maxInstances: 1,
    capabilities: [{
        platformName: 'Android',
        'appium:deviceName': ENV.DEVICE,
        ...(ENV.AVD
            ? { 'appium:avd': ENV.AVD, 'appium:avdLaunchTimeout': 120000 }
            : { 'appium:udid': ENV.UDID }),
        'appium:automationName': ENV.DRIVER,
        'appium:appPackage': ENV.PACKAGE,
        'appium:appWaitPackage': ENV.PACKAGE,
        'appium:appActivity': ENV.ACTIVITY,
        'appium:app': appPath,
        'appium:autoGrantPermissions': true,
        'appium:noReset': false
    }],

    logLevel: 'info',
    bail: 0,
    waitforTimeout: 15000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    services: [['appium', { args: { port } }]],
    framework: 'mocha',
    reporters: [
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false,
        }],
    ],
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000,
        retries: 1,
        bail: false
    },

    beforeTest: async function () {
        await driver.startRecordingScreen();
    },

    afterTest: async function (test, _context, { passed }) {
        const videoBase64 = await driver.stopRecordingScreen();

        if (!passed && videoBase64) {
            const buffer = Buffer.from(videoBase64, 'base64');
            const attempt = (test._currentRetry ?? 0) + 1;
            const videoName = `${basename(test.file)}__${test.title}`.replace(/[^\p{L}\p{N}._-]+/gu, '_');
            const filePath = resolve(videoDir, `${videoName}__attempt-${attempt}.mp4`);
            fs.writeFileSync(filePath, buffer);
            await allure.addAttachment(`Execution video (attempt ${attempt})`, buffer, 'video/mp4');
        }
    },
}
