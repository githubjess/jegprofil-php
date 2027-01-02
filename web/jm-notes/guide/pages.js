import { customization } from "./customization.js";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { languages } from "../../guide-pages.js";
import { checkIcon, flag } from "../../i18n/language-menu.js";

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const screens = read("./screens.json");
const base = "/jm-notes/guide/v2.1/";
const stylesheet = readFileSync(new URL("../../public" + base + "guide.css", import.meta.url));
const styleVersion = createHash("sha256").update(stylesheet).digest("hex").slice(0, 12);
const escape = text => String(text).replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const number = n => String(n).padStart(2, "0");
const route = (language, device, chapter) =>
  base + device + "/" + (language === "en" ? "" : language + "/") +
  (chapter === 1 ? "" : "chapter-" + number(chapter) + ".html");

const phoneKeys = [
  "count", "accountsSortTitle", "settingsTitle", "globalSearchGuideTitle",
  "stackCardBackground", "navigation", "shortcuts", "plannerToday", "plannerWeek",
  "clock", "date", "homeFocusMode", "plannerPastEntries", "linked",
];
const tabletKeys = [
  "navigation", "month", "plannerAddTask", "plannerAddTodo", "quickReminderAdd",
  "stackCardBackground", "globalSearchGuideTitle", "homeFocusMode", "selected",
  "plannerToday", "plannerWeek", "clock", "plannerPastEntries", "linked", "empty", "settingsTitle",
];
const tabletOrder = [6, 11, 17, 18, 19, 5, 4, 12, 15, 8, 9, 10, 13, 14, 16, 3];

