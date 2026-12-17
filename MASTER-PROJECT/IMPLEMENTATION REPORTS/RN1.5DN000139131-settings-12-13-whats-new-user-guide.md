# JM Authenticator V1.5 User Guide · Settings 12 and 13

17 December 2026 · jegprofil-php · **RN1.5DN000139131** · Ready for manual ONE.COM upload

[Preview What’s New](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-whats-new) · [Preview User Guide](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-user-guide) · [Ordered SHA-256 inventory](./RN1.5DN000139131-settings-12-13-whats-new-user-guide.sha256)

## What changed

### 12 · Settings → About → What’s New

The chapter explains how to open the announcements for the installed version and scroll through the eight cards for 1.5.0. Each card has its own localized heading and explanation in the same order as the app. Each of the three supplied captures appears once per edition. The inline views omit repeated or partial cards at the edges.

| Illustration | Cards | Features in the guide |
| --- | --- | --- |
| 01 | 1–3 | Organized Home, Personal Cards Tree, Enhanced Backup Restoration |
| 02 | 4–6 | Improved JM Secure Transfer, Smarter Backup Organization, Improved Backup History |
| 03 | 7–8 | My Icons, More Complete Backups |

### 13 · Settings → About → User Guide

Three short paragraphs explain that tapping User Guide in the app opens the official online guide in the browser, what the illustrated instructions cover and why an internet connection is necessary. The illustration shows the original book icon, menu label and external-link arrow. The only links in the chapter enlarge the screenshot and return to the Settings index. There is no link back to the same guide.

The supplied `Screenshot 2026-12-17 at 19.32.46.png` is stored as `images/v1.5/settings/about.png` within the guide. It retains the full Settings screen so a later chapter can frame another row using the same asset. No later chapter was changed.

## Local review

The links use the production preview. If needed, restart it from `web/` with `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort`.

