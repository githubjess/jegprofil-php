import { documentationCounts, documentationFigure } from "./guide-documentation.js";

const topics = ["access", "review", "option", "create", "save", "saved", "confirm", "success", "home"];

export function eraseDocumentation(t, imageBase) {
  const settings = key => t(`explore.settings.${key}`);
  const text = key => settings(`entry.erase.${key}`);
  const title = key => `09.${topics.indexOf(key) + 1} · ${text(key)}`;
  const link = key => `<a href="#erase-${key}">${title(key)}</a>`;
  const warning = message => `<p class="documentation-note documentation-warning"><strong>${message}</strong></p>`;
  const restore = `<a href="#backup-restore">06.9 · ${settings("entry.backups.restore")}</a>`;
  const actions = rows => `<dl>${rows.map(([label, detail]) =>
    `<dt>${text(label)}</dt><dd>${text(detail)}</dd>`).join("")}</dl>`;
  const section = (key, body, intro = "") => {
    const large = key === "access" || key === "review";
    const figure = documentationFigure({
      url: `${imageBase}erase/${key}.png`, width: large ? 1290 : 1125, height: large ? 2796 : 2436,
      alt: text(key + ".alt"), caption: text(key + ".caption"),
    });
    return `<h6 id="erase-${key}" tabindex="-1">${title(key)}</h6>
      ${intro}
      <div class="settings-topic" data-erase-step="${key}">${figure}<div>${body}</div></div>
      <a class="explore-back" href="#settings-entry-erase">↑ ${text("name")}</a>`;
  };
  const counts = documentationCounts("erase-review", t, text, [
    ["accounts", 23, "main"], ["cards", 30, "main"], ["categories", 12, "main"], ["tags", 3, "main"],
  ]);
  const receipt = [
    [text("filename"), "JM-Auth-test.jmvault"], [text("storage"), text("external")], [text("savedAccounts"), 8],
  ];
  return `<div class="security-guide erase-guide">
    <nav aria-label="${text("name")}"><ol>${topics.map(key => `<li>${link(key)}</li>`).join("")}</ol></nav>
    ${section("access", `
      <p><strong>${settings("name")} → ${settings("group.data")} → ${text("name")}</strong></p>
      <p>${text("open")}</p>`, warning(settings("erase.warning")))}
    ${section("review", `
      ${counts}
      <p>${text("kept")}</p>
      ${warning(text("icons"))}`)}
    ${section("option", `
      <p><strong>${text("switch")}</strong></p>
      ${actions([["on", "withBackup"], ["off", "withoutBackup"]])}
      <p>${link("confirm")}</p>
      <p>${text("cancelStart")}</p>
      <p class="documentation-note"><strong>${text("recommend")}</strong></p>`,
      `<p>${text("example")} <a href="#import-home">07.18 · ${settings("entry.imports.home")}</a></p>`)}
    ${section("create", `
      <p><strong>JM Secure Vault (.jmvault)</strong></p>
      <ol>${["destination", "file", "password", "submit"].map(k => `<li>${text(k)}</li>`).join("")}</ol>
      <p><a href="#backup-full">06.2 · ${settings("entry.backups.full")}</a></p>`)}
    ${section("save", `
      <p>${text("folder")}</p>
      ${actions([["continue", "choose"], ["cancel", "stopSave"]])}
      <p class="documentation-note">${text("retain")}</p>`)}
    ${section("saved", `
      <p>${text("check")}</p>
      <dl class="erase-receipt">${receipt.map(([name, value]) =>
        `<div><dt>${name}</dt><dd>${value}</dd></div>`).join("")}</dl>
      <p>${text("acknowledge")}</p>
      <p class="documentation-note"><strong>${text("intact")}</strong></p>`)}
    ${section("confirm", `
      <p>${text("verified")}</p>
      <p>${text("skipped")}</p>
      ${actions([["cancel", "stopErase"], ["name", "permanent"]])}`,
      `<p>${text("authenticate")}</p>${warning(text("iconWarning"))}`)}
    ${section("success", `
      <p>${text("done")}</p>
      <p>${text("recover")}</p>
      <p>${restore}</p>`)}
    ${section("home", `
      <p><strong>${text("empty")}</strong></p>
      <ul>${["authenticator", "esim", "wifi", "travel", "personal"].map(id =>
        `<li>${t(`explore.${id}.name`)} · <strong>0</strong></li>`).join("")}</ul>
      <p>${text("defaults")}</p>
      <p>${text("restart")}</p>
      <p><a href="#home-control-add">16 · ${t("explore.add.name")}</a> · ${restore}</p>`)}
    <a class="explore-back" href="#settings-index">${settings("back-settings")}</a>
  </div>`;
}