const chapters = [
  {
    paths: [
      ["secureNotebookViewCards", "secureNotebookCreate", "mainCategoryDefault"],
      ["secureNotebookCardTitle", "secureNotebookDescription", "secureNotebookAddCredentialSection", "documentSection", "secureNotebookSave"],
      ["homeNewFolder", "homeCreateSubfolder", "homeDeleteFolder"],
      ["secureNotebookEdit", "secureNotebookDelete"],
    ],
    notes: ["homeDeleteFolderBody"],
    captions: ["secureNotebookViewCards", "secureNotebookCreate", "homeNewFolder", "mainCategoryDefault", "secureNotebookEdit"],
  },
  {
    paths: [
      ["homeQrCodes", "mainCategoryWifi", "accountsAddScanQr", "accountsChoosePhotos", "accountsChooseFiles", "accountsAddScanWifiQr"],
      ["ticketsPasses", "scanCode"],
      ["plannerEdit", "linkExistingCode"],
    ],
    notes: ["ticketsPassesInfo1", "ticketsPassesInfo2"],
    captions: ["homeQrCodes", "mainCategoryWifi", "scanCode"],
  },
  {
    paths: [
      ["plannerTitle", "date", "plannerToday"],
      ["clock", "plannerReschedule", "homeCompact", "plannerCurrent"],
      ["plannerAnytime", "plannerUnplanned", "globalSearchOpenInPlanner", "plannerFixed"],
    ],
    notes: ["plannerUndatedHint", "plannerFixedHelp"],
    captions: ["plannerTitle", "homeCompact", "homeFocusMode", "plannerUndatedTitle"],
  },
  {
    paths: [
      ["plannerAddTask", "plannerTaskTitle", "plannerDetails", "plannerPlanned", "plannerDuration", "plannerDeadline"],
      ["plannerFixed", "plannerBreak", "iconStudioTitle", "secureNotebookViewCards", "homeTodos", "ticketsPasses"],
      ["quickReminderEditorTitle", "organizationApply", "plannerTaskActions", "plannerEdit", "accountsDeleteAction"],
    ],
    notes: ["activityRepeatGuide", "qLinks"],
    captions: ["plannerAddTask", "activityRepeatTitle", "plannerDuration", "plannerTaskActions", "plannerEdit", "quickReminderEditorTitle", "activityRepeatOne"],
  },
  {
    paths: [
      ["homeTodos", "plannerAddTodo", "plannerTodoTitle", "plannerAddChild", "organizationApply"],
      ["plannerEdit", "homeTodos", "linked"],
      ["plannerAnytime", "plannerUnplanned"],
    ],
    notes: ["plannerLinkedImpact"],
    captions: ["plannerTitle", "plannerAddTodo", "homeTodos"],
  },
  {
    paths: [
      ["quickReminderAdd", "reminderRepeatText", "quickReminderDateTime", "repeatExtras", "organizationApply"],
      ["plannerEdit", "quickReminderEditorTitle", "organizationApply"],
      ["snoozeLabel", "followUpAlerts"],
    ],
    notes: ["reminderRepeatGuide", "snoozeTimes", "snoozeGuide"],
    captions: ["quickReminderAdd", "reminderRepeatTitle", "repeatExtras", "quickReminderAdd", "quickReminderEditorTitle", "snoozeLabel"],
  },
  {
    paths: [
      ["plannerAddTask", "qEntry", "plannerTaskKind", "plannerTodo", "plannerAlarm"],
      ["qAccept", "organizationApply", "cancel"],
      ["qStartTime", "plannerDuration"],
    ],
    notes: ["qStart", "qScheduleGuide", "qPrivacy", "qFinish"],
    captions: ["qEntry", "plannerTaskKind", "plannerAddTask", "plannerTitle"],
  },
  {
    paths: [
      ["plannerToday", "plannerWeek"],
      ["calendarAvailable", "plannerOverlap", "homeUnavailable", "plannerReviewMove", "personalUndo"],
      ["settingsTitle", "plannerTitle", "plannerIntervalTitle"],
      ["plannerFixed", "plannerPastEntries", "deviceReadOnly"],
    ],
    notes: ["plannerIntervalNote", "plannerFixedHelp"],
    captions: ["plannerWeek", "calendarAvailable", "plannerOverlap", "plannerFixed"],
  },
  {
    paths: [
      ["plannerTitle", "homeFocusMode"],
      ["homeNormalMode"],
    ],
    notes: [],
    captions: ["homeFocusMode", "homeNormalMode"],
  },
  {
    paths: [
      ["settingsTitle", "plannerTitle", "deviceChoose", "organizationApply"],
      ["calendarMyDetails", "calendarConflict", "calendarBefore", "calendarAfter", "calendarChoose", "calendarKeepBoth", "calendarLater"],
      ["exportCalendar", "exportPrivacy", "exportNoTitle", "exportTitleOnly"],
    ],
    notes: ["devicePrivacy", "deviceApple", "exportPermission", "exportPrivate"],
    captions: ["plannerTitle", "deviceChoose", "calendarConflict", "exportChoose", "exportReview"],
  },
  {
    paths: [
      ["globalSearchSearch", "globalSearchSearchIn"],
      ["globalSearchOpenInPlanner", "globalSearchOpenTodo", "globalSearchOpenPersonalCard"],
      ["globalSearchOpenQRCode", "globalSearchOpenTicketPass", "globalSearchOpenAttachment"],
    ],
    notes: ["globalSearchGuide"],
    captions: ["globalSearchSearch", "globalSearchOpenPersonalCard", "secureNotebookViewCards", "globalSearchOpenInPlanner", "plannerUndatedTitle"],
  },
  null,
  {
    paths: [
      ["settingsTitle", "securityTitle", "securityAppLockTitle", "accountsLockNow"],
      ["securityInformationTitle"],
      ["securityAppLockTitle"],
    ],
    notes: ["securityAppLockLimitations", "securityDeviceAuthenticationAdvice", "securityClipboardWarning"],
    captions: ["securityTitle", "securityAppLockTitle"],
  },
  {
    paths: [
      ["settingsTitle", "settingsBackupsRestoresLabel", "backupCreateNew", "backupAccounts"],
      ["backupRestoreFile", "backupSelectFile", "restoreChooseTitle"],
      ["settingsBackupsRestoresLabel"],
    ],
    notes: ["backupPasswordWarning", "restoreSelectionAdvice", "backupHistoryWarning"],
    captions: ["settingsBackupsRestoresLabel", "backupCreateNew", "backupSelectFile"],
  },
  {
    paths: [
      ["settingsTitle", "secureTransferTitle", "secureTransferSend", "secureTransferReceive"],
      ["secureTransferGenerate", "secureTransferAuthoriseAndSend", "secureTransferImport"],
      ["cancel", "secureTransferDiscard"],
    ],
    notes: ["secureTransferCompare", "qTransferScope", "secureTransferAppointmentDetails", "secureTransferPairingExpired", "secureTransferOriginalPreserved", "secureTransferInterrupted"],
    captions: ["secureTransferTitle", "secureTransferSend", "secureTransferScan", "settingsTitle", "secureTransferLimitedScope", "secureTransferWifi", "secureTransferImport", "recordsDeselectAll", "secureTransferDiscard", "secureTransferWifiRetry"],
  },
  {
    paths: [
      ["settingsTitle", "settingsAboutSection", "aboutTitle", "userGuideTitle", "whatsNewTitle"],
      ["securityTitle", "plannerTitle", "globalSearchSearchIn"],
      ["contact"],
      ["settingsRateApp"],
    ],
    notes: ["aboutRecoveryAdvice"],
    captions: ["aboutTitle", "userGuideTitle", "ratingUnavailable", "whatsNewTitle", "settingsRateApp"],
  },
];

