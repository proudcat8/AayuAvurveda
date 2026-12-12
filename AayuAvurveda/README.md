# Aayu Avurveda

An Android app (Kotlin) for exploring Ayurvedic herbs and healthy lifestyle guidelines.

## Features
- **Herb library**: Browse common Ayurvedic herbs with benefits and usage tips.
- **Search**: Quickly find herbs by name, scientific name, or benefit.
- **Herb details**: Dedicated screen for each herb.
- **Lifestyle guidelines**: Simple daily habits inspired by Ayurveda.
- **Daily tip**: A rotating wellness tip of the day.

## Tech
- Kotlin
- Android Views (XML) + Material Components
- Min SDK 24, Target SDK 34

## Project structure
- `app/src/main/java/com/aayu/avurveda/` - app source (data + UI)
- `app/src/main/res/` - layouts, drawables, values
- `app/src/main/assets/logo.jpeg` - app logo asset

## Build
Open the `AayuAvurveda` folder in Android Studio and run on a device/emulator.

Or from the command line (with Android SDK + Gradle configured):

```bash
./gradlew assembleDebug
```

## Note
This app is for educational/wellness information only and is not medical advice. Consult a qualified practitioner for health conditions.
