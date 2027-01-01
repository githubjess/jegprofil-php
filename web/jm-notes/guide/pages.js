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
  "plannerToday", "plannerWeek", "clock", "plannerPastEntries", "linked", "empty",
];
const tabletOrder = [6, 11, 17, 18, 19, 5, 4, 12, 15, 8, 9, 10, 13, 14, 16];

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
    captions: ["plannerReschedule", "homeCompact", "homeFocusMode", "plannerUndatedTitle"],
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
    captions: ["homeTodos", "plannerAddTodo", "linked"],
  },
  {
    paths: [
      ["quickReminderAdd", "reminderRepeatText", "quickReminderDateTime", "repeatExtras", "organizationApply"],
      ["plannerEdit", "quickReminderEditorTitle", "organizationApply"],
      ["snoozeLabel", "followUpAlerts"],
    ],
    notes: ["reminderRepeatGuide", "snoozeGuide"],
    captions: ["quickReminderAdd", "reminderRepeatTitle", "repeatExtras", "snoozeLabel", "followUpAlerts"],
  },
  {
    paths: [
      ["plannerAddTask", "qEntry", "plannerTaskKind", "plannerTodo", "plannerAlarm"],
      ["qAccept", "organizationApply", "cancel"],
      ["qStartTime", "plannerDuration"],
    ],
    notes: ["qStart", "qScheduleGuide", "qPrivacy", "qFinish"],
    captions: ["qEntry", "plannerTaskKind", "qAccept", "organizationApply"],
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
    captions: ["globalSearchSearch", "globalSearchOpenPersonalCard", "secureNotebookViewCards", "globalSearchOpenInPlanner", "plannerAlarm"],
  },
  {
    paths: [
      ["settingsTitle", "languageSettingTitle", "appearanceTitle"],
      ["stackCardBackground", "iconStudioTitle", "plannerTitle", "plannerIntervalTitle"],
      ["homeCompact", "plannerReschedule", "homeNormalMode", "homeFocusMode"],
    ],
    notes: ["plannerIntervalNote"],
    captions: ["settingsTitle", "appearanceTitle", "plannerIntervalTitle"],
  },
  {
    paths: [
      ["settingsTitle", "securityTitle", "securityAppLockTitle", "accountsLockNow"],
      ["securityInformationTitle"],
      ["securityAppLockTitle"],
    ],
    notes: ["securityAppLockLimitations", "securityDeviceAuthenticationAdvice", "securityClipboardWarning"],
    captions: ["securityTitle"],
  },
  {
    paths: [
      ["settingsTitle", "settingsBackupsRestoresLabel", "backupCreateNew", "backupAccounts"],
      ["backupRestoreFile", "backupSelectFile", "restoreChooseTitle"],
      ["settingsBackupsRestoresLabel"],
    ],
    notes: ["backupPasswordWarning", "restoreSelectionAdvice", "backupHistoryWarning"],
    captions: ["settingsBackupsRestoresLabel", "backupCreateNew", "backupRestoreFile"],
  },
  {
    paths: [
      ["settingsTitle", "secureTransferTitle", "secureTransferSend", "secureTransferReceive"],
      ["secureTransferEverything", "secureTransferGenerate"],
      ["cancel"],
    ],
    notes: ["secureTransferCompare", "qTransferScope", "secureTransferOriginalPreserved", "secureTransferInterrupted"],
    captions: ["secureTransferTitle", "secureTransferSend"],
  },
  {
    paths: [
      ["settingsTitle", "settingsAboutSection", "aboutTitle", "userGuideTitle"],
      ["securityTitle", "plannerTitle", "globalSearchSearchIn"],
      ["contact"],
    ],
    notes: ["aboutRecoveryAdvice"],
    captions: ["aboutTitle", "userGuideTitle"],
  },
];

