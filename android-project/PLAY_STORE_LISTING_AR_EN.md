# Google Play Store Publishing Kit — SAWT AL-QURAN (صوت القرآن)

## 1. Store Listing Copy (Arabic)
- **اسم التطبيق (Title — max 30 chars):** `صوت القرآن - Sawt Al-Quran`
- **الوصف القصير (Short description — max 80 chars):** `تلاوات القرآن الكريم بجودة عالية مع التحميل للاستماع بدون إنترنت ومزامنة الآيات`
- **الفئة (Category):** Books & Reference (الكتب والمراجع)

## 2. Store Listing Copy (English)
- **Title (max 30 chars):** `Sawt Al-Quran — صوت القرآن`
- **Short description (max 80 chars):** `Quran audio recitations with offline downloads and authentic Uthmani verse view.`
- **Full description:**
  Listen to high-quality Quran recitations from renowned reciters across multiple riwayat (Hafs, Warsh, Qalun, and Al-Duri), styled in a refined crystal glass interface featuring full Arabic reciter medallions with zero photographs. Browse all 114 surahs and 30 juz, download surahs for offline listening with atomic verification, control playback from the lock screen and notification shade, and read authentic Uthmani Quran verses with real timing synchronization when available.

## 3. Data Safety & Content Rating Answers
- **Collects personal data?** No
- **Shares data with third parties?** No
- **Account creation required?** No
- **Contains ads?** No
- **In-app purchases?** No
- **Target audience / rating:** Everyone / All ages

## 4. Exact Steps to Publish From Your Phone (Google Play Console)
1. **Create a Google Play Developer account** at `https://play.google.com/console` (one-time **$25** fee, identity verification required).
   - *Important for new personal accounts:* Google requires a **closed test with at least 12 testers opted in for 14 continuous days** before applying for Production access.
2. **Generate your private Upload Keystore (.jks)** (run once via GitHub Codespaces, Termux, or any computer — never commit the `.jks` file publicly):
   ```bash
   keytool -genkeypair -v -keystore upload-keystore.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000
   base64 -w 0 upload-keystore.jks > keystore.b64
   ```
3. **Add 4 GitHub Secrets** in `Settings → Secrets and variables → Actions`:
   - `KEYSTORE_BASE64` (contents of `keystore.b64`)
   - `KEYSTORE_PASSWORD`
   - `KEY_ALIAS` (`upload`)
   - `KEY_PASSWORD`
4. **Run the Release AAB workflow:** Open **Actions → Build Google Play Release AAB → Run workflow**, then download **`SawtAlQuran-PlayStore-AAB`** (`app-release.aab`).
5. **Upload to Google Play Console:**
   - Create app (`com.sawtalquran.app`)
   - Paste Privacy Policy URL (host `PRIVACY_POLICY.md` using GitHub Pages or a public link)
   - Upload app icon (`512×512 PNG`), feature graphic (`1024×500 PNG`), and at least 2 phone screenshots
   - Upload `app-release.aab` under **Testing → Closed testing** (then **Production** once testing completes) and submit for review.