function annotation(image, controls, phone) {
  const { width, height, points } = image;
  const margin = phone ? 30 : 52;
  const lines = points.map(([x, y, tx, ty], index) => {
    const radius = phone ? 9 : (index === 10 || index === 11 ? 12 : 17);
    const angle = Math.atan2(ty - y, tx - x);
    const length = Math.hypot(tx - x, ty - y);
    const arrow = Math.min(phone ? 4 : 7, length - radius);
    const label = escape(controls[index].name);
    return `<a href="#${controls[index].id}" aria-label="${index + 1}. ${label}">
      <title>${index + 1}. ${label}</title>
      <g transform="translate(${x} ${y}) rotate(${angle * 180 / Math.PI})">
        <path d="M${radius} 0 H${length - arrow}" class="halo"/>
        <path d="M${radius} 0 H${length - arrow}" class="leader"/>
        <path d="M${length - arrow} -${arrow * .55} L${length} 0 L${length - arrow} ${arrow * .55}Z" class="tip"/>
      </g>
      <circle cx="${x}" cy="${y}" r="${radius}" fill-opacity=".65"/>
      <text x="${x}" y="${y}" dy=".35em" text-anchor="middle" style="font-size:${radius * 1.2}px">${index + 1}</text>
    </a>`;
  }).join("");
  return `<svg class="arrows" viewBox="-${margin} -${margin} ${width + 2 * margin} ${height + 2 * margin}" xmlns="http://www.w3.org/2000/svg">${lines}</svg>`;
}

function homePage(locale, group, phone) {
  const { ui, labels, home } = locale;
  const controls = (phone ? phoneKeys : tabletKeys).map((key, index) => ({
    id: `${phone ? "phone" : "tablet"}-control-${index + 1}`,
    name: labels[key] ?? ui[key],
    text: home[(phone ? index + 1 : tabletOrder[index]) - 1],
    number: index + 1,
  }));
  const legend = (items, style) => `<ol class="legend ${style}">${items.map(c =>
    `<li id="${c.id}" tabindex="-1" value="${c.number}"><h3><span class="number">${c.number}</span>${escape(c.name)}</h3><p>${escape(c.text)}</p></li>`).join("")}</ol>`;
  const image = group.gallery[1].find(item => item.points);
  const title = controls.map(c => c.name).join(" · ");
  const screenshot = `<div class="annotation-frame" tabindex="0" role="region" aria-label="${escape(ui.gallery)}">
    <div class="annotated ${phone ? "phone" : "tablet"}-annotation">
    <img width="${image.width}" height="${image.height}" src="${imageUrl(image)}" alt="${escape(locale.devices[image.profile] + " · " + title)}">
    ${annotation(image, controls, phone)}
    <a class="full-size" href="${imageUrl(image)}">${escape(ui.open)}</a>
  </div></div>`;
  const body = phone
    ? `<div class="example-layout">${screenshot}${legend(controls, "")}</div>`
    : `<div class="tablet-side-layout">${legend(controls.filter(c => c.number < 15 && c.number % 2), "tablet-side-cards")}${screenshot}</div>
       ${legend(controls.filter(c => c.number === 15 || !(c.number % 2)), "tablet-below")}`;
  return `<p class="muted">${escape(ui.follow)}</p>${body}`;
}

function imageUrl(image) {
  return `${base}images/${image.path}?v=${image.hash}`;
}

function gallery(locale, images) {
  if (!images) return "";
  return `<details class="gallery"><summary>${escape(locale.ui.gallery)}</summary>
    <ul>${images.map(image => `<li><a href="${imageUrl(image)}">
      ${escape(locale.devices[image.profile])} · ${image.width * image.dpr} × ${image.height * image.dpr}
    </a></li>`).join("")}</ul></details>`;
}