function annotation(image, controls, phone) {
  const { width, height, points } = image;
  const margin = phone ? 30 : 52;
  const lines = points.map(([x, y, tx, ty], index) => {
    const radius = phone ? 9 : (index === 10 || index === 11 ? 12 : 18);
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
  const screenshot = `<div class="annotated ${phone ? "phone" : "tablet"}-annotation">
    <img width="${image.width}" height="${image.height}" src="${base}images/${image.path}" alt="${escape(locale.devices[image.profile] + " · " + title)}">
    ${annotation(image, controls, phone)}
    <a class="full-size" href="${base}images/${image.path}">${escape(ui.open)}</a>
  </div>`;
  const body = phone
    ? `<div class="example-layout">${screenshot}${legend(controls, "")}</div>`
    : `<div class="tablet-side-layout">${legend(controls.filter(c => c.number < 15 && c.number % 2), "tablet-side-cards")}${screenshot}</div>
       ${legend(controls.filter(c => c.number === 15 || !(c.number % 2)), "tablet-below")}`;
  return `<p class="muted">${escape(ui.follow)}</p>${body}`;
}

function gallery(locale, images) {
  if (!images) return "";
  return `<details class="gallery"><summary>${escape(locale.ui.gallery)}</summary>
    <ul>${images.map(image => `<li><a href="${base}images/${image.path}">
      ${escape(locale.devices[image.profile])} · ${image.width} × ${image.height}
    </a></li>`).join("")}</ul></details>`;
}

function stepMarker(image, caption) {
  if (!image.target) return "";
  const [x, y, width, height] = image.target;
  const left = x + width / 2 < image.width / 2;
  const centerY = 100 * (y + height / 2) / image.height;
  const edge = left ? x : image.width - x - width;
  const end = edge + Math.min(width * .15, 8);
  return `<a class="marker ${left ? "left" : "right"}" style="--y:${centerY}%;--distance:${100 * end / image.width}cqw" href="#step-${image.step}" aria-label="${image.step}. ${caption}">
    <span class="number">${image.step}</span>
    <span class="leader" aria-hidden="true"></span>
  </a>`;
}

function workflow(locale, group, chapter) {
  const { ui, labels, guidance } = locale;
  const definition = chapters[chapter - 2];
  const [purpose, ...steps] = locale.chapters[chapter - 2];
  const images = group.chapters[chapter];
  const label = key => {
    const text = labels[key] ?? ui[key];
    if (!text) throw new Error(`Missing guide label ${locale.language}/${key}`);
    return escape(text);
  };
  const procedure = steps.map((step, index) => {
    const path = definition.paths[index].map(label).join(" · ");
    return `<li id="step-${index + 1}" tabindex="-1"><h3><span class="number">${index + 1}</span>${path}</h3>
      <p>${escape(step)}</p>${chapter === 17 && index === 2 ? `<a href="/contact/?lang=${locale.language}">${label("contact")}</a>` : ""}</li>`;
  }).join("");
  const captures = images.map((image, index) => {
    const caption = label(definition.captions[image.state - 1]);
    const href = base + "images/" + image.path;
    const marker = stepMarker(image, caption);
    return `<figure><div class="capture"><img width="${image.width}" height="${image.height}" src="${href}" loading="${index ? "lazy" : "eager"}" alt="${caption} · ${escape(locale.devices[image.profile])}">${marker}</div>
      <figcaption><a href="${href}">${caption} · ${escape(ui.full)}</a></figcaption></figure>`;
  }).join("");
  return `<p class="muted">${escape(purpose)}</p><div class="workflow"><div class="captures">${captures}</div>
    <div><ol class="legend">${procedure}</ol>${definition.notes.map(key => `<p class="guidance">${escape(guidance[key])}</p>`).join("")}</div></div>`;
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
  const body = chapter === 1 ? homePage(locale, group, phone) : workflow(locale, group, chapter);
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
<a class="guide-home" href="/jm-notes/"><img src="/jm-notes/branding/jm-notes-launcher.png" alt="" width="52" height="52">JM Notes</a>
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
</main></body></html>`;
}

export function* notesGuideFiles() {
  for (const language of Object.keys(languages)) {
    const locale = { language, ...read(`./locales/${language}.json`) };
    for (const device of ["smartphone", "tablet"]) {
      for (let chapter = 1; chapter <= 17; chapter++) {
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
