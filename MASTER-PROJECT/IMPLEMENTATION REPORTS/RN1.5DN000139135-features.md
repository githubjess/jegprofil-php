# JM Authenticator V1.5 · Homepage Features

18 December 2026 · `jegprofil-php` · `main` · `fffd25dea55ca0ebd1fef6da92aab7ee41e12049`

**Ready for Supreme Captain review.** [Preview Features](http://127.0.0.1:4173/#features) · [Upload checksums](RN1.5DN000139135-features.sha256)

The website is already at **RN1.5DN000139135** for the pending shield change. HEAD records RN1.5DN000139134. Rule 34 keeps that single increment for this commit cycle. The shield source, pending PNG, prior review files and registration retain their original hashes. Nothing was staged, committed, pushed or published.

## Scope

The homepage now has 12 cards in the existing responsive grid. The only style edit removes the centering rule for the former three-card final row. All seven existing feature icons remain, with five new inline line icons for additional topics. No image files changed in this mission. The existing product screenshots still show earlier layouts, as requested. The Features copy no longer describes the old Grid/List pairing or V1.3 restoration.

The changes are confined to the Features markup and English fallback in `web/index.html`, the Features grid in `web/homepage.css` and the Features keys in the nine top-level `web/locales/*.json` files.

## Coverage against the V1.5 User Guide

Each row identifies the relevant [Home controls and Settings chapters](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/). The last column refers to the eight cards in Settings 12, What’s New.

| Homepage card | Home | Settings | What’s New |
| --- | --- | --- | --- |
| Five offline code methods | 16 | 03 AutoFill and Discover Websites | |
| Five Home views | 06–07 visibility, 08–12 views | 04 | 1 Organized Home |
| Find the right record | 01 sort and tags, 03 total, 04 search, 10–11 filters, 13–14 category help and counts | 04 organization | |
| Make it yours | 05 backgrounds, 15–16 artwork | 02 appearance | 7 My Icons |
| JM Secure Notebook | 08–12 card details, 15 folders | 04 organization | 2 Personal Cards Tree |
| QR codes for travel | 13, 16 | 04 | |
| Import and export | 16 | 06–07 backups and imports | |
| JM Secure Transfer | 02 Settings | 08 transfer | 4 Improved JM Secure Transfer |
| Encrypted backups | 02 | 06 backups | 3 Enhanced Backup Restoration, 8 More Complete Backups |
| Backup History | 02 | 06–07 | 5 Smarter Backup Organization, 6 Improved Backup History |
| App lock and privacy | 02 | 05 security, 09 erase | |
| Language and help | 02 | 01 language, 10–11 welcome, 12 What’s New, 13 guide, 14 share, 15 rate, 16 privacy, 17 about | |

The descriptions distinguish Google Authenticator QR migration from eight file sources. AutoFill covers TOTP on iOS and iPadOS 18 or later. Travel QR display uses supported existing codes. The JM BACKUPS location is reused automatically after setup. Moving or copying a file after an import or restore remains optional. Full backups cover supported preferences. No promise is made that the reusable My Icons collection itself is backed up.

## Screenshots and checks

Select a language for its local preview. Each screenshot shows the complete section at the indicated viewport width. Chrome emulated tablet and phone layouts. Physical devices and native app behavior were outside these website checks.

| Language | Desktop 1440 × 940 | Tablet 820 × 1180 | Mobile 390 × 844 |
| --- | --- | --- | --- |
| [English](http://127.0.0.1:4173/?lang=en#features) | [Desktop](../REVIEW/RN1.5DN000139135/features/desktop-en.png) | [Tablet](../REVIEW/RN1.5DN000139135/features/tablet-en.png) | [Mobile](../REVIEW/RN1.5DN000139135/features/mobile-en.png) |
| [German](http://127.0.0.1:4173/?lang=de#features) | [Desktop](../REVIEW/RN1.5DN000139135/features/desktop-de.png) | [Tablet](../REVIEW/RN1.5DN000139135/features/tablet-de.png) | [Mobile](../REVIEW/RN1.5DN000139135/features/mobile-de.png) |
| [Spanish](http://127.0.0.1:4173/?lang=es#features) | [Desktop](../REVIEW/RN1.5DN000139135/features/desktop-es.png) | [Tablet](../REVIEW/RN1.5DN000139135/features/tablet-es.png) | [Mobile](../REVIEW/RN1.5DN000139135/features/mobile-es.png) |
| [French](http://127.0.0.1:4173/?lang=fr#features) | [Desktop](../REVIEW/RN1.5DN000139135/features/desktop-fr.png) | [Tablet](../REVIEW/RN1.5DN000139135/features/tablet-fr.png) | [Mobile](../REVIEW/RN1.5DN000139135/features/mobile-fr.png) |
| [Portuguese](http://127.0.0.1:4173/?lang=pt#features) | [Desktop](../REVIEW/RN1.5DN000139135/features/desktop-pt.png) | [Tablet](../REVIEW/RN1.5DN000139135/features/tablet-pt.png) | [Mobile](../REVIEW/RN1.5DN000139135/features/mobile-pt.png) |
| [Russian](http://127.0.0.1:4173/?lang=ru#features) | [Desktop](../REVIEW/RN1.5DN000139135/features/desktop-ru.png) | [Tablet](../REVIEW/RN1.5DN000139135/features/tablet-ru.png) | [Mobile](../REVIEW/RN1.5DN000139135/features/mobile-ru.png) |
| [Vietnamese](http://127.0.0.1:4173/?lang=vi#features) | [Desktop](../REVIEW/RN1.5DN000139135/features/desktop-vi.png) | [Tablet](../REVIEW/RN1.5DN000139135/features/tablet-vi.png) | [Mobile](../REVIEW/RN1.5DN000139135/features/mobile-vi.png) |
| [Simplified Chinese](http://127.0.0.1:4173/?lang=zh-Hans#features) | [Desktop](../REVIEW/RN1.5DN000139135/features/desktop-zh-Hans.png) | [Tablet](../REVIEW/RN1.5DN000139135/features/tablet-zh-Hans.png) | [Mobile](../REVIEW/RN1.5DN000139135/features/mobile-zh-Hans.png) |
| [Traditional Chinese](http://127.0.0.1:4173/?lang=zh-Hant#features) | [Desktop](../REVIEW/RN1.5DN000139135/features/desktop-zh-Hant.png) | [Tablet](../REVIEW/RN1.5DN000139135/features/tablet-zh-Hant.png) | [Mobile](../REVIEW/RN1.5DN000139135/features/mobile-zh-Hant.png) |

- Rules 31 and 32. The three existing catalog and routing checks passed. No test needed adding, updating or retiring. No application suites ran.
- All 27 language and viewport combinations passed. The language menu and Features anchor worked. The heading and all 12 titles and descriptions matched each language file. Four, two and one columns displayed without overlap, clipping or horizontal overflow. Body content outside Features matched the baseline. The active navigation state was checked after the anchor change.
- Nine direct language URLs also passed using the upload files and only the six other resources verified byte for byte against the live site. Those six are the module preload helper, section navigation script, favicon, JM Notes launcher and two existing phone screenshots.
- The production build in `web/build/` contains 364 files. All six allowlisted PHP files matched their sources. The incremental files matched the build, preview and recorded hashes. The display checks used Chrome. No translation was independently reviewed by a native speaker in this mission.
- Website Git whitespace checks passed. Git status, HEAD and hashes of pre-existing changed files matched before and after in Authenticator (46 entries), HUAWEI (27 entries) and Notes (clean).

## ONE.COM upload order

Only the Supreme Captain publishes. Merge these **six files, 1,121,925 bytes**, directly from `web/dist/` into the corresponding server directories. Replace matching files only. **Keep destination deletion disabled.** Preserve unrelated files, Share Monitor backends, hosting configuration and older assets. Upload the homepage last.

| Order | Relative to web/dist/ | ONE.COM destination | Bytes |
| ---: | --- | --- | ---: |
| 1 | `jm-authenticator/branding/jm-shield.png` | `public_html/jm-authenticator/branding/jm-shield.png` | 1,018,410 |
| 2 | `assets/catalogs-ftH5g8cJ.js` | `public_html/assets/catalogs-ftH5g8cJ.js` | 57,237 |
| 3 | `assets/home-DZ3Bxq73.js` | `public_html/assets/home-DZ3Bxq73.js` | 291 |
| 4 | `assets/homepage-BJ5doNiY.css` | `public_html/assets/homepage-BJ5doNiY.css` | 10,520 |
| 5 | `assets/translate-page-wC6xr85G.js` | `public_html/assets/translate-page-wC6xr85G.js` | 13,595 |
| 6 | `index.html` | `public_html/index.html` | 21,872 |

The shield is the previously unpublished file. The other five files deliver the homepage, styling and translations. The production build splits English and the other languages between the translation and catalog scripts. Both are required.

The Contact, Impressum and JM Notes pages and entry scripts, plus `jm-authenticator/navigation.js`, received different build references because they share dependencies. Their existing live files remain usable with their older assets. They are outside this upload. No drafts, placeholders, screenshots, manifests or reports are included in the upload. No unresolved dependencies remain.

After upload, hard-refresh [Features](https://jegprofil.info/#features), select another language and check the last row. If the previous shield remains visible, refresh its [shared URL](https://jegprofil.info/jm-authenticator/branding/jm-shield.png) and allow for cache refresh.