function stepMarker(image, caption, id = `step-${image.step}`) {
  if (!image.target) return "";
  const [x, y, width, height] = image.target;
  const display = image.detail ?? image;
  if (id === "settings-overview" || id === "background-targets") {
    const center = 100 * (x + width / 2) / display.width;
    const isBelow = id === "background-targets" && y > display.height / 2;
    const gap = isBelow ? display.height - y - height : y;
    return `<a class="marker ${isBelow ? "below" : "above"}" style="--x:${center}%;--distance:${100 * Math.max(0, gap - 5) / display.width}cqw" href="#${id}" aria-label="${caption}">
      <span class="number">${image.step}</span><span class="leader" aria-hidden="true"></span>
    </a>`;
  }
  const left = x + width / 2 < display.width / 2;
  const centerY = 100 * (y + height / 2) / display.height;
  const edge = left ? x : display.width - x - width;
  const end = Math.max(2, edge - 5);
  return `<a class="marker ${left ? "left" : "right"}" style="--y:${centerY}%;--distance:${100 * end / display.width}cqw" href="#${id}" aria-label="${image.step}. ${caption}">
    <span class="number">${image.step}</span>
    <span class="leader" aria-hidden="true"></span>
  </a>`;
}

function workflow(locale, group, chapter, device) {
  const { ui, labels, guidance } = locale;
  const imageDevice = device === "smartphone" ? "iPhone" : "iPad";
  const definition = chapters[chapter - 2];
  const [purpose, ...steps] = locale.chapters[chapter - 2];
  const images = group.chapters[chapter];
  const label = key => {
    const text = locale.terms[key] ?? labels[key] ?? ui[key];
    if (!text) throw new Error(`Missing guide label ${locale.language}/${key}`);
    return escape(text);
  };
  if (chapter === 17) steps.push(guidance.rating);
  const capture = image => {
    const caption = label(definition.captions[image.state - 1]);
    const display = image.detail ?? image;
    const marker = stepMarker(image, caption);
    return `<figure style="--image-width:${display.width}px">
      <div class="capture-frame" tabindex="0" role="region" aria-label="${caption}">
        <div class="capture"><img width="${display.width}" height="${display.height}" src="${imageUrl(display)}" loading="${image === images[0] ? "eager" : "lazy"}" alt="${caption} · ${escape(locale.devices[image.profile])}">${marker}</div>
      </div>
      <figcaption><a href="${imageUrl(image)}">${caption} · ${escape(ui.full)}</a></figcaption></figure>`;
  };
  const procedure = steps.map((step, index) => {
    const path = definition.paths[index].map(label).join(" · ");
    const appleLink = chapter === 11 && index === 0
      ? `<p><a href="#apple-calendar">${escape(locale.appleCalendar.title.replace("{device}", imageDevice))}</a></p>`
      : "";
    const androidLink = chapter === 11 && index === 0
      ? `<p><a href="#android-calendar">${escape(locale.androidCalendar.title)}</a></p>`
      : "";
    const extra = chapter === 17 && index === 2 ? `<a href="/contact/?lang=${locale.language}">${label("contact")}</a>` : "";
    const shots = images.filter(image => image.step === index + 1).map(capture).join("");
    const context = chapter === 16 && index === 0 ? guidance.transferScope :
      chapter === 16 && index === 1 ? guidance.reviewSelection :
      chapter === 16 && index === 2 ? guidance.wifiFailure :
      chapter === 15 && index === 1 ? locale.terms.copy.error :
      "";
    return `<li id="step-${index + 1}" tabindex="-1"><h3><span class="number">${index + 1}</span>${path}</h3>
      <p>${escape(step)}</p>${appleLink}${androidLink}${extra}${context ? `<p>${escape(context)}</p>` : ""}
      ${shots ? `<div class="captures">${shots}</div>` : ""}</li>`;
  }).join("");
  return `<p class="muted">${escape(purpose)}</p><div class="workflow">
    <ol class="legend">${procedure}</ol>${definition.notes.map(key => `<p class="guidance">${escape(guidance[key])}</p>`).join("")}</div>`;
}

function calendarPicture(name, width, height, caption, maxWidth, ui, credit = "") {
  const src = base + "images/" + name + ".png";
  return `<figure style="--image-width:min(100%, ${maxWidth}px)">
      <div class="capture"><img src="${src}" width="${width}" height="${height}"
        loading="lazy" alt="${caption}"></div>
      <figcaption><a href="${src}">${caption} \u00b7 ${escape(ui.full)}</a>${credit}</figcaption>
    </figure>`;
}

