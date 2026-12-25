# BARGARAY-e — یاریا ئیمپۆستەر (بادینی)

**BARGARAY-e** یارییەکا کۆمەڵایەتی یا خۆشە بۆ ٣ تا ١٢ یاریزانان ل سەر ئێک مۆبایل، ب زمانێ کوردی (بادینی) و پشتگیرییا کارکرنا بێ ئینتەرنێت (Offline / PWA).

---

## چەوان بکەمە APK ل سەر GitHub؟

ئەپێ تە تەمام یێ ئامادەیە بۆ دروستکرنا **APK** ب شێوازەکێ ئۆتۆماتیکی ل سەر GitHub Actions (بێ پێدڤی ب Android Studio):

1. ئەڤ پرۆژەیە بنێرە سەر **GitHub** (ب رێکا دوگمەیا GitHub).
2. ل سەر GitHub، بچۆ ناڤ تابا **Actions**.
3. کلیکی ل سەر **Build BARGARAY-e Android APK** بکە (یان دێ ب خۆ دەستپێکەت پشتی Push).
4. پشتی ~3 تا 5 خۆلەکان، دێ ل بن بەشێ **Artifacts** فایلەکێ بناڤێ **`BARGARAY-e-APK`** دیار بیت — دابەزێنە و د ناڤ مۆبایلا ئەندرۆید دا دابمەزرێنە (`BARGARAY-e.apk`).

> **تێبینی:** ئەگەر تە بڤێت وەک Release بەلاڤ بکەی، Tagەکێ وەک `v1.0.0` دروست بکە و GitHub ب خۆ دێ `BARGARAY-e.apk` دانیتە ناڤ Releases.

---

## یان ل سەر مۆبایلێ بێ APK (PWA)

دەما ئەپی د ناڤ Chrome یان Safari دا ڤەدکەی، کلیکی ل سەر دوگمەیا **دابەزاندنا ئەپی** بکە دا راستەوخۆ بچیتە سەر شاشەیا مۆبایلێ و بێ ئینتەرنێت کار بکەت.

---

## Build Locally

```bash
npm install
npm run build
```

Android config lives in `capacitor.config.json` (`com.bargaray.impostor` · **BARGARAY-e**) and the automated APK builder lives in `.github/workflows/build-apk.yml`.
