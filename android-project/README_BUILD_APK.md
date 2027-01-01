# SAWT AL-QURAN (صوت القرآن) — Cloud & Local Android APK Build Guide

Native Android application built with Kotlin, Jetpack Compose, AndroidX Media3 ExoPlayer, Room, WorkManager, Retrofit, OkHttp, Coroutines/StateFlow, and DataStore.

## Verified Configuration
- **JDK**: 17 (Temurin)
- **Android Compile / Target SDK**: 35
- **Minimum Android SDK**: 26 (Android 8.0 Oreo+)
- **Gradle Wrapper**: 8.10.2 (`gradlew`, `gradlew.bat`, `gradle/wrapper/gradle-wrapper.properties`, `gradle/wrapper/gradle-wrapper.jar`)
- **AGP**: 8.7.3 | **Kotlin**: 2.0.21 | **KSP**: 2.0.21-1.0.27 | **Room**: 2.6.1 | **Compose BOM**: 2024.12.01
- **ProGuard / R8**: `app/proguard-rules.pro` included
- **CI Workflow**: `.github/workflows/build-apk.yml`

## Build & Download APK From Your HONOR Phone (No Computer Needed)
1. Create a new **public or private GitHub repository** on `github.com` in your mobile browser.
2. Upload the extracted files from `SawtAlQuran-Android-Studio.zip` into the repository root (making sure `.github/workflows/build-apk.yml`, `gradlew`, `gradle/wrapper/gradle-wrapper.jar`, and `app/proguard-rules.pro` are at the root level).
3. Open the **Actions** tab → select **Build Android Debug APK** → tap **Run workflow** (it also runs automatically on every push to `main`/`master`).
4. When the build turns green, open the workflow run → scroll to **Artifacts** → tap **SawtAlQuran-Debug-APK** to download the ZIP containing `app-debug.apk`.
5. Extract `app-debug.apk` on your HONOR phone and tap to install (allow "Install unknown apps" for your browser/file manager if prompted).

## Local Android Studio / CLI Commands
```bash
# Debug APK
chmod +x ./gradlew
./gradlew :app:assembleDebug

# Output: app/build/outputs/apk/debug/app-debug.apk

# Release APK (add signingConfig in app/build.gradle.kts first)
./gradlew :app:assembleRelease
```

*Note: Because JDK and Android SDK are not installed inside the AI Studio cloud preview sandbox, the actual binary compilation has not been run here — GitHub Actions performs the full JDK 17 / Android SDK 35 cloud build.*