function androidCalendarPicture(locale, device, name, caption, fold = false) {
  const phone = device === "smartphone";
  const profile = fold ? "fold" : phone ? "phone" : "tablet";
  const [width, height] = fold ? [1768, 1472] : phone ? [1080, 2340] : [1600, 2560];
  const { language, androidCalendar: a, ui } = locale;
  const title = caption + " \u00b7 " + (fold ? escape(a.fold) + " \u00b7 " : "") + escape(a.preview);
  return calendarPicture("android-calendar/" + language + "/" + profile + "-" + name,
    width, height, title, fold ? 884 : phone ? 360 : 790, ui);
}

function androidCalendarSettings(locale, device, settingsOnly) {
  const { androidCalendar: a, terms } = locale;
  const values = {
    show: terms[device === "smartphone" ? "deviceShowphone" : "deviceShowtablet"],
    foldShow: a.foldShow,
    choose: terms.deviceChoose,
    apply: terms.organizationApply,
  };
  const text = key => escape(a[key].replace(/\{(\w+)\}/g, (_, name) => values[name]));
  const selected = androidCalendarPicture(locale, device, "settings", escape(values.choose + " \u00b7 " + values.apply));
  const instructions = `<p>${text("settings")}</p><p>${text("apply")}</p>`;
  if (settingsOnly) {
    return `<h4>Android</h4>${instructions}<div class="captures">${selected}</div>`;
  }
  return `${instructions}
    <div class="captures">
      ${androidCalendarPicture(locale, device, "switch", escape(values.show))}
      ${selected}
    </div>
    <div class="captures">${androidCalendarPicture(locale, device, "settings", escape(values.foldShow), true)}</div>`;
}

const appleImages = {
  "mac-icloud": [872, 305],
  "mac-toggle": [974, 1030],
  "mac-list": [165, 85],
  "ipad-icloud": [638, 181],
  "mac-calendar": [1144, 826],
  "mac-editor": [1144, 726],
  "iphone-icloud": [520, 94],
  "iphone-list": [760, 780],
  "iphone-appointment": [1206, 2622],
  "ipad-list": [1668, 2420],
  "ipad-appointment": [1668, 2420],
};

function appleCalendarGuide(locale, device) {
  const { language, appleCalendar: a, terms, labels, ui } = locale;
  const phone = device === "smartphone";
  const model = phone ? "iPhone" : "iPad";
  const platform = model.toLowerCase();
  const values = {
    device: model,
    show: terms["deviceShow" + platform],
    choose: terms.deviceChoose,
    apply: terms.organizationApply,
    add: a.addDetails,
    details: labels.calendarMyDetails,
  };
  const text = key => escape(a[key].replace(/\{(\w+)\}/g, (_, name) => values[name]));
  const paragraph = key => `<p>${text(key)}</p>`;
  const picture = (name, caption, maxWidth, credit = "") => {
    const [width, height] = appleImages[name] ?? (phone ? [1170, 2532] : [2048, 2732]);
    return calendarPicture("apple-calendar/" + name, width, height, caption, maxWidth, ui, credit);
  };
  const apple = (name, caption, width) => picture(name, text(caption) + " \u00b7 " + text("appleShot"), width);
  const example = (name, caption, width, source, url) =>
    picture(name, text(caption), width, ` · <a href="${url}">${source}</a>`);
  const local = (name, caption) => picture(platform + "-" + name,
    text(caption) + " \u00b7 " + text("localShot"), phone ? 402 : 720);
  const preview = (name, caption) => picture(language + "/" + device + "-" + name,
    escape(caption) + " \u00b7 " + text("appShot"), phone ? 390 : 760);
  const settings = route(language, device, 13) + "#settings-plannerTitle";
  return `<section class="customization workflow" id="apple-calendar">
    <h2>${text("title")}</h2>
    ${paragraph("intro")}
    <section class="guide-step">
      <h3>Mac \u00b7 iCloud</h3>
      ${paragraph("macSetup")}
      <div class="captures">
        ${apple("mac-icloud", "icloud", 680)}
        ${example("mac-toggle", "icloud", 480, "Zeeg", "https://zeeg.me/en/blog/post/how-to-use-apple-calendar-effectively")}
      </div>
      ${paragraph("macList")}
      <div class="captures">
        ${apple("mac-calendar", "toolbar", 760)}
        ${example("mac-list", "list", 165, "Drexel University", "https://support.cci.drexel.edu/remote-conferencing-and-class-capture/import-ical-apple-calendar-microsoft-outlook/")}
      </div>
      <h4>${text("create")}</h4>
      ${paragraph("example")}
      ${paragraph("save")}
      <div class="captures">${apple("mac-editor", "editor", 760)}</div>
      <p class="guidance">${text("future")}</p>
    </section>
    <section class="guide-step">
      <h3>${model} \u00b7 iCloud</h3>
      ${paragraph("mobileSetup")}
      <div class="captures">
        ${phone ? apple("iphone-icloud", "icloud", 520) :
          example("ipad-icloud", "icloud", 638, "Apeaksoft", "https://www.apeaksoft.com/es/transfer-data/sync-ipad-iphone-calendar/")}
      </div>
      ${paragraph(phone ? "phoneList" : "tabletList")}
      <div class="captures">${phone ? apple("iphone-list", "list", 380) : local("list", "list")}</div>
      ${paragraph("verify")}
      <div class="captures">${local("appointment", "appointment")}</div>
    </section>
    <section class="guide-step">
      <h3>JM Notes \u00b7 <a href="${settings}">${escape(terms.settingsTitle)} \u2192 ${escape(terms.plannerTitle)}</a>
        \u2192 ${escape(terms.plannerCalendarHeading)}</h3>
      ${paragraph("settings")}
      <div class="captures">${preview("settings", terms.plannerCalendarHeading)}</div>
      ${paragraph("planner")}
      <div class="captures">${preview("planner", terms.plannerTitle + " \u00b7 Project meeting")}</div>
      <h4>${text("syncTitle")}</h4>
      ${paragraph("sync")}
      <p class="guidance">${text("physical")}</p>
      <h4>${text("privateTitle")}</h4>
      ${paragraph("details")}
    </section>
    <section class="guide-step">
      <h3>${text("missing")}</h3>
      ${paragraph("troubleApple")}
      ${paragraph("troubleJM")}
      <p class="guidance">${text("references")} \u00b7
        <a href="https://support.apple.com/en-gb/guide/icloud/mme4d73a8727/icloud">${text("icloud")}</a> \u00b7
        <a href="https://support.apple.com/en-euro/guide/calendar/icalwr13-events/mac">${text("create")}</a> \u00b7
        <a href="https://support.apple.com/en-us/102543">${text("syncTitle")}</a>
      </p>
    </section>
  </section>`;
}

