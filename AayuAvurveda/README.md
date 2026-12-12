<div align="center">

<img src="../web/assets/logo.png" alt="Aayu Avurveda logo" width="110" />

# Aayu Avurveda — Android app

**Ancient wisdom. Everyday balance.**

A calm, free Android companion for Ayurvedic herbs, daily rituals and dosha wisdom.

[![Download APK](https://img.shields.io/badge/Download_APK-v1.1.0-2e7d32?style=for-the-badge&logo=android&logoColor=white)](https://github.com/proudcat8/AayuAvurveda/releases/download/v1.1.0/aayu-avurveda-v1.1.0.apk)

</div>

---

## Screenshots

| Home | Herbs | Details |
| :---: | :---: | :---: |
| <img src="docs/screenshots/home.jpg" width="230" alt="Home screen" /> | <img src="docs/screenshots/herbs.jpg" width="230" alt="Herb library" /> | <img src="docs/screenshots/herb-detail.jpg" width="230" alt="Herb detail" /> |

| Daily rhythm | Dosha quiz |
| :---: | :---: |
| <img src="docs/screenshots/lifestyle.jpg" width="230" alt="Daily rhythm" /> | <img src="docs/screenshots/dosha-quiz.jpg" width="230" alt="Dosha quiz result" /> |

## Features

- **Herb library** — 16 carefully written herbs with benefits, how-to-use guidance, safety notes and dosha effects.
- **Search & filters** — find herbs by name, scientific name or benefit; filter by category.
- **Favourites** — save herbs with a tap; choices persist in SharedPreferences.
- **Herb details** — a dedicated screen with a full write-up and a share action.
- **Daily rhythm** — six dinacharya blocks, from a 6 AM morning ritual to a 9 PM wind-down.
- **Dosha quiz** — eight questions that calculate your dominant Vata, Pitta or Kapha constitution, with practical balancing tips.
- **Daily tip** — a rotating wellness idea on the home screen.
- **Custom splash screen** and a branded launcher icon.
- **Dark-mode ready** — colours follow the system theme.

## Install

Download the signed release APK:

**[aayu-avurveda-v1.1.0.apk](https://github.com/proudcat8/AayuAvurveda/releases/download/v1.1.0/aayu-avurveda-v1.1.0.apk)** (5.2 MB · Android 7.0+)

Or browse [all releases](https://github.com/proudcat8/AayuAvurveda/releases).

## Tech

- **Kotlin** with Android Views (XML) and Material Components
- Min SDK 24 · Target/compile SDK 34 · JVM target 17
- ViewBinding, RecyclerView, Fragments, SharedPreferences
- No third-party network services — the app works fully offline

## Project structure

```
app/src/main/
├── assets/logo.jpeg                  # brand asset, kept with the app
├── java/com/aayu/avurveda/
│   ├── data/                         # Herb, HerbRepository, DoshaQuiz,
│   │                                 # LifestyleRepository, TipRepository, Favorites
│   └── ui/                           # SplashActivity, MainActivity, HomeFragment,
│                                     # HerbsFragment, HerbDetailActivity,
│                                     # LifestyleFragment, DoshaQuizFragment
└── res/                              # layouts, drawables, themes, menu, mipmaps
```

## Build

Open this folder (`AayuAvurveda/`) in Android Studio, or use the Gradle wrapper from a terminal with JDK 17+ and Android SDK 34 installed:

```bash
./gradlew assembleDebug
```

The debug APK is written to `app/build/outputs/apk/debug/`.

### Signed release build

The release build reads signing details from environment variables so that no secrets live in the repository:

```bash
export AAYU_KEYSTORE=/absolute/path/to/aayu-release.jks
export AAYU_KEYSTORE_PASSWORD=…
export AAYU_KEY_ALIAS=…
export AAYU_KEY_PASSWORD=…
./gradlew assembleRelease
```

If `AAYU_KEYSTORE` is not set, the release variant is still buildable but unsigned.

## Website

The web companion lives in the repository’s [`web/`](../web) folder and is published at:

**<https://proudcat8.github.io/AayuAvurveda/>**

## Disclaimer

This app is for **educational wellness information only**. It is not medical advice, diagnosis or treatment, and it does not replace care from a qualified healthcare professional. Always consult a practitioner before using herbs — especially during pregnancy, while breastfeeding, or if you take prescription medication.
