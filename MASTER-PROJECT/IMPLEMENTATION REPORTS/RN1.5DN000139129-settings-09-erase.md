# JM Authenticator V1.5 User Guide · Settings 09 · Erase All Data

17 December 2026 · jegprofil-php · **RN1.5DN000139129** · Ready for manual ONE.COM upload

[Open Settings 09](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-erase) · [Review the final warning](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#erase-confirm) · [Upload order and SHA-256 checksums](./RN1.5DN000139129-settings-09-erase.sha256)

## ONE.COM handoff

**19 files** in `web/dist/`. Supreme Captain, merge the listed files directly from `web/dist/` into the corresponding server directories under `public_html/`. Replace matching files only. Preserve unrelated files, Share Monitor backends, hosting configuration, routing and older assets. **Keep destination deletion disabled.**

Upload the nine PNGs first, then the shared stylesheet and finally the nine guide pages. The table gives paths relative to `web/dist/` in upload order. Only the Supreme Captain publishes.

| Order | File | SHA-256 |
| ---: | --- | --- |
| 1 | `jm-authenticator/guide/images/v1.5/settings/erase/access.png` | `29789e053eeceb41aa2367ba8f7a92b3d66d59905bacd60c9f58621c1343ed2f` |
| 2 | `jm-authenticator/guide/images/v1.5/settings/erase/review.png` | `65d52a21d4bd53f41a8090862230b0905e525c7cb2c90ae1caa813497763ed5b` |
| 3 | `jm-authenticator/guide/images/v1.5/settings/erase/option.png` | `089ca14fb0b72f769459b4dfa1cfa3b2defc8fd20b32df88ae8307dd6d09dd45` |
| 4 | `jm-authenticator/guide/images/v1.5/settings/erase/create.png` | `a74432a1732be4996940ed205c93d90ac7256f42a04a066de68a7aecb5c225c6` |
| 5 | `jm-authenticator/guide/images/v1.5/settings/erase/save.png` | `07d3391156c95436e3f22989ae0d76f378c64a78257ed934f4408b0bc08ec3a5` |
| 6 | `jm-authenticator/guide/images/v1.5/settings/erase/saved.png` | `876e4a38e17e00e5209757ad28b433bf47f68ed4ac21777c72e6934846458bef` |
| 7 | `jm-authenticator/guide/images/v1.5/settings/erase/confirm.png` | `69e7602fcc23bb7fa0972df9a20e0acdbfd5750d18d0659790ffab195649c193` |
| 8 | `jm-authenticator/guide/images/v1.5/settings/erase/success.png` | `a737712980deab2212be5603c578b7ddd6ca61d3b5decf9ad4e553d19ec862e8` |
| 9 | `jm-authenticator/guide/images/v1.5/settings/erase/home.png` | `03154d67d61524831fb4056dd277896581e88d620b6c2c0849680a50c3d9ba57` |
| 10 | `jm-authenticator/guide/shared/security.css` | `327457cfd10efc54dfc909a0547dfd2e19b7472d1ef8498691f66369de6bff70` |
| 11 | `jm-authenticator/guide/v1.5/index.html` | `052801f657d17dd890b76528e29467869202b1eb2259932bcb6cc36ce97f8326` |
| 12 | `jm-authenticator/guide/v1.5/de/index.html` | `4f3aaad683b6354768a6c79b5d2304c30408d80e34edaf1edbe2fc31f6fd15ab` |
| 13 | `jm-authenticator/guide/v1.5/es/index.html` | `1a44d47b17709e7a423638e66a7173b979fd11110254f5e2285fc5eae81ce346` |
| 14 | `jm-authenticator/guide/v1.5/fr/index.html` | `684cea58905b0d3126f352dccdf1c86d4664854f110afad0017b58844e009502` |
| 15 | `jm-authenticator/guide/v1.5/pt/index.html` | `626ce05c17231d5eb5d4bbcd805f6c427eb86ffd4a2c9bcabd65d253eec4ccca` |
| 16 | `jm-authenticator/guide/v1.5/ru/index.html` | `7fd8e5b5caf1ca925c24f0622f8cd5020908b699020e18096a5f8f1207559f00` |
| 17 | `jm-authenticator/guide/v1.5/vi/index.html` | `75bf852c8f8d5935f59ec881af40f147d2df9f721d440d80364700077820a689` |
| 18 | `jm-authenticator/guide/v1.5/zh-Hans/index.html` | `24af64eef8a2d3ad9f93555a992b4d3fffa39d1e744eb5f19ca6fa014185a711` |
| 19 | `jm-authenticator/guide/v1.5/zh-Hant/index.html` | `8bf0ff2e1470392665f69e666883cf9133ebbeaa46032a8fa4a56643e653b99d` |

Manifest SHA-256 · `e5702ecebbb1eece90f975fe5fc207d80b132251462ee089aa3195c0bf32c4e6`

**Held back** · No pending files, drafts, placeholders or unresolved discrepancies in this increment. Keep source files, language catalogs, the registration, reports, checksums, review captures and the separate full build local. The ten already published 2FAS PNGs remain in the website source and full build. Leave their server copies in place.

## Local previews

The links use the production preview at `127.0.0.1:4173`. To restart it locally, run `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort` in `web/`. The saved PNGs open offline. They show full sections at each width, so longer mobile examples can extend beyond one viewport.

| Section | Chrome desktop | Chrome tablet | Chrome phone |
| --- | --- | --- | --- |
| [Chapter index](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-erase) | [1440 px](../REVIEW/Settings-09/erase-index-1440.png) | [768 px](../REVIEW/Settings-09/erase-index-768.png) | [390 px](../REVIEW/Settings-09/erase-index-390.png) |
| [09.1 · Open Erase All Data](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#erase-access) | [1440 px](../REVIEW/Settings-09/erase-access-1440.png) | [768 px](../REVIEW/Settings-09/erase-access-768.png) | [390 px](../REVIEW/Settings-09/erase-access-390.png) |
| [09.2 · Review what will be erased](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#erase-review) | [1440 px](../REVIEW/Settings-09/erase-review-1440.png) | [768 px](../REVIEW/Settings-09/erase-review-768.png) | [390 px](../REVIEW/Settings-09/erase-review-390.png) |
| [09.3 · Decide whether to back up first](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#erase-option) | [1440 px](../REVIEW/Settings-09/erase-option-1440.png) | [768 px](../REVIEW/Settings-09/erase-option-768.png) | [390 px](../REVIEW/Settings-09/erase-option-390.png) |
| [09.4 · Create the encrypted backup](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#erase-create) | [1440 px](../REVIEW/Settings-09/erase-create-1440.png) | [768 px](../REVIEW/Settings-09/erase-create-768.png) | [390 px](../REVIEW/Settings-09/erase-create-390.png) |
| [09.5 · Save your external backup](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#erase-save) | [1440 px](../REVIEW/Settings-09/erase-save-1440.png) | [768 px](../REVIEW/Settings-09/erase-save-768.png) | [390 px](../REVIEW/Settings-09/erase-save-390.png) |
| [09.6 · Backup created successfully](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#erase-saved) | [1440 px](../REVIEW/Settings-09/erase-saved-1440.png) | [768 px](../REVIEW/Settings-09/erase-saved-768.png) | [390 px](../REVIEW/Settings-09/erase-saved-390.png) |
| [09.7 · Confirm permanent deletion](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#erase-confirm) | [1440 px](../REVIEW/Settings-09/erase-confirm-1440.png) | [768 px](../REVIEW/Settings-09/erase-confirm-768.png) | [390 px](../REVIEW/Settings-09/erase-confirm-390.png) |
| [09.8 · Check that the data was erased](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#erase-success) | [1440 px](../REVIEW/Settings-09/erase-success-1440.png) | [768 px](../REVIEW/Settings-09/erase-success-768.png) | [390 px](../REVIEW/Settings-09/erase-success-390.png) |
| [09.9 · Return to the empty Home screen](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#erase-home) | [1440 px](../REVIEW/Settings-09/erase-home-1440.png) | [768 px](../REVIEW/Settings-09/erase-home-768.png) | [390 px](../REVIEW/Settings-09/erase-home-390.png) |

| Language | Interactive chapter | Warning | Recovery | WebKit warning preview |
| --- | --- | --- | --- | --- |
| English | [09](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-erase) | [09.7](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#erase-confirm) | [06.9](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#backup-restore) | [1440 px](../REVIEW/Settings-09/webkit-en-confirm-1440.png) |
| Deutsch | [09](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/de/#settings-entry-erase) | [09.7](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/de/#erase-confirm) | [06.9](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/de/#backup-restore) | [768 px](../REVIEW/Settings-09/webkit-de-confirm-768.png) |
| Español | [09](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/es/#settings-entry-erase) | [09.7](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/es/#erase-confirm) | [06.9](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/es/#backup-restore) | [390 px](../REVIEW/Settings-09/webkit-es-confirm-390.png) |
| Français | [09](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/fr/#settings-entry-erase) | [09.7](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/fr/#erase-confirm) | [06.9](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/fr/#backup-restore) | [1440 px](../REVIEW/Settings-09/webkit-fr-confirm-1440.png) |
| Português | [09](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/pt/#settings-entry-erase) | [09.7](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/pt/#erase-confirm) | [06.9](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/pt/#backup-restore) | [768 px](../REVIEW/Settings-09/webkit-pt-confirm-768.png) |
| Русский | [09](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/ru/#settings-entry-erase) | [09.7](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/ru/#erase-confirm) | [06.9](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/ru/#backup-restore) | [390 px](../REVIEW/Settings-09/webkit-ru-confirm-390.png) |
| Tiếng Việt | [09](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/vi/#settings-entry-erase) | [09.7](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/vi/#erase-confirm) | [06.9](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/vi/#backup-restore) | [1440 px](../REVIEW/Settings-09/webkit-vi-confirm-1440.png) |
| 简体中文 | [09](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hans/#settings-entry-erase) | [09.7](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hans/#erase-confirm) | [06.9](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hans/#backup-restore) | [768 px](../REVIEW/Settings-09/webkit-zh-Hans-confirm-768.png) |
| 繁體中文 | [09](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hant/#settings-entry-erase) | [09.7](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hant/#erase-confirm) | [06.9](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hant/#backup-restore) | [390 px](../REVIEW/Settings-09/webkit-zh-Hant-confirm-390.png) |

## What changed

The Settings index and marker 9 now open a full chapter with nine linked sections in every edition. The navigation, headings, examples, table, warnings, captions and alternative text follow the selected guide language. Screenshots retain the supplied English interface. The chapter distinguishes the first set of counters from the eight accounts in [the 2FAS example in 07.18](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#import-home). Readers can jump to [06.2 for full backups](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#backup-full), [06.9 for restoration](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#backup-restore) or [Add account](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#home-control-add).

The initial warning covers permanent local erasure. The counter table explains each record type. The guide distinguishes existing backups, Backup History and settings from the data removed. Both 09.2 and 09.7 highlight the loss of My Icons. Icons assigned to records are retained in the backup, while the reusable collection is excluded.

Website changes are confined to the registration in `docs/website-registration.txt`, `web/guide-settings.js`, the new `web/guide-erase.js`, the V1.5 catalogs, shared `security.css`, nine public guide images and the local delivery material. The website registration advanced once from RN1.5DN000139128. No application registration tool ran. Settings 10 was left untouched.

## Application source review

Read-only review of the JM Authenticator release/1.5 source at `de71c1810156d76ae85ebc895e0466a9c5949dff` covered the following behavior.

- `lib/ui/settings_screen.dart` and `lib/ui/erase_data_screen.dart` place the command under Data Management. The switch starts on. Back Up & Erase opens a full encrypted backup. Cancelling leaves local data intact.
- `lib/ui/export_backup_screen.dart`, `lib/ui/backup_completion_dialog.dart` and `lib/state/app_controller.dart` require a saved, verified backup and history entry when backup is enabled. Verification reads the file back, decrypts it and compares its contents with the snapshot. OK acknowledges the receipt. At this point all local records remain.
- Turning the switch off changes the first action to Erase All Data. It skips backup setup, password, destination and receipt. After authentication, the final dialog warns that no new recovery backup will be made. It shows no backup filename or destination. No extra screenshots or prompts were invented.
- Both paths call `authorizeDataErase` before showing the final confirmation. `lib/security/device_authentication.dart` allows biometrics or a device credential when offered. Cancelling or failing this authentication preserves local records. The final Cancel also keeps a completed backup. Only the final Erase All Data permits the local deletion to proceed.
- `lib/storage/portable_state_store.dart` retains the built-in categories and protected Default folders. Done closes the erase screen and returns to Settings. Returning to Home shows five zero counts in this example.
- The nine app language catalogs supplied the exact labels. Portuguese uses “Backup externa (recomendada)” and “Criar backup criptografada”. The Russian receipt calls the account total “Счета”. These labels are quoted as displayed, with the Russian count explained in context.

## Image and privacy review

| Step | Original | Sanitized full-size image | Visible content |
| --- | --- | --- | --- |
| 09.1 | IMG_7146.PNG | [access.png](../../web/public/jm-authenticator/guide/images/v1.5/settings/erase/access.png) · 1290 × 2796 | Data Management in Settings |
| 09.2 | IMG_7147.PNG | [review.png](../../web/public/jm-authenticator/guide/images/v1.5/settings/erase/review.png) · 1290 × 2796 | 23 accounts, 30 cards, 12 custom categories and 3 custom tags |
| 09.3 | IMG_0573.PNG | [option.png](../../web/public/jm-authenticator/guide/images/v1.5/settings/erase/option.png) · 1125 × 2436 | 8 imported accounts, backup on |
| 09.4 | IMG_0574.PNG | [create.png](../../web/public/jm-authenticator/guide/images/v1.5/settings/erase/create.png) · 1125 × 2436 | Both password entries masked |
| 09.5 | IMG_0575.PNG | [save.png](../../web/public/jm-authenticator/guide/images/v1.5/settings/erase/save.png) · 1125 × 2436 | External folder guidance |
| 09.6 | IMG_0576.PNG | [saved.png](../../web/public/jm-authenticator/guide/images/v1.5/settings/erase/saved.png) · 1125 × 2436 | Backup receipt for 8 accounts |
| 09.7 | IMG_0577.PNG | [confirm.png](../../web/public/jm-authenticator/guide/images/v1.5/settings/erase/confirm.png) · 1125 × 2436 | Final warning and both choices |
| 09.8 | IMG_0578.PNG | [success.png](../../web/public/jm-authenticator/guide/images/v1.5/settings/erase/success.png) · 1125 × 2436 | Local deletion confirmed |
| 09.9 | IMG_0579.PNG | [home.png](../../web/public/jm-authenticator/guide/images/v1.5/settings/erase/home.png) · 1125 × 2436 | Five empty categories and Default folders |

The supplied screens show aggregate counts, generic app labels, the example file JM-Auth-test.jmvault and folder JM BACKUPS. Both password entries remain masked. No readable passwords, account identifiers, scannable codes or private storage paths were visible. EXIF, text and physical-resolution chunks were stripped. Only PNG structure, color information and the original compressed pixels remain. Each image stream matches its original. No original file hash occurs in the production build.

Previews use at most 224 CSS pixels. Four previews focus on the relevant part of a longer screen. Opening any of the nine images shows the complete sanitized PNG at its original resolution.

## Verification

- Chrome 158.0.8127.108 and WebKit 27.2 each covered the nine languages at 1440 × 997, 768 × 1024, 390 × 844 and 320 × 640. All 72 layouts passed checks for visible overflow, overlap, image loading, localized headings, captions, alt text, counter values, receipt details and warning placement. At narrow widths the table header is visually hidden, with each counter and its explanation stacked. WebKit reported internal widths for the clipped header cells. The visible rows fit, including at 320 px.
- Both engines followed the Settings index and image marker, all nine section and return links, the no-backup shortcut and the related guide links in every language. Checks included keyboard activation, emulated taps, heading focus and changing languages at 09.7. All 162 full-image openings returned the expected natural dimensions and allowed navigation back to the chapter.
- Each catalog adds 74 strings and preserves every earlier entry. The nine pages match their published counterparts outside Settings 09, its placement whitespace and the stylesheet version parameter. Settings 01–08, subsequent entries, draft notices and indexing safeguards are unchanged.
- `npm run build` in `web/` generated 348 files in `web/build/`, up from 339. All six PHP files matched the explicit deployment allowlist and their sources. The only build changes were the 19 files above. Every path and byte in `web/dist/` was compared with the production output and independently checked against the manifest.
- Verification used local browser previews and read-only source inspection. No physical-device deletion, application test or project test suite ran. No commit, push, merge, server change or publication was performed.

## Repository and publication evidence

| Repository | Branch | HEAD before and after | Initial state | Final state |
| --- | --- | --- | --- | --- |
| jegprofil-php | main | `d0ffb428e41ba00df82661ee3ee539b3d49bc8a3` | Clean | Website changes only |
| authenticator | release/1.5 | `de71c1810156d76ae85ebc895e0466a9c5949dff` | Clean | Clean |
| notes | release/1.0 | `632190becf0a93b89bb9a159ea16dfd221241f38` | Clean | Clean |
| authenticator-v1.5-huawei | release/1.5-huawei | `aef873375a980e8f12c2468abd5f0e31496bb7bd` | Clean | Clean |

The confirmed publication baseline was **RN1.5DN000139128**. Before editing, the 20 files in `web/dist/` matched the [previous ordered inventory](./RN1.5DN000139128-settings-07-imports.sha256), prior build and live HTTPS responses from jegprofil.info by SHA-256. No earlier upload was outstanding. In total, 202 existing paths matched the published bytes, including the two JavaScript dependencies loaded by navigation. All nine new image paths returned HTTP 404. Initial rate limits were resolved by repeating requests at a slower pace.

The nine new PNGs were added directly to `web/dist/`. The ten replacement files retain the approved content. Only the ten 2FAS images verified as unchanged in source, build and live publication were excluded from the new local increment. No pending file was discarded.

### Prior inventory for comparison only

These are the initial hashes, separate from the upload list above.

```text
6709ccab6d54f8bd47bd4dffe52a7ef37eaad1201522521cf0455bd67800a2c5  jm-authenticator/guide/images/v1.5/settings/imports/twofas-confirm.png
d0be839b3c977e63bbaea47824e6a62efb7ebb88b1cceccee8faec982c84ad4b  jm-authenticator/guide/images/v1.5/settings/imports/twofas-file.png
404305f41d7a92f6f61d5b85546c9834c117ac10db11d79f72defffe4d23ff81  jm-authenticator/guide/images/v1.5/settings/imports/twofas-home.png
915ea4dcd2a81ab3a3f8f0f503e695a58a5ee757b0d629049dd1a7aa102b63dc  jm-authenticator/guide/images/v1.5/settings/imports/twofas-list.png
74ede0d6201b4726447e41cbb7469b85aa1572a6560de637843ff23079689c9c  jm-authenticator/guide/images/v1.5/settings/imports/twofas-password.png
4390741169b947d3f928245ceba9817353dfc46a17d20f762098bb87549f30b8  jm-authenticator/guide/images/v1.5/settings/imports/twofas-result.png
47aadc8783729edbbd9783d39b6c152617b5f4d8898eb95fe4fafc936c192657  jm-authenticator/guide/images/v1.5/settings/imports/twofas-selection.png
81eb75524650d8786486de0cc68e360975c3296edc526f455f2b4b4c3058041f  jm-authenticator/guide/images/v1.5/settings/imports/twofas-source.png
8d5c35cce6c5ab878148d1e3fbde4e4571deb45bb3cd07a31de9e8eb7aefd01b  jm-authenticator/guide/images/v1.5/settings/imports/twofas-summary.png
7c8f7212a2ef71cdc0ad746ee1f1d527284f5bd7e29cead2d63e46caad995299  jm-authenticator/guide/images/v1.5/settings/imports/twofas-unlock.png
dcc0b3f733bdf62a4736b9e336196db4f25037488448d213d2e3c688fcf25682  jm-authenticator/guide/shared/security.css
983de612b13a1cc2351ebd063387c9140fa7d0360e33087da86a826174f21a78  jm-authenticator/guide/v1.5/de/index.html
083b5f2c07c1ea05f819728379a878fe6e6ca5974d607987b4c2255ba1fdc75e  jm-authenticator/guide/v1.5/es/index.html
2bc24d772c8660333d9c40a5006c7d9e27e8dd68c95105077e2eab14f4baa649  jm-authenticator/guide/v1.5/fr/index.html
620d2fbe4c3e0a9e28d7cc677d8c115478c7b71a88a2e63a74148b832ea1a7b9  jm-authenticator/guide/v1.5/index.html
30955dddcacad6ca94939fdac1272f75653bd7da87de3878ae4d76e4c933260f  jm-authenticator/guide/v1.5/pt/index.html
9cd929c21f804436b20717f3d56575d07f6f58767d6f51f8c476965dc5c610df  jm-authenticator/guide/v1.5/ru/index.html
633ab8202efcfd46678963293caf8292c9c1aeee8ca4e94c9c2457a5f0f7e1f9  jm-authenticator/guide/v1.5/vi/index.html
6965455f03324287e1a1cf78e5ea9a004de3953a1500969bb52c15d3344f0803  jm-authenticator/guide/v1.5/zh-Hans/index.html
55b4e84ec03b9faa1dad71909bc43acb54f4fdc206b765dafd7e7e0942f115dd  jm-authenticator/guide/v1.5/zh-Hant/index.html
```
