# jegprofil.info website and publication requirements

These permanent rules govern every website mission in `jegprofil-php`, including JM
Authenticator, JM Notes and future products.

## Repository boundaries

- Keep all website development, documentation and website RN/DN registration
  exclusively in this repository. Record the current website RN/DN in
  `docs/website-registration.txt`. Never synchronize website registrations
  into an application repository or run an application registration tool.
- Both application repositories are strictly read-only during website missions.
  You may inspect source for accuracy and read Git status. Never change app
  registrations, versions, configuration, source, tests or other files. Avoid
  tools that create generated files or uncommitted changes there. Any app change
  requires a separate, explicitly authorized application mission.
- Preserve unrelated work. Do not use destructive Git commands. Do not run
  automated tests or make unrelated changes without explicit authorization
  from the Supreme Captain for the current mission. Never commit or push
  independently. Only the Supreme Captain publishes or deploys.

## Before implementation

1. Record the website and both application Git statuses. Inspect the existing
   files in `web/dist/` and record their server-relative paths and hashes.
2. Identify the last reliably published baseline and all pending files. Compare
   paths and contents against the applicable published files or a confirmed
   publication inventory with hashes. A build or commit alone does not
   establish publication. Preserve anything whose publication is unconfirmed.
3. If a baseline, previous registration or publication status is uncertain,
   report the discrepancy before a potentially destructive correction. Do not
   guess, discard files or prepare the whole site for upload as a fallback.

## Production build and direct ONE.COM uploads

- After every JM Notes website change, prepare and verify the incremental
  files in this checkout's `web/dist/` before handing the work back. Do this
  even when personal acceptance is pending. Check the directory again at
  handoff and explicitly say whether it contains the current revision, which
  files are pending and whether publication is authorized. If preparation is
  blocked, identify the blocker and any stale files that would replace newer
  server content. Preparation does not grant publication approval.
- Use `web/dist/` as the only ONE.COM upload directory. Never generate ZIP
  files, create additional publication packages or duplicate deployment
  directories.
- Run `npm run build` in `web/` for the complete production build in
  `web/build/`. Keep it separate for preview and technical verification.
  Never upload from `web/build/`, build into `web/dist/` or copy the complete
  build into `web/dist/`.
- The full build must reproduce all required frontend files and release-specific
  PHP endpoints and helpers at their server-relative paths. Maintain the explicit
  allowlist in `web/deployment-files.js` when adding server components.
- Include only new, modified or previously unpublished website files required
  for ONE.COM, including dependencies that meet the same criteria. Exclude
  files unchanged from the confirmed published baseline.
- Merge changes directly into `web/dist/` at their exact server-relative paths.
  Preserve all unpublished changes, including files whose publication is
  unconfirmed. Replace a pending file only after verifying that its replacement
  includes the pending changes.
- Never delete or relocate pending files without establishing their status.
  Never clear `web/dist/` without explicit confirmation from the Supreme Captain
  that its contents have been published.
- Keep draft notices, indexing restrictions and other publication safeguards.
  A successful build does not authorize publishing drafts or placeholders.

## Delivery checks

Before reporting completion of every website mission, verify all of the following.
If any check fails, report the discrepancy and withhold the completion claim.

1. Neither application repository acquired unauthorized changes. Website RN/DN
   registration stays exclusively in this repository.
2. The complete production build is separate. Every file in `web/dist/` is
   necessary for the increment or pending publication. No unnecessary unchanged
   files were included. All unpublished changes and required dependencies remain
   accounted for.
3. Check paths and contents directly in `web/dist/` against the verified
   production files and the recorded hashes of preserved pending files.
   Report missing dependencies or unexplained differences before handoff.
4. Report upload readiness and list every file to upload directly from
   `web/dist/` by its exact path relative to that directory. If no upload is
   required, say so. Identify any files held back, drafts, placeholders and
   unresolved discrepancies separately. Never direct uploads from elsewhere.
   Include the verification and delivery details requested for the mission.

Every ONE.COM handoff must instruct the Supreme Captain to merge the listed
files directly from `web/dist/` into the corresponding server directories,
replace matching files only,
preserve unrelated files including Share Monitor backends, hosting configuration
and older assets, and keep destination deletion disabled.