function androidCalendarGuide(locale, device) {
  const { language, androidCalendar: a, terms, labels, ui } = locale;
  const values = {
    apply: terms.organizationApply,
    review: labels.plannerReviewMove,
    readOnly: terms.deviceReadOnly,
    keep: labels.calendarKeepBoth,
    later: labels.calendarLater,
    details: labels.calendarMyDetails,
    add: locale.appleCalendar.addDetails,
  };
  const text = key => escape(a[key].replace(/\{(\w+)\}/g, (_, name) => values[name]));
  const paragraph = key => `<p>${text(key)}</p>`;
  const samsung = (name, caption) =>
    calendarPicture("android-calendar/" + name, 624, 802, caption + " \u00b7 " + text("samsungShot"), 380, ui);
  const preview = (name, caption, fold = false) =>
    androidCalendarPicture(locale, device, name, caption, fold);
  const settings = route(language, device, 13) + "#settings-plannerTitle";
  return `<section class="customization workflow" id="android-calendar">
    <h2>${text("title")}</h2>
    ${paragraph("intro")}
    ${paragraph("accounts")}
    <section class="guide-step">
      <h3>${text("samsung")}</h3>
      ${paragraph("create")}
      <div class="captures">${samsung("month", text("month"))}</div>
      ${paragraph("enter")}
      <div class="captures">${calendarPicture("android-calendar/time", 206, 91,
        text("time") + " · " + text("samsungShot"), 310, ui,
        ' · <a href="https://www.samsung.com/za/support/mobile-devices/how-can-i-use-the-calendar-app-on-my-samsung-smartphone/">Samsung</a>')}</div>
      ${paragraph("choose")}
      <div class="captures">
        ${samsung("editor", text("fields"))}
        ${samsung("calendars", text("select"))}
      </div>
      ${paragraph("google")}
      ${paragraph("local")}
      ${paragraph("save")}
      <div class="captures">
        ${samsung("save", text("saveButton"))}
        ${samsung("saved", text("saved"))}
      </div>
      <p class="guidance"><a href="https://www.samsung.com/uk/support/mobile-devices/how-to-sync-your-google-calendar-on-your-samsung-galaxy-device/">Samsung \u00b7 Google Calendar</a>
        \u00b7 <a href="https://www.samsung.com/ae/support/mobile-devices/how-to-use-the-samsung-calendar-app/">${text("samsung")}</a></p>
    </section>
    <section class="guide-step">
      <h3>${text("display")}</h3>
      <p class="choices"><a href="${settings}">JM Notes \u2192 ${escape(terms.settingsTitle)} \u2192 ${escape(terms.plannerTitle)}</a>
        \u2192 ${escape(terms.plannerCalendarHeading)}</p>
      ${androidCalendarSettings(locale, device, false)}
      ${paragraph("planner")}
      <h4>${text("conflict")}</h4>
      ${paragraph("comparison")}
      <div class="captures">${preview("planner", text("source") + " \u00b7 Android test")}</div>
      ${paragraph("review")}
      <div class="captures">
        ${preview("review", escape(labels.calendarConflict + " \u00b7 " + values.review))}
      </div>
      <div class="captures">${preview("planner", escape(labels.calendarConflict + " \u00b7 " + values.review), true)}</div>
      <h4>${escape(values.details)}</h4>
      ${paragraph("private")}
    </section>
    <section class="guide-step">
      <h3>${text("missing")}</h3>
      ${paragraph("missingCheck")}
      ${paragraph("trouble")}
      <p class="guidance"><a href="https://support.google.com/android/answer/9431959">${text("permission")}</a>
        \u00b7 <a href="https://support.google.com/calendar/answer/6261951">Google Calendar</a></p>
      <h4>${text("physical")}</h4>
      ${paragraph("evidence")}
    </section>
  </section>`;
}

