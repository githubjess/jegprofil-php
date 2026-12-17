# JM Authenticator V1.5 User Guide · Settings 10 and 11

17 December 2026 · jegprofil-php · **RN1.5DN000139130**

[Animated Welcome](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-animated-welcome) · [Replay welcome](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-replay-welcome) · [SHA-256 inventory](./RN1.5DN000139130-settings-10-11-welcome.sha256)

## What readers will see

- **10 · Settings → About → Animated Welcome** explains when the introduction plays automatically. With the switch on, it appears once after installation or an update to a new version. Switching it off skips the introduction at startup.
- **11 · Settings → About → Replay welcome** explains how to replay the introduction at any time. Replay works with the switch off and leaves its position unchanged.

Each chapter keeps its number and original anchor, links to the other chapter and offers a return to Settings. Both use a single figure per language page. The inline view frames About and the two controls. Selecting the image opens the entire 1290 × 2796 capture.

## Local previews

Use the links below with the local production preview. If the server stops, run `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort` in `web/`.

| Language | Settings 10 | Settings 11 |
| --- | --- | --- |
| English | [Animated Welcome](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-animated-welcome) | [Replay welcome](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-replay-welcome) |
| Deutsch | [Animierte Begrüßung](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/de/#settings-entry-animated-welcome) | [Begrüßung erneut ansehen](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/de/#settings-entry-replay-welcome) |
| Español | [Bienvenida animada](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/es/#settings-entry-animated-welcome) | [Volver a ver la bienvenida](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/es/#settings-entry-replay-welcome) |
| Français | [Présentation animée](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/fr/#settings-entry-animated-welcome) | [Revoir la présentation](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/fr/#settings-entry-replay-welcome) |
| Português | [Boas-vindas animadas](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/pt/#settings-entry-animated-welcome) | [Repetir as boas-vindas](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/pt/#settings-entry-replay-welcome) |
| Русский | [Анимированный привет](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/ru/#settings-entry-animated-welcome) | [Воспроизведение приветствуется](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/ru/#settings-entry-replay-welcome) |
| Tiếng Việt | [Chào mừng bằng hoạt ảnh](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/vi/#settings-entry-animated-welcome) | [Xem lại phần chào mừng](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/vi/#settings-entry-replay-welcome) |
| 简体中文 | [动画欢迎介绍](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hans/#settings-entry-animated-welcome) | [重播欢迎介绍](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hans/#settings-entry-replay-welcome) |
| 繁體中文 | [動畫歡迎介紹](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hant/#settings-entry-animated-welcome) | [重播歡迎介紹](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hant/#settings-entry-replay-welcome) |

### Saved previews

These local PNGs show the rendered website sections. The two columns show how the same illustration accompanies each chapter.

| Browser and language | Width | Animated Welcome | Replay welcome |
| --- | ---: | --- | --- |
| Chrome · English | 1440 px | [10 · PNG](../REVIEW/Settings-10-11/chrome-en-animated-welcome-1440.png) | [11 · PNG](../REVIEW/Settings-10-11/chrome-en-replay-welcome-1440.png) |
| Chrome · English | 768 px | [10 · PNG](../REVIEW/Settings-10-11/chrome-en-animated-welcome-768.png) | [11 · PNG](../REVIEW/Settings-10-11/chrome-en-replay-welcome-768.png) |
| Chrome · English | 390 px | [10 · PNG](../REVIEW/Settings-10-11/chrome-en-animated-welcome-390.png) | [11 · PNG](../REVIEW/Settings-10-11/chrome-en-replay-welcome-390.png) |
| WebKit · Русский | 320 px | [10 · PNG](../REVIEW/Settings-10-11/webkit-ru-animated-welcome-320.png) | [11 · PNG](../REVIEW/Settings-10-11/webkit-ru-replay-welcome-320.png) |
| WebKit · 繁體中文 | 768 px | [10 · PNG](../REVIEW/Settings-10-11/webkit-zh-Hant-animated-welcome-768.png) | [11 · PNG](../REVIEW/Settings-10-11/webkit-zh-Hant-replay-welcome-768.png) |

## Application behavior and translations

Read-only review covered `lib/ui/settings_screen.dart`, the preference, platform, gate and screen files in `lib/ui/welcome/`, `ios/Runner/AppDelegate.swift`, `android/app/src/main/kotlin/com/example/authenticator/MainActivity.kt` and the matching language catalogs under `lib/l10n/` in JM Authenticator. No application was built or run on a device.

- The switch defaults to on. Automatic display requires an available welcome status, an enabled preference and a valid public version different from the last completed one. Finishing or skipping the automatic introduction records that version. A build suffix change alone does not trigger it again.
- Manual replay opens a separate welcome screen when Settings is accessible and the app is neither busy, locked nor obscured. Finishing takes the reader back to Settings. Replay leaves both the preference and the startup completion record alone.
- The Settings, About and two menu labels match the app in each of the nine languages. The Russian guide retains the app’s unusual label “Воспроизведение приветствуется” so readers can find it. The explanation describes replay in plain Russian. The illustration uses the supplied English interface, with translated alt text and captions.

## Website implementation and verification

- `web/guide-settings.js` renders separate sections for `#settings-entry-animated-welcome` and `#settings-entry-replay-welcome` beside one shared figure. Each locale in `web/public/jm-authenticator/guide/shared/catalogs/v1.5/` gained six entries and two revised descriptions. Only welcome-related strings changed.
- Scoped rules appended to `web/public/jm-authenticator/guide/shared/security.css` keep the illustration with the selected chapter and the number, title and icon together at narrow widths. The figure sits beside the text on larger screens and below it on phones.
- The supplied `IMG_7152.PNG` is stored as `web/public/jm-authenticator/guide/images/v1.5/settings/welcome.png`. Removing metadata preserved the original compressed pixel stream. CSS frames the two rows without generating a second image. No additional application captures or recordings were made.
- The website registration in `docs/website-registration.txt` advanced once from `RN1.5DN000139129` to `RN1.5DN000139130`. All registration work stayed in this repository.
- Chrome 158.0.8127.108 and WebKit 27.2 showed both chapters in each language at 1440 × 997, 768 × 1024, 390 × 844 and 320 × 640. The 144 combinations passed the layout, content, image framing and overflow checks. All 36 enlargement checks opened the full-resolution image and returned to the chapter.
- Direct links, index entries, image markers, keyboard focus, touch input, the links between chapters and the return to Settings worked. Switching languages retained the selected chapter in both browsers. The shared illustration stayed hidden on the index and in Settings 09. The previews reported no failed resources or page errors.
- Comparing the nine production pages with their published predecessors showed identical bytes outside the two chapter sections and the stylesheet version parameter. Settings 01–09, all later entries and existing publication safeguards are preserved. No work began on Settings 12. Verification covered the requested previews and delivery files. No project test suite ran.

## Publication baseline and build

The [previous 19 paths and SHA-256 values](./RN1.5DN000139129-settings-09-erase.sha256) matched the starting contents of `web/dist/`, the previous full build and the corresponding public files on `jegprofil.info`. In total, all 211 existing paths checked against the public site matched the prior build, including the guide dependencies. The new welcome image returned HTTP 404 before publication. No prior increment remained pending.

Running `npm run build` in `web/` produced 349 files in the separate `web/build/` directory, up from 348. Only the 11 files listed below changed or were added. All six PHP files matched their allowlisted destinations and source bytes. The nine published Settings 09 images were excluded from the new upload after their source, live and production hashes matched. Leave them on the server.

## Repository record

All working trees were clean at preflight. The website changes remain local. This mission made no writes to the app repositories and performed no commit, push or publication.

| Repository | Initial branch | Initial HEAD |
| --- | --- | --- |
| `jegprofil-php` | `main` | `cce976b79d8f8b3da2b92c0419ba7f7ce718f03f` |
| `authenticator` | `release/1.5` | `de71c1810156d76ae85ebc895e0466a9c5949dff` |
| `notes` | `release/1.0` | `632190becf0a93b89bb9a159ea16dfd221241f38` |
| `authenticator-v1.5-huawei` | `release/1.5-huawei` | `aef873375a980e8f12c2468abd5f0e31496bb7bd` |

**Repository check passed.** The Supreme Captain confirmed that another instance was working on JM Authenticator. The parallel What’s New edits affected the same 23 paths in both Authenticator working trees, including announcement data, screen code, language catalogs, generated translations and tests. JM Notes remained clean. This website mission left all application files untouched. A read-only comparison confirmed that the welcome behavior was unchanged and all 36 navigation labels still matched the app.

## ONE.COM handoff

**The website increment is ready for manual upload.** Each of the 11 files in `web/dist/` matches its production counterpart byte for byte and passes the [SHA-256 manifest](./RN1.5DN000139130-settings-10-11-welcome.sha256). The manifest itself has SHA-256 `32ba6db1c5b3a8456715f5d3be1c303ded6fbb4c49b326e467bb41cfd03cec21`.

Supreme Captain, merge the listed files directly from `web/dist/` into the corresponding server directories under `public_html/`, in the order shown. Replace matching files only. Preserve unrelated files, including Share Monitor backends, hosting configuration and older assets. **Keep destination deletion disabled.** Only the Supreme Captain publishes.

| Order | Path relative to `web/dist/` | SHA-256 |
| ---: | --- | --- |
| 1 | `jm-authenticator/guide/images/v1.5/settings/welcome.png` | `5ba858c3cd8d987873506aa44cca7e1e27b4db28ae13ba4ef5f17ae55f604423` |
| 2 | `jm-authenticator/guide/shared/security.css` | `ed676f17635dcbecbcfc5300160714d082b07b1ddc320188c0b889b22cf4a193` |
| 3 | `jm-authenticator/guide/v1.5/index.html` | `bf3c589aa1cb9cb7800e6b3710dca7341122335760beba4b505c5c1dbf7539af` |
| 4 | `jm-authenticator/guide/v1.5/de/index.html` | `76834fd5f434d128652cc9ad56e0efabb763941be0f5af47da45cea29cf01290` |
| 5 | `jm-authenticator/guide/v1.5/es/index.html` | `6cd8fc933b19a19087a0075faf9d0c3a26bd5db7f483acd79e5f48c81f33d692` |
| 6 | `jm-authenticator/guide/v1.5/fr/index.html` | `5eae28f91f31fac6d07c05c17b3f438435c92bc136bd4bfaf42539d2dcac05ec` |
| 7 | `jm-authenticator/guide/v1.5/pt/index.html` | `444e85be776baa10389b82042ec723321155df212e65fed37dbeec1102363621` |
| 8 | `jm-authenticator/guide/v1.5/ru/index.html` | `30eb070309ffa22841a33fdb61d23638931a7d8cf34510064626cfe3e722764e` |
| 9 | `jm-authenticator/guide/v1.5/vi/index.html` | `f33ef00372cb9644d151d16c2af9a1f6a4dbb27e83f16944cdcd4dc978f238fe` |
| 10 | `jm-authenticator/guide/v1.5/zh-Hans/index.html` | `8feabdec74a85ca13694b3eeba9d86686bd7ac0bca1b2eedf170914ac6fad154` |
| 11 | `jm-authenticator/guide/v1.5/zh-Hant/index.html` | `7d636ac27f663f4c547da3719384ed1053161f71783efd2690d035dfd0b6d044` |

**Excluded from upload** · Keep the full build, registration, source code, translation catalogs, previews, report and checksum file local. There are no pending older website files, new drafts, placeholders or missing website dependencies in this increment.
