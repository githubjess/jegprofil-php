import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { exploreHomeScreen } from "./guide-home-screen.js";

const guideUrl = "/jm-authenticator/guide/";
const supportUrl = "/jm-authenticator/support/";
const source = new URL("./public/jm-authenticator/guide/", import.meta.url);
const read = (name, root = source) => readFileSync(new URL(name, root), "utf8");
function versionedAsset(name) {
  const bytes = readFileSync(new URL(name, source));
  const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 12);
  return `${guideUrl}${name}?v=${hash}`;
}
const homeStylesheet = "shared/home-screen.css";
const securityStylesUrl = versionedAsset("shared/security.css");
const homeScriptUrl = versionedAsset("shared/home-screen.js");
const homeStyles = read(homeStylesheet);
const homeStylesHash = createHash("sha256").update(homeStyles).digest("hex").slice(0, 12);
export const interactiveGuideStylesheet = {
  path: `${guideUrl.slice(1)}shared/home-screen.${homeStylesHash}.css`,
  css: homeStyles,
};
const escape = (value) => String(value).replace(/[&<>"']/g, (char) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

export const languages = {
  en: "English", de: "Deutsch", es: "Español", fr: "Français", pt: "Português",
  ru: "Русский", vi: "Tiếng Việt", "zh-Hans": "简体中文", "zh-Hant": "繁體中文",
};
const v13Chapters = [
  ["add-account", ["home-screen", "open-add-account", "add-methods", "setup-key", "advanced-totp", "confirm-account", "account-ready"], "codes-grid.png"],
  ["security", ["open-security", "app-lock", "face-id", "auto-lock", "lock-on-return", "hide-codes", "security-information"]],
  ["codes", ["codes-home", "codes-reveal", "codes-copy", "codes-search", "codes-views"], "codes-list.png"],
  ["backup", ["backup-formats", "backup-create", "backup-history"]],
  ["restore", ["restore-compatibility", "restore-file", "restore-selection"]],
  ["import", ["import-automatic", "import-google", "import-2fas", "import-ente", "import-aegis", "import-bitwarden", "import-keya", "import-otp-auth", "import-proton", "import-stratum", "import-review"]],
  ["organize", ["organize-layout", "organize-icons", "organize-appearance"]],
  ["notebook", ["notebook-personal", "notebook-linked", "notebook-fields"]],
  ["secure-records", ["secure-records-lens", "secure-records-qr", "secure-records-transfer", "platforms", "maintenance"]],
  ["faq", ["faq-invalid-code", "faq-password", "faq-skipped", "faq-device"]],
  ["help", ["help-contact"]],
];
const versions = [
  { path: "v1.3", version: "1.3", chapters: v13Chapters },
  { path: "v1.4", version: "1.4" },
  { path: "v1.5", version: "1.5", catalogs: "shared/catalogs/v1.5",
    interactiveChapters: [exploreHomeScreen],
    reader: {
      stylesheet: versionedAsset("v1.5/reader/reader.css"),
      script: versionedAsset("v1.5/reader/reader.js"),
    } },
];

const legacySections = {
  "home-screen": ["home", "chapter-01-overview"],
  "open-security": ["chapter-02-overview"],
  "codes-home": ["chapter-03-overview"],
  "import-google": ["import-google-steps"],
  "import-2fas": ["import-2fas-steps"],
  "import-ente": ["import-ente-steps"],
  platforms: ["platforms-title"],
};
const supportSections = [
  ["contact", "help", "help-contact"],
  ["getting-started", "add-account", "account-ready"],
  ["backups", "restore", "restore-compatibility"],
  ["transfers", "import", "import-review"],
  ["icon-studio", "organize", "organize-icons"],
  ["secure-information", "notebook", "notebook-personal"],
  ["security", "security", "security-information"],
  ["code-problems", "faq", "faq-invalid-code"],
];
const providers = {
  "import-google": "Google Authenticator", "import-2fas": "2FAS Authenticator",
  "import-ente": "Ente Auth", "import-aegis": "Aegis", "import-bitwarden": "Bitwarden",
  "import-keya": "Keya Authenticator", "import-otp-auth": "OTP Auth",
  "import-proton": "Proton Authenticator", "import-stratum": "Stratum Authenticator",
};
const providerLinks = {
  "import-google": "https://support.google.com/accounts/answer/1066447",
  "import-ente": "https://ente.io/help/auth/",
  "import-aegis": "https://github.com/beemdevelopment/Aegis/blob/master/FAQ.md",
  "import-bitwarden": "https://bitwarden.com/help/authenticator-import-export/",
};
const heroIcons = {
  complete: '<path d="M12 7v14M3 5.5c3-.8 6-.3 9 2 3-2.3 6-2.8 9-2v13c-3-.8-6-.3-9 2-3-2.3-6-2.8-9-2z"/>',
  pending: '<path d="M7 3h7l4 4v14H7zM14 3v5h4M10 12h5m-5 4h5"/>',
};
const imageDetails = {
  "codes-grid.png": { width: 720, height: 1560 },
  "codes-list.png": { width: 720, height: 1560 },
};

function readCatalog(language, edition) {
  const ui = JSON.parse(read(`./locales/${language}.json`, import.meta.url));
  const terms = JSON.parse(read("shared/app-terms.json"))[language];
  const commonContent = JSON.parse(read(`shared/catalogs/${language}.json`));
  const content = edition?.catalogs
    ? { ...commonContent, ...JSON.parse(read(`${edition.catalogs}/${language}.json`)) }
    : commonContent;
  const translate = (key) => {
    const value = content[key] ?? ui[key];
    if (typeof value !== "string" || !value.trim()) throw new Error(`Missing guide text: ${language}/${key}`);
    return value.replace(/\{([A-Za-z0-9]+)\}/g, (_, term) => {
      if (!terms[term]) throw new Error(`Missing app term: ${language}/${term}`);
      return terms[term];
    });
  };
  return (key) => escape(translate(key));
}

function editionsUrl(path, language) {
  return `${path}${language === "en" ? "" : `${language}/`}`;
}

function layout({ page, path, language, title, description, body, t, pending, homeStylesUrl, reader }) {
  const header = read("shared/header.html")
    .replace(/(<(a|span|label)\b[^>]*\sdata-i18n(-text)?="([^"]+)"[^>]*>)(.*?)(<\/\2>)/gs,
      (_, open, tag, mode, key, label, close) =>
        `${open}${mode === "-text" ? label.match(/^<svg.*?<\/svg>/s)?.[0] ?? "" : ""}${t(key)}${key === "nav.shareMonitor" ? ' <span aria-hidden="true">↗</span>' : ""}${close}`)
    .replace(/(<div class="jm-language" hidden>[\s\S]*?<\/div>)\s*<\/nav>/, "</nav>$1")
    .replace(/(<nav class="jm-nav"[\s\S]*?<\/nav>)(<div class="jm-language" hidden>[\s\S]*?<\/div>)/,
      (_, nav, selector) => `<div class="nav-tools"><button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" hidden>${t("a11y.mainNav")}</button>${selector}</div>${nav.replace("<nav ", '<nav id="site-nav" ')}`)
    .replace(/aria-current="page"/, page === "support" ? "" : 'aria-current="page"')
    .replace('href="/jm-authenticator/support/"', `href="${editionsUrl(supportUrl, language)}"${page === "support" ? ' aria-current="page"' : ""}`)
    .replace('href="/jm-authenticator/guide/"', `href="${editionsUrl(guideUrl, language)}"`)
    .replace(/(data-i18n-aria-label="([^"]+)"[^>]*?aria-label=")[^"]*/g, (_, start, key) => `${start}${t(key)}`);
  const localeLinks = Object.entries(languages).map(([code, label]) =>
    `<a href="${editionsUrl(path, code)}" hreflang="${code}" lang="${code}"${code === language ? ' aria-current="page"' : ""}>${label}</a>`).join(" ");
  const alternates = Object.keys(languages).map((code) =>
    `<link rel="alternate" hreflang="${code}" href="https://jegprofil.info${editionsUrl(path, code)}">`).join("\n");
  return `<!doctype html>
<html lang="${language}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${description}">
${pending ? '<meta name="robots" content="noindex, follow">' : ""}
<title>${title} | JM Authenticator</title>
<link rel="canonical" href="https://jegprofil.info${editionsUrl(path, language)}">
${alternates}
<link rel="icon" href="/favicon.ico?v=2">
<link rel="stylesheet" href="${guideUrl}shared/guide.css">
<script type="module" src="/jm-authenticator/navigation.js"></script>
${page === "chapter" ? `<script type="module" src="${guideUrl}shared/guide.js"></script>` : ""}${page === "interactive" ? `<link rel="stylesheet" href="${homeStylesUrl}">
<link rel="stylesheet" href="${securityStylesUrl}">
${reader ? `<link rel="stylesheet" href="${reader.stylesheet}">\n` : ""}<script type="module" src="${reader?.script ?? homeScriptUrl}"></script>` : ""}
</head>
<body id="top" data-guide-page="${page}" data-localized-path="${path}">
<a class="skip-link" href="#guide">${t("a11y.skip")}</a>
${header}
<main class="wrap" id="guide" tabindex="-1">${body}</main>
<footer><div class="wrap footer-inner">
<a href="${editionsUrl(guideUrl, language)}">${t("nav.guide")}</a>
<a href="${editionsUrl(supportUrl, language)}">${t("nav.support")}</a>
<a href="/jm-authenticator/privacy/" data-legal-page="privacy">${t("nav.privacyPolicy")}</a>
<a href="/privacy/">${t("nav.websitePrivacy")}</a>
<a href="/impressum/" data-legal-page="impressum">${t("nav.impressum")}</a>
<a href="#top">${t("top")}</a>
</div><nav class="wrap footer-languages" aria-label="${t("a11y.language")}">${localeLinks}</nav></footer>
</body></html>\n`;
}

function versionCard(edition, t, language) {
  const icon = edition.chapters || edition.interactiveChapters ? heroIcons.complete : heroIcons.pending;
  const status = edition.interactiveChapters
    ? readCatalog(language, edition)("explore.title")
    : t(edition.chapters ? "available" : "pending");
  return `<a class="version-card" href="${editionsUrl(`${guideUrl}${edition.path}/`, language)}">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon}</svg>
    <h2>${t("version")} ${edition.version}</h2><p>${status}</p>
    <span class="card-arrow" aria-hidden="true">→</span>
  </a>`;
}

function versionsPage(t, language) {
  const documentUrl = editionsUrl(`${guideUrl}v1.3/`, language);
  const oldLinks = v13Chapters.map(([chapter, sections]) => `<li id="${chapter}">
    <a id="${chapter}-title" data-legacy href="${documentUrl}#${chapter}">${t(chapter)}</a>
    <ul>${sections.map((section) => `<li id="${section}">${(legacySections[section] ?? []).map((alias) =>
      `<span id="${alias}"></span>`).join("")}<a data-legacy href="${documentUrl}#${section}">${titleFor(section, t)}</a></li>`).join("")}</ul></li>`).join("");
  return `<header class="hero"><h1>JM Authenticator<br>${t("nav.guide")}</h1>
    <p class="intro">${t("versionsIntro")}</p></header>
    <div class="version-grid">${versions.map((edition) => versionCard(edition, t, language)).join("")}</div>
    <details class="legacy-nav" open><summary>${t("chapterNav")} · ${t("version")} 1.3</summary><ul>${oldLinks}</ul></details>`;
}

const steps = (t, id) => t(`${id}.steps`).split(" || ");
const list = (items) => `<ol>${items.map((item) => `<li>${item}</li>`).join("")}</ol>`;
function screenshot(image, t) {
  const { width, height } = imageDetails[image];
  const url = `${guideUrl}images/${image}`;
  return `<figure class="shot"><a href="${url}"><img src="${url}" width="${width}" height="${height}" loading="lazy"
    alt="${t(`${image}.alt`)}"></a><figcaption>${t(`${image}.caption`)}</figcaption></figure>`;
}
const titleFor = (id, t) => providers[id] ?? t(id);

function chapterSection(chapters, index, t) {
  const [chapter, ids, image] = chapters[index];
  const previous = chapters[index - 1]?.[0];
  const next = chapters[index + 1]?.[0];
  const sections = ids.map((id) => {
    const sectionImage = (id === "codes-home" || id === "home-screen") && image;
    const aliases = (legacySections[id] ?? []).map((alias) => `<span id="${alias}"></span>`).join("");
    return `<section class="task" id="${id}">${aliases}<h3>${titleFor(id, t)}</h3>
      <div${sectionImage ? ' class="illustrated"' : ""}>${list(steps(t, id))}${sectionImage ? screenshot(image, t) : ""}</div>
      ${providerLinks[id] ? `<p><a href="${providerLinks[id]}">${t("sourceHelp")} · ${providers[id]}</a></p>` : ""}</section>`;
  }).join("");
  return `<section class="chapter" id="${chapter}" aria-labelledby="${chapter}-title">
    <header><h2 id="${chapter}-title">${String(index + 1).padStart(2, "0")} · ${t(chapter)}</h2>
    ${chapter === "restore" ? `<p class="note">${t("nativeNotice")}</p>` : ""}
    ${chapter === "import" ? `<p class="note">${t("importNotice")} <a href="#restore">${t("restore")}</a></p>` : ""}
    <nav class="chapter-jumps" aria-label="${t(chapter)}"><ul>${ids.map((id) => `<li><a href="#${id}">${titleFor(id, t)}</a></li>`).join("")}</ul></nav></header>
    ${sections}
    <nav class="chapter-turn" aria-label="${t("chapterNav")}">
      ${previous ? `<a href="#${previous}">← ${t("previous")} · ${t(previous)}</a>` : ""}
      ${next ? `<a href="#${next}">${t("next")} · ${t(next)} →</a>` : ""}
    </nav></section>`;
}

function guidePage(t, language, edition) {
  return `<header class="hero">
    <a class="back-link" href="${editionsUrl(guideUrl, language)}">← ${t("versions")}</a>
    <p class="eyebrow">${t("version")} ${edition.version}</p>
    <h1>${t("nav.guide")}</h1><p class="intro">${t("guideIntro")}</p>
    <div class="quick-links">
      ${["add-account", "backup", "restore", "import"].map((id) => `<a href="#${id}">${t(id)} →</a>`).join("")}
    </div>
    <div class="guide-search" hidden role="search">
      <label for="guide-search">${t("search")}</label>
      <input type="search" id="guide-search" autocomplete="off" aria-controls="guide-results">
      <p class="search-status" role="status" data-none="${t("noResults")}" data-count="${t("results")}"></p>
      <ul id="guide-results"></ul>
    </div>
  </header>
  <div class="guide-layout">
    <nav class="guide-toc" aria-label="${t("chapterNav")}"><h2>${t("chapterNav")}</h2><ol>
      ${edition.chapters.map(([id]) => `<li><a href="#${id}">${t(id)}</a></li>`).join("")}</ol></nav>
    <article>${edition.chapters.map((_, index) => chapterSection(edition.chapters, index, t)).join("")}</article>
  </div>`;
}

function interactiveGuidePage(t, language, edition) {
  return `<header class="hero">
    <a class="back-link" href="${editionsUrl(guideUrl, language)}">← ${t("versions")}</a>
    <h1>JM Authenticator — ${t("nav.guide")}</h1>
    <p class="eyebrow">${t("version")} ${edition.version}</p>
  </header>
  <article class="interactive-guide">${edition.interactiveChapters.map((chapter, index) => chapter({
    t, number: String(index + 1).padStart(2, "0"), guideUrl,
  })).join("")}</article>`;
}

function supportPage(t, language) {
  const documentUrl = editionsUrl(`${guideUrl}v1.3/`, language);
  return `<header class="hero"><h1>${t("nav.support")}</h1><p class="intro">${t("supportIntro")}</p>
  <a class="back-link" href="${editionsUrl(guideUrl, language)}">${t("versions")} →</a></header>
  <div class="guide-layout">
    <nav class="guide-toc" aria-label="${t("chapterNav")}"><h2>${t("chapterNav")}</h2><ul>
      ${supportSections.map(([id, name]) => `<li><a href="#${id}">${t(name)}</a></li>`).join("")}
    </ul></nav>
    <article id="support">${supportSections.map(([id, title, task]) => `<section id="${id}" class="chapter">
      <h2 id="${id}-title">${t(title)}</h2><p>${t(`support.${id}`)}</p>
      ${id === "contact" ? '<p><a href="mailto:support@jegprofil.info">support@jegprofil.info</a></p>' : ""}
      ${id === "security" ? `<p><a href="/jm-authenticator/privacy/">${t("nav.privacyPolicy")}</a></p>` : ""}
      <p><a href="${documentUrl}#${task}">${t("nav.guide")} · ${titleFor(task, t)}</a></p>
    </section>`).join("")}</article>
  </div>`;
}

const templates = new URL("./public/jm-authenticator/", import.meta.url);
const routes = new Map([
  [guideUrl, { page: "versions", title: "nav.guide", description: "versionsIntro", render: versionsPage }],
  [supportUrl, { page: "support", title: "nav.support", description: "supportIntro", render: supportPage }],
  ...versions.map((edition) => [`${guideUrl}${edition.path}/`, {
    edition, page: edition.interactiveChapters ? "interactive" : edition.chapters ? "chapter" : "pending",
    title: "nav.guide",
    description: edition.interactiveChapters ? "explore.intro" : edition.chapters ? "guideIntro" : "pendingDescription",
    render: edition.interactiveChapters ? interactiveGuidePage : edition.chapters ? guidePage : (t, language) => `<header class="hero">
      <a class="back-link" href="${editionsUrl(guideUrl, language)}">← ${t("versions")}</a>
      <h1>${t("version")} ${edition.version}</h1></header>
      <section class="pending-panel"><h2>${t("pending")}</h2><p>${t("pendingDescription")}</p></section>`,
  }]),
]);

function render(path, language, route, homeStylesUrl) {
  const template = read(path.slice("/jm-authenticator/".length) + "index.html", templates);
  const marker = route.edition?.path ?? route.page;
  if (!template.includes(`<!-- guide:${marker} -->`)) throw new Error(`Invalid guide page template: ${path}`);
  const t = readCatalog(language, route.edition);
  const version = route.edition ? ` · ${t("version")} ${route.edition.version}` : "";
  return layout({ path, language, t, page: route.page, homeStylesUrl, reader: route.edition?.reader,
    pending: route.page === "pending", title: `${t(route.title)}${version}`,
    description: t(route.description), body: route.render(t, language, route.edition) });
}

export function* guideFiles() {
  for (const [path, route] of routes) {
    for (const language of Object.keys(languages)) {
      yield {
        path: `${editionsUrl(path, language).slice(1)}index.html`,
        html: render(path, language, route, `/${interactiveGuideStylesheet.path}`),
      };
    }
  }
}

export function guideMiddleware(req, res, next) {
  const pathname = req.url?.split("?")[0]?.replace(/index\.html$/, "");
  for (const [path, route] of routes) {
    const language = Object.keys(languages).find((code) => editionsUrl(path, code) === pathname);
    if (language) {
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(render(path, language, route, `${guideUrl}${homeStylesheet}`));
      return;
    }
  }
  next();
}