| Language | Settings 12 | Settings 13 |
| --- | --- | --- |
| English | [What's New](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-whats-new) | [User Guide](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-user-guide) |
| Deutsch | [Was ist neu?](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/de/#settings-entry-whats-new) | [Benutzerhandbuch](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/de/#settings-entry-user-guide) |
| Español | [Novedades](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/es/#settings-entry-whats-new) | [Guía de usuario](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/es/#settings-entry-user-guide) |
| Français | [Nouveautés](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/fr/#settings-entry-whats-new) | [Guide d’utilisation](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/fr/#settings-entry-user-guide) |
| Português | [Novidades](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/pt/#settings-entry-whats-new) | [Guia do usuário](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/pt/#settings-entry-user-guide) |
| Русский | [Что нового](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/ru/#settings-entry-whats-new) | [Руководство пользователя](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/ru/#settings-entry-user-guide) |
| Tiếng Việt | [Có gì mới](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/vi/#settings-entry-whats-new) | [Hướng dẫn sử dụng](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/vi/#settings-entry-user-guide) |
| 简体中文 | [新功能](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hans/#settings-entry-whats-new) | [用户指南](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hans/#settings-entry-user-guide) |
| 繁體中文 | [最新功能](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hant/#settings-entry-whats-new) | [使用指南](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hant/#settings-entry-user-guide) |

### Saved website previews

The PNGs below show complete chapters. A long section can extend beyond one viewport.

| Browser and language | Width | What’s New | User Guide |
| --- | ---: | --- | --- |
| Chrome · English | 1440 px | [12 · PNG](../REVIEW/Settings-12-13/chrome-en-whats-new-1440.png) | [13 · PNG](../REVIEW/Settings-12-13/chrome-en-user-guide-1440.png) |
| Chrome · English | 768 px | [12 · PNG](../REVIEW/Settings-12-13/chrome-en-whats-new-768.png) | [13 · PNG](../REVIEW/Settings-12-13/chrome-en-user-guide-768.png) |
| Chrome · English | 390 px | [12 · PNG](../REVIEW/Settings-12-13/chrome-en-whats-new-390.png) | [13 · PNG](../REVIEW/Settings-12-13/chrome-en-user-guide-390.png) |
| WebKit · Русский | 320 px | [12 · PNG](../REVIEW/Settings-12-13/webkit-ru-whats-new-320.png) | [13 · PNG](../REVIEW/Settings-12-13/webkit-ru-user-guide-320.png) |
| WebKit · 繁體中文 | 768 px | [12 · PNG](../REVIEW/Settings-12-13/webkit-zh-Hant-whats-new-768.png) | [13 · PNG](../REVIEW/Settings-12-13/webkit-zh-Hant-user-guide-768.png) |

## Implementation and verification

- The combined website release advances `docs/website-registration.txt` once from `RN1.5DN000139130` to `RN1.5DN000139131`. Application registrations remain independent.
- `web/guide-settings.js` uses the existing chapter numbers, heading icons, index, image markers and return navigation. The original targets are `#settings-entry-whats-new` and `#settings-entry-user-guide`. The captions, descriptions and alt text come from the nine website catalogs under `web/public/jm-authenticator/guide/shared/catalogs/v1.5/`. The website builds independently of the application repositories.
- The four supplied screenshots remain in English. A byte comparison verified the original image data and color information in all four 1290 × 2796 PNGs. The website copies omit EXIF, text and physical-resolution metadata. Scoped rules in `shared/security.css` frame the relevant rows. Each preview opens the entire corresponding image.
- Read-only review covered `lib/ui/settings_screen.dart`, `lib/ui/whats_new_screen.dart`, `lib/ui/whats_new_announcements.dart`, `lib/ui/official_website.dart`, the native iOS and Android browser destinations, and the nine language catalogs. The four menu labels and all eight feature titles match both Authenticator branches in every language. The German explanations use the guide’s formal address, and Portuguese descriptions use Brazilian wording. App labels remain verbatim.
- The first build verified Settings 12 independently. The final build preserved every Settings 12 section byte for byte after the addition of Settings 13. Comparing the final HTML with the published versions showed no changes outside the two sections, their surrounding whitespace and the stylesheet version parameter. All 17 Settings entries, numbering, links, previously published content and publication safeguards are preserved.
- Only website build, browser preview and delivery checks ran. No project test suites or app builds ran. The checks cover browser rendering. Physical-device testing of the app remains outside this website work.

| Check | Result |
| --- | --- |
| Chrome 158.0.8127.108 and WebKit 27.2 | All 144 combinations passed. Both chapters in nine languages at 1440 × 997, 768 × 1024, 390 × 844 and 320 × 640 |
| Text and layout | All 72 feature headings and descriptions rendered in order. All nine Settings 13 editions showed the three requested paragraphs. No clipping, overlap or horizontal overflow in the checked layouts |
| Navigation | Direct links, Settings index, image markers, active selection, keyboard focus, touch input and return navigation worked. Both chapters retained their anchors while switching languages |
| Enlargement | All 72 image openings and returns passed. The full 1290 × 2796 PNG opened every time |
| Delivery | All 14 staged files matched the full build and SHA-256 inventory. No missing dependencies, page errors or failed preview requests |

## Baseline and repository record

Before editing, the [11 prior website paths and hashes](./RN1.5DN000139130-settings-10-11-welcome.sha256) matched the starting contents of `web/dist/`, the prior production build and the published files on `jegprofil.info`. The only additional file was local Finder metadata `.DS_Store` with SHA-256 `05ef2024b5d7a5337b332ff3527d1b660ec44a3d3bf92cc0a3bac23ec69c6f50`. It was excluded from the upload directory. There were no unpublished website files to carry forward.

All 212 existing paths checked on the server matched the previous build. All four new PNG paths returned HTTP 404. The previously published `welcome.png` matched both the source and the new build and stays on the server. Leave its existing server copy in place.

The final `npm run build` in `web/` produced 353 files in `web/build/`, up from 349. All six PHP endpoints and helpers matched the existing allowlist and source bytes. No file disappeared from the full build. The only additions were the four screenshots. The only replacements were the shared stylesheet and nine V1.5 HTML pages.

| Repository | Branch | HEAD before and after | Working tree |
| --- | --- | --- | --- |
| jegprofil-php | main | `634a5f9075c16a21fcb0befba18b3035f0267aa0` | Clean start, website changes only |
| authenticator | release/1.5 | `daa9dd664471f7c52b8f911770a410c6f68e45f9` | Clean before and after |
| authenticator-v1.5-huawei | release/1.5-huawei | `ed3132db7658e354f0fb810d393ed5973031e349` | Clean before and after |
| notes | release/1.0 | `632190becf0a93b89bb9a159ea16dfd221241f38` | Clean before and after |

No application files were changed. No commit, push or publication was performed.

## ONE.COM handoff

**14 files are ready.** Supreme Captain, merge the listed files directly from `web/dist/` into the corresponding server directories under `public_html/`. Upload the four images first, followed by the stylesheet and the nine language pages. Replace matching files only. Preserve unrelated files, including Share Monitor backends, hosting configuration, routing and older assets. **Keep destination deletion disabled.**

| Order | Path relative to `web/dist/` | SHA-256 |
| ---: | --- | --- |
| 1 | `jm-authenticator/guide/images/v1.5/settings/whats-new/01.png` | `e6f323d38049daca1a4041e11d03e708a5f4787621bf3479b864d03c11914e42` |
| 2 | `jm-authenticator/guide/images/v1.5/settings/whats-new/02.png` | `97c331b14a9b8a67a73c359940941cbe232dc5282874f9ca17f4f2083bc1b745` |
| 3 | `jm-authenticator/guide/images/v1.5/settings/whats-new/03.png` | `749be9ee87a2a92e532bd0855291c1cdba2279b84fec79b83848a6e36eb10c9d` |
| 4 | `jm-authenticator/guide/images/v1.5/settings/about.png` | `1826299413203e59c621e246f010607db5e0544d597e7810641796b13fedb7a4` |
| 5 | `jm-authenticator/guide/shared/security.css` | `1e621f2a6f2bfa57fca477e92602a840d1f4c1a0ea6efc5f0f9574542e076d05` |
| 6 | `jm-authenticator/guide/v1.5/index.html` | `231d91877995c70e9b6448cf992e8492e30953820054a51f93394f77d4afb540` |
| 7 | `jm-authenticator/guide/v1.5/de/index.html` | `af4a07ff63e636f98ce5f9da7f0daea5630f2b3b0bc95503643e4dfa5b1ef4a2` |
| 8 | `jm-authenticator/guide/v1.5/es/index.html` | `664a758a52a481c34b38ea4d3272bf26bec5afcf28cb20dade9b007e0fe4d859` |
| 9 | `jm-authenticator/guide/v1.5/fr/index.html` | `f8114690c3ad74c23fab42b8e82f1b1a6cd95df45a19a7a1fb4bc14dc072daaa` |
| 10 | `jm-authenticator/guide/v1.5/pt/index.html` | `d399f74b4d875e3a9a6075075ea414f550ec6b743f773f326ca7f7bdaa7029e8` |
| 11 | `jm-authenticator/guide/v1.5/ru/index.html` | `f1afe1f02976a177f7222892cbdf8e754c079e445e9fa7b116a718abecc12aab` |
| 12 | `jm-authenticator/guide/v1.5/vi/index.html` | `6b0cc92f216cfbdc9a06c5c2d8badada0ba7759bc5e0aa32b77f022dd9112d01` |
| 13 | `jm-authenticator/guide/v1.5/zh-Hans/index.html` | `d7e3da6ca18a1ff513395be0a79d5e5c31a71aeeebde8a1575ab0ba79451c8b6` |
| 14 | `jm-authenticator/guide/v1.5/zh-Hant/index.html` | `ace829a9202af1abf37840a0549931b72f646e114058c77502465f34eb81d4aa` |

The [machine-readable manifest](./RN1.5DN000139131-settings-12-13-whats-new-user-guide.sha256) has SHA-256 `c5f06d9fe705283c3cfbcdc5e8cebf84b6b457d34d2308761dc73c5d17ad257f`.

**Held back** · Keep the full build, registration, source, catalogs, original attachments, review images, report and checksum file local. No pending website files, new drafts, placeholders or unresolved discrepancies remain.
