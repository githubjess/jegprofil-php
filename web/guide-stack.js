import { documentationCardActions, documentationFigure } from "./guide-documentation.js";

const accountIcons = [
  ["eye", 148, 1601], ["copy", 887, 1333], ["links", 295, 1602, 74],
  ["add", 645, 1601], ["drag", 1010, 1602], ["more", 1142, 1602],
];
const cardIcons = [
  ["view", 381, 1238], ["edit", 513, 1238], ["duplicate", 645, 1238],
  ["labels", 777, 1238], ["delete", 909, 1238],
];
const related = ["sort", "search", "background", "show-codes", "show-personal"];

export function stackDocumentation(t, guideUrl) {
  const text = (key) => t(`explore.stack.${key}`);
  const shared = (key) => t(`explore.perspective.${key}`);
  // The account-specific add label and the return and drag gestures differ by view.
  const account = (key) => key === "more" || key === "copy" || (key.endsWith(".label") && key !== "add.label")
    ? shared(key) : text(key);
  const image = (name) => `${guideUrl}images/v1.5/stack/${name}.png`;
  const screenshot = (name) => documentationFigure({
    url: image(name), width: 1290, height: 2796,
    alt: text(`${name}.alt`), caption: text(`${name}.caption`),
  });
  const example = (name, paragraphs) => `<section>
    <h4>${text(name)}</h4>
    ${paragraphs.map((key) => `<p>${text(key)}</p>`).join("")}
  </section>`;
  const composite = (file, height, first, last) => documentationFigure({
    url: image(file), width: 1290, height,
    alt: `${text(first + ".alt")} ${text(last + ".alt")}`,
    caption: `${text(first + ".caption")} ${text(last + ".caption")}`,
  });
  return `<div class="documentation-body stack-guide">
    <div class="documentation-layout">
      <div>
        ${example("accounts", ["browse", "toggle"])}
        ${example("records", ["types", "qr"])}
      </div>
      ${composite("record-list", 4749, "accounts", "records")}
    </div>
    <section class="documentation-section">
      <h4>${text("linked")}</h4>
      <p>${text("focus")}</p>
      <div class="documentation-layout">
        <div>
          ${documentationCardActions(image("linked"), accountIcons, account)}
          <a href="#home-control-perspective">08 · ${shared("create")}</a>
        </div>
        ${screenshot("linked")}
      </div>
      <p class="documentation-note">${text("return")}</p>
    </section>
    <div class="documentation-section">
      <div class="documentation-layout">
        <div>
          ${example("personal", ["section", "details"])}
          ${example("info", ["count", "item"])}
        </div>
        ${composite("club-details", 3368, "personal", "info")}
      </div>
      <h5>${shared("toolbar")}</h5>
      ${documentationCardActions(image("club-details"), cardIcons, shared)}
      <p class="documentation-note documentation-warning">${shared("warning")}</p>
      <h5>${shared("related")}</h5>
      <p>${text("preferences")}</p>
      <p>${t("explore.visibility.search")}</p>
      <p>${text("order")}</p>
      <ul>${related.map((id) =>
        `<li><a href="#home-control-${id}">${t(`explore.${id}.name`)}</a></li>`).join("")}</ul>
    </div>
  </div>`;
}
