import { documentationFigure } from "./guide-documentation.js";

const topics = ["lock", "biometrics", "timeout", "return", "hide", "information", "recommend"];
const icons = { lock: [0], biometrics: [1, 5, 6], timeout: [2], return: [3], hide: [4] };

export function securityDocumentation(t, imageBase) {
  const text = key => t(`explore.settings.entry.security.${key}`);
  const heading = key => `<h6 id="security-${key}" tabindex="-1">
    ${(icons[key] ?? []).map(i => `<span aria-hidden="true" style="--icon:${i}"></span>`).join("")}
    ${text(key)}</h6>`;
  const paragraphs = (...keys) => keys.map(key => `<p>${text(key)}</p>`).join("");
  const steps = (...keys) => `<ol>${keys.map(key => `<li>${text(key)}</li>`).join("")}</ol>`;
  const figure = (key, height) => documentationFigure({
    url: `${imageBase}security/${key}.png`, width: 1290, height,
    alt: text(`${key}.alt`), caption: text(`${key}.caption`),
  });
  const table = (topic, label, rows) => `<table aria-labelledby="security-${topic}">
    <thead><tr><th scope="col">${text(label)}</th><th scope="col">${text("effect")}</th></tr></thead>
    <tbody>${rows.map(([choice, effect]) =>
      `<tr><th scope="row">${text(choice)}</th><td>${text(effect)}</td></tr>`).join("")}</tbody>
  </table>`;
  const back = `<a class="explore-back" href="#settings-entry-security">↑ ${text("name")}</a>`;
  return `<div class="security-guide">
    <nav aria-label="${text("name")}"><ol>${topics.map(key =>
      `<li><a href="#security-${key}">${text(key)}</a></li>`).join("")}</ol></nav>
    <div class="settings-topic">
      ${figure("controls", 3891)}
      <div>
        ${heading("lock")}
        ${steps("enable", "open", "disable")}
        ${paragraphs("save")}
        ${heading("biometrics")}
        ${paragraphs("prompt", "apple", "android", "cancel")}
        ${heading("timeout")}
        ${paragraphs("select")}
        ${table("timeout", "choice", [
          ["default", "policy"], ["three", "short"], ["five", "example"], ["ten", "long"], ["manual", "disabled"],
        ])}
        ${paragraphs("timer")}
      </div>
    </div>
    ${heading("return")}
    ${paragraphs("switch")}
    ${table("return", "combination", [
      ["off", "free"], ["always", "again"], ["timed", "elapsed"],
    ])}
    ${paragraphs("device", "temporary")}
    ${heading("hide")}
    ${steps("initial", "eye", "copy")}
    ${paragraphs("totp", "hotp", "views", "notes")}
    <p>${text("records")} <a href="#home-control-show-codes">06 · ${t("explore.show-codes.name")}</a></p>
    ${back}
    ${heading("information")}
    ${paragraphs("expand")}
    <div class="settings-topic">
      ${figure("information", 2726)}
      <div>
        <dl>${["storage", "encryption", "changes", "clipboard", "recovery"].map(key =>
          `<dt>${text(key)}</dt><dd>${text(`${key}.detail`)}</dd>`).join("")}</dl>
        ${paragraphs("restore")}
        <p class="documentation-note documentation-warning">${text("warning")}</p>
      </div>
    </div>
    ${heading("recommend")}
    ${paragraphs("advice")}
    ${back}
    <a class="explore-back" href="#settings-index">${t("explore.settings.back-settings")}</a>
  </div>`;
}
