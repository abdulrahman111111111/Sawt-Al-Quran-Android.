# Privacy Policy — SAWT AL-QURAN (صوت القرآن)

**Effective Date:** January 1, 2027  
**Application ID:** `com.sawtalquran.app`

## 1. Overview
SAWT AL-QURAN (صوت القرآن) is a native Android application for listening to recitations of the Holy Quran, browsing surahs and reciters, viewing Uthmani verses, and storing audio files locally for offline listening.

## 2. Information We Collect
**We do not collect, sell, share, or transmit personal data to third-party advertising networks or analytics services.**
- No user accounts or sign-in are required.
- Favorites, playback position, settings, and download queue records are stored **locally on your device** (using Room Database and DataStore).
- Audio files downloaded for offline listening remain inside the application's private device storage directory.

## 3. External Network Requests
To stream Quran recitations and metadata, the app connects directly via HTTPS to:
- **MP3Quran API & Audio CDN** (`https://www.mp3quran.net/` and official MP3Quran audio servers)
- **AlQuran Cloud** (`https://api.alquran.cloud/`) for Uthmani Quran text metadata

These requests transmit standard technical metadata required for HTTPS communication (such as IP address) solely to deliver audio and text content.

## 4. Android Permissions Used
- **INTERNET & ACCESS_NETWORK_STATE:** Required to stream Quran audio and download surahs for offline listening.
- **FOREGROUND_SERVICE & FOREGROUND_SERVICE_MEDIA_PLAYBACK:** Required to continue uninterrupted Quran audio playback in the background and show lock-screen/notification controls.
- **WAKE_LOCK:** Prevents audio interruptions while the screen is off.
- **POST_NOTIFICATIONS:** Displays media playback controls and download progress notifications on Android 13+.

## 5. Children's Privacy
The application is suitable for all ages and does not knowingly collect personal information from children.

## 6. Contact
For privacy questions, open an issue in the application's GitHub repository or contact the developer via the email listed on the Google Play Store page.
