import { documentationFigure } from "./guide-documentation.js";

// Icon centres on the 1290 × 2796 publication copies. Use the actual toolbar
// pixels, including the linked-card count, at half their native size.
const accountIcons = [
  ["eye", 103, 1872], ["copy", 932, 1567], ["links", 254, 1872, 74],
  ["add", 645, 1872], ["drag", 1055, 1872], ["more", 1187, 1872],
];
const cardIcons = [
  ["view", 381, 1306], ["edit", 513, 1306], ["duplicate", 645, 1306],
  ["labels", 777, 1306], ["delete", 909, 1306],
];
const related = ["sort", "search", "background", "show-codes", "show-personal"];

export function perspectiveDocumentation(t, guideUrl) {
  const text = (key) => t(`explore.perspective.${key}`);
  const image = (name) => `${guideUrl}images/v1.5/perspective/${name}.png`;
  const screenshot = (name) => documentationFigure({
    url: image(name), width: 1290, height: 2796,
    alt: text(`${name}.alt`), caption: text(`${name}.caption`),
  });
  const actions = (source, icons) => `<dl class="perspective-actions">
    ${icons.map(([key, x, y, width = 40]) => `<div>
      <dt><span aria-hidden="true" style="width:${width}px;background-image:url('${image(source)}');background-position:${(width - x) / 2}px ${20 - y / 2}px"></span>${text(`${key}.label`)}</dt>
      <dd>${text(key)}</dd>
    </div>`).join("")}
  </dl>`;
  return `<div class="documentation-body perspective-guide">
    <h4>${text("navigate")}</h4>
    <p>${text("wheel")}</p>
    <div class="documentation-gallery">
      ${screenshot("github")}
      ${screenshot("google")}
    </div>
    <p class="documentation-note">${text("accessible")}</p>
    <section class="documentation-section">
      <h4>${text("account")}</h4>
      <p>${text("header")}</p>
      ${actions("github", accountIcons)}
    </section>
    <section class="documentation-section">
      <h4>${text("create")}</h4>
      <div class="documentation-layout">
        <div>
          <ol>${["start", "contact", "password", "fields", "info", "save"].map((key) =>
            `<li>${text(key)}</li>`).join("")}</ol>
        </div>
        ${screenshot("create")}
      </div>
    </section>
    <section class="documentation-section">
      <h4>${text("personal")}</h4>
      <p>${text("preview")}</p>
      <p>${text("expand")}</p>
      <div class="documentation-gallery">
        ${screenshot("personal")}
        ${screenshot("expanded")}
      </div>
      <p>${text("sections")}</p>
      <h5>${text("toolbar")}</h5>
      ${actions("expanded", cardIcons)}
      <p class="documentation-note documentation-warning">${text("warning")}</p>
    </section>
    <section class="documentation-section">
      <h4>${text("qr")}</h4>
      <div class="documentation-layout">
        <div>
          <p>${text("types")}</p>
          <p>${text("linked")}</p>
          <p>${text("extra")}</p>
          <h5>${text("related")}</h5>
          <p>${text("preferences")}</p>
          <ul>${related.map((id) =>
            `<li><a href="#home-control-${id}">${t(`explore.${id}.name`)}</a></li>`).join("")}</ul>
        </div>
        ${screenshot("esim")}
      </div>
    </section>
  </div>`;
}