function widgetChapter(locale, device) {
  const { widgets: w, ui, language, titles } = locale;
  const phone = device === "smartphone";
  const prefix = phone ? "phone" : "tablet";
  const picture = (key, caption) => {
    const { name, width, height } = w.images[prefix + "-" + key];
    const src = "/jm-notes/showcase/" + language + "/" + name;
    return `<figure style="--image-width:${width}px">
      <div class="capture"><img src="${src}" width="${width}" height="${height}"
        loading="lazy" alt="${escape(caption)}"></div>
      <figcaption><a href="${src}">${escape(caption)} · ${escape(ui.full)}</a></figcaption>
    </figure>`;
  };
  const sizes = ["small", "medium", "large", "extra"].slice(0, phone ? 3 : 4);
  return `<div class="customization workflow">
    <p class="muted">${escape(locale.chapters[16][0])}</p>
    <div class="legend">
      <section class="guide-step">
        <h3>iOS / iPadOS</h3><p>${escape(w.apple)}</p>
        <h3>Android / Huawei</h3><p>${escape(w.android)}</p>
      </section>
      <section class="guide-step">
        <h3><a href="${route(language, device, 13)}#settings-homeWidgets">${escape(w.settings)}</a>
          · ${escape(titles[17])} · ${escape(w.apply)}</h3>
        <p>${escape(w.notice)}</p>
        <ul>${w.modes.map(mode => `<li>${escape(mode)}</li>`).join("")}</ul>
        <div class="captures">${picture("settings", w.settingsView)}</div>
        <h3>${escape(w.preview)} · ${phone ? "iPhone" : "iPad"}</h3>
        <div class="captures">${picture("summary", w.modes[0])}${picture("hidden", w.modes[1])}</div>
      </section>
      <section class="guide-step">
        ${sizes.map((size, index) => `<p>${escape(w.sizes[index])}</p>
          <div class="captures">${picture(size, w.preview + " · " + (phone ? "iPhone" : "iPad"))}</div>`).join("")}
        <p>${escape(w.usage)}</p>
        <p class="guidance">${escape(w.refresh)}</p>
      </section>
    </div>
  </div>`;
}

