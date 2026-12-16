import { documentationCardActions, documentationFigure } from "./guide-documentation.js";

// Use the original selected tiles where captured. Personal Cards is visible on the overview.
const filters = [
  ["every", "account-cards", 183], ["linkedOnly", "with-cards", 491],
  ["emptyOnly", "empty", 799], ["personalOnly", "account-cards", 1107],
];
const toolbar = [
  ["view", 369, 2207], ["edit", 501, 2207], ["duplicate", 632, 2207],
  ["labels", 766, 2207], ["delete", 897, 2207],
];

export function notebookDocumentation(t, guideUrl) {
  const text = (key) => t(`explore.notebook.${key}`);
  const shared = (key) => t(`explore.perspective.${key}`);
  const link = (id, number) =>
    `<a href="#home-control-${id}">${number} · ${t(`explore.${id}.name`)}</a>`;
  const image = (name) => `${guideUrl}images/v1.5/notebook/${name}.png`;
  const figure = (name) => documentationFigure({
    url: image(name), width: 1290, height: 2796,
    alt: text(`${name}.alt`), caption: text(`${name}.caption`),
  });
  const pair = (first, second) =>
    `<div class="documentation-gallery">${figure(first)}${figure(second)}</div>`;
  const cards = (file, height, keys) => documentationFigure({
    url: image(file), width: 1290, height,
    alt: keys.map(key => text(key + ".alt")).join(" "),
    caption: keys.map(key => text(key + ".caption")).join(" "),
  });
  return `<div class="documentation-body notebook-guide">
    <h4>${text("intro")}</h4>
    <div>
      <p>${text("focus")}</p>
      <p>${link("perspective","08")} · ${link("stack","09")} · ${link("grouped","10")}</p>
      <h5>${shared("related")}</h5>
      <p>${link("show-personal","07")} · ${link("show-codes","06")}</p>
      <p>${t("explore.visibility.notebook")} ${text("visibility")}</p>
      <p>${link("background","05")}<br>${text("colors")}</p>
      <p>${link("sort","01")}<br>${t("explore.sort.scope")}</p>
    </div>
    <section class="documentation-section">
      <h4>${text("filters")}</h4>
      <p>${text("selection")}</p>
      <div class="notebook-filters">${filters.map(([id, source, x]) =>
        documentationCardActions(image(source), [[id, x, 728]], text)).join("")}</div>
      <p class="documentation-note">${text("counts")}</p>
      ${pair("with-cards", "empty")}
      <h5>${link("search","04")}</h5>
      <p>${t("explore.search.views.notebook")}</p>
      <p>${text("results")}</p>
    </section>
    <section class="documentation-section">
      <div class="documentation-layout">
        <div>
          <h4>${text("access")}</h4>
          <p>${text("row")}</p>
          <p>${text("expand")}</p>
          <p>${text("linkedOrder")}</p>
          <h5>${shared("toolbar")}</h5>
          ${documentationCardActions(image("account-cards"), toolbar, shared)}
          <p class="documentation-note documentation-warning">${shared("warning")}</p>
        </div>
        ${cards("account-cards", 4488, ["all", "single", "double"])}
      </div>
    </section>
    <section class="documentation-section">
      <h4>${shared("create")}</h4>
      ${documentationCardActions(image("account-cards"), [["add", 1170, 1329], ["floating", 581, 4254]], text)}
      <p>${text("save")} ${link("perspective","08")}</p>
    </section>
    <section class="documentation-section">
      <div class="documentation-layout">
        <div>
          <h4>${text("manage")}</h4>
          <p>${text("open")}</p>
          <p>${text("preview")}</p>
          <p class="documentation-note">${shared("password")}</p>
          <p>${text("info")}</p>
          <p>${shared("sections")}</p>
        </div>
        ${cards("personal-cards", 4380, ["personal", "three", "seven"])}
      </div>
    </section>
    <section class="documentation-section">
      <h4>${text("reorder")}</h4>
      <p>${text("scope")}</p>
      <ol>${["hold", "move", "aim", "drop"].map(key => `<li>${text(key)}</li>`).join("")}</ol>
      ${pair("above", "below")}
      <p class="documentation-note">${text("cancel")}</p>
    </section>
  </div>`;
}
