# JM Authenticator V1.5 User Guide · Settings 15–17

17 December 2026 · jegprofil-php · **RN1.5DN000139133** · Ready for Supreme Captain review

[Rate App](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-rate) · [Privacy Policy](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-privacy) · [About JM Authenticator](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-about) · [Settings index](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-index) · [Ordered SHA-256 inventory](./RN1.5DN000139133-settings-15-17-rate-privacy-about.sha256)

All 17 Settings entries have working chapter destinations in all nine languages. The changes cover only the last three chapters, their illustrations and the shared presentation code. Settings 01–14 retain their previous HTML. No incomplete chapter, missing website navigation target or pending publication discrepancy was found.

## Findings for separate review

**Apple rating destination is missing.** The V1.5 iOS and iPadOS handler returns false for `rate`. The app displays its localized action-unavailable message. No Apple App Store URL or review prompt is configured for this action. The guide names the store and explains the result without suggesting a URL or a reason for the missing destination.

**Existing menu translations.** Both app repositories and the existing guide use “Sobre o Autenticante JM” in Portuguese and “Обсуждение JM Authenticator” in Russian. The former translates the product name and the latter reads as a discussion. The index, chapter labels and paths retain these strings for consistency with the installed app. The new 17.1 headings use “Sobre o JM Authenticator” and “О приложении JM Authenticator”. No application strings were changed.

## What the guide covers

### 15 · Rate App

The path is Settings → About → Rate App. Readers learn how to leave a rating or write a review on the store page, why feedback helps, and how publication and store availability affect this option.

| Edition | Verified native action |
| --- | --- |
| Standard Android | Tries the Google Play listing for `info.jegprofil.auth` through the Play Store package. Falls back to the same HTTPS listing without a package restriction. |
| Huawei | Tries the native AppGallery listing for `info.jegprofil.auth` through Huawei AppGallery. Falls back to its HTTPS listing for `C120187029`. |
| iOS and iPadOS | Returns the unavailable result described above. |

The Settings row calls `AppStoreActions.rate` in `lib/ui/settings_screen.dart`. The channel in `lib/ui/app_store_actions.dart` dispatches to `ios/Runner/AppDelegate.swift` or `android/app/src/main/kotlin/com/example/authenticator/MainActivity.kt` and its adjacent `AppStoreLinks.kt`. The Android handlers request the app listing. They do not submit a rating. Store publication status and physical-device behavior were outside these source checks. The guide contains no added store links.

### 16 · Privacy Policy

