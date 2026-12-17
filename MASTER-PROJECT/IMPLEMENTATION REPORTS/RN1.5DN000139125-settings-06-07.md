# JM Authenticator V1.5 User Guide · Settings 06 and 07

17 December 2026 · jegprofil-php · main · **RN1.5DN000139125** · Prepared for ONE.COM review

[Restoration summary](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#backup-present) · [Automatic Import](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#import-automatic) · [Scan QR Code](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#import-scan)

[Restoration on desktop](../REVIEW/Settings-07/backup-present-1440.png) · [Import content](../REVIEW/Settings-07/import-analysis-1440.png) · [Scanner on tablet](../REVIEW/Settings-07/import-camera-768.png) · [Photo selection on mobile](../REVIEW/Settings-07/import-gallery-390.png) · [All review views](../REVIEW/Settings-07/)

## Changes

- **06.11 and 06.21** explain the analysis above the expandable backup contents. The combined illustration shows all 23 accounts and 30 Secure Cards already present. No records are eligible. Readers can inspect the categories, choose a different backup or tap Done. The table distinguishes an identical saved card from a different card that needs a fresh ID to preserve both versions. Five earlier screen excerpts start at the still-current hierarchy. All 27 numbered subsections and all 40 illustration links remain in place.
- **07.1–07.5** cover the purple Imports control, the complete menu including Keya Authenticator, file detection, the 2FAS example, the import table and selective confirmation. Automatic reads one nonempty file up to 8 MiB. It checks structure, ignores filenames when identifying the format and declines ambiguous input. Compatible JM backups open restoration. The other routes cover supported 2FAS, Ente, Aegis, Bitwarden, Proton, OTP Auth, Stratum and Keya exports. Google migration codes use QR import.
- **07.6–07.10** cover camera, Photos, Files, multiple selection, multipart migration, the combined preview and confirmation. A link reuses the shared account preview and counts. No success screen was simulated. Individual source tutorials and Settings 08 remain outside this change.
- All nine languages include instructions, navigation, captions, alternative text and both sets of localized counters. The Russian and Portuguese 07.5 headings use the correct product name and describe existing accounts in natural language. The table rows retain the exact localized app labels, including the unusual Russian wording for the existing-account count.

## Evidence from the accepted application

The read-only reference was JM Authenticator RN1.5DN000139121. Paths below are relative to that repository.

| Topic | Source and conclusion |
| --- | --- |
| Restoration | `lib/ui/backup_restore_chooser.dart`, `lib/security/backup_restore_preview.dart`, `lib/domain/secure_notebook_restore.dart`. The available total counts accounts plus cards independently of the current selection. Identical cards match both ID and stored content. A different card with a reused ID receives a new ID. |
| Detection | `lib/ui/import_export_accounts_screen.dart`, `lib/ui/automatic_import_screen.dart`, `lib/transfer/automatic_import.dart` and `lib/transfer/transfer_file_picker.dart` establish menu order, file limits and routing. |
| Classification | `lib/transfer/import_account_preview.dart`, `lib/transfer/transfer_accounts.dart` and `lib/ui/import_account_chooser.dart`. Active, trash and invalid or unsupported rows partition the file. Repeated counts every active row in a repeated credential group. Already in JM compares active rows against stored credentials. These counts can overlap. Eligibility counts distinct new credentials. |
| Preview | `lib/ui/import_transfer_screen.dart`, `lib/ui/import_qr_screen.dart` and `lib/transfer/qr_import_session.dart`. A complete set opens review. An exact repeated account scan is ignored. Additional codes can join the preview. Only one representative per eligible credential can be imported, subject to confirmation. |
| Selection limits | `ios/Runner/AppDelegate.swift` requests up to 32 photos. `android/app/src/main/kotlin/com/example/authenticator/MainActivity.kt` takes the lower of 32 and the system maximum on Android 13 and later. Older Android versions request multiple selection and the app rejects batches over 32. Files accepts a single image. |

## Screenshot reconciliation

All 12 new references were used. Filenames follow the two briefs and the order and content of their inline images. The two restoration references arrived with the QR images. The [previous reconciliation](RN1.5DN000139124-settings-06.md) remains the record for earlier batches. The final rows below update only affected prior illustrations.

| Original screenshot | Section | Status | Preparation or reason |
| --- | --- | --- | --- |
| Screenshot 2026-12-17 at 10.00.23.png | 06.21 | Combined | Top of `restore/present.png`, including the full summary. Removed the status and app-return area. |
| Screenshot 2026-12-17 at 10.00.26-2.png | 06.21 | Combined | Lower portion from Backup content through Done. Joined at the 630 px scroll offset with one title and footer. Both original status areas are excluded. |
| IMG_7121.PNG | 07.1 | Used | `settings.png` isolates Backup & Restore through the Imports row. |
| IMG_7122.PNG | 07.1 | Used | `methods.png` keeps the original menu colours and icons. Text includes the off-screen Keya entry. |
| IMG_7123.PNG | 07.2 | Used | `picker.png` retains just the example .2fas row and download icon. All other filenames and folders are excluded. |
| IMG_7124.PNG | 07.3 | Used | `unlock.png` keeps the selected filename, masked password, eye and both controls. |
| IMG_7125.PNG | 07.4 | Used | `analysis.png` preserves the full 3, 3, 0, 3, 0, 0, 0 panel. |
| IMG_7126.PNG | 07.5 | Used | `existing.png` continues below the panel with three example.com accounts, the alternate file action and disabled import. |
| IMG_7130.PNG | 07.6 | Used | `scan.png` retains both sources and omits empty space. |
| IMG_7131.PNG | 07.7 | Used | `camera.png` replaces only the camera view with a labelled plain-text example. Scanner controls and instructions are intact. |
| IMG_7132.PNG | 07.8 | Used | `sources.png` isolates Photos and Files with their original instructions. |
| IMG_7133.PNG | 07.9 | Used | `gallery.png` uses the picker header, selection indicator and bottom controls. Rebuilt the thumbnail area on an empty canvas with three demo codes. Removed all private imagery, original matrices, location text and photographic backgrounds behind controls. |
| IMG_0516.PNG | 06.11, 06.14 | Used | `contents.png` starts at Backup content with 45 selected. |
| IMG_0525.PNG | 06.12 | Used | `available.png` preserves 41 available and the open folder. |
| IMG_0519.PNG | 06.13 | Used | `branch.png` retains the arrows below the summary. |
| IMG_0517.PNG | 06.15 | Used | `cleared.png` preserves the empty selection and filters. |
| IMG_0520.PNG | 06.15 | Used | `partial.png` retains three selected accounts. |
| RN1.5DN000139120-restore-visual-F-already-present.png | 06.21 | Superseded | The new continuous illustration includes the missing summary and preserves the same five categories, actions and outcome. |

## Checks and boundaries

| Verification | Result |
| --- | --- |
| Website | Clean start on `main` at `deb4c2e6fbb84ebd82904d30d72e41f8406a9ecf`. Both versions of `docs/website-registration.txt` read RN1.5DN000139124. One uncommitted increment covers all three changes. |
| Applications | Authenticator `release/1.5` at `bd4d270d2adecf68e6d4297e448a04c36fba689c` and Notes `release/1.0` at `cf1aff2bc6280123bb4b776e3f0db0f9d6658088` clean before and after. No app writes, builds, suites, registration tools or road map changes. |
| Localization | Verified 104 new or revised strings per language in the output, including 16 table labels checked directly against each app catalog. Earlier catalog entries remain identical except the revised 06.21 alternative text. |
| Layout | Chrome 158 and macOS WebKit each passed 72 views across two chapters, nine languages and 1440, 768, 390 and 320 CSS px. No horizontal overflow. All dimensions, proportions, captions, alt text, menu links, headings and counts checked. Phone figures stayed within 320 px and menus and dialogs within 400 px. Additional Chrome spot checks included 934 and 1024 px. |
| Navigation | Direct links, all ten Imports subsections, return links, the settings marker and index, the restoration cross-link, language switching with fragment retained, focus, keyboard and emulated touch passed. All 16 affected images opened at native size and returned to the guide. |
| Limitations | Safari 27.3 refused WebDriver because remote automation was disabled. Settings were left untouched. WebKit engine checks do not constitute a Safari UI or physical-device run. |
| Image privacy | Reviewed the prepared figures and checked staged PNG metadata and visible text. The 16 files carry only image and colour data. Vision decoded the scanner code and all three replacement thumbnails from the staged images. All four contained exactly **JM AUTHENTICATOR — USER GUIDE DEMONSTRATION**. No other QR codes were detected in those 16 images. |
| Build | `npm run build` in `web/` produced 313 files in `web/build/`, including six byte-verified PHP components. Of the original 303 paths, 287 are unchanged, 16 changed and none disappeared. Ten images were added. `git diff --check` passed. |
| Production comparison | The Captain confirmed RN1.5DN000139124 published. GET comparisons with https://jegprofil.info matched all 36 initial staged SHA-256 values. All 150 shared or unchanged dependencies checked matched the server. All ten new image paths returned 404 before upload. The 20 confirmed published files outside the change were removed only from local staging. There were no pending differences to carry over. |

## ONE.COM upload inventory

**Ready for the Captain’s review.** 26 files, 6,634,410 bytes, all verified against the separate production build and all referenced by the guide. Each inventory line gives SHA-256 and the exact server-relative path. Only the following three blocks are for upload.

Supreme Captain, merge the listed files directly from `web/dist/` into the corresponding `public_html/` directories. Replace matching files only. Preserve unrelated files, Share Monitor backends, hosting configuration and older assets. Keep destination deletion disabled.

### 1 · Images

The first ten paths are new. The six restoration paths are replacements.

```text
9c984810b2d16b0093b528d77a55a78c68f9d77a3f355beee0bf81176ad63024  jm-authenticator/guide/images/v1.5/settings/imports/analysis.png
b8a1582313d7fbc5316043cdc25f1d9b2b5ca83903dc1af3730d0d3003b5133d  jm-authenticator/guide/images/v1.5/settings/imports/camera.png
513986b1e30283e41737730361321af264faa832a2fcd5adf84988873d11e26b  jm-authenticator/guide/images/v1.5/settings/imports/existing.png
60c9fc42a056a28f67730b3eea0b02a80d1232e3cf8e076815674b3309fc709d  jm-authenticator/guide/images/v1.5/settings/imports/gallery.png
3859bba1971ca69b36878cb939903857a92afb9f6f57ae6c429481b5dd94f545  jm-authenticator/guide/images/v1.5/settings/imports/methods.png
4922c80a615dec4af51812e32502aad3d8a13fd70a4aadb93b7da4ff36771ea2  jm-authenticator/guide/images/v1.5/settings/imports/picker.png
ebfd4dcf96cecfdb18d7d8fc3ea7930e777ac8827b261040172dd282efd035d0  jm-authenticator/guide/images/v1.5/settings/imports/scan.png
edb4be3e1d472eaaaefcf7be2b711f31f8d849c6c830ac087345c8890de15a12  jm-authenticator/guide/images/v1.5/settings/imports/settings.png
e4d56f2bd8643a917a9c029651ae537dca4d5efc51203f59c000f3933bceeba9  jm-authenticator/guide/images/v1.5/settings/imports/sources.png
84feea3ad846b999ddb63b35d776ecaecf8088bb3c8f8445e802e45f29c6ecfa  jm-authenticator/guide/images/v1.5/settings/imports/unlock.png
bd595357de3415e5026c47267dd239acf34cb2866d60865ba815b3f63495e02e  jm-authenticator/guide/images/v1.5/settings/restore/available.png
015b5c3a89dd24959477b1f5e2347db6ea630a0e3ee4711deb5a31468e4b1ab3  jm-authenticator/guide/images/v1.5/settings/restore/branch.png
2bd93ffb3ce20526032e560e771716fd204eaa370078158b6075417bed23a3f6  jm-authenticator/guide/images/v1.5/settings/restore/cleared.png
3b63bd6def872f31016a988a47902cd023b37ffaf655f18364a907f5b57e5aab  jm-authenticator/guide/images/v1.5/settings/restore/contents.png
b681f1d6777ef7c37f3e6c45ab80c5bc79be37fe08b2d238b8766e5c9a818fbb  jm-authenticator/guide/images/v1.5/settings/restore/partial.png
29554295c31923305cea6bb27f464a499ad65037dc4f67b3768252573e0dad06  jm-authenticator/guide/images/v1.5/settings/restore/present.png
```

### 2 · Shared stylesheet

One replacement. No scripts need uploading.

```text
b7551d95f5578575a0da215038b6b4115e24c91b8e1ed696b6cc73c8723e7d8d  jm-authenticator/guide/shared/security.css
```

### 3 · Localized HTML

Nine replacements. Upload these last.

```text
48c6a12d45b916761f1cc3200d82f9a885aecb167679077ecee7c42cd9ffb8d3  jm-authenticator/guide/v1.5/de/index.html
cfd89cdbf25786c432532c61c0fe88c14cf10b1077d2017eb20d43a144c85813  jm-authenticator/guide/v1.5/es/index.html
0c4d0722c6c946f8eb36fd687a379791231985a000949fbfb826908911bc6c09  jm-authenticator/guide/v1.5/fr/index.html
343186fded9e7005c1f981cab8569bac1306911e33f7d3501dd0c1896fbb6a79  jm-authenticator/guide/v1.5/index.html
7fe1ed5797d2f51f977ef8e69a889c8e8290f7c590a78b7a5919f3dafcc74e9b  jm-authenticator/guide/v1.5/pt/index.html
9191632bc89fbab4a8232ba0268a88780d5e7ffcfc8e46cfdb34d75d0efd2be1  jm-authenticator/guide/v1.5/ru/index.html
a2f6d9599d8aae252fdaa8e6a20d7a1065590b2e667cb96367cbcf1285f335b2  jm-authenticator/guide/v1.5/vi/index.html
11211ccf4c4a4eab3f81ac01ac1c0be965ed21fa9c89262612342fc507bbb24c  jm-authenticator/guide/v1.5/zh-Hans/index.html
1f61018596436d82a794223e8eeb447f8ea0f1ad1e6b3730d4781a90e997c4c3  jm-authenticator/guide/v1.5/zh-Hant/index.html
```

**Held back.** Original private images, review material, catalogs, source code, registration, reports, unchanged dependencies and the full build stay out of the upload. No new drafts or placeholders. Existing indexing and publication safeguards are preserved. No unresolved inventory differences. No commit, push or publication.

## Initial staging record for audit only

All 36 paths below were already published. These hashes record the state before implementation. They are excluded from the upload instructions above.

```text
ec81536855e62efc0b38d177dcc65b976201e4496bf788a3d5db3b4e68669923  jm-authenticator/guide/images/v1.5/settings/history/collapsed.png
9923f12832522ce820c8f74b99c2f2c05082a5f241cf09f20139a16a4ae16d01  jm-authenticator/guide/images/v1.5/settings/history/entry-menu.png
7473d6b1b0d21166aa7f477bfa144bd230d82a4147720adf6a254cbe74529886  jm-authenticator/guide/images/v1.5/settings/history/expanded.png
610023e768af9a4e4a47c5320ea560d51d296ab121016aae804811c3b057c6d4  jm-authenticator/guide/images/v1.5/settings/history/external-only.png
990edbe10e3f2b98595cead6f6e613030fe54b040656f7fe7ebdff75150fe02f  jm-authenticator/guide/images/v1.5/settings/history/internal-only.png
7232d8460f98370f7708b9d6afb77a4ba0ed44985f2a6dec21162e5a6345d24b  jm-authenticator/guide/images/v1.5/settings/history/manage.png
c0f3b98b205f0236ded86f7506032420699f3a5be98f6cc53fc30339c825eeb6  jm-authenticator/guide/images/v1.5/settings/history/remove-entries.png
ee3320f37477ad2b147e9596ddc8a29b603ec3bdcf31caddeb19a03948c9a706  jm-authenticator/guide/images/v1.5/settings/history/safety.png
41777f73dea2899652b91a96b5785ed2e8bd03cb0ee6ef4e4b833ab40cf8250e  jm-authenticator/guide/images/v1.5/settings/history/select-both.png
4a1b9eb669c260b3413f45439ddfda01514e4f72fcd90067be1733b70dc72d09  jm-authenticator/guide/images/v1.5/settings/history/select-none.png
68ed8af9e49662ab6995972fe8e68cb8a02458feddbb4de8ff992bf5bf3a4c47  jm-authenticator/guide/images/v1.5/settings/restore/account.png
25b2fae932d9c08ad3a1d4c9c3335465f4b43181a724e61061e970a42fcba6dc  jm-authenticator/guide/images/v1.5/settings/restore/available.png
8f646cf96ba41489370160e19c5f0753b053623a26008e3ed2a051bd84247549  jm-authenticator/guide/images/v1.5/settings/restore/branch.png
e873908405f3925dde5b1eef628cc59977291a1e3ab7e4c1d1fa612a7e9231e7  jm-authenticator/guide/images/v1.5/settings/restore/card.png
8aa6c929ab7ead515d314d863df83fbbdd920581e06467d1ccdeb2e1e97164dc  jm-authenticator/guide/images/v1.5/settings/restore/cleared.png
60d56e0ff6691a484ff1e133b728d47994b334b24fc709c3ce819ca5620eccad  jm-authenticator/guide/images/v1.5/settings/restore/confirmation.png
20b542925a5fd1c7f2726a98dd254a20ee60cd2d017f946c7383c6fee1a038c6  jm-authenticator/guide/images/v1.5/settings/restore/contents.png
00410cbe859025b186cfcccd4f7330c9ddae2c4b9c36dbff1329b8811dda2611  jm-authenticator/guide/images/v1.5/settings/restore/folders.png
b00ce694f75a794f7710b05c8614711ffe1985f9a183ff42be80ea38917287bb  jm-authenticator/guide/images/v1.5/settings/restore/parent.png
72c4e89ebe4697f3406d9bb3710b227af7ef895e95b89665dd138db6977dfa1e  jm-authenticator/guide/images/v1.5/settings/restore/partial.png
a73689605885b0c0f5fec9db503a684da87dca26e347fa77c0d337c3d6eb369c  jm-authenticator/guide/images/v1.5/settings/restore/picker.png
7a08f783a22a132f269caf2cfef30e92185ac3c82fc4b236d18e9de69b798278  jm-authenticator/guide/images/v1.5/settings/restore/present.png
370cbe3152e450bd0de7df8697c8adf9614fc07d1de4a3a237304f587a668bff  jm-authenticator/guide/images/v1.5/settings/restore/result.png
0f4aecd8aa66e61f21dcb28c303e8c1cec124f3d47a60cb5dc7a3527d2888668  jm-authenticator/guide/images/v1.5/settings/restore/review.png
8ccfd06f9d7adc1c3888536d2931e092ae7d3c59824d6b34313b9faf174535e7  jm-authenticator/guide/images/v1.5/settings/restore/symbols.png
49c767c785a2f86b3f50287e1d50a1e3bdf9c195102a90e3c56dc0d3ae5ac557  jm-authenticator/guide/images/v1.5/settings/restore/unlock.png
c9d1571c0f8f63275886b885bcbef686f4d5a56af3aec2ca82a4101624d814f3  jm-authenticator/guide/shared/security.css
1ede9df596a1afae0abfaf0ebe1a437f1be2f3cf93b8833a5d89c88390234d0c  jm-authenticator/guide/v1.5/de/index.html
b2bfdb70dd0373c8200cc53396f33f9033c30d727cda4e5bc13561bc03f785c8  jm-authenticator/guide/v1.5/es/index.html
750c7f342c05c04f4883130b379a6df25fc9b5770d0315de89c18dd960097b1e  jm-authenticator/guide/v1.5/fr/index.html
ce3f959885f1addc01b8df180cc9e6bd7a724d4c4ea51f7ff1170583616cb7e6  jm-authenticator/guide/v1.5/index.html
1fe50d57f0d408fcd482de1143765c62cb548a2a70f397c8f1cc51c39ee9c9d5  jm-authenticator/guide/v1.5/pt/index.html
25f72bd2d756d32e3b8a1dea78dc5e4fb08262ecc07652b0b7757c9da7337591  jm-authenticator/guide/v1.5/ru/index.html
ce2b935c3663575daec1bfcb8d41b98ca0c1a029e3c6366f9b9e7e596c0e32e5  jm-authenticator/guide/v1.5/vi/index.html
4d8d81d0cfefa785f49177e4b21e04a44be498f86ab2faeb8d42e6fb076400d8  jm-authenticator/guide/v1.5/zh-Hans/index.html
687e32e0e9dfb3bdb1c2351581c3ed2dfb9fae9066298278f7597aa8508ae1e5  jm-authenticator/guide/v1.5/zh-Hant/index.html
```
