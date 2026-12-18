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

To configure the device that will execute the project, it is necessary to define the execution environment `.env` file.

Example of `.env`:

```ini
APPIUM_HOST=127.0.0.1
APPIUM_PORT=4723
DEVICE_NAME=Pixel_7a
DEVICE_UDID=emulator-5554
AUTOMATION_NAME=UiAutomator2
APP_PACKAGE=com.swaglabsmobileapp
APP_ACTIVITY=.MainActivity
APP=android-saucelabs.apk
```

## 🚀 Running Tests

> [!CAUTION]
> Test execution requires either an active emulator or a physical device connected to the computer with debugging mode enabled.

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
