# JM Authenticator V1.5 User Guide redesign

17 December 2026 · `jegprofil-php` · `main` · **RN1.5DN000139134**

**Ready for Supreme Captain review and incremental upload.** All 17 files match the approved package byte for byte. The changes are local and unstaged. Nothing has been committed or published.

[Local Home preview](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/) · [Settings overview](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#home-control-settings) · [JM Secure Transfer](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-transfer) · [Ordered SHA-256 manifest](RN1.5DN000139134-v1.5-guide-reader.sha256)

## Website changes

The implementation follows `NNI.md` in the supplied `MASTER-PROJECT/User-Guide-v1.5/JM-Guide-v1.5-NNI.zip`.

- `web/guide-pages.js` selects the reader only for V1.5. The generated head loads `reader.css?v=7e432a435303` followed by `reader.js?v=0aabb9efb937` in place of the shared Home script. The generator derives the version parameters from the file contents. Existing navigation, shared styles and earlier guides remain intact.
- `web/public/jm-authenticator/guide/v1.5/reader/` contains the eight approved files unchanged. These include the CSS, JavaScript, five self-hosted Inter font files and the licence. The current website generator continues to supply all localized articles.
- The supplied reader keeps separate Home and Settings indexes, fixed desktop navigation and the mobile Contents drawer. Home marker 02 opens Settings. The reader retains category shortcuts, search, active topic and section position, previous and next links, keyboard controls, image enlargement, section-aware language switching and history restoration.
- `docs/website-registration.txt` matched `HEAD` at `RN1.5DN000139133` before integration. The website registration increased once to `RN1.5DN000139134`. Commercial versions and application registrations are unchanged.

## Baseline and verification

The [previous 12-file inventory](RN1.5DN000139133-settings-15-17-rate-privacy-about.sha256) records the exact paths and hashes found in `web/dist/` before integration. All 12 matched the corresponding files fetched from `https://jegprofil.info/`. The nine pages also matched the supplied `Original-pages.sha256`. The existing navigation script, guide stylesheet, versioned Home stylesheet and shared Home script matched the prior production build. The eight reader paths returned HTTP 404 before this delivery.

The two existing About illustrations (`about-app.png` and `about-licences.png`) and `shared/security.css` matched the live site, local source and both builds. They were excluded from the incremental folder after verification. They remain in the website source and full build. There were no unpublished or unconfirmed prior files to carry forward.

- Ran `npm run build` in `web/`. The complete `web/build/` contains 364 files. All 356 prior paths remain. The only changes were nine updated pages and eight new assets. All six allowlisted PHP files matched their sources.
- Compared each generated page with its published predecessor. Only the reader tags changed. Each page retains all 16 Home controls and 17 Settings chapters, with the original IDs, text, images, crops, masking, link destinations, canonical URL and language alternates. The nine languages are English, German, Spanish, French, Portuguese, Russian, Vietnamese, Simplified Chinese and Traditional Chinese.
- Compared one local Chrome desktop view at 1440 × 940 with the approved Home reference. Confirmed the two indexes, selected overview, category list and numbered phone layout. The browser matrix and application tests were omitted as requested.
- All 17 local preview responses and all 17 files in `web/dist/` matched the production build and the approved `Upload-order.sha256`. The manifest was generated from the actual incremental files. A separate `shasum -a 256 -c` check passed for all 17. No missing dependencies, extra files, drafts, placeholders or unresolved discrepancies were found in this increment.

| Repository | Branch | HEAD before and after | Working tree |
| --- | --- | --- | --- |
| `jegprofil-php` | `main` | `3f147d04f4389b95e160fbc831cf64ea12724dfd` | Clean before. Only the website changes and delivery records above are pending. |
| `authenticator` | `release/1.5` | `daa9dd664471f7c52b8f911770a410c6f68e45f9` | Clean before and after |
| `authenticator-v1.5-huawei` | `release/1.5-huawei` | `ed3132db7658e354f0fb810d393ed5973031e349` | Clean before and after |
| `notes` | `release/1.0` | `632190becf0a93b89bb9a159ea16dfd221241f38` | Clean before and after |

## ONE.COM upload order

Only the Supreme Captain uploads. Merge the **17 files (3,569,519 bytes)** listed below directly from `web/dist/` into the corresponding `public_html/` directories. Upload the eight reader files first, followed by the nine pages. Replace matching files only. **Keep destination deletion disabled.** Preserve unrelated server files, Share Monitor backends, hosting configuration and older assets. The full build, reference images, instructions, report and inventories stay outside the upload.

| Order | Path relative to `web/dist/` | Bytes | SHA-256 |
| ---: | --- | ---: | --- |
| 1 | `jm-authenticator/guide/v1.5/reader/Inter-LICENSE.txt` | 4477 | `3b0a5fca3d17942cde889069889dedbbbd075e9b599968c82a95f4d944e9b345` |
| 2 | `jm-authenticator/guide/v1.5/reader/inter-cyrillic-ext-wght-normal.woff2` | 25988 | `3dbdfc81234bd786067d769931f1d0906c68d28680f642b5a3f2de7b46abb0fe` |
| 3 | `jm-authenticator/guide/v1.5/reader/inter-cyrillic-wght-normal.woff2` | 18780 | `1edcfd00add24ab7d3d5615c581ebcfcb05f18490679092d25ed39551dba086c` |
| 4 | `jm-authenticator/guide/v1.5/reader/inter-latin-ext-wght-normal.woff2` | 85164 | `8bfb02595f5ea5b0869793008207c2b3cd9f8bebb4760c53f761c23c5d80b110` |
| 5 | `jm-authenticator/guide/v1.5/reader/inter-latin-wght-normal.woff2` | 48368 | `7607354f1c7c3affaa83d5efbc70b35528d5f4a9d2976f5537c21a5ffc9caa90` |
| 6 | `jm-authenticator/guide/v1.5/reader/inter-vietnamese-wght-normal.woff2` | 10300 | `b3d4ae8f6a279afbc6693def1554dfdd725aa35e3fef0ded09e227c644a858be` |
| 7 | `jm-authenticator/guide/v1.5/reader/reader.css` | 32889 | `7e432a4353038e18f00085f9db8f39d4de9264075a3ac7e216c8f10769652ce7` |
| 8 | `jm-authenticator/guide/v1.5/reader/reader.js` | 30962 | `0aabb9efb93780b664bd7ddcbd2342b9376073daa77496446645c3645741a40c` |
| 9 | `jm-authenticator/guide/v1.5/index.html` | 335877 | `e60f413fb3323f60f057dd41b12c69cea8d9530567ca2d46c012d2485e10f7d9` |
| 10 | `jm-authenticator/guide/v1.5/de/index.html` | 362680 | `d831391d71803fb8b195544155967e386325a98884fd4bae93d044a110566e45` |
| 11 | `jm-authenticator/guide/v1.5/es/index.html` | 357316 | `d3f9fa857177f3041412da5d9524814cfb809591b1b440925924d3f936133e3b` |
| 12 | `jm-authenticator/guide/v1.5/fr/index.html` | 369943 | `8d5e08bbc7cb40df27eb50fcaf559ab7984cc9d3b1b14dbaae7e0c3f14374a19` |
| 13 | `jm-authenticator/guide/v1.5/pt/index.html` | 355352 | `c8db779b54fc12f34ecb1b8d2fee256bc7e1da30f8a57d2a30b101ecd3ee09dd` |
| 14 | `jm-authenticator/guide/v1.5/ru/index.html` | 480247 | `bf589468f4f3f12639ea6bd15df21ca362ab02e7f6140f5481ebb840dc1d778c` |
| 15 | `jm-authenticator/guide/v1.5/vi/index.html` | 382187 | `3a8b3ec373dd304b0a30f142cf07d4b0ac69d635508f866f8b66bafe10bac7fd` |
| 16 | `jm-authenticator/guide/v1.5/zh-Hans/index.html` | 333546 | `f9f227de973586195197b6c2b5edec8fe4273646136e43757d11f39146d83d9d` |
| 17 | `jm-authenticator/guide/v1.5/zh-Hant/index.html` | 335443 | `c7d23bf54d6d27b6e07267d3101a959c2a2e0e2e881be3c472bb3a4a04266fb9` |
