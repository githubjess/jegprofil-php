import { readFileSync } from "node:fs";

const read = file => JSON.parse(readFileSync(new URL(file, import.meta.url), "utf8"));
const screens = read("./customization-screens.json");

const library = [
  "iconLibraryAll", "iconLibraryFavorites", "iconLibraryMyIcons", "iconLibraryFlags",
  "iconLibraryTechnology", "iconLibraryFinance", "iconLibraryShopping", "iconLibraryTravel",
  "iconLibrarySocial", "iconLibrarySecurity", "iconLibraryGaming", "iconLibraryOther", "iconLibraryGeneric",
];

const groups = [
  ["settingsTitle", "languageSettingTitle", "appearanceTitle", "secureNotebookSettingsTitle",
    "settingsCategoriesTagsTitle", "plannerTitle", "qEntry"],
  ["securitySection", "securityTitle"],
  ["backupRestoreSection", "settingsBackupsRestoresLabel", "secureTransferTitle"],
  ["eraseDataSection", "eraseDataTitle"],
  ["settingsAboutSection", "welcomeSettingTitle", "welcomeReplay", "whatsNewTitle", "userGuideTitle",
    "settingsShareApp", "settingsRateApp", "privacyPolicyTitle", "aboutTitle"],
];

export function customization(locale, device, chapter, { escape, route, imageUrl, stepMarker, androidCalendarSettings }) {
  const { language, ui, terms, guidance } = locale;
  const phone = device === "smartphone";
  const images = screens[language][device];
  const label = key => {
    const value = terms[key] ?? locale.labels[key] ?? ui[key];
    if (!value) throw new Error(`Missing guide term ${language}/${key}`);
    return escape(value);
  };
  const names = keys => keys.map(label).join(" · ");
  const text = key => escape(terms.copy[key]).replace(/\{(\w+)\}/g, (_, name) => label(name));
  const paragraph = (...keys) => `<p>${keys.map(label).join(" ")}</p>`;
  const options = (...keys) => `<p class="choices">${names(keys)}</p>`;
  const sub = (...keys) => `<h4>${names(keys)}</h4>`;
  const link = (n, id = "", key) =>
    `<a href="${route(language, device, n)}${id ? "#" + id : ""}">${key ? label(key) : escape(locale.titles[n - 1])}</a>`;
  const figure = (name, key, id, number) => {
    const image = images[name];
    if (!image) throw new Error(`Missing guide screenshot ${language}/${device}/${name}`);
    const display = image.detail ?? image;
    const caption = label(key);
    const marker = image.target && number ? stepMarker({ ...image, step: number }, caption, id) : "";
    return `<figure data-state="${name}" style="--image-width:${display.width}px">
      <div class="capture-frame" tabindex="0" role="region" aria-label="${caption}">
        <div class="capture"><img width="${display.width}" height="${display.height}" loading="lazy"
          src="${imageUrl(display)}" alt="${caption} · ${escape(locale.devices[image.profile])}">${marker}</div>
      </div>
      <figcaption><a href="${imageUrl(image)}">${caption} · ${escape(ui.full)}</a></figcaption></figure>`;
  };
  const shots = (...items) => `<div class="captures">${items.map(([name, key]) => figure(name, key)).join("")}</div>`;
  const step = (id, number, title, copy, ...items) =>
    `<section class="guide-step" id="${id}" tabindex="-1">
      <h3><span class="number">${number}</span>${names(title)}</h3>
      <p>${text(copy)}</p>
      ${items.map(item => typeof item === "string" ? item : shots(item)).join("")}
    </section>`;
  const section = (id, name, contents) =>
    `<div class="customization" id="${id}"><h2>${label(name)}</h2>${contents}</div>`;
  const references = `<p>${text("references")}</p><p>${link(1, "card-background", "stackCardBackground")} · ${link(5, "icon-studio", "iconStudioTitle")}</p>`;
  if (chapter === 1) {
    return section("card-background", "stackCardBackground", [
      step("background-targets", 1, ["secureNotebookViewCards", "plannerTitle"], "targets",
        figure("background-access", "stackCardBackground", "background-targets", 1),
        ["bg-targets", "stackCardBackground"]),
      step("background-cards", 2, ["secureNotebookViewCards"], "personal",
        options("stackBackgroundName"), shots(["bg-personal", "mainCategoryDefault"], ["bg-preset", "iconStudioBackgroundColor"]),
        options("iconStudioCustomColor", "iconStudioHue", "iconStudioSaturation", "iconStudioBrightness"),
        shots(["bg-custom", "iconStudioCustomColor"], ["bg-sliders", "iconStudioBrightness"])),
      step("background-planner", 3, ["plannerTitle", "plannerLocalEntries"], "planner",
        ["bg-planner", "plannerTitle"], ["bg-local", "plannerLocalEntries"]),
      step("background-past", 4, ["plannerPastEntries", "plannerElapsedTimeline"], "past",
        shots(["bg-past", "plannerPastEntries"], ["bg-area", "plannerElapsedTimeline"])),
      step("background-palette", 5, ["plannerMyPalette", "plannerEditPalette"], "palette",
        paragraph("plannerPaletteHint"), shots(["bg-edit", "plannerSelectSlot"], ["bg-edit-hex", "plannerSavePalette"])),
      step("background-transparency", 6, ["plannerTransparency"], "transparency",
        shots(["bg-transparent", "plannerTransparency"], ["bg-preview", "iconStudioPreview"])),
      step("background-calendars", 7, ["plannerCalendarEntries"], "calendarColors",
        paragraph("plannerChooseCalendar"), link(13, "settings-plannerTitle", "plannerTitle"),
        shots(["bg-calendar", "plannerCalendarEntries"], ["bg-source", "plannerWhichCalendar"]),
        shots(["bg-fill", "plannerFill"], ["bg-accent", "deviceAccent"])),
      step("background-apply", 8, ["mainCategoryDefault", "organizationApply", "cancel"], "save",
        ["bg-default", "mainCategoryDefault"], shots(["bg-before", "plannerBefore"], ["bg-after", "plannerAfter"])),
    ].join(""));
  }
  if (chapter === 5) {
    return section("icon-studio", "iconStudioTitle", [
      step("studio-entry", 1, ["plannerEdit", "plannerEntryIcon"], "entry",
        figure("icon-activity", "plannerEntryIcon", "studio-entry", 1), ["icon-studio", "iconStudioTitle"]),
      step("studio-library", 2, ["iconStudioLibrary"], "library", options(...library, "enrollmentIconInitials"),
        shots(["icon-all", "iconLibraryAll"], ["icon-technology", "iconLibraryTechnology"]),
        shots(["icon-favorites", "iconLibraryFavorites"], ["icon-generic", "iconLibraryGeneric"])),
      step("studio-planner", 3, ["plannerTitle"], "plannerIcons", options("plannerActivityGroup"),
        shots(["icon-planner-groups", "plannerTitle"], ["icon-planner", "plannerActivityCall"]),
        ["icon-selected", "iconStudioPreview"]),
      step("studio-search", 4, ["iconLibrarySearch"], "search", ["icon-search", "iconLibrarySearch"]),
      step("studio-colour", 5, ["iconStudioBackgroundColor"], "colors",
        options("iconStudioColorName", "personalTransparent", "iconStudioCustomColor"),
        shots(["icon-colour", "iconStudioBackgroundColor"], ["icon-colour-choice", "iconStudioBackgroundColor"])),
      step("studio-personal", 6, ["iconStudioPersonalImage"], "image",
        options("personalPhotoLibrary", "personalTakePhoto", "personalChooseFile"), paragraph("personalCropHint", "personalPositionHint"), options("personalRotate", "personalChangeBackground", "personalTransparent", "personalUndo", "personalRestoreOriginal"),
        ["icon-image", "iconStudioPersonalImage"]),
      step("studio-apply", 7, ["iconStudioApply", "organizationApply"], "apply",
        shots(["icon-applied", "organizationApply"], ["icon-saved", "plannerAfter"])),
      step("studio-cancel", 8, ["iconStudioRestoreDefault", "cancel"], "cancel", paragraph("iconStudioRestoreDefaultSubtitle"), ["icon-cancelled", "cancel"]),
    ].join(""));
  }
  const editors = {
    2: ["folder", "homeNewFolder", "icon-folder", "icon-folder-studio"],
    3: ["qr", "accountsActionsTooltip", "icon-qr-menu", "icon-qr-studio"],
    6: ["todo", "plannerAddTodo", "icon-todo"],
    7: ["reminder", "quickReminderAdd", "icon-reminder"],
  };
  if (editors[chapter]) {
    const [copy, key, editor, studio] = editors[chapter];
    return section("icon-studio", "iconStudioTitle",
      step("studio-entry", 1, [key, "iconStudioTitle"], copy,
        figure(editor, "iconStudioTitle", "studio-entry", 1),
        studio ? shots([studio, "iconStudioTitle"]) : shots([editor + "-library", "iconStudioLibrary"]),
        link(5, "icon-studio", "iconStudioTitle")));
  }
  const settingsLinks = {
    8: "qEntry", 9: "plannerTitle", 11: "plannerTitle", 14: "securityTitle",
    15: "settingsBackupsRestoresLabel", 16: "secureTransferTitle", 17: "settingsAboutSection",
  };
  if (chapter !== 13) {
    const key = settingsLinks[chapter];
    if (!key) return "";
    const anchor = chapter === 17 ? "settings-overview" : "settings-" + key;
    return `<p class="guidance">${link(13, anchor, key)}</p>`;
  }
  let start = 1;
  const index = groups.map(([group, ...keys]) =>
    `<div><h3>${label(group)}</h3><ol start="${start}">${keys.map(key =>
      `<li value="${start++}"><a href="#settings-${key}">${label(key)}</a></li>`).join("")}</ol></div>`).join("");
  const widgetLink = `<p id="settings-homeWidgets" class="guidance">
    <a href="${route(language, device, 18)}">${escape(locale.titles[17])}</a>
    · ${escape(locale.widgets.modes[0])}</p>`;
  const opening = `<p>${text("access")} ${text(phone ? "phone" : "tablet")}</p>
    ${figure("access", "settingsTitle", "settings-overview", 1)}
    <nav class="settings-index" aria-label="${label("settingsTitle")}">${index}</nav>
    ${widgetLink}
    ${phone ? shots(["settings-top", "settingsTitle"], ["settings-middle", "backupRestoreSection"], ["settings-bottom", "settingsAboutSection"])
      : shots(["settings-top", "settingsTitle"])}`;
  const row = (n, copy, ...parts) => {
    const key = groups.flatMap(group => group.slice(1))[n - 1];
    return step("settings-" + key, n, [key], copy, ...parts);
  };
  const platform = phone ? "iphone" : "ipad";
  const android = phone ? "phone" : "tablet";
  return `<div class="customization" id="settings-overview" tabindex="-1">${opening}
    ${row(1, "language", options("appLanguages"), paragraph("appearanceLanguageDescription"), ["settings-language", "languageSelectorTitle"])}
    ${row(2, "appearance", sub("appAppearanceTitle"), options("displayModeSystem", "displayModeLight", "displayModeMidnightBlue", "displayModeDark"),
      shots(["settings-appearance", "displayModeSystem"], ["settings-midnight", "displayModeMidnightBlue"]),
      shots(["settings-light", "displayModeLight"], ["settings-dark", "displayModeDark"]),
      sub("accentThemeTitle"), options("themeColourTealDefault", "themeColourOceanBlue", "themeColourIndigo", "themeColourForestGreen"),
      ["settings-accent", "themeColourOceanBlue"])}
    ${row(3, "notebook", options("secureNotebookViewAllAccounts", "secureNotebookViewAccountsWithCards", "secureNotebookViewEmptyAccounts", "secureNotebookViewCards"),
      shots(["settings-notebook", "secureNotebookTitle"], ["settings-notebook-views", "secureNotebookViewCards"]),
      ["settings-notebook-new", "secureNotebookCreate"], link(2))}
    ${row(4, "categories", sub("organizationCategories"), options("organizationNewCategory", "organizationName", "organizationIcon", "organizationColor", "organizationAddTags"),
      shots(["settings-categories", "organizationCategories"], ["settings-category-new", "organizationNewCategory"]),
      shots(["settings-category-icon", "organizationIcon"], ["settings-category-records", "organizationManageAccounts"]),
      paragraph("organizationSelectionHint", "organizationDeleteCategoryBody"), sub("organizationTags"), `<p>${text("tags")}</p>`,
      options("organizationFilterTags", "organizationMatchAll", "organizationClearFilters"),
      shots(["settings-tags", "organizationTags"], ["settings-tag-new", "organizationNewTag"]),
      ["settings-tag-records", "organizationManageAccounts"], paragraph("organizationDeleteTagBody", "organizationLocalOnly"))}
    ${row(5, "interval", sub("plannerTitle", "plannerIntervalTitle"), paragraph("plannerIntervalHint"),
      options("interval5", "interval10", "interval15", "interval30"), paragraph("plannerIntervalNote"),
      shots(["settings-planner", "plannerTitle"], ["settings-interval", "plannerIntervalTitle"]),
      sub("plannerCalendarHeading"), `<p>${text("calendar")} ${text("calendarAccess")}</p>`,
      options("deviceShow" + platform, "deviceShow" + android), paragraph("deviceIntro", "devicePrivacy", "deviceReadOnly"),
      paragraph("devicePermission" + platform, "deviceRequired"), options("deviceDenied", "deviceRestricted", "deviceEmpty", "deviceSettings", "repeatRetry", "calendarRetained"),
      ["settings-calendars", "deviceChoose"], link(11),
      `<p class="guidance"><a href="${route(language, device, 11)}#apple-calendar">${escape(locale.appleCalendar.title.replace("{device}", phone ? "iPhone" : "iPad"))}</a></p>`,
      androidCalendarSettings(locale, device, true),
      `<p class="guidance"><a href="${route(language, device, 11)}#android-calendar">${escape(locale.androidCalendar.title)}</a></p>`)}
    ${row(6, "voice", sub("voiceConfig"), options("voiceLanguage", "voiceSettings", "voiceTest", "qGuide"),
      shots(["settings-voice", "voiceConfig"], ["settings-voice-language", "voiceLanguage"]),
      options("recognitionLanguages"), paragraph("voiceGuideStart", "voiceNativeOnly", "voiceUnavailable"), ["settings-voice-uk", "voiceLanguage"],
      sub("voiceTest"), paragraph("voiceGuidePractice"), options("voicePermission", "qDenied", "voiceRestricted", "voiceRecheck"),
      ["settings-voice-test", "voiceTest"], sub("qGuide"), paragraph("voiceGuideCorrection", "voiceGuideReview", "voiceGuidePrivacy", "voiceLocalOnly"),
      shots(["settings-voice-help", "qGuide"], ["settings-voice-examples", "voiceCorrect"]), link(8))}
    ${row(7, "lock", paragraph("securityAppLockDescription", "securityLockOnReturnDescription"),
      options("securityBiometricTitle", "securityFaceIdTitle", "securityTouchIdTitle", "securityFaceTitle", "securityFingerprintTitle"),
      shots(["settings-security", "securityTitle"], ["settings-security-enabled", "securityAppLockTitle"]),
      sub("securityInactivityTitle"), options("securityTimeoutDefault", "securityTimeoutThreeMinutes", "securityTimeoutFiveMinutes", "securityTimeoutTenMinutes"),
      `<p>${text("timeout")}</p>`, ["settings-timeout", "securityInactivityTitle"],
      sub("securityInformationTitle"), paragraph("securityInformationSummary"), ["settings-security-info", "securityInformationTitle"], link(14))}
    ${row(8, "history", sub("backupCreateNew"), paragraph("backupManagerCreateDescription", "backupPasswordWarning"),
      sub("vaultFormatLabel"), paragraph("vaultStandardDescription", "vaultFormatDescription"), paragraph("backupPasswordMinimum"),
      options("backupInternal", "backupExternal", "backupBoth", "backupFilenameLabel", "backupPasswordLabel", "backupPasswordConfirm"),
      ["settings-backup-full", "backupCreateNew"],
      sub("backupAccounts"), paragraph("backupAccountsDescription"), sub("backupRestoreFile"), paragraph("backupManagerRestoreDescription"),
      shots(["settings-backups", "settingsBackupsRestoresLabel"], ["settings-backup-select", "backupAccounts"]),
      sub("backupHistoryTitle"), options("backupInternalShort", "backupExternalShort", "backupBoth"),
      options("backupHistorySelect", "backupHistorySelectAll", "backupHistoryDeselectAll", "backupHistoryRemoveFromListOption", "backupHistoryRemoveFilesOption"),
      paragraph("backupHistoryWarning", "backupHistoryBulkRemoveMessage", "backupHistoryBulkDeleteMessage"), ["settings-backup-safety", "backupSafetyTitle"],
      sub("manageBackups"), paragraph("backupFolderExplanation"), options("backupFolderChoose", "backupFolderChange", "backupFolderReconnect", "findExistingBackups", "addBackupFilesManually"),
      ["settings-backup-folder", "manageBackups"], link(15))}
    ${row(9, "transfer", options("secureTransferSend", "secureTransferReceive", "secureTransferEverything"), paragraph("secureTransferDependencies"), sub("secureTransferBluetooth"), paragraph("secureTransferBluetoothPermission"), sub("secureTransferWifi"), paragraph("secureTransferWifiPermission"),
      `<p>${escape(guidance.transferScope)}</p>`, options("secureTransferGenerate", "secureTransferScan"),
      paragraph("secureTransferCompare"), options("secureTransferAuthoriseAndSend", "secureTransferImport", "secureTransferDiscard"),
      shots(["existing-transfer", "secureTransferTitle"], ["existing-send", "secureTransferSend"], ["existing-receive", "secureTransferReceive"]), link(16))}
    ${row(10, "erase", paragraph("eraseWarning"), sub("eraseCreateBackup"), paragraph("eraseBackupExplanation", "eraseNoBackupWarning"),
      shots(["settings-erase", "eraseWithBackup"], ["settings-erase-option", "eraseDataTitle"]), ["settings-erase-confirm", "eraseConfirmTitle"])}
    ${row(11, "welcome", ["settings-welcome", "welcomeSettingTitle"])}
    ${row(12, "replay", ["settings-replay", "welcomeReplay"])}
    ${row(13, "news", options("plannerWeek", "plannerTitle", "qEntry", "ticketsPasses", "globalSearchGuideTitle"),
      paragraph("whatsNewPlannerDescription", "whatsNewQuickEntryDescription", "whatsNewTicketsDescription", "whatsNewSearchDescription"),
      ["existing-news", "whatsNewTitle"])}
    ${row(14, "guide", ["existing-guide", "userGuideTitle"], link(1))}
    ${row(15, "share", paragraph("shareAppMessage"), ["settings-share", "settingsShareApp"])}
    ${row(16, "rating", ["existing-rating", "ratingUnavailable"])}
    ${row(17, "privacy", `<p class="guidance"><a href="/jm-notes/privacy/?lang=${language}">${label("privacyPolicyTitle")}</a></p>`, ["policy", "privacyPolicyTitle"])}
    ${row(18, "about", options("versionLabel", "aboutDeveloperCredit", "aboutOpenSourceLicences"), ["existing-about", "aboutTitle"], link(17))}
    ${references}</div>`;
}
