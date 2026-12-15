<div align="center">

<img src="web/assets/logo.png" alt="Aayu Avurveda logo" width="120" />

# Aayu Avurveda

**Ancient wisdom. Everyday balance.**

A small-batch Ayurvedic apothecary — a storefront, a herb library and an Android app that mirrors the live site.

[![Android](https://img.shields.io/badge/Android-7.0%2B-1d5b3f?logo=android&logoColor=white)](https://github.com/proudcat8/AayuAvurveda/releases/latest)
[![Version](https://img.shields.io/badge/version-1.2.0-b98e3f)](https://github.com/proudcat8/AayuAvurveda/releases/tag/v1.2.0)
[![Website](https://img.shields.io/badge/website-live-9bb58f)](https://proudcat8.github.io/AayuAvurveda/)

<a href="https://github.com/proudcat8/AayuAvurveda/releases/download/v1.2.0/aayu-avurveda-v1.2.0.apk">
  <img src="https://img.shields.io/badge/Download_APK-5.1_MB-2e7d32?style=for-the-badge&logo=android&logoColor=white" alt="Download the APK" />
</a>

</div>

---

## The shop

A quiet, editorial apothecary built around plants, practice and a little pause.

- **Ten small-batch formulas** — drops, teas, capsules, oils, powders and mists.
- **A real basket** — persistent across pages and visits, with quantity controls and stock awareness.
- **Direct UPI payment** — the exact total, shipping and any donation are prefilled into a UPI request and QR. No gateway, no card details, no typing an amount.
- **Shipping calculated automatically** — by destination zone and parcel weight, with a free-shipping threshold.
- **Optional donations** — never preselected, always added to the same UPI total.
- **A customer confirmation step** — the order is sent to WhatsApp or email with its reference so the shop can verify payment by hand.

## The library

- **16 Ayurvedic herbs** with benefits, usage, safety notes, dosha effects and a searchable, filterable index.
- **A gentle daily rhythm** — six dinacharya blocks from morning to bedtime.
- **A dosha quiz** — eight quick questions with Vata, Pitta and Kapha guidance.

## Screenshots

| Home | Shop | Product |
| :---: | :---: | :---: |
| <img src="AayuAvurveda/docs/screenshots/home.jpg" width="230" alt="Storefront home" /> | <img src="AayuAvurveda/docs/screenshots/shop.jpg" width="230" alt="The apothecary shelf" /> | <img src="AayuAvurveda/docs/screenshots/product.jpg" width="230" alt="Product detail" /> |

| Checkout | Direct UPI payment | Learn |
| :---: | :---: | :---: |
| <img src="AayuAvurveda/docs/screenshots/checkout.jpg" width="230" alt="Checkout with live shipping" /> | <img src="AayuAvurveda/docs/screenshots/payment.jpg" width="230" alt="UPI QR payment step" /> | <img src="AayuAvurveda/docs/screenshots/learn.jpg" width="230" alt="Herb library" /> |

## Download

| | |
|---|---|
| **APK** | [aayu-avurveda-v1.2.0.apk](https://github.com/proudcat8/AayuAvurveda/releases/download/v1.2.0/aayu-avurveda-v1.2.0.apk) |
| **Version** | 1.2.0 (versionCode 3) |
| **Size** | 5.1 MB |
| **Requires** | Android 7.0 (API 24) or newer |
| **Release notes** | [v1.2.0](https://github.com/proudcat8/AayuAvurveda/releases/tag/v1.2.0) |

The app is a native WebView shell around the live site. The catalogue is never bundled, so products, prices and stock published from the shop’s private studio appear in the app without an update. UPI, WhatsApp, telephone and email links open in their native apps; everything else stays inside the shell.

Install the APK directly on your phone (allow installs from your browser or file manager when prompted).

## Website

The storefront lives in [`web/`](web) and is served by GitHub Pages:

**<https://proudcat8.github.io/AayuAvurveda/>**

It is a static, dependency-free site — no build step. The catalogue lives in [`web/data/shop.json`](web/data/shop.json) and is read fresh on every visit. Product photography is consistently illustrated in SVG, and the QR generator is MIT licensed.

## Project structure

```
.
├── AayuAvurveda/            # Android WebView shell (Kotlin)
│   ├── app/src/main/java/com/aayu/avurveda/ui/
│   │   ├── MainActivity.kt  # WebView, file uploads, native intents, back handling
│   │   └── SplashActivity.kt
│   ├── app/src/main/res/    # theme, launcher icon, offline state
│   └── docs/screenshots/    # README images
├── web/                     # static website (GitHub Pages)
│   ├── admin/               # private, unlisted staff studio (noindex, token-gated)
│   ├── assets/              # logo, product art, QR library
│   └── data/shop.json       # products, shipping, UPI and donation settings
├── dist/                    # signed APK artefacts (gitignored)
└── keystore/                # release signing secrets (gitignored)
```

## Build from source

**Requirements:** JDK 17+, Android SDK 34, Gradle 8.7 (or use the included wrapper).

```bash
cd AayuAvurveda
./gradlew assembleDebug
```

The debug APK is written to `app/build/outputs/apk/debug/`.

For a signed release build, provide the keystore through environment variables:

```bash
export AAYU_KEYSTORE=/absolute/path/to/aayu-release.jks
export AAYU_KEYSTORE_PASSWORD=…
export AAYU_KEY_ALIAS=…
export AAYU_KEY_PASSWORD=…
./gradlew assembleRelease
```

Keystores and `keystore.properties` are excluded from git. `local.properties` (SDK path) is generated locally and is also ignored.

## Paying by UPI, honestly

There is no payment gateway and no automatic verification. The shop owner adds a receiving UPI ID in the private studio; the site builds the request with the exact total and order reference. The customer pays in their own UPI app and sends the order to the shop on WhatsApp. UPI does not tell a static website that money has arrived, so every payment is verified by hand before dispatch. Checkout stays closed until the owner configures a UPI ID or WhatsApp number.

## Content notes

All herb, lifestyle and quiz content is educational wellness information inspired by Ayurvedic tradition. It is **not medical advice**, diagnosis or treatment. Check with a qualified practitioner before using herbs — especially during pregnancy, while breastfeeding, or if you take medication.

---

<div align="center">
  <sub>Made with care · Aayu Avurveda · Rooted in nature 🌿</sub>
</div>
