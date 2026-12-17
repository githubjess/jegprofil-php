import { documentationCounts, documentationFigure } from "./guide-documentation.js";

const topics = [
  "methods", "automatic", "unlock", "analysis", "existing",
  "scan", "camera", "sources", "gallery", "preview",
  "authenticator", "file", "backup-password", "content",
  "accounts", "confirmation", "result", "home",
];
const illustrations = {
  settings: [1218, 636], methods: [1290, 2316], picker: [1050, 219, true],
  unlock: [1290, 1920], analysis: [1290, 1497], existing: [1290, 1722],
  scan: [1290, 672], camera: [1290, 2484], sources: [1290, 534, true], gallery: [1290, 927],
  "twofas-source": [1125, 1286], "twofas-file": [1125, 1470],
  "twofas-password": [1125, 2076], "twofas-unlock": [1125, 662, true],
  "twofas-summary": [1125, 2204], "twofas-selection": [1125, 2204],
  "twofas-list": [1125, 2204], "twofas-confirm": [919, 1415, true],
  "twofas-result": [1125, 2008], "twofas-home": [1125, 2204],
};
const authenticators = [
  "Google Authenticator", "2FAS Authenticator", "Ente Auth", "Aegis Authenticator",
  "Bitwarden Authenticator", "Proton Authenticator", "OTP Auth", "Stratum Authenticator",
  "Keya Authenticator",
];

export function importDocumentation(t, imageBase) {
  const text = key => t(`explore.settings.entry.imports.${key}`);
  const title = key => `07.${topics.indexOf(key) + 1} · ${text(key)}`;
  const link = key => `<a href="#import-${key}">${title(key)}</a>`;
  const heading = key => `<h6 id="import-${key}" tabindex="-1">${title(key)}</h6>`;
  const paragraphs = (...keys) => keys.map(k => `<p>${text(k)}</p>`).join("");
  const steps = (...keys) => `<ol>${keys.map(k => `<li>${text(k)}</li>`).join("")}</ol>`;
  const picture = key => {
    const [width, height, cropped] = illustrations[key];
    return documentationFigure({
      url: `${imageBase}imports/${key}.png`, width, height, cropped,
      alt: text(key + ".alt"), caption: text(key + ".caption"),
    });
  };
  const beside = (key, body) => `<div class="settings-topic">${picture(key)}<div>${body}</div></div>`;
  const back = `<a class="explore-back" href="#settings-entry-imports">↑ ${text("name")}</a>`;
  return `<div class="security-guide import-guide">
    <nav aria-label="${text("name")}"><ol>${topics.map(k => `<li>${link(k)}</li>`).join("")}</ol></nav>
    ${heading("methods")}
    ${beside("settings", `<p><strong>${text("path")}</strong></p>` + paragraphs("open"))}
    ${beside("methods", `<dl>
      <dt>${text("detect")}</dt><dd>${text("fileMethod")}</dd>
      <dt>${text("scan")}</dt><dd>${text("qrMethod")}</dd>
      <dt>${text("dedicated")}</dt><dd>${text("byApp")}</dd>
    </dl><ul class="import-sources">${authenticators.map(name => `<li>${name}</li>`).join("")}</ul>`)}
    ${back}
    ${heading("automatic")}
    ${beside("picker", paragraphs("pick", "cloud", "recognition", "limits") +
      `<p>${text("native")} <a href="#backup-restore">06.9 · ${t("explore.settings.entry.backups.restore")}</a></p>`)}
    ${back}
    ${heading("unlock")}
    ${beside("unlock", paragraphs("recognized") + steps("password", "visibility", "reviewFile") +
      paragraphs("change", "local"))}
    ${back}
    ${heading("analysis")}
    ${beside("analysis", documentationCounts("import-analysis", t, text, [
      ["entries", 3, "main"], ["active", 3, "main"], ["repeated", 0], ["stored", 3],
      ["trash", 0, "main"], ["invalid", 0, "main"], ["eligible", 0, "total"],
    ]) + paragraphs("overlap"))}
    ${back}
    ${heading("existing")}
    ${beside("existing", paragraphs("matches", "disabled", "select", "benefit"))}
    ${back}
    ${heading("scan")}
    ${beside("scan", `<p><strong>${text("scanPath")}</strong></p>` + paragraphs("kinds") +
      `<p>${link("camera")}<br>${link("sources")}</p>`)}
    ${back}
    ${heading("camera")}
    ${beside("camera", steps("position", "multipart", "ready") +
      `<p class="documentation-note"><strong>${text("demo")}</strong></p>`)}
    ${back}
    ${heading("sources")}
    ${beside("sources", `<dl><dt>${text("photos")}</dt><dd>${text("photoChoice")}</dd>
      <dt>${text("files")}</dt><dd>${text("fileChoice")}</dd></dl>`)}
    ${back}
    ${heading("gallery")}
    ${beside("gallery", paragraphs("ios", "android", "batch"))}
    ${back}
    ${heading("preview")}
    ${steps("inspect", "another", "confirm")}
    <p>${link("analysis")} · ${link("existing")}</p>
    ${back}
    ${heading("authenticator")}
    <p class="documentation-note"><strong>${text("example")}</strong></p>
    ${beside("twofas-source", `<p><strong>${text("path")} → 2FAS Authenticator</strong></p>
      <p>${text("sourceApp")}</p>
      <p>${authenticators.slice(1).join(" · ")}</p>
      <p>${text("googleMigration")} ${link("scan")}</p>`)}
    ${back}
    ${heading("file")}
    ${beside("twofas-file", paragraphs("chooseFile", "download"))}
    ${back}
    ${heading("backup-password")}
    ${beside("twofas-password", steps("filename", "encryption", "unlockFile") + picture("twofas-unlock"))}
    ${back}
    ${heading("content")}
    ${beside("twofas-summary", documentationCounts("import-content", t, text, [
      ["entries", 8, "main"], ["active", 8, "main"], ["repeated", 0], ["stored", 0],
      ["trash", 0, "main"], ["invalid", 0, "main"], ["eligible", 8, "total"],
    ]) + paragraphs("eligibility"))}
    ${back}
    ${heading("accounts")}
    <div class="settings-topic import-selection">
      <div>${picture("twofas-selection")}${picture("twofas-list")}</div>
      <div>${steps("bulk", "individual", "details", "counter")}</div>
    </div>
    ${back}
    ${heading("confirmation")}
    ${beside("twofas-confirm", paragraphs("dialog", "add"))}
    ${back}
    ${heading("result")}
    ${beside("twofas-result", `<p><strong>${text("completed")}</strong></p>` +
      paragraphs("already", "purpose") +
      `<ul><li>${text("location")}</li><li>${text("move")}</li><li>${text("copy")}</li></ul>` +
      paragraphs("decline", "finish"))}
    ${back}
    ${heading("home")}
    ${beside("twofas-home", paragraphs("find", "verify"))}
    ${back}
    <a class="explore-back" href="#settings-index">${t("explore.settings.back-settings")}</a>
  </div>`;
}
