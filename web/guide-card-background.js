import { documentationFigure } from "./guide-documentation.js";

// Keep the order and sRGB stops in sync with StackCardPalette.presets in V1.5.
const presets = [
  ["sapphire", "#647FAE", "#263B63"],
  ["warmBeige", "#DCD3C0", "#B3A58F"],
  ["slate", "#8797A6", "#344657"],
  ["petrol", "#367D89", "#174650"],
  ["emerald", "#478C70", "#164C39"],
  ["burgundy", "#A05B70", "#542238"],
  ["purple", "#9276B5", "#483064"],
  ["midnight", "#526078", "#172338"],
  ["graphite", "#747D86", "#30363D"],
  ["ocean", "#438DBA", "#194C76"],
  ["copper", "#B18165", "#69432F"],
  ["forest", "#71865B", "#34482B"],
  ["rose", "#AD718D", "#67334D"],
];

export function cardBackgroundDocumentation(t, guideUrl) {
  const text = (key) => t(`explore.background.${key}`);
  const screenshot = (name) => documentationFigure({
    url: `${guideUrl}images/v1.5/card-background/${name}.png`,
    width: 1290,
    height: 2796,
    alt: text(`${name}.alt`),
    caption: text(`${name}.caption`),
  });
  const definitionList = (keys) => `<dl class="card-background-details">${keys.map((key) =>
    `<div><dt>${text(`${key}.label`)}</dt><dd>${text(`${key}.description`)}</dd></div>`,
  ).join("")}</dl>`;
  return `<div class="documentation-body card-background-guide" id="settings-card-background">
    <h4>${text("choose.heading")}</h4>
    <p>${text("choose.views")}</p>
    <p>${text("choose.targets")}</p>
    <p>${text("choose.linked")}</p>
    <ul class="card-background-presets">
      ${presets.map(([name, light, dark]) => `<li>
        <span aria-hidden="true" style="background:linear-gradient(to bottom right in srgb, ${light}, ${dark})"></span>
        ${text(`preset.${name}`)}
      </li>`).join("")}
    </ul>
    <section class="documentation-section">
      <h4>${text("preview.heading")}</h4>
      <p>${text("preview.checkmark")}</p>
      <p>${text("preview.demo")}</p>
      <div class="documentation-gallery card-background-gallery">
        ${screenshot("sapphire-blue")}
        ${screenshot("purple")}
      </div>
    </section>
    <section class="documentation-section">
      <h4>${text("custom.heading")}</h4>
      <div class="documentation-layout">
        <div>
          <p>${text("custom.intro")}</p>
          ${definitionList(["hex", "hue", "saturation", "brightness"])}
          <p>${text("custom.swatch")}</p>
          <p>${text("custom.contrast")}</p>
        </div>
        ${screenshot("custom-colour")}
      </div>
    </section>
    <section class="documentation-section">
      <h4>${text("apply.heading")}</h4>
      <div class="documentation-layout">
        <div>
          ${definitionList(["default", "cancel", "apply"])}
          <p>${text("apply.back")}</p>
        </div>
        ${screenshot("perspective-result")}
      </div>
    </section>
  </div>`;
}
