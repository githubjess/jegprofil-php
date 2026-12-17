# JM Authenticator V1.5 User Guide · Settings 08 · JM Secure Transfer · Part 1

17 December 2026 · jegprofil-php · Ready for manual ONE.COM upload

Development registration: RN1.5DN000139126

[Chapter](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-transfer) · [Pairing](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#transfer-pair) · [Compare codes](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#transfer-compare) · [Receipt and retention](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#transfer-complete) · [Review](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#transfer-review)

[English](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#settings-entry-transfer) · [German](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/de/#settings-entry-transfer) · [Spanish](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/es/#settings-entry-transfer) · [French](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/fr/#settings-entry-transfer) · [Portuguese](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/pt/#settings-entry-transfer) · [Russian](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/ru/#settings-entry-transfer) · [Vietnamese](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/vi/#settings-entry-transfer) · [Simplified Chinese](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hans/#settings-entry-transfer) · [Traditional Chinese](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/zh-Hant/#settings-entry-transfer)

[Desktop comparison](../REVIEW/Settings-08/transfer-compare-1440.png) · [Tablet review](../REVIEW/Settings-08/transfer-review-768.png) · [Phone pairing](../REVIEW/Settings-08/transfer-pair-390.png) · [All ten local review captures](../REVIEW/Settings-08/)

## Scope and registration

The existing Settings entry and marker 08 now open a full chapter with ten linked subsections. A single Local Wi-Fi example follows the sender from setup through the receiver’s review. Steps 08.5, 08.7 and 08.9 show both roles side by side from 720 CSS pixels and in sender-first order below that width. Step 08.8 uses the actual counts. No intermediate screenshot was created. Step 08.10 ends with the verified summary. No selection or final import screens, future notices or placeholders were added.

Home Screen and Settings 01–07 were preserved, including all 27 backup and ten import subsections. Settings 07 remains open. The dedicated 2FAS example, revised backup organisation and Part 2 remain outside this delivery.

Rule 34 comparison before editing found RN1.5DN000139125 in both the working website and commit `91ef3fb`. The website received one increment in `docs/website-registration.txt`. The final review retained that single pending increment. The production build and upload files contain no application registration changes. No commit, push or publication was performed by this mission.

Source files include `web/guide-settings.js`, `web/guide-transfer.js`, the shared `security.css`, nine V1.5 catalogues and twelve sanitised images. The existing guide renderer, image links, navigation code, build pipeline and PHP allowlist remain in use.

## Source verification and repository boundaries

| Repository | Before | At delivery |
| --- | --- | --- |
| Website | Main at `91ef3fb`, Settings 08 changes already in progress at the start of the final review | Same HEAD, website implementation and local review files uncommitted |
| JM Authenticator | Clean release/1.5 at `170eda9` at the start of final review | Same HEAD and clean. Independent backup organisation work preserved. |
| JM Notes | Clean release/1.0 at `cf1aff2` | Same HEAD and clean |

The separate Huawei worktree also remained clean at `7ebf031`. Only read-only source and Git inspection took place in the application repositories. No app build, test, formatter, file edits or registration tools ran there. The independent backup work did not change the transfer protocol or timing used in this chapter.

| V1.5 evidence in JM Authenticator | Reader-facing behaviour |
| --- | --- |
| `lib/ui/secure_transfer_screen.dart` selection, method controls and scan flow, Android manifest, iOS permission prompts and the nine `lib/l10n/app_*.arb` catalogues | Both devices open Settings → JM Secure Transfer. Bluetooth LE works nearby without shared Wi-Fi and requires Bluetooth access. Older Android versions may request location for scanning. Local Wi-Fi uses the same network and local access when prompted. The sender selects content and a method. The receiver scans the sender’s pairing QR with camera permission. |
| `lib/security/secure_vault.dart` captureTransfer and _projectOrganization | All accounts, cards and supported organisation can travel together. Preferences stay behind. With the switch off, the sender selects at least one account, card, category or tag. Selecting a category or tag does not select its accounts or cards. Selected accounts include their categories and tags. Categories include their assigned tags. Selected cards carry their folder paths and retain links only to accounts included in the transfer. |
| `lib/security/transfer/transfer_connection.dart` confirmCode and `lib/ui/secure_transfer_screen.dart` _confirmCode, _send and _receive | Compare the full codes and cancel on mismatch. The sender chooses “Codes match · Authorise & Send” and the receiver chooses “Codes match”. Either side can confirm first. Both confirmations must arrive before records are sent. |
| `lib/state/app_controller.dart` ReceivedTransfer, stageReceivedTransfer and `lib/ui/secure_transfer_screen.dart` _receive, _importReceived and lifecycle checks | The five-minute maximum begins when the receiver stages the validated copy, before handoff finishes and the connection closes. Done opens review without resetting the clock. Leaving the app or locking it can clear the copy early. Expiration requires another transfer. Receiving and importing are separate. The sender can disconnect and keeps the originals. |
| `lib/ui/restore_account_chooser.dart`, `lib/ui/restore_backup_screen.dart`, `lib/security/backup_restore_preview.dart`, `lib/domain/secure_notebook_restore.dart` | The summary counts 23 received accounts, 0 already present, 23 new, 30 cards, 30 missing, 0 requiring a new ID and 0 identical. An ID collision with different stored content needs a fresh ID. Matching ID and stored content means an identical card is skipped. Existing accounts remain protected. The organisation panel explains reuse and conflicts. |

## Screenshot reconciliation

The first seven sender images and the first five receiver images were matched in the supplied order. Paths below are relative to `jm-authenticator/guide/images/v1.5/settings/transfer/`. The prepared PNGs are newly encoded excerpts. Image comparisons matched retained rows from each of the 12 originals to its corresponding illustration. All status bars and unused lower screen areas were excluded.

| Chapter | Device and original | Output | Dimensions | Preparation |
| --- | --- | --- | --- | --- |
| 08.1 | Sender IMG_7135.PNG | settings.png | 1218 × 978 | Backup & Restore group including the transfer entry |
| 08.2 | Sender IMG_7136.PNG | roles.png | 1290 × 606 | Both choices in one view |
| 08.3 | Sender IMG_7137.PNG | everything.png | 1290 × 1485 | Switch on, methods unselected, button disabled |
| 08.4 | Sender IMG_7138.PNG | wifi.png | 1290 × 1485 | Local Wi-Fi selected, button enabled |
| 08.5 | Sender IMG_7139.PNG | pairing.png | 1290 × 1602 | Entire source matrix region omitted. A fresh demonstration matrix replaces it. |
| 08.5 | Receiver IMG_0546.PNG | camera.png | 1029 × 1716 | Complete camera permission dialog |
| 08.6 | Receiver IMG_0547.PNG | network.png | 1029 × 1434 | Joined the original explanation and buttons. Removed the entire map, network and device information. |
| 08.7 | Sender IMG_7140.PNG | sender-code.png | 1290 × 1641 | Replaced the original security code and kept both counts and authorisation controls. |
| 08.7 | Receiver IMG_0548.PNG | receiver-code.png | 1125 × 1212 | Replaced the code. Restored the volume-obscured instructions using the same text from the sender at the receiver’s line breaks. Retained the receiver’s own controls. |
| 08.9 | Sender IMG_7141.PNG | sent.png | 1290 × 1350 | Four totals, disconnection, original-data notice and Done |
| 08.9 | Receiver IMG_0549.PNG | received.png | 1125 × 1152 | Four totals, disconnection and Done |
| 08.10 | Receiver IMG_0550.PNG | review.png | 1125 × 1692 | Upper verification panel and all seven counts. Ends before the old selection interface. |

Both comparison images use the fictitious **DEMO-4827**, typeset in the original code position. The example is identified in every language. The pairing notice precedes the illustration, including on mobile. Vision barcode detection on the twelve final upload images found exactly one QR. Its full decoded text matched `JM AUTHENTICATOR — USER GUIDE DEMONSTRATION` exactly. OCR found the fictitious code on both screens. Visual inspection, text checks and PNG metadata inspection found no original code, private map, network or device names, location data or unrelated system overlay. Only image data and colour profile chunks are allowed. No raw captures, pairing credentials or excluded later receiver images entered the website or delivery directory.

## Verification

- `npm run build` inside `web/` completed. The separate `web/build/` contains 325 files. The increment comprises 12 added images and ten replacements. The final wording revision changed only the nine localized pages in the build. All six allowlisted PHP files matched their sources.
- The nine built pages matched the previous versions exactly after isolating Settings 08 and the stylesheet cache key. Existing notices and indexing behaviour were preserved. All 79 added strings per language were supplied in the corresponding catalogue. Each language was checked against 27 app labels, including both confirmation buttons, the completion actions and all seven review counters.
- Chrome 158 passed 72 combinations of nine languages at 1440, 1024, 934, 768, 720, 719, 390 and 320 px. macOS WKWebView passed 36 combinations at 1440, 768, 390 and 320 px. All 108 views had the expected ten headings, ten links, twelve images, three paired steps and correct figures. No missing targets, broken images, distortion, horizontal overflow or reversed roles were found. Phone images stayed within 320 px and cropped images within 400 px.
- In Chrome, each language passed subsection navigation, heading focus, return links, Settings index and marker entry. Switching from English to German retained the comparison step. All twelve linked images opened at native size and returned to the guide. In all nine languages, emulated touch opened both the comparison and review steps at 390 px, and the Enter key returned to the chapter heading.
- These were local browser and source checks. They did not exercise a live transfer, a physical phone or the Safari application. `git diff --check` passed.
- Read-only HTTPS comparisons against jegprofil.info matched all 26 starting files to the live site by SHA-256, including the previous registration’s inventory. The 16 unchanged images were excluded from local staging only after confirmation. The other ten paths have new content. All 165 referenced unchanged dependencies and the additional shared stylesheet alias matched the server. Two initial rate-limited requests succeeded on retry. All twelve new image paths returned 404 before handoff. No pending publication was left out.
- The 22 upload paths are exactly the production changes. Every file matched `web/build/` and the local HTTP preview byte for byte. All nine pages refer to all twelve new images and the versioned shared stylesheet. No unresolved packaging discrepancies or held-back publication files were found.

## ONE.COM upload inventory and SHA-256

**22 files · 4,970,182 bytes**. Supreme Captain, merge only the files listed below from `web/dist/` into the corresponding server directories under `public_html/`. Replace matching files only. Preserve unrelated files, Share Monitor backends, hosting configuration and older assets. Keep destination deletion disabled. Upload the twelve PNGs first, then the stylesheet, then the nine HTML files. Do not upload the report, local review captures, development sources or complete build.

Each line gives SHA-256 followed by the exact path relative to `web/dist/` and to the destination root.

```text
94bcd772ed07b68afd114085782cf799eff05f216a4aec753f3e58a6e04aef84  jm-authenticator/guide/images/v1.5/settings/transfer/camera.png
d313abe3cbb072ffdb882969ab10588925bf804152c12156dd5b054dfa1f65eb  jm-authenticator/guide/images/v1.5/settings/transfer/everything.png
67c618278a9007df28ae8ff1d6e2e0be3e907bbd7d769a1ea54c0109eab89d03  jm-authenticator/guide/images/v1.5/settings/transfer/network.png
e1fd907b8e8a6e60c4ede9751dabe16fe5becb2861161df2588255f3d7e89681  jm-authenticator/guide/images/v1.5/settings/transfer/pairing.png
cdabe68ede2082cae085eb6692bb4a61e5103e0a6f468b5e7f25a6aca78b4a38  jm-authenticator/guide/images/v1.5/settings/transfer/received.png
85792463f81ef3fe6570503748c11fd873f44eb615e82887bdce787aaff40d8c  jm-authenticator/guide/images/v1.5/settings/transfer/receiver-code.png
a93b2fd18e4f53b5a4091b5d05faa76bc116b11e33ac8b0b314b324cfdeb45ad  jm-authenticator/guide/images/v1.5/settings/transfer/review.png
206b42814c6647839b662b30dd5b206ae9c2ce85c9dfdbaf4d4b5c7bbb7474d8  jm-authenticator/guide/images/v1.5/settings/transfer/roles.png
2fe25c3f4497335512b5397a28e583f1a34c62475621a1af47bc41653ee87b11  jm-authenticator/guide/images/v1.5/settings/transfer/sender-code.png
b805099ddf762bceb3cbccda225964f996faafbd0bd4f5bbb0d33645ed09aa9e  jm-authenticator/guide/images/v1.5/settings/transfer/sent.png
7c84899c1b7ea211127aa93eb402e066c7d36a76a113abb3bdfd0ce039603ee5  jm-authenticator/guide/images/v1.5/settings/transfer/settings.png
6093ba65a7df86ec7b2db0bac23a40348415b75ebbebf49049ec06cab0ed7bc8  jm-authenticator/guide/images/v1.5/settings/transfer/wifi.png
44e45c09b935a38b4c14502f64e5098a68e44e783984d80ed170bc1767e104ae  jm-authenticator/guide/shared/security.css
6df6128bc1d2db8d12af89cc5c73287941a3ea785847676961d3b5f0b6533a94  jm-authenticator/guide/v1.5/de/index.html
97200936bf4b49b958f717fd4c5d6e84ce970c692912c1e224d85507ea68a853  jm-authenticator/guide/v1.5/es/index.html
16be32e95277f8ea6d2a6de8312ac15613d48caa6c7b7405127b01c5ed262206  jm-authenticator/guide/v1.5/fr/index.html
bb33b37b637a48453ed2970d404aacdb4dbaafcd8037d1647cc1a21b6d8886cc  jm-authenticator/guide/v1.5/index.html
bfd9a433a7d208f898dc8c3f1f79259c724aca335bbf159bcee7df4bb375cb59  jm-authenticator/guide/v1.5/pt/index.html
86acddff4262f0b61392d82ac4af8515e7a9be9fc54e79624657bac9f0a2f331  jm-authenticator/guide/v1.5/ru/index.html
2551bf85aedd3981032c820e859fa74705d11a0d6c528ecd624e4e5930f005a7  jm-authenticator/guide/v1.5/vi/index.html
8ae18fbea583dc7f77a976d16ba825a233852d4774ca663e7fb991e588b2cdec  jm-authenticator/guide/v1.5/zh-Hans/index.html
f07b4a2214663a2f52dfd0d1ed07dcf606e43c8a04fa1718a528745bfd4e588b  jm-authenticator/guide/v1.5/zh-Hant/index.html
```

## Starting inventory for audit only

The following hashes record the contents of `web/dist/` before this mission. Every entry matched the live site. This section is excluded from the upload instructions.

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
b7551d95f5578575a0da215038b6b4115e24c91b8e1ed696b6cc73c8723e7d8d  jm-authenticator/guide/shared/security.css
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
