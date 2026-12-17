# JM Authenticator V1.5 User Guide · Settings 14 — Share App

17 December 2026 · jegprofil-php · **RN1.5DN000139132** · Ready for Supreme Captain review

[Open Share App locally](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-share) · [Full sanitized iOS illustration](../../web/public/jm-authenticator/guide/images/v1.5/settings/share-ios.png) · [Ordered SHA-256 inventory](./RN1.5DN000139132-settings-14-share-app.sha256)

## Website changes

**14.1 · Access Share App** shows the path Settings → About → Share App and how to find the green share icon. The guide reuses the already published `about.png`. The row in the supplied `IMG_7159.PNG` has the same layout, text and symbols. The maximum difference in the row was three levels per color channel out of 255. The page frames that row and opens the complete Settings image when selected.

**14.2 · Share JM Authenticator** explains the native menu, messaging, email, AirDrop and Copy. Available actions depend on the operating system and installed apps. The guide lists the destination for each edition and an expandable preview of the localized message. It explains that the app sends only the message and public link. Authenticator accounts, authentication codes, Secure Cards, backups and personal records stay private.

The existing chapter anchor, index and marker remain in place. The two numbered headings also accept direct links. Each language includes its own text, image descriptions, caption and preview. No application repository or external service is needed to build this chapter.

## Read-only source verification

Both Authenticator branches call `AppStoreActions.share(s)` in `lib/ui/settings_screen.dart`. The implementation in `lib/ui/app_store_actions.dart` passes only `strings.shareAppMessage` through the `jm_authenticator/app_store` channel. The native handlers append a blank line and one public URL. The English message before that URL reads

> Discover JM Authenticator.
>
> Manage your two-factor authentication codes, sensitive information and Secure Cards in one secure, offline application.
>
> Your data. Your device. Your privacy.

| Edition | Native mechanism | Exact URL appended |
| --- | --- | --- |
| iOS | `UIActivityViewController` with a single text item | `https://jegprofil.info/jm-authenticator/guide/` |
| Android | Plain text in the Android chooser | `https://play.google.com/store/apps/details?id=info.jegprofil.auth` |
| Huawei | Plain text in the Huawei build’s Android chooser | `https://appgallery.huawei.com/#/app/C120187029` |

- iOS assembles the text in `ios/Runner/AppDelegate.swift` at lines 130–155.
- Both Android variants use `android/app/src/main/kotlin/com/example/authenticator/MainActivity.kt` at lines 133–135. `ACTION_SEND` carries a single `EXTRA_TEXT` item of type `text/plain`. The adjacent `AppStoreLinks.kt` defines the listing URL and `shareText`. The Huawei sharing link uses HTTPS. Its native store URI is for rating.
- All nine preview strings match `shareAppMessage` exactly in both branches’ `lib/l10n/app_*.arb` catalogs. The Settings, About, Share App and User Guide labels also match both branches.
- These results describe the source at the revisions below. No message was sent and no physical device was used. The website preview does not invoke the native sharing menu.

## Privacy and image verification

Only the sanitized version of `IMG_7160.PNG` entered the website. Its source path is `web/public/jm-authenticator/guide/images/v1.5/settings/share-ios.png`. The original stayed outside the repository. The website thumbnail, full-size link, production build and upload file use the same cleaned PNG.

- The full-width band at rows 1326–1847, counted from zero, was rebuilt in a new RGB buffer. Four neutral avatars and uniform gray bars replace photos, device information, contact names, initials and numbers. The partial suggestion at the right edge is gone. Only the inset opaque parts of the four app badges were retained in this band.
- Repeating the operation with all other source pixels in the band zeroed produced identical decoded pixels. Pixels outside the band match the source after sRGB conversion, including “Discover JM Authenticator.”, the native app icons and the action row.
- The flattened 1290 × 2796 PNG contains only IHDR, IDAT and IEND chunks, with no alpha channel, metadata, extra frame or trailing data. The original file hash is absent from the website sources, build, review captures and upload set.
- Full-resolution visual inspection confirmed the replacements on the final file. Both browsers opened the same sanitized bytes in all nine languages.

### Anonymous avatar artwork

The built-in image generator produced only a generic avatar from text. It received no original screenshot or contact data. The replacement and PNG checks ran locally. The final asset is the sanitized screenshot linked above. The generation prompt was

> Create a single anonymous contact placeholder asset for permanently replacing personal photos in an iOS share-sheet screenshot for a user guide. A square, flat, evenly lit cool silver-gray tile, the entire canvas filled edge-to-edge by a very gentle vertical gradient from pale blue-gray #bbc3ce at the top to medium blue-gray #939eac at the bottom. Exactly centered on this field is one simple pure white, opaque, flat, faceless generic person glyph, consisting of a circular head above symmetrical rounded shoulders, like the default iOS address book placeholder. Keep the entire glyph, including the shoulders, within the central 65% of the square so the asset can be clipped to a circle. Straight-on, crisp clean edges. No outer circle, no margins or border, no names, no numbers, no text, no letters, no watermark, no app logos, no real people, no faces or identifiable details, no shadows or decoration. Just the anonymous replacement tile.

