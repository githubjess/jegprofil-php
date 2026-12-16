import { documentationFigure, documentationReturn } from "./guide-documentation.js";

const combinations = [
  ["both", true, true],
  ["codes", true, false],
  ["personal", false, true],
  ["empty", false, false],
];

export function visibilityDocumentation(t, guideUrl) {
  const text = (key) => t(`explore.visibility.${key}`);
  const name = (id) => t(`explore.${id}.name`);
  const assets = `${guideUrl}images/v1.5/`;
  const segment = (group, enabled) => `<span class="${enabled ? "selected" : ""}">
    <img src="${assets}icons/home_hide_${group}.png" width="24" height="24" alt="">
  </span>`;
  const state = (enabled) => text(enabled ? "on" : "off");
  const example = (view, result) => documentationFigure({
    url: view === "grouped" && result === "both"
      ? `${assets}grouped/main.png` : `${assets}visibility/${view}-${result}.png`,
    width: 1290,
    height: 2796,
    alt: `${name(view)} · ${text(result)}`,
    caption: text(`${view}-${result}`),
  });
  return `<div class="documentation-body visibility-guide">
    <h4>${text("heading")}</h4>
    <p>${text("selector")}</p>
    <ul class="visibility-states">
      ${combinations.map(([result, codes, personal]) => `<li>
        <span class="visibility-selector" aria-hidden="true">
          ${segment("codes", codes)}${segment("personal", personal)}
        </span>
        <span class="visibility-labels">
          <span>06 · ${state(codes)}</span><span>07 · ${state(personal)}</span>
        </span>
        <strong>${text(result)}</strong>
      </li>`).join("")}
    </ul>
    <p class="documentation-note">${text("count")}</p>
    <section class="documentation-section">
      <h4>${text("views")}</h4>
      <p>${text("remember")}</p>
      <h5>${name("grouped")}</h5>
      <div class="documentation-gallery">
        ${example("grouped", "both")}
        ${example("grouped", "codes")}
      </div>
      <h5>${name("stack")}</h5>
      <div class="documentation-gallery">
        ${example("stack", "personal")}
        ${example("stack", "codes")}
      </div>
    </section>
    <section class="documentation-section">
      <h4>${text("missing")}</h4>
      <div class="documentation-layout">
        <div>
          <p>${text("restore")}</p>
          <dl class="visibility-details">
            ${["search", "grouped", "standard", "notebook"].map((id) =>
              `<div><dt>${name(id)}</dt><dd>${text(id)}</dd></div>`).join("")}
          </dl>
        </div>
        ${example("stack", "empty")}
      </div>
    </section>
    ${documentationReturn(t("explore.settings.back-home"))}
  </div>`;
}
