<div align="center">

<img src="../web/assets/logo.png" alt="Aayu Avurveda logo" width="110" />

# Aayu Avurveda — Android app

**Ancient wisdom. Everyday balance.**

A small, native shell around the live Aayu Avurveda apothecary.

[![Download APK](https://img.shields.io/badge/Download_APK-v1.2.0-2e7d32?style=for-the-badge&logo=android&logoColor=white)](https://github.com/proudcat8/AayuAvurveda/releases/download/v1.2.0/aayu-avurveda-v1.2.0.apk)

</div>

---

## What it is

The app displays the same storefront as the website:

**<https://proudcat8.github.io/AayuAvurveda/>**

There is no second catalogue to maintain. Products, prices, stock, shipping and payment settings live in the website’s JSON catalogue; the app loads the site fresh, so a change published from the shop’s private studio appears on phones without an app update.

## Screenshots

| Home | Shop | Product |
| :---: | :---: | :---: |
| <img src="docs/screenshots/home.jpg" width="210" alt="Home" /> | <img src="docs/screenshots/shop.jpg" width="210" alt="Shop" /> | <img src="docs/screenshots/product.jpg" width="210" alt="Product" /> |

| Checkout | UPI payment | Learn |
| :---: | :---: | :---: |
| <img src="docs/screenshots/checkout.jpg" width="210" alt="Checkout" /> | <img src="docs/screenshots/payment.jpg" width="210" alt="UPI payment" /> | <img src="docs/screenshots/learn.jpg" width="210" alt="Herb library" /> |

## Native behaviour

- **WebView shell** with JavaScript, DOM storage and cookies enabled, so the basket survives across pages and visits.
- **External intents** for UPI (`upi:`), WhatsApp, telephone, email and any non-Aayu link. The storefront stays inside the app.
- **File uploads** wired to the Android file picker — the private studio’s photo upload works in the app too.
- **Back handling** walks the web history before leaving the app.
- **Swipe to refresh**, a thin progress bar and a calm offline state with retry.
- **System theme** chrome in the same cream and forest palette as the shop.

## Install

Download the signed release APK:

**[aayu-avurveda-v1.2.0.apk](https://github.com/proudcat8/AayuAvurveda/releases/download/v1.2.0/aayu-avurveda-v1.2.0.apk)** (5.1 MB · Android 7.0+)

Or browse [all releases](https://github.com/proudcat8/AayuAvurveda/releases).

## Tech

- **Kotlin** with Android Views (XML), Material Components and a single WebView.
- Min SDK 24 · Target/compile SDK 34 · JVM target 17.
- No bundled catalogue and no third-party network services beyond the live site and its fonts.

## Build

```bash
cd AayuAvurveda
./gradlew assembleDebug
```

For a signed release build:

```bash
export AAYU_KEYSTORE=/absolute/path/to/aayu-release.jks
export AAYU_KEYSTORE_PASSWORD=…
export AAYU_KEY_ALIAS=…
export AAYU_KEY_PASSWORD=…
./gradlew assembleRelease
```

The signed APK is written to `app/build/outputs/apk/release/`.

## Content note

The herb library, daily rhythm and dosha quiz are educational wellness content, not medical advice. Herbs can interact with medicines; consult a qualified practitioner before using them medicinally.
