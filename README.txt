ASCENSION V2 — Ippo Edition

CONTENTS
- index.html: responsive app with 30-day missions, XP, adaptive recovery check-ins, calendar, exercise library and progress export.
- manifest.webmanifest: installable PWA metadata.
- sw.js: basic offline cache for hosted PWA use.

HOW TO TEST
1. Extract this ZIP.
2. Open index.html in a modern browser for basic local testing.
3. For installability/offline service-worker features, serve the folder over HTTPS or localhost.
4. On Android Chrome, open the hosted page and use browser menu > Install app / Add to Home screen.

IMPORTANT LIMITATIONS
- This is a PWA starter, not a signed Android APK.
- The 4:00 PM reminder preference is saved. Browser notification checks work only while the page is open; reliable reminders while closed need native Android scheduling or a push backend.
- Progress is stored in this browser's localStorage. Use Export Progress to back it up.
- This is a general fitness template, not an individualized medical assessment. Prioritize technique, rest and comfortable effort. Skip movements that cause pain or if unwell.

ANDROID APK NEXT STEP
Package this web app with Capacitor in Android Studio, add native local notifications and test on a physical device before signing/releasing an APK.
