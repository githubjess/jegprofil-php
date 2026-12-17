# JM Authenticator V1.5 User Guide · Settings 06

17 December 2026 · jegprofil-php · main · **RN1.5DN000139124**

[Preview Backup History](http://127.0.0.1:4173/jm-authenticator/guide/v1.5/#backup-log) · [Desktop](../../web/guide-previews/settings-06-history-desktop.png) · [Tablet](../../web/guide-previews/settings-06-history-tablet.png) · [Mobile](../../web/guide-previews/settings-06-history-mobile.png)

## Changes

Sections 06.22–06.27 cover history, storage filters, individual actions, multiple selection, the backup folder menu and safety. The three-dot menu links back to 06.9. The two removal options are mutually exclusive. Removing entries keeps the files. Requesting file deletion can permanently remove them. The filter leaves the registered total unchanged, while the selection counter counts visible entries.

The guide uses the V1.5 navigation, figure links, paired galleries, definition lists and warning styles. The final two headings show the actual folder and shield from the collapsed history. All nine catalogs include the new text, captions and alternative text. The English screenshots stay in their original language. Sections 06.1–06.21 and their illustrations remain intact. Settings 07 was left alone.

The read-only references were JM Authenticator’s `lib/ui/encrypted_backups_screen.dart`, its nine corresponding ARB catalogs and the Material delete labels. The existing translations of app control names are retained, including the Russian label “Удалить вход” for removing a single history entry. The guide explains that only the history entry is removed.

## Screenshot reconciliation

The original Part 1 and Part 2 inventories were checked against the supplied image batches, the prior delivery notes and the actual guide figures. Section numbers below identify the illustration or the topic it would have illustrated. Filename stems in the last column refer to the PNGs in `settings/backups/`, `settings/restore/` or `settings/history/`.

| Original | Section | Status | Illustration or reason |
| --- | --- | --- | --- |
| IMG_7036.PNG | 06.1 | Combined | Upper part of `overview` with 7041, also the source of the action icons. |
| IMG_7037.PNG | 06.2 | Used | `full` before editing the filename. |
| IMG_7038.PNG | 06.5 | Used | `empty` with no accounts selected. |
| IMG_7039.PNG | 06.8 | Used | `notes` for Secure Notes. |
| IMG_7040.PNG | 06.3 | Used | `folder` with the earlier file. |
| IMG_7041.PNG | 06.1 | Combined | Lower part of `overview`, including the earlier history. |
| IMG_7042.PNG | 06.3 | Used | `storage` destination menu. |
| IMG_7043.PNG | 06.4 | Used | `password` with the custom name and masked fields. |
| IMG_7044.PNG | 06.2 | Used | `confirm` for the external save. |
| IMG_7045.PNG | 06.2 | Used | `saved` after creation. |
| IMG_7046.PNG | 06.2 | Used | `history` after creation, retained separately. |
| IMG_7047.PNG | 06.5 | Used | `selected` with three accounts marked. |
| IMG_7048.PNG | 06.6 | Used | `file` preserves the partial export screen. |
| IMG_7049.PNG | 06.6 | Used | `external` confirms the export destination. |
| IMG_7050.PNG | 06.6 | Used | `exported` for three accounts. |
| IMG_7051.PNG | 06.7 | Used | `qr-demo` with the existing harmless text QR. The original matrix is excluded. |
| IMG_0509.PNG | 06.15–06.17 | Omitted | Optional review file named in the brief, absent from the supplied image batches. Its individual state could not be verified. |
| IMG_0510.PNG | 06.16 | Omitted | Optional file unavailable. The accepted `folders` image shows nesting. |
| IMG_0511.PNG | 06.16 | Omitted | Optional file unavailable. The accepted `folders` and `card` images show the folder and selection examples. |
| IMG_0513.PNG | 06.17 | Omitted | Optional file unavailable. The accepted `parent` illustration shows an existing account with a missing linked card. |
| IMG_0514.PNG | 06.9 | Used | `picker` in JM BACKUPS. |
| IMG_0515.PNG | 06.10 | Used | `unlock` with masked password. |
| IMG_0516.PNG | 06.11, 06.14 | Used | `contents` shows all 45 available records selected. Section 06.14 links back to it. |
| IMG_0517.PNG | 06.15 | Used | `cleared` with no selection. |
| IMG_0518.PNG | 06.14 | Duplicate | Same 53 total, 45 available and 45 selected as 0516. The text explains Select all. |
| IMG_0519.PNG | 06.13 | Used | `branch` with expanded Default folder. |
| IMG_0520.PNG | 06.15 | Used | `partial` with three records selected. |
| IMG_0521.PNG | 06.15 | Used | `account` distinguishes selected and existing records. |
| IMG_0522.PNG | 06.16 | Used | `card` shows a Personal Card as the fourth selection. |
| IMG_0523.PNG | 06.19 | Used | `confirmation` with a different four-record example. |
| IMG_0524.PNG | 06.20 | Used | `result` after restoration. |
| IMG_0525.PNG | 06.12 | Used | `available` with 41 remaining. |
| IMG_0526.PNG | 06.18 | Used | `review` with three accounts and a linked card. |
| IMG_7111.PNG | 06.22, 06.26–06.27 | Used | `collapsed` and the two heading icons. |
| IMG_7112.PNG | 06.22–06.23 | Used | `expanded` shows Both and the first row. The full two-row view already appears in 06.2. |
| IMG_7113.PNG | 06.24 | Used | `entry-menu` isolates the two actions. |
| IMG_7114.PNG | 06.23 | Used | `internal-only` shows the empty filter and unchanged total. |
| IMG_7115.PNG | 06.23 | Used | `external-only` shows both matching entries. |
| IMG_7116.PNG | 06.25 | Used | `select-none` starts at source row 1398, completely below the notification. |
| IMG_7117.PNG | 06.25 | Used | `select-both` with both boxes checked and Delete enabled. |
| IMG_7118.PNG | 06.25 | Used | `remove-entries` confirms that both files stay in place. |
| IMG_7119.PNG | 06.26 | Used | `manage` shows all three folder actions. |
| IMG_7120.PNG | 06.27 | Used | `safety` shows the shield and warning. |

The Part 2 batch contained 13 images, 0514 through 0526. No original file was available for independent visual review of 0509, 0510, 0511 or 0513. The four entries above describe the scope of the earlier brief, without assuming that those files are duplicates. Accepted rendered examples for nested folders, linked cards and the all-present state remain in place, including the final `RN1.5DN000139120-restore-visual-F-already-present.png` used for 06.21. The existing `icons.png` and `symbols.png` sheets remain in use.

### Further references

The additional inline images have no original filename in the attachment data. The six current references are identified by their order in the message. Times on earlier references below identify their submission in Berlin time on 16 December.

| Original or reference | Section | Status | Reason |
| --- | --- | --- | --- |
| Additional 1 · Files, 20:25 | 06.9 | Duplicate | Same three files and cloud indicators as 0514. |
| Additional 2 · Selection review, 20:37 | 06.18 | Duplicate | Same four-record review as 0526, with private data. The existing example is anonymized. |
| Additional 3 · History, 14:36 | 06.2, 06.22 | Duplicate | Same two entries as 7046 and 7112. |
| Additional 4 · Files, 14:45 | 06.3, 06.9 | Duplicate | Longer filenames in the same folder view. The guide already explains the full and selective filenames. |
| Additional 5 · Older chooser, 14:49 | 06.15 | Superseded | Flat duplicate list predates the accepted record chooser. |
| Additional 6 · Older chooser, 17:12 | 06.15 | Superseded | Old separate existing-accounts list. Also supplied in the earlier redesign review. |
| Prior layout review 1 and 2 · 16:58 | 06.2, 06.6 | Superseded | Website sizing examples of the old oversized dialogs. The resized galleries are preserved. |
| Prior app review · 14:52 | 06.15–06.17 | Superseded | Earlier card selection layout. |
| Prior app review 1–3 · 17:36 | 06.11–06.17 | Superseded | Earlier separate selection screens, including additional reference 6. |
| Prior correction review 1–2 · 18:38 | 06.11–06.15 | Superseded | Earlier controls and chooser layout. |
| Prior appearance review · 19:17 | 06.11–06.14 | Superseded | Pre-refinement chooser. The accepted overview already shows automatic selection. |

No inspected omission demonstrated a distinct, undocumented action in the accepted interface. The publication copies use native-resolution crops. The surrounding screen is clipped out of each dialog. The history rows use the same test filenames, dates, folder and account totals already shown in 06.2. Private account examples from the additional references are excluded.

## Verification

| Check | Result |
| --- | --- |
| Registration | Working tree and HEAD both started at RN1.5DN000139123. Rule 34 applied once in `docs/website-registration.txt`. The reconciliation is part of the same cycle. |
| Website | Clean at intake on `main`, HEAD `8e7a7e98e2be33d05f05d78d43870b7920e508a5`. Local changes limited to the registration, guide, catalogs, stylesheet, history crops, review previews, release output and this report. |
| JM Authenticator | Clean at intake on `release/1.5`, HEAD `cb6728cb096018f2dcf3d209b420c05d6610d855`. The Supreme Captain confirmed the 24 concurrent application changes. This website mission left them untouched. |
| JM Notes | Clean before and after on `release/1.0`, HEAD `cf1aff2bc6280123bb4b776e3f0db0f9d6658088`. |
| Build | `npm run build` succeeded in `web/`. All 303 production files are under `web/build/`, including six byte-matched allowlisted PHP files. Ten new images and ten updated files differ from the prior build. No earlier file is missing. |
| Languages | English, German, Spanish, French, Portuguese, Russian, Vietnamese, Simplified Chinese and Traditional Chinese. Each has 49 new strings and all earlier catalog values are unchanged. |
| Preservation | Removing only the six additions, new navigation items and changed stylesheet query from each rendered page reproduced the previous pending HTML. Removing the new CSS rules reproduced the pending stylesheet. |
| Layout | Chrome and macOS WebKit each rendered nine languages at 1440, 768, 390 and 320 CSS pixels. All 72 views had 27 numbered targets and 40 linked figures with matching dimensions, captions and alternative text. No horizontal overflow was detected. These were browser viewport checks, without physical device testing. |
| Readability | New phone crops reached 320 px, the individual menu 180 px and dialogs 260 px. Figures open the original-resolution sanitized PNG. Desktop, tablet and mobile previews were inspected. |
| Navigation | Checked direct links, in-page navigation and return links, language switching with the fragment preserved, focus, keyboard and emulated touch activation in Chrome. Opened all ten new images at full resolution and returned to the guide. |
| Privacy | Checked crops, text recognition results, metadata and the accepted demo QR. Icon detections were reviewed against the originals. The notification and system status bars are absent from the ten new images. The old QR illustration decodes only to “JM AUTHENTICATOR — USER GUIDE DEMONSTRATION”. |
| Delivery | All 36 upload files match their production paths and bytes. The 16 pending restoration PNGs retain their original SHA-256 values. No additional application tests or release actions were run. |

## Concurrent application work

At 09:41 CET the JM Authenticator working tree changed during report preparation. The first read-only check found changes in 20 files, including `lib/ui/backup_restore_chooser.dart`, 11 new restore-summary labels per catalog and the corresponding generated translations. At 09:42 CET four related test files had also changed, bringing the snapshot to 24 modified files. The history screen and the existing translations used by this guide matched the original application revision. No application files were written, restored, registered or generated by this website mission. The website retains the accepted Part 2 examples. The new application summary was outside the requested website scope.

The Supreme Captain confirmed that the concurrent JM Authenticator changes are correct. A final read-only check found the same 24 modified paths and a clean JM Notes repository. All 36 upload files matched the production build and the checksums below. The website registration remains `RN1.5DN000139124`.

## Publication comparison

The [published V1.5 guide](https://jegprofil.info/jm-authenticator/guide/v1.5/) ended at 06.8 when checked on 17 December 2026. Direct GETs matched all nine pages rendered from `15ffb69` (RN1.5DN000139122) and its security stylesheet. The build or commit alone was insufficient to establish this baseline.

Of 57 starting files, 31 matched the live site and were excluded after repeat byte comparisons. The 16 restoration PNGs were missing on the server and were preserved. Nine language pages and the stylesheet now include both pending parts. All ten new image paths also returned HTTP 404. Some early responses differed between requests. Direct comparisons with the production assets and repeat downloads resolved the differences before pruning. The 129 unchanged guide dependencies were checked against the live files, including styles, scripts and imported modules.

### ONE.COM upload

**Ready for ONE.COM.** The Supreme Captain can merge exactly the 36 files below directly from `web/dist/` into the corresponding directories under `public_html/`. Transfer images and CSS first, then the HTML pages. Replace matching files only. Keep destination deletion disabled. Preserve all unrelated files, Share Monitor backends, hosting configuration, routing and older assets. Ignore empty directories. No commit, push or publication has been performed.

The left column is the SHA-256 checksum. The right column is the exact upload path relative to `web/dist/`.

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

**Held back.** Unedited source images, duplicate and superseded references, local review previews, catalogs, registration and report stay outside the upload. No drafts or placeholders were added. Existing draft notices and indexing safeguards are unchanged. There are no unresolved upload differences. The four unavailable earlier originals remain an evidence limitation for the screenshot review.

<details>
<summary>Intake record of the 57 original paths and SHA-256 checksums, for comparison only</summary>

This historical record is excluded from the upload instructions.

```text
d79cd2771fa15813619ff679437356967f53d7015c07966b4aca91aaf9edc4b7  jm-authenticator/guide/images/v1.5/settings/backups/confirm.png
b5e002fe48adcfb967db50cc5f507a539fb454d10d3f66620135e8eb1c36c764  jm-authenticator/guide/images/v1.5/settings/backups/empty.png
9f00afc920928b445d8d25be2df4b773ddf336303941a24e1930bfc8a913a520  jm-authenticator/guide/images/v1.5/settings/backups/exported.png
5ffe533a7322d3f1efa118608174fbc4e9f211841503f49ef8530180f1baac7e  jm-authenticator/guide/images/v1.5/settings/backups/external.png
8df1d3ba63bf8a6c0eb3644ecf00e612212f8efbf0bb4895cd131a8caed5def8  jm-authenticator/guide/images/v1.5/settings/backups/file.png
cf7f495821bd7dae145d031b4f92c6fd1970779ebb64e2aa1d9b3b95e5b7053e  jm-authenticator/guide/images/v1.5/settings/backups/folder.png
5dc6ef2165ead1475623c7985554b09af1d516aea1502bf16d643efe75645c19  jm-authenticator/guide/images/v1.5/settings/backups/full.png
aa554425fcc87403d2811646d9e6cfae5161dfbc36857eca027011d7eee84150  jm-authenticator/guide/images/v1.5/settings/backups/history.png
b743708f54dd1b47fa379ebb02435b2845eab64644c0e270ae6a18d96ac3dbb0  jm-authenticator/guide/images/v1.5/settings/backups/icons.png
78d14f4dcb577b047cd6c03941de353e520ea824dbcb3d987bc179d0e908e559  jm-authenticator/guide/images/v1.5/settings/backups/notes.png
4c07c498b6fd7b4de1d2a739b5e167d7bcf9eec9d116b4e75aa52c19c729fd70  jm-authenticator/guide/images/v1.5/settings/backups/overview.png
caa201852729fc3d340da1d52e8842e6d63c1ab83d5ac3c9d9bf50975241ac4c  jm-authenticator/guide/images/v1.5/settings/backups/password.png
553ace3bd6fd95203fea153413d874f28315451f7c29864b93ba8c20d330878d  jm-authenticator/guide/images/v1.5/settings/backups/qr-demo.png
68cf7a7f332061a1b548ca9f6a54a18c4ce7a326dc9b43a4272d70489bb08097  jm-authenticator/guide/images/v1.5/settings/backups/saved.png
c5508914204a55fba826b1bd2c8480a09134762ec07ce30c430370249e625ac9  jm-authenticator/guide/images/v1.5/settings/backups/selected.png
4ec940ad314eed8f2a5fd01ecc02557729044eab7f9251eb2a4851e60346d85a  jm-authenticator/guide/images/v1.5/settings/backups/storage.png
b20cee3f2a6786a57f2903f3242d1528362a6a9bbee42f68d69b806679bdaf32  jm-authenticator/guide/images/v1.5/settings/organization/accounts.png
2c0c81f9fdd9c80176791eef88394dd7022859c0239469d98e03d43e7e515fa1  jm-authenticator/guide/images/v1.5/settings/organization/card.png
b9d5e1bf2c79cece262ef6a52963ebac07c19b4455662c426c1744fdc281a620  jm-authenticator/guide/images/v1.5/settings/organization/categories.png
464372fe4f81dfd23496356876bf78612f5aab4250b82410f0ae921524e2dbbe  jm-authenticator/guide/images/v1.5/settings/organization/category-menu.png
cfc65515ba099d62ec6982b118b0ea65343bdba442a3e68561bbf35699524777  jm-authenticator/guide/images/v1.5/settings/organization/create-folder.png
a82435b1c575fe5920f8744e8e7c7affbc70337cd6469596b79ddf3f55eb036c  jm-authenticator/guide/images/v1.5/settings/organization/edit.png
1e96a122080e280be436f1ef2be68de913e33d4a7e5125350ea8c1f33b28b7ee  jm-authenticator/guide/images/v1.5/settings/organization/folder-menu.png
2105f81a78b553db4798c6ae8de313dd8b64fc0257843ab57a4aa6bd145b7c7a  jm-authenticator/guide/images/v1.5/settings/organization/mobile.png
a677a71ed809a19adcb53d6f3dfed05cbf591dc2b5d5ec12d5f65abb99f99931  jm-authenticator/guide/images/v1.5/settings/organization/move.png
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
e6acf7e75071b4cee71966ba85cb4c8048f2e49414e7c1072baae4096b538d11  jm-authenticator/guide/images/v1.5/settings/security/controls.png
3c63b31b9192b2ce2129f77910f225a95512ee9ff11c16e1ea2888171b0eda3e  jm-authenticator/guide/images/v1.5/settings/security/icons.png
a010708e66b00e9cd2e19a2e7fb46262258c2d19db9f66165096aa3dfac819e8  jm-authenticator/guide/images/v1.5/settings/security/information.png
d096452d87daed5e7cf75814b339e169e048868f0ca522146c9749e34f3c893d  jm-authenticator/guide/shared/home-screen.css
d096452d87daed5e7cf75814b339e169e048868f0ca522146c9749e34f3c893d  jm-authenticator/guide/shared/home-screen.d096452d87da.css
f178fa7722c29a9300c6c33142bb6e9f7175e53065841795839a2ebb636968da  jm-authenticator/guide/shared/home-screen.js
78f9dc0ad29917055d444ac9dfc894452e70ed08fa6877cb6be4911ab37ad51c  jm-authenticator/guide/shared/security.css
57393500f83900c54306bda52c3ffdba6deae2a6285ef7d407867885d1df64da  jm-authenticator/guide/v1.5/de/index.html
02bd18f3a9e6e0777c6a7621e6d9c1a066fbd6685510d79acc132250eb18d3db  jm-authenticator/guide/v1.5/es/index.html
bfbe2da84388efc8eded8416714700279c2ac239c79c42785ed19c02449e1247  jm-authenticator/guide/v1.5/fr/index.html
95ce2e1b818126572f1ad54728b793f7187c8b6c33604af1c43c3199f9ecbaf2  jm-authenticator/guide/v1.5/index.html
ae6f46eff3ae98cb3b18651e785cb7b7d951ddea28acb01259f51d13c57994ec  jm-authenticator/guide/v1.5/pt/index.html
be7b73fe70b3209476104a7f05877b891af14658e335b21c6551cf36a95d9b97  jm-authenticator/guide/v1.5/ru/index.html
486ce8951c9ed2648ba829846804d5ee82e42e302ac7c5048c5dd1d8686a15cd  jm-authenticator/guide/v1.5/vi/index.html
1f266e2121a945357ded75136d47b3336bdcaa652d41960655fd9bc1459d8459  jm-authenticator/guide/v1.5/zh-Hans/index.html
bb97397149a94e3581c812fa42ee49b921cc943968f99ded1be63662d6eed9e1  jm-authenticator/guide/v1.5/zh-Hant/index.html
```

</details>
