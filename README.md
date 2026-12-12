<div align="center">

<img src="web/assets/logo.png" alt="Aayu Avurveda logo" width="120" />

# Aayu Avurveda

**Ancient wisdom. Everyday balance.**

A free Android app and web companion for exploring Ayurvedic herbs, gentle daily rituals and your dosha.

[![Android](https://img.shields.io/badge/Android-7.0%2B-1d5b3f?logo=android&logoColor=white)](https://github.com/proudcat8/AayuAvurveda/releases/latest)
[![Kotlin](https://img.shields.io/badge/Kotlin-100%25-7f52ff?logo=kotlin&logoColor=white)](AayuAvurveda)
[![Version](https://img.shields.io/badge/version-1.1.0-b98e3f)](https://github.com/proudcat8/AayuAvurveda/releases/tag/v1.1.0)
[![Website](https://img.shields.io/badge/website-live-9bb58f)](https://proudcat8.github.io/AayuAvurveda/)

<a href="https://github.com/proudcat8/AayuAvurveda/releases/download/v1.1.0/aayu-avurveda-v1.1.0.apk">
  <img src="https://img.shields.io/badge/Download_APK-5.2_MB-2e7d32?style=for-the-badge&logo=android&logoColor=white" alt="Download the APK" />
</a>

</div>

---

## The app

| Home | Herb library | Herb details |
| :---: | :---: | :---: |
| <img src="AayuAvurveda/docs/screenshots/home.jpg" width="230" alt="Home screen" /> | <img src="AayuAvurveda/docs/screenshots/herbs.jpg" width="230" alt="Herb library" /> | <img src="AayuAvurveda/docs/screenshots/herb-detail.jpg" width="230" alt="Herb detail screen" /> |

| Daily rhythm | Dosha quiz | Web companion |
| :---: | :---: | :---: |
| <img src="AayuAvurveda/docs/screenshots/lifestyle.jpg" width="230" alt="Daily rhythm screen" /> | <img src="AayuAvurveda/docs/screenshots/dosha-quiz.jpg" width="230" alt="Dosha quiz result" /> | <img src="AayuAvurveda/docs/screenshots/website-home.jpg" width="230" alt="Website" /> |

### What’s inside

- **16 Ayurvedic herbs** — benefits, how to use, safety notes, dosha effects and a favourite toggle.
- **Live search and category filters** — find herbs by name, scientific name or benefit.
- **Daily rhythm** — six dinacharya blocks from sunrise to bedtime.
- **Dosha quiz** — eight quick questions with Vata, Pitta and Kapha guidance.
- **Thoughtful design** — a calm, nature-inspired interface with a custom splash screen and app icon.

## Download

| | |
|---|---|
| **APK** | [aayu-avurveda-v1.1.0.apk](https://github.com/proudcat8/AayuAvurveda/releases/download/v1.1.0/aayu-avurveda-v1.1.0.apk) |
| **Version** | 1.1.0 (versionCode 2) |
| **Size** | 5.2 MB |
| **Requires** | Android 7.0 (API 24) or newer |
| **Release notes** | [v1.1.0](https://github.com/proudcat8/AayuAvurveda/releases/tag/v1.1.0) |

Install the APK directly on your phone (allow installs from your browser/file manager when prompted).

## Website

The companion site lives in [`web/`](web) and is served with GitHub Pages:

**<https://proudcat8.github.io/AayuAvurveda/>**

It is a static, dependency-free site — no build step. It includes the searchable herb library, daily rhythm, an interactive dosha quiz, favourites stored in `localStorage`, a light/dark theme toggle and an APK download section.

## Project structure

```
.
├── AayuAvurveda/            # Android app (Kotlin)
│   ├── app/src/main/java/com/aayu/avurveda/
│   │   ├── data/            # herb repository, dosha quiz, lifestyle, tips
│   │   └── ui/              # activities, fragments, adapters
│   ├── app/src/main/res/    # layouts, drawables, themes, icons
│   ├── app/src/main/assets/ # app logo (kept with the app)
│   └── docs/screenshots/    # README images
├── web/                     # static website (GitHub Pages)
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

## Content notes

All herb, lifestyle and quiz content is educational wellness information inspired by Ayurvedic tradition. It is **not medical advice**, diagnosis or treatment. Check with a qualified practitioner before using herbs — especially during pregnancy, while breastfeeding, or if you take medication.

---

<div align="center">
  <sub>Made with care · Aayu Avurveda · Rooted in nature 🌿</sub>
</div>