The path is Settings → About → Privacy Policy. The guide describes what readers will find and how to consult it again. The standard and Huawei Settings rows both call `OfficialWebsite.privacyPolicy`. The fixed destination in `lib/ui/official_website.dart` and both native browser handlers is the [official JM Authenticator Privacy Policy](https://jegprofil.info/jm-authenticator/privacy/), which returned HTTP 200. The Huawei About screen also has separate in-app policy controls. Those are distinct from this Settings row. Neither the policy nor additional legal statements were added to the guide.

### 17 · About JM Authenticator

| Jump to subsection | Content |
| --- | --- |
| [17.1 · About JM Authenticator](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#about-app) | Settings → About → About JM Authenticator, official logo, installed version, developer Jess Macc and time-based one-time passwords for two-factor authentication. |
| [17.2 · Security and Privacy](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#about-security) | Credentials stored on the device, offline codes, no mandatory registration, ads, analytics, tracking or automatic cloud sync. Optional network examples include local Wi-Fi transfer and access to the online guide. |
| [17.3 · Your Accounts. Your Control.](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#about-accounts) | Managing multiple accounts and using App Lock with supported device credentials or biometrics. |
| [17.4 · Important recommendations](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#about-recommendations) | The existing information style explains how clock drift can cause a rejected code. The warning style recommends keeping each service’s recovery codes safe and accessible without the phone. |
| [17.5 · Open-source licences and application information](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#about-licences) | The licence viewer for third-party components, copyright year and rights holder, commercial version and internal build registration. The variable identifier appears only in the supplied image. |

Both branches’ `AboutScreen` in `lib/ui/settings_screen.dart` uses the official shield, localized developer credit and version, calls `showLicensePage` and adds the formatted development registration to the copyright footer. The content was checked against the app catalogs, `lib/development_registration.dart`, `lib/domain/totp.dart`, `lib/storage/platform_secure_store.dart`, `lib/security/device_authentication.dart` and the transfer and browser controls. The privacy statements describe the application’s stated behavior. This review did not include a separate security audit. For timing and recovery guidance, see [RFC 6238, sections 5–6](https://www.rfc-editor.org/rfc/rfc6238.html#section-5.2) and [Google’s example of account backup codes](https://support.google.com/accounts/answer/1187538?hl=en).

## Illustrations

The existing `images/v1.5/settings/about.png` is framed separately at the star, shield and About rows. The first two retain the external-link symbol. Each preview opens the original 1290 × 2796 image.

| Supplied screenshot | Website image | Inline focus |
| --- | --- | --- |
| Screenshot 2026-12-17 at 21.09.22.png | [about-app.png](../../web/public/jm-authenticator/guide/images/v1.5/settings/about-app.png) | Logo, version, developer, purpose, security and account sections |
| Screenshot 2026-12-17 at 21.09.27-1.png | [about-licences.png](../../web/public/jm-authenticator/guide/images/v1.5/settings/about-licences.png) | Recommendations, licences button, copyright and development registration |

Both PNGs retain the original compressed pixel data, dimensions and color information. EXIF, text metadata and pixel-density metadata were removed. CSS limits the compact previews to complementary areas. Enlarging either reveals the full supplied screen, including its identification details.

## Local review

All links in the next table use the production preview. If needed, restart it from `web/` with `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort`. The PNG links work offline.

| Language | Rate App | Privacy Policy | About | Chrome 390 px captures |
| --- | --- | --- | --- | --- |
| English | [15](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-rate) | [16](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-privacy) | [17](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-about) | [15](../REVIEW/Settings-15-17/chrome-en-rate-390.png) · [16](../REVIEW/Settings-15-17/chrome-en-privacy-390.png) · [17](../REVIEW/Settings-15-17/chrome-en-about-390.png) |
| Deutsch | [15](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/de/#settings-entry-rate) | [16](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/de/#settings-entry-privacy) | [17](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/de/#settings-entry-about) | [15](../REVIEW/Settings-15-17/chrome-de-rate-390.png) · [16](../REVIEW/Settings-15-17/chrome-de-privacy-390.png) · [17](../REVIEW/Settings-15-17/chrome-de-about-390.png) |
| Español | [15](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/es/#settings-entry-rate) | [16](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/es/#settings-entry-privacy) | [17](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/es/#settings-entry-about) | [15](../REVIEW/Settings-15-17/chrome-es-rate-390.png) · [16](../REVIEW/Settings-15-17/chrome-es-privacy-390.png) · [17](../REVIEW/Settings-15-17/chrome-es-about-390.png) |
| Français | [15](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/fr/#settings-entry-rate) | [16](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/fr/#settings-entry-privacy) | [17](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/fr/#settings-entry-about) | [15](../REVIEW/Settings-15-17/chrome-fr-rate-390.png) · [16](../REVIEW/Settings-15-17/chrome-fr-privacy-390.png) · [17](../REVIEW/Settings-15-17/chrome-fr-about-390.png) |
| Português | [15](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/pt/#settings-entry-rate) | [16](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/pt/#settings-entry-privacy) | [17](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/pt/#settings-entry-about) | [15](../REVIEW/Settings-15-17/chrome-pt-rate-390.png) · [16](../REVIEW/Settings-15-17/chrome-pt-privacy-390.png) · [17](../REVIEW/Settings-15-17/chrome-pt-about-390.png) |
| Русский | [15](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/ru/#settings-entry-rate) | [16](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/ru/#settings-entry-privacy) | [17](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/ru/#settings-entry-about) | [15](../REVIEW/Settings-15-17/chrome-ru-rate-390.png) · [16](../REVIEW/Settings-15-17/chrome-ru-privacy-390.png) · [17](../REVIEW/Settings-15-17/chrome-ru-about-390.png) |
| Tiếng Việt | [15](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/vi/#settings-entry-rate) | [16](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/vi/#settings-entry-privacy) | [17](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/vi/#settings-entry-about) | [15](../REVIEW/Settings-15-17/chrome-vi-rate-390.png) · [16](../REVIEW/Settings-15-17/chrome-vi-privacy-390.png) · [17](../REVIEW/Settings-15-17/chrome-vi-about-390.png) |
| 简体中文 | [15](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hans/#settings-entry-rate) | [16](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hans/#settings-entry-privacy) | [17](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hans/#settings-entry-about) | [15](../REVIEW/Settings-15-17/chrome-zh-Hans-rate-390.png) · [16](../REVIEW/Settings-15-17/chrome-zh-Hans-privacy-390.png) · [17](../REVIEW/Settings-15-17/chrome-zh-Hans-about-390.png) |
| 繁體中文 | [15](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hant/#settings-entry-rate) | [16](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hant/#settings-entry-privacy) | [17](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hant/#settings-entry-about) | [15](../REVIEW/Settings-15-17/chrome-zh-Hant-rate-390.png) · [16](../REVIEW/Settings-15-17/chrome-zh-Hant-privacy-390.png) · [17](../REVIEW/Settings-15-17/chrome-zh-Hant-about-390.png) |

| Additional previews | Chapters |
| --- | --- |
| Chrome · English · 1440 px | [15](../REVIEW/Settings-15-17/chrome-en-rate-1440.png) · [16](../REVIEW/Settings-15-17/chrome-en-privacy-1440.png) · [17](../REVIEW/Settings-15-17/chrome-en-about-1440.png) |
| Chrome · English · 768 px | [15](../REVIEW/Settings-15-17/chrome-en-rate-768.png) · [16](../REVIEW/Settings-15-17/chrome-en-privacy-768.png) · [17](../REVIEW/Settings-15-17/chrome-en-about-768.png) |
| WebKit · Traditional Chinese · 768 px | [15](../REVIEW/Settings-15-17/webkit-zh-Hant-rate-768.png) · [16](../REVIEW/Settings-15-17/webkit-zh-Hant-privacy-768.png) · [17](../REVIEW/Settings-15-17/webkit-zh-Hant-about-768.png) |
| WebKit · Russian · 320 px | [15](../REVIEW/Settings-15-17/webkit-ru-rate-320.png) · [16](../REVIEW/Settings-15-17/webkit-ru-privacy-320.png) · [17](../REVIEW/Settings-15-17/webkit-ru-about-320.png) |

## Verification

- Chrome 159.0.8154.108 and WebKit 27.2 passed **216 layout checks** covering three chapters, nine languages, two engines and four viewports. Sizes were 1440 × 997, 768 × 1024, 390 × 844 and 320 × 640. Checks included text wrapping, screenshot framing, overlap, overflow and accessible labels.
- **90 full-size openings** passed with touch or keyboard followed by browser Back. The five illustrations across the three chapters each resolved to the expected source hash and 1290 × 2796 dimensions.
- **612 chapter selections** passed across both engines and all nine languages. Each Settings index entry and each screenshot marker opened its own numbered destination. The five About subheadings, focus, active selections, returns and language switching passed. All 215 in-chapter fragment links per language resolved uniquely.
- The 27 changed catalog values per language appeared in the rendered pages. Settings paths and licence labels were checked against both application catalogs. No hard-coded development number appears in the chapter text. No browser errors or failed page resources remained in the completed checks.
- `npm run build` in `web/` produced 356 files in `web/build/`, including all six allowlisted PHP files at their required paths. The two illustrations, stylesheet and nine HTML pages are the only differences from the previous production files. All 209 referenced assets are accounted for. The existing navigation, draft notices and indexing safeguards remain in place.

## Registration and publication baseline

The three chapters share one commit cycle. The committed and working registrations both started at RN1.5DN000139132. The website registration in `docs/website-registration.txt` advanced once to **RN1.5DN000139133**.

| Repository | Branch | Revision before and after | Status |
| --- | --- | --- | --- |
| jegprofil-php | main | `dfbe0e0fa06f7c9e81b0d8f5b62d94ee96425df8` | Clean at start, local mission changes only |
| authenticator | release/1.5 | `daa9dd664471f7c52b8f911770a410c6f68e45f9` | Clean before and after |
| authenticator-v1.5-huawei | release/1.5-huawei | `ed3132db7658e354f0fb810d393ed5973031e349` | Clean before and after |
| notes | release/1.0 | `632190becf0a93b89bb9a159ea16dfd221241f38` | Clean before and after |

All eleven starting paths and SHA-256 values matched the [previous inventory](./RN1.5DN000139132-settings-14-share-app.sha256), prior production output and published HTTPS responses. All 216 existing pages and dependencies checked matched the baseline. Both new illustration paths returned 404 before staging. The previously delivered `share-ios.png` was excluded from the local increment only after its published, staged, source and production hashes matched. Preserve it and `about.png` on ONE.COM. No pending publication was lost.

## Ordered ONE.COM delivery

**12 files · 4,255,271 bytes.** Upload readiness and hashes were verified directly in `web/dist/`. Supreme Captain, merge only the following files from `web/dist/` into the corresponding directories under `public_html/` in order. Replace matching files only. Preserve unrelated server files, Share Monitor backends, hosting configuration and older assets. **Keep destination deletion disabled.**

No new drafts, placeholders, unresolved upload discrepancies or held-back changes. Reports, previews, registration and the separate full build remain local. No application edits, commit, push, Git merge, tag or publication.

| Order | Exact path relative to web/dist/ | Bytes | SHA-256 |
| ---: | --- | ---: | --- |
| 1 | `jm-authenticator/guide/images/v1.5/settings/about-app.png` | 485914 | `e25db5d7a12387b8073e93bab6782c43f7b920cda4ec4696f78a5f24aa4019dc` |
| 2 | `jm-authenticator/guide/images/v1.5/settings/about-licences.png` | 442214 | `e89315851af1790ca24da8f3ee0fdadf9b7a96cf1116268dfadd4b0d42f2f4b1` |
| 3 | `jm-authenticator/guide/shared/security.css` | 15389 | `c5e891db0e5bb72288aef62ed382f5de498f14cdda751c3a5a944d62e6fe5547` |
| 4 | `jm-authenticator/guide/v1.5/index.html` | 335784 | `94d9650721358789e602056b581a9f51dcd94da4e6315cdec5156b15ecddcf25` |
| 5 | `jm-authenticator/guide/v1.5/de/index.html` | 362587 | `635202620a1f0709aa4668a8c1da399f2462586b834e48e95984c31c557d7e99` |
| 6 | `jm-authenticator/guide/v1.5/es/index.html` | 357223 | `8cec0c7cb9cbd0284ea3fadadd867ed6437b2053b156fdcbbc6d889a106b8999` |
| 7 | `jm-authenticator/guide/v1.5/fr/index.html` | 369850 | `fafab63002c349bc6bb38f4d22ea195ed5a356f629eb6d3737cb27ce6e064d28` |
| 8 | `jm-authenticator/guide/v1.5/pt/index.html` | 355259 | `830dea83e576952ca1d9b6d41038e949901f7bc877b7423bb7744f14894221be` |
| 9 | `jm-authenticator/guide/v1.5/ru/index.html` | 480154 | `0f7d3229eccb9fc1fd8d6823fa30297e022eeced1357aa43e0eb114e3c5c6a09` |
| 10 | `jm-authenticator/guide/v1.5/vi/index.html` | 382094 | `4d2a84edfa17b4b1ece8bb69a70065c36228e94449396579e73c4b0b116791db` |
| 11 | `jm-authenticator/guide/v1.5/zh-Hans/index.html` | 333453 | `fb94a889804633c6914478cd58f0fd8fc6aaacb26934d535b40abc6c46dae1d6` |
| 12 | `jm-authenticator/guide/v1.5/zh-Hant/index.html` | 335350 | `506279a4fd3576045be4573f21471f9fbefab58593eab7a50320e6160c4f0901` |

Verify again from `web/dist/` with

```sh
shasum -a 256 -c '../../MASTER-PROJECT/IMPLEMENTATION REPORTS/RN1.5DN000139133-settings-15-17-rate-privacy-about.sha256'
```