function render(locale, device, chapter) {
  const { language, ui, titles } = locale;
  const phone = device === "smartphone";
  const group = screens[language][device];
  const title = phone ? ui.phoneTitle : ui.tabletTitle;
  const heading = number(chapter) + " · " + titles[chapter - 1];
  const link = (n, text) => `<a rel="${n < chapter ? "prev" : "next"}" href="${route(language, device, n)}">${escape(text)}</a>`;
  const outline = `<nav class="outline" aria-label="${escape(ui.chapters)}"><h3>${escape(ui.chapters)}</h3><ol>
    ${titles.map((name, i) => `<li><span class="chapter-no">${number(i + 1)}</span><a href="${route(language, device, i + 1)}"${i + 1 === chapter ? ' aria-current="page"' : ""}>${escape(name)}</a></li>`).join("")}
  </ol></nav>`;
  const guide = chapter === 1 ? homePage(locale, group, phone) :
    chapter === 18 ? widgetChapter(locale, device) :
    chapter === 13 ? "" : workflow(locale, group, chapter, device);
  const body = chapter === 11 ? guide + appleCalendarGuide(locale, device) + androidCalendarGuide(locale, device) :
    chapter === 18 ? guide :
    guide + customization(locale, device, chapter, { escape, route, imageUrl, stepMarker, androidCalendarSettings });
  const chapterTurn = `<nav class="chapter-turn" aria-label="${escape(ui.chapters)}">
      ${chapter > 1 ? link(chapter - 1, "← " + ui.previous) : ""}
      ${chapter < titles.length ? link(chapter + 1, ui.next + " →") : ""}
    </nav>`;
  const section = `<section class="section" id="chapter-${number(chapter)}"><h2>${escape(heading)}</h2>${body}
    ${gallery(locale, group.gallery[chapter])}
    ${chapterTurn}</section>`;
  const langLinks = Object.entries(languages).map(([code, name]) =>
    `<a lang="${code}" href="${route(code, device, chapter)}"${code === language ? ' aria-current="page"' : ""}>${flag(code)}${name}${checkIcon}</a>`).join("");
  const devices = ["smartphone", "tablet"].map((kind, i) =>
    `<a class="device" href="${route(language, kind, chapter)}"${kind === device ? ' aria-current="page"' : ""}>${escape(i ? ui.tablets : ui.phones)}</a>`).join("");
  return `<!doctype html>
<html lang="${language}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, follow">
<title>JM Notes V2.1 · ${escape(title)} · ${escape(heading)}</title>
<meta name="description" content="${escape(chapter === 1 ? ui.intro : locale.chapters[chapter - 2][0])}">
<link rel="icon" href="/jm-notes/branding/jm-notes-launcher.png">
<link rel="stylesheet" href="${base}guide.css?v=${styleVersion}">
</head><body class="${phone ? "phone" : "tablet"}-guide">
<header>
<a class="guide-home" href="/jm-notes/?lang=${language}"><img src="/jm-notes/branding/jm-notes-launcher.png" alt="" width="52" height="52">JM Notes</a>
<a class="site-home" href="/?lang=${encodeURIComponent(language)}">
<img src="/jm-authenticator/branding/jm-shield.png" alt="" width="29" height="29">JM Authenticator
<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></a>
<details class="languages"><summary aria-label="${escape(ui.language)} · ${languages[language]}">${flag(language)}${languages[language]}</summary>
<nav aria-label="${escape(ui.language)}">${langLinks}</nav></details></header>
<main><p class="eyebrow">JM Notes V2.1 · ${escape(locale.labels.userGuideTitle)}</p><h1>${escape(title)}</h1>
<p class="muted">${phone ? "iPhone · iPhone mini · Android" : "iPad · iPad mini · Android"}</p>
<nav class="devices" aria-label="${escape(locale.labels.userGuideTitle)}">${devices}</nav>
${chapterTurn}
${phone ? `<div class="layout">${outline}${section}</div>` : section + outline}
<footer><a href="/jm-notes/?lang=${language}">JM Notes</a>
<a id="notes-policy" hidden>${escape(locale.labels.privacyPolicyTitle)}</a>
<a href="/contact/?lang=${language}">${escape(ui.contact)}</a></footer>
</main><script src="${base}guide.js" defer></script></body></html>`;
}

export function* notesGuideFiles() {
  for (const language of Object.keys(languages)) {
    const locale = { language, ...read(`./locales/${language}.json`) };
    for (const device of ["smartphone", "tablet"]) {
      for (let chapter = 1; chapter <= locale.titles.length; chapter++) {
        const path = route(language, device, chapter).slice(1);
        yield { path: path.endsWith("/") ? path + "index.html" : path, html: render(locale, device, chapter) };
      }
    }
  }
}

export function notesGuideMiddleware(req, res, next) {
  const path = req.url.split("?")[0];
  if (!path.startsWith(base)) return next();
  const file = path.slice(1) + (path.endsWith("/") ? "index.html" : "");
  if (!file.endsWith(".html")) return next();
  const page = devPages.get(file);
  if (!page) return next();
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.end(page.html);
}

const devPages = new Map(Array.from(notesGuideFiles(), page => [page.path, page]));
