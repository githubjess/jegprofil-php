# JM Authenticator · Homepage SVG

18 December 2026 · jegprofil-php · main · RN1.5DN000139135

[Preview](http://127.0.0.1:4173/) · [Desktop](../REVIEW/RN1.5DN000139135/home-svg/desktop-en.png) · [Laptop](../REVIEW/RN1.5DN000139135/home-svg/laptop-en.png) · [Tablet](../REVIEW/RN1.5DN000139135/home-svg/tablet-en.png) · [Mobile](../REVIEW/RN1.5DN000139135/home-svg/mobile-en.png) · [2× detail](../REVIEW/RN1.5DN000139135/home-svg/production-2.png)

The homepage uses the supplied `MASTER-PROJECT/JM-Home.svg` unchanged. The SVG combines vector elements with four embedded PNG images. The 2896 × 2172 intrinsic dimensions preserve the 4:3 aspect ratio. Only the image path and intrinsic dimensions changed in `web/index.html`. The new file is `web/public/jm-authenticator/screenshots/JM-Home.svg`. The previous WebP stays available for cached pages.

The full build in `web/build/` contains 366 files. The only changes from the previous production build are the homepage and new SVG. All six PHP files matched their sources. The supplied SVG, maintained copy, build, preview response and upload file matched byte for byte. The production rendering at 2× matched a browser rendering of the supplied SVG at the same size.

Chrome passed 36 combinations of nine languages and four screen sizes in the production preview and again with the two upload files plus dependencies verified against the live website. An additional 144 width and language checks passed. The image bounds, captions, alt text, Features, other homepage content and JM Notes layout matched the previous preview. Tablet and phone checks used emulation.

Rule 34 keeps the pending website registration one increment above RN1.5DN000139134 in HEAD. Standard Authenticator, HUAWEI and Notes retained their original Git statuses and HEADs. No staging, commit, tag, upload or publication occurred.

## ONE.COM

All 11 previous upload files matched the live site by SHA-256. No unpublished files were carried over. This list supersedes the earlier upload lists. [SHA-256 manifest](RN1.5DN000139135-home-svg.sha256)

| Order | Relative to web/dist/ | Destination | Bytes |
| ---: | --- | --- | ---: |
| 1 | jm-authenticator/screenshots/JM-Home.svg | public_html/jm-authenticator/screenshots/JM-Home.svg | 1,221,902 |
| 2 | index.html | public_html/index.html | 21,345 |

Only the Supreme Captain publishes. Merge these files directly from `web/dist/` into the corresponding server directories, replacing matching files only. Keep destination deletion disabled. Preserve unrelated files, Share Monitor backends, hosting configuration and older assets including the WebP. No drafts, placeholders or unresolved dependencies are included.
