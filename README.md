![Node.js](https://img.shields.io/badge/Node.js-24.22.3-339933?logo=node.js&logoColor=white)
![WebdriverIO](https://img.shields.io/badge/WebdriverIO-10.2.0-orange?logo=webdriverio)
![Appium](https://img.shields.io/badge/Appium-4.1.0-blue)
![Android](https://img.shields.io/badge/Android-UiAutomator2-3DDC84?logo=android)
![Allure](https://img.shields.io/badge/Allure-Reporting-orange)

# WebdriverIO & Appium Android Automation Framework

This framework uses WebdriverIO, Appium, and TypeScript to automate the native Android version of Sauce Labs Swag Labs.

---

## 🎯 Why this project matters

The suite exercises a mobile purchase journey from login through checkout and captures evidence that QA can use to investigate failures.

---

## ⭐ Key Features

- Android UI automation on an emulator or a connected device
- Page Object Model with reusable gesture utilities
- Environment-based device and APK selection using `.env`
- Allure reporting with per-attempt failure videos
- Code quality checks with ESLint and Prettier

---

## 🏭 Architecture

| Layer        | Responsibility                             |
| ------------ | ------------------------------------------ |
| UI Specs     | Login, catalog, cart, and checkout tests   |
| Page Objects | Screen locators and interactions           |
| Test Data    | Product and user fixtures                  |
| Utilities    | Gestures, environment variables, and setup |
| Reporting    | Allure results and failure evidence        |

---

## 📋 Requirements

- [Node.js](https://nodejs.org/) (24.x, or 26 and later)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Java JDK](https://www.oracle.com/java/technologies/downloads/#java25)
- [Android SDK](https://developer.android.com/studio) (Virtual Device)

---

## ⚙️ Installation

Clone the repository and navigate into the project:

```bash
git clone https://github.com/JonanXavi/appium_webdriver_automation
```

Navigate into the project:

```bash
cd appium_webdriver_automation
```

Install dependencies:

```bash
npm install
```

---

## 🌎 Environment Configuration

Copy `.env.example` to `.env` in the project root:

```bash
cp .env.example .env
```

The repository includes Sauce Labs Swag Labs 2.7.1 at `apps/android-saucelabs.apk`. To use another build, place its APK in `apps/` and set `APP` to the filename. Set `APP_PACKAGE` and `APP_ACTIVITY` to match the APK.

### Android Emulator (AVD)

Create an AVD in Android Studio's Device Manager. Use `emulator -list-avds` to find its exact name. Appium starts the selected AVD if needed. [UiAutomator2 emulator capabilities](https://appium.github.io/appium-uiautomator2-driver/latest/reference/capabilities/#avd)

Example of `.env` for the verified `Pixel_7a` AVD:

```ini
APPIUM_HOST=127.0.0.1
APPIUM_PORT=4723
DEVICE_NAME=Pixel_7a
DEVICE_UDID=
AVD_NAME=Pixel_7a
AUTOMATION_NAME=UiAutomator2
APP_PACKAGE=com.swaglabsmobileapp
APP_ACTIVITY=.MainActivity
APP=android-saucelabs.apk
```

### Physical Android Device

Enable USB debugging, connect the device, and accept the debugging prompt. Run `adb devices -l` and copy the serial number of the entry marked `device`. [Android Debug Bridge setup](https://developer.android.com/tools/adb#Enabling)

Keep the Appium and APK settings above and replace the three device settings:

```ini
DEVICE_NAME=Android
DEVICE_UDID=<serial-from-adb>
AVD_NAME=
```

---

## 🚀 Running Tests

> [!CAUTION]
> For physical-device runs, keep the Android device connected with USB debugging enabled.

### Run Tests

```bash
npm run test:ui-headed
```

## 📊 Generating Reports

To generate and view the test report with **Allure**, run:

```bash
npm run test:report
```

This will generate the reports in the `allure-results` folder.

## 📂 Project Structure

```bash
📁 appium_webdriver_automation
├── 📁 allure-report
├── 📁 allure-results
├── 📁 apps
├── 📁 data
├── 📁 test
│   ├── 📁 pages
│   └── 📁 specs
├── 📁 utils
├── 📁 videos
├── 🔐 .env
├── 🚫 .gitignore
├── 📦 package.json
├── 📦 package-lock.json
├── 📃 README.md
├── 🔧 tsconfig.json
└── 🔧 wdio.conf.ts
```

## Author

- [@jonanxavi](https://www.github.com/jonanxavi)

## 🔗 Links

[![linkedin](https://img.shields.io/badge/linkedin-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/jonathan-fernandez-/)
