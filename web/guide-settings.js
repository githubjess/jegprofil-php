import { documentationFigure, documentationImageLink } from "./guide-documentation.js";
import { organizationDocumentation } from "./guide-organization.js";
import { securityDocumentation } from "./guide-security.js";
import { backupDocumentation } from "./guide-backups.js";
import { importDocumentation } from "./guide-imports.js";
import { transferDocumentation } from "./guide-transfer.js";
import { eraseDocumentation } from "./guide-erase.js";

// Inline the V1.5 picker artwork so flags also work without emoji fonts.
const translateIcon = `<svg viewBox="0 0 32 24" fill="currentColor">
  <text x="0" y="17" font-size="17">文</text><text x="14" y="22" font-size="17">A</text>
</svg>`;
const languages = [
  ["en", "English", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 30">
    <defs>
      <clipPath id="settings-flag-bounds"><path d="M0 0h60v30H0z"/></clipPath>
      <clipPath id="settings-flag-diagonals"><path d="M30 15h30v15zv15H0zh-30V0zV0h30z"/></clipPath>
    </defs>
    <g clip-path="url(#settings-flag-bounds)">
      <path fill="#012169" d="M0 0h60v30H0z"/>
      <path stroke="#fff" stroke-width="6" d="M0 0l60 30M60 0L0 30"/>
      <path stroke="#c8102e" stroke-width="4" clip-path="url(#settings-flag-diagonals)" d="M0 0l60 30M60 0L0 30"/>
      <path stroke="#fff" stroke-width="10" d="M30 0v30M0 15h60"/>
      <path stroke="#c8102e" stroke-width="6" d="M30 0v30M0 15h60"/>
    </g>
  </svg>`],
  ["de", "Deutsch", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 60">
    <path fill="#000" d="M0 0h90v20H0z"/>
    <path fill="#d00" d="M0 20h90v20H0z"/>
    <path fill="#ffce00" d="M0 40h90v20H0z"/>
  </svg>`],
  ["es", "Español", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 60">
    <path fill="#aa151b" d="M0 0h90v60H0z"/>
    <path fill="#f1bf00" d="M0 15h90v30H0z"/>
  </svg>`],
  ["vi", "Tiếng Việt", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 60">
    <path fill="#da251d" d="M0 0h90v60H0z"/>
    <path fill="#ffcd00" d="m45 12 4.04 12.44h13.08l-10.58 7.68 4.04 12.44L45 36.88l-10.58 7.68 4.04-12.44-10.58-7.68h13.08z"/>
  </svg>`],
  ["fr", "Français", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 60">
    <path fill="#002395" d="M0 0h30v60H0z"/>
    <path fill="#fff" d="M30 0h30v60H30z"/>
    <path fill="#ed2939" d="M60 0h30v60H60z"/>
  </svg>`],
  ["zh-Hans", "简体中文", translateIcon],
  ["zh-Hant", "繁體中文", translateIcon],
  ["ru", "Русский", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2">
    <path fill="#fff" d="M0 0h3v2H0z"/>
    <path fill="#0039a6" d="M0 .667h3v.666H0z"/>
    <path fill="#d52b1e" d="M0 1.333h3V2H0z"/>
  </svg>`],
  ["pt", "Português", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 7">
    <path fill="#009b3a" d="M0 0h10v7H0z"/>
    <path fill="#ffdf00" d="M5 .7 9.2 3.5 5 6.3.8 3.5z"/>
    <circle cx="5" cy="3.5" r="1.75" fill="#002776"/>
    <path fill="none" stroke="#fff" stroke-width=".25" d="M3.4 3.15c1.15-.35 2.45-.15 3.35.55"/>
  </svg>`],
];
const modes = ["linear-gradient(90deg,#f1f2f4 50%,#303238 50%)", "#f1f2f4", "#061a2c", "#202124"];
const accents = ["#245e67", "#1565c0", "#4f46e5", "#2e7d32"];

function settingsTopic(id, text, imageBase, t) {
  const label = (key) => text(`entry.${id}.${key}`);
  const paragraph = (key) => `<p>${label(key)}</p>`;
  const heading = (key) => `<h6>${label(key)}</h6>`;
  const colours = (key, values) => `<ul class="settings-options">${values.map((colour, i) =>
    `<li><span class="settings-colour" aria-hidden="true" style="background:${colour}"></span>${label(key + i)}</li>`
  ).join("")}</ul>`;
  let content;
  if (id === "security") return securityDocumentation(t, imageBase);
  if (id === "backups") return backupDocumentation(t, imageBase);
  if (id === "imports") return importDocumentation(t, imageBase);
  if (id === "transfer") return transferDocumentation(t, imageBase);
  if (id === "language") {
    content = `${heading("selector")}${paragraph("select")}
      <ul class="settings-options">${languages.map(([lang, name, flag]) =>
        `<li lang="${lang}"><span aria-hidden="true">${flag}</span>${name}</li>`
      ).join("")}</ul>${paragraph("save")}${paragraph("close")}`;
  } else if (id === "appearance") {
    content = `${heading("modes")}${colours("mode", modes)}${paragraph("choice")}
      ${heading("accents")}${colours("accent", accents)}${paragraph("colour")}${paragraph("save")}
      <p>${label("cards")} <a href="#settings-card-background">05 · ${t("explore.background.name")}</a></p>
      <p>${label("shortcut")} <a href="#settings-entry-language">01 · ${text("entry.language.name")}</a></p>`;
  } else if (id === "autofill") {
    content = `${heading("setup")}${paragraph("enable")}
      ${heading("discover")}${paragraph("eligible")}${paragraph("suggest")}
      ${heading("individual")}${paragraph("row")}${paragraph("manual")}
      ${heading("review")}${paragraph("all")}${paragraph("selected")}${paragraph("confirm")}${paragraph("result")}
      ${heading("use")}${paragraph("code")}
      ${heading("how")}${paragraph("privacy")}`;
  } else {
    return "";
  }
  return `<div class="settings-topic">
    <div>${content}<a href="#settings-index">↑ ${text("back-settings")}</a></div>
    ${documentationFigure({ url: `${imageBase}${id}.png`, width: 1290,
      height: id === "autofill" ? 9288 : 2796, alt: label("alt"), caption: label("caption") })}
  </div>
  <a class="explore-back" href="#settings-index" hidden>${text("back-settings")}</a>`;
}

function whatsNewDocumentation(label, imageBase) {
  // The captures overlap as the reader scrolls. Describe each card only once.
  const screens = [
    ["01", 1, ["home", "cardsTree", "restore"]],
    ["02", 4, ["transfer", "backupOrganization", "backupHistory"]],
    ["03", 7, ["myIcons", "completeBackups"]],
  ];
  return `<p>${label("description")}</p>
    ${screens.map(([screen, start, cards]) => {
      const figure = documentationFigure({
        url: `${imageBase}whats-new/${screen}.png`, width: 1290, height: 2796,
        alt: cards.map(key => label(key + ".title")).join(" · "),
        caption: label(screen + ".caption"),
      });
      return `<div class="settings-topic" data-whats-new="${screen}">
        ${figure}
        <ol start="${start}">${cards.map(key => `<li>
          <h6>${label(key + ".title")}</h6>
          <p>${label(key + ".description")}</p>
        </li>`).join("")}</ol>
      </div>`;
    }).join("")}`;
}

// The guide enlarges the Settings screenshot. The app handles external destinations.
function aboutRow(...paragraphs) {
  return (label, imageBase) => `<div class="settings-topic">
    <div>
      ${paragraphs.map(key => `<p>${label(key)}</p>`).join("\n      ")}
    </div>
    <figure class="documentation-figure">
      ${documentationImageLink({ url: `${imageBase}about.png`, width: 1290, height: 2796, alt: label("alt") })}
    </figure>
  </div>`;
}

function shareDocumentation(text, imageBase) {
  const label = key => text(`entry.share.${key}`);
  return `<h6 id="share-access" tabindex="-1">14.1 · ${label("access")}</h6>
    <div class="settings-topic">
      <div>
        <p><strong>${text("name")} → ${text("group.about")} → ${label("name")}</strong></p>
        <p>${label("open")}</p>
      </div>
      <figure class="documentation-figure">
        ${documentationImageLink({ url: `${imageBase}about.png`, width: 1290, height: 2796, alt: label("alt") })}
      </figure>
    </div>
    <h6 id="share-app" tabindex="-1">14.2 · ${label("recommend")}</h6>
    <div class="settings-topic">
      <div>
        <p>${label("description")}</p>
        <p>${label("options")}</p>
        <p>${label("destination")}</p>
        <dl>
          <dt>iOS</dt><dd>${text("entry.user-guide.name")}</dd>
          <dt>Android</dt><dd>Google Play</dd>
          <dt>Huawei</dt><dd>AppGallery</dd>
        </dl>
        <details>
          <summary>${label("preview")}</summary>
          <blockquote>${label("message")}</blockquote>
        </details>
        <p class="documentation-note">${label("privacy")}</p>
      </div>
      ${documentationFigure({ url: `${imageBase}share-ios.png`, width: 1290, height: 2796,
        alt: label("ios.alt"), caption: label("ios.caption") })}
    </div>
    <a class="explore-back" href="#settings-index">↑ ${text("back-settings")}</a>`;
}

function aboutDocumentation(label, imageBase) {
  const heading = (number, key) =>
    `<h6 id="about-${key}" tabindex="-1">17.${number} · ${label(key + ".title")}</h6>`;
  const figure = (file, alt) => `<figure class="documentation-figure">
    ${documentationImageLink({ url: `${imageBase}${file}.png`, width: 1290, height: 2796, alt: label(alt) })}
  </figure>`;
  return `<div class="settings-topic" data-about="menu">
    <div>
      ${heading(1, "app")}
      <p>${label("description")}</p>
    </div>
    ${figure("about", "menu.alt")}
  </div>
  <div class="settings-topic" data-about="overview">
    <div>
      <p>${label("purpose")}</p>
      ${heading(2, "security")}
      <p>${label("offline")}</p>
      <p>${label("network")}</p>
      ${heading(3, "accounts")}
      <p>${label("control")}</p>
    </div>
    ${figure("about-app", "app.alt")}
  </div>
  <div class="settings-topic" data-about="footer">
    <div>
      ${heading(4, "recommendations")}
      <p class="documentation-note">${label("clock")}</p>
      <p class="documentation-note documentation-warning">${label("recovery")}</p>
      ${heading(5, "licences")}
      <p>${label("thirdParty")}</p>
      <p>${label("registration")}</p>
    </div>
    ${figure("about-licences", "licences.alt")}
  </div>`;
}

// Coordinates in the published composite, beside the original row icons.
const groups = [
  ["general", [["language", 517], ["appearance", 767], ["autofill", 1016], ["organisation", 1265]]],
  ["security", [["security", 1674]]],
  ["backup", [["backups", 2085], ["imports", 2336], ["transfer", 2629]]],
  ["data", [["erase", 3015]]],
  ["about", [
    ["animated-welcome", 3610], ["replay-welcome", 3965], ["whats-new", 4217],
    ["user-guide", 4469], ["share", 4721], ["rate", 4972], ["privacy", 5224], ["about", 5475],
  ]],
];
const entries = groups.flatMap(([group, rows]) => rows.map(([id, y]) => ({ group, id, y })))
  .map((entry, index) => ({ ...entry, number: index + 1 }));
const height = 5786;

export function settingsDocumentation(t, guideUrl, badge) {
  const text = (key) => t(`explore.settings.${key}`);
  const imageBase = `${guideUrl}images/v1.5/settings/`;
  const name = (id) => text(`entry.${id}.name`);
  const target = (id) => `settings-entry-${id}`;
  const markers = entries.map(({ id, y, number }) => `<a class="explore-marker settings-marker" href="#${target(id)}"
    aria-label="${number}. ${name(id)}" style="--marker-y:${y / height * 100}%">${badge(number - 1)}</a>`).join("");
  const index = groups.map(([group]) => {
    const groupEntries = entries.filter((entry) => entry.group === group);
    return `<div class="settings-index-group">
      <h5>${text(`group.${group}`)}</h5>
      <ol start="${groupEntries[0].number}">${groupEntries.map(({ id, number }) =>
        `<li><a href="#${target(id)}">${badge(number - 1)}
          <span><span class="explore-sr-only">${number}. </span>${name(id)}</span>
        </a></li>`).join("")}</ol>
    </div>`;
  }).join("");
  const section = ({ id, number }, body) => `<section class="settings-detail" id="${target(id)}"
    aria-labelledby="${target(id)}-title">
    <h5 id="${target(id)}-title" tabindex="-1">${badge(number - 1)}
      <span><span class="explore-sr-only">${number}. </span>${name(id)}</span>
      <img src="${imageBase}icons/${id}.png" alt="" width="34" height="34">
    </h5>
    ${body}
  </section>`;
  const detail = (entry) => {
    const { id } = entry;
    return section(entry, `<p>${text(`entry.${id}.description`)}</p>
    ${id === "organisation" ? organizationDocumentation(t, guideUrl) : settingsTopic(id, text, imageBase, t)}
    ${id === "erase" ? eraseDocumentation(t, imageBase) : ""}`);
  };
  const welcomeEntries = entries.slice(9, 11);
  const welcome = (entry, i) => {
    const { id } = entry;
    const other = welcomeEntries[1 - i];
    const label = key => text(`entry.${id}.${key}`);
    const explanation = id === "animated-welcome"
      ? `<p><strong>${label("on")}</strong> · ${label("description")}</p>
         <p><strong>${label("off")}</strong> · ${label("skip")}</p>`
      : `<p>${label("description")}</p><p>${label("switch")}</p>`;
    return section(entry, `<p><strong>${text("name")} → ${text("group.about")} → ${name(id)}</strong></p>
      ${explanation}
      <a class="explore-back" href="#${target(other.id)}">${other.number} · ${name(other.id)}</a>
      <a class="explore-back" href="#settings-index">↑ ${text("back-settings")}</a>`);
  };
  const aboutDetail = (entry, render) => {
    const label = key => text(`entry.${entry.id}.${key}`);
    return section(entry, `<p><strong>${text("name")} → ${text("group.about")} → ${label("name")}</strong></p>
      ${render(label, imageBase)}
      <a class="explore-back" href="#settings-index">↑ ${text("back-settings")}</a>`);
  };
  return `<div class="documentation-body settings-guide">
    <h4>${text("title")}</h4>
    <p>${text("intro")}</p>
    ${entries.slice(0, 9).map(detail).join("")}
    <div class="settings-topic settings-welcome">
      ${welcomeEntries.map(welcome).join("")}
      ${documentationFigure({ url: `${imageBase}welcome.png`, width: 1290, height: 2796,
        alt: text("welcome.alt"), caption: text("welcome.caption") })}
    </div>
    ${aboutDetail(entries[11], whatsNewDocumentation)}
    ${aboutDetail(entries[12], aboutRow("description", "contents", "connection"))}
    ${section(entries[13], shareDocumentation(text, imageBase))}
    ${aboutDetail(entries[14], aboutRow("description", "stores", "apple", "feedback", "availability"))}
    ${aboutDetail(entries[15], aboutRow("description", "contents", "access"))}
    ${aboutDetail(entries[16], aboutDocumentation)}
    <div class="explore-controls documentation-layout">
      <div class="settings-guide-side">
        <nav class="explore-index settings-index" id="settings-index" aria-labelledby="settings-index-title">
          <h4 id="settings-index-title" tabindex="-1">${text("index")}</h4>
          ${index}
        </nav>
      </div>
      <figure class="explore-figure documentation-figure">
        ${documentationImageLink({ url: `${imageBase}overview.png`, width: 1290, height, alt: text("overview.alt") })}
        ${markers}
      </figure>
    </div>
  </div>`;
}