## Local review

The links use the production preview. To restart it if needed, run `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort` from `web/`.

| Language | Chapter 14 | 14.1 | 14.2 | Chrome 390 px |
| --- | --- | --- | --- | --- |
| English | [Share App](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-share) | [Access Share App](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#share-access) | [Share JM Authenticator](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#share-app) | [PNG](../REVIEW/Settings-14/chrome-en-share-390.png) |
| Deutsch | [App teilen](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/de/#settings-entry-share) | [„App teilen“ finden](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/de/#share-access) | [JM Authenticator teilen](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/de/#share-app) | [PNG](../REVIEW/Settings-14/chrome-de-share-390.png) |
| Español | [Compartir aplicación](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/es/#settings-entry-share) | [Acceder a «Compartir aplicación»](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/es/#share-access) | [Compartir JM Authenticator](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/es/#share-app) | [PNG](../REVIEW/Settings-14/chrome-es-share-390.png) |
| Français | [Partager l’application](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/fr/#settings-entry-share) | [Accéder à « Partager l’application »](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/fr/#share-access) | [Partager JM Authenticator](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/fr/#share-app) | [PNG](../REVIEW/Settings-14/chrome-fr-share-390.png) |
| Português | [Compartilhar aplicativo](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/pt/#settings-entry-share) | [Acessar “Compartilhar aplicativo”](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/pt/#share-access) | [Compartilhar o JM Authenticator](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/pt/#share-app) | [PNG](../REVIEW/Settings-14/chrome-pt-share-390.png) |
| Русский | [Поделиться приложением](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/ru/#settings-entry-share) | [Где найти пункт «Поделиться приложением»](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/ru/#share-access) | [Как поделиться JM Authenticator](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/ru/#share-app) | [PNG](../REVIEW/Settings-14/chrome-ru-share-390.png) |
| Tiếng Việt | [Chia sẻ ứng dụng](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/vi/#settings-entry-share) | [Tìm mục Chia sẻ ứng dụng](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/vi/#share-access) | [Chia sẻ JM Authenticator](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/vi/#share-app) | [PNG](../REVIEW/Settings-14/chrome-vi-share-390.png) |
| 简体中文 | [分享应用](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hans/#settings-entry-share) | [找到“分享应用”](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hans/#share-access) | [分享 JM Authenticator](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hans/#share-app) | [PNG](../REVIEW/Settings-14/chrome-zh-Hans-share-390.png) |
| 繁體中文 | [分享 App](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hant/#settings-entry-share) | [找到「分享 App」](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hant/#share-access) | [分享 JM Authenticator](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hant/#share-app) | [PNG](../REVIEW/Settings-14/chrome-zh-Hant-share-390.png) |

Additional Chrome previews show [desktop at 1440 px](../REVIEW/Settings-14/chrome-en-share-1440.png) and [tablet at 768 px](../REVIEW/Settings-14/chrome-en-share-768.png). WebKit previews show [Russian at 320 px](../REVIEW/Settings-14/webkit-ru-share-320.png), [Traditional Chinese at 768 px](../REVIEW/Settings-14/webkit-zh-Hant-share-768.png) and [the expanded English message at 390 px](../REVIEW/Settings-14/webkit-en-share-message-390.png).

## Verification results

| Check | Result |
| --- | --- |
| Production | `npm run build` in `web/` produced 354 files in `web/build/`. All six allowlisted PHP files matched their sources. |
| Layout | Chrome 159.0.8154.108 and WebKit 27.2 passed all 72 combinations of nine languages and four sizes per engine. Viewports were 1440 × 997, 768 × 1024, 390 × 844 and 320 × 640. Checked the message closed and expanded, image framing, text wrapping, clipping and horizontal overflow. |
| Navigation | Direct links, focus, active index and marker, touch and keyboard use, browser Back, both returns to Settings and neighboring entries 13 and 15 passed. The chapter and both headings survived all 54 language switches. No browser errors or failed page resources were recorded. |
| Enlargement | 36 successful openings across the two engines, nine languages and two illustrations. Each image decoded at 1290 × 2796. All response hashes matched the approved images. |
| Translation | All twelve changed values in each catalog were verified on the rendered page, including labels, explanatory text, accessible descriptions and the localized message. Simplified and Traditional Chinese use the same natural wording for the 14.2 heading. |
| Preservation | All 16 other Settings sections per page match the previous published build byte for byte. The remaining page markup matches after excluding Share App, inter-tag whitespace and the stylesheet version parameter. All 17 chapter identifiers remain in order. Existing draft notices and indexing safeguards are unchanged. |

## Publication baseline and registration

The website and application worktrees were clean at preflight. The website started on `main` at `c21f39b5c2ed2023c4e95761eeaf7a3093ec4e69`. Both its committed and working registrations were RN1.5DN000139131. The single increment for this commit cycle is **RN1.5DN000139132**, recorded only in `docs/website-registration.txt`. Website changes remain local and uncommitted.

| Read-only repository | Branch | Revision before and after | Worktree |
| --- | --- | --- | --- |
| authenticator | release/1.5 | `daa9dd664471f7c52b8f911770a410c6f68e45f9` | Clean |
| authenticator-v1.5-huawei | release/1.5-huawei | `ed3132db7658e354f0fb810d393ed5973031e349` | Clean |
| notes | release/1.0 | `632190becf0a93b89bb9a159ea16dfd221241f38` | Clean |

The initial `web/dist/` paths and SHA-256 values matched the [14-file preflight inventory](./RN1.5DN000139131-settings-12-13-whats-new-user-guide.sha256), the previous production files and the live HTTPS responses from jegprofil.info. All 216 existing pages and dependencies checked matched the previous build. The new image path returned HTTP 404. There were no unconfirmed pending files.

Only four previously published images left the local upload list. The existing `about.png` and `whats-new/01.png`, `02.png` and `03.png` remain in the website source, full build and on the server. Their published hashes matched the current build. Preserve those assets on ONE.COM. All 207 assets referenced directly or indirectly by the guide are covered by published files or this increment.

## Ordered ONE.COM delivery

**11 files · 4,095,621 bytes · ready for manual review and upload.** One new image, one updated stylesheet and nine updated pages. All staged paths and contents match the production output and all eleven manifest checks passed directly in `web/dist/`.

Supreme Captain, merge only the files below directly from `web/dist/` into the corresponding directories under `public_html/` in this order. Replace matching files only. Preserve all unrelated files, Share Monitor backends, hosting configuration and older assets. **Keep destination deletion disabled.** The full build, registration, reports, previews and original capture stay local. No drafts or placeholders were added. There are no held-back changes or unresolved publication discrepancies. No commit, push, Git merge or publication was performed.

| Order | Exact path relative to `web/dist/` | SHA-256 |
| ---: | --- | --- |
| 1 | `jm-authenticator/guide/images/v1.5/settings/share-ios.png` | `bf9522a7f52348bb2edbc83009a1cd573655ea25127f4ed5cc2d7db33c483f65` |
| 2 | `jm-authenticator/guide/shared/security.css` | `683b8278c995dfc6afa287dc9d7fdff9159b4a81217d675c716b71bd61ebcafa` |
| 3 | `jm-authenticator/guide/v1.5/index.html` | `a20d99840402305fc756fbc3b2c1e8dafc145c140fc3b035255526594493d956` |
| 4 | `jm-authenticator/guide/v1.5/de/index.html` | `1509e522edb98fa6628b0db3d6a61e09a8677941b1025066bfcede874c3df34e` |
| 5 | `jm-authenticator/guide/v1.5/es/index.html` | `8b93b0d1c730ef735339ebaba16adbb8afab861cfeef10075a0457b56aa6e550` |
| 6 | `jm-authenticator/guide/v1.5/fr/index.html` | `951827147e5f9c07c9dd12042b898b581c666b4de6ef457f149553ff6916e594` |
| 7 | `jm-authenticator/guide/v1.5/pt/index.html` | `3383a9e0e0a48609275f3b98515dfff3b79ffd8275a0ea0ccdcbbf7eb281769c` |
| 8 | `jm-authenticator/guide/v1.5/ru/index.html` | `9edc12c9171d4fcd29eb511f2b51af3461588c0235b36602ea50daa69050fc30` |
| 9 | `jm-authenticator/guide/v1.5/vi/index.html` | `dcb17f1f0f013bd4235499c5f160582d6e1d9afc522999ecc9ea003f9be842f1` |
| 10 | `jm-authenticator/guide/v1.5/zh-Hans/index.html` | `ae44719590caf8cc417c423499e7139fadf2c195bf2f8090271685f9364bf900` |
| 11 | `jm-authenticator/guide/v1.5/zh-Hant/index.html` | `5a8800d34a9fdea8bdf71457a63d04ba807c22d81ed4ca5408c59b6c0d73c84f` |

To check the [ordered inventory](./RN1.5DN000139132-settings-14-share-app.sha256) again from `web/dist/`, run

```sh
shasum -a 256 -c '../../MASTER-PROJECT/IMPLEMENTATION REPORTS/RN1.5DN000139132-settings-14-share-app.sha256'
```
