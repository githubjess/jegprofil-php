import { documentationCardActions, documentationFigure } from "./guide-documentation.js";

// Centres in the combined account list. Include the count and chevron with the lock.
const recordIcons = [
  ["copy", 426, 885, 170], ["eye", 662, 877],
  ["links", 1064, 1042, 116], ["add", 1146, 712],
  ["more", 1014, 878], ["drag", 1152, 878],
];
const cardIcons = [
  ["view", 393, 2492], ["edit", 525, 2492], ["duplicate", 656, 2492],
  ["labels", 789, 2492], ["delete", 921, 2492],
];

export function standardDocumentation(t, guideUrl) {
  const text = (key) => t(`explore.standard.${key}`);
  const shared = (key) => t(`explore.perspective.${key}`);
  const link = (id, number) =>
    `<a href="#home-control-${id}">${number} · ${t(`explore.${id}.name`)}</a>`;
  const image = (name) => `${guideUrl}images/v1.5/standard/${name}.png`;
  const figure = (name) => documentationFigure({
    url: name === "create" ? `${guideUrl}images/v1.5/perspective/create.png` : image(name),
    width: 1290, height: 2796,
    alt: text(`${name}.alt`), caption: text(`${name}.caption`),
  });
  const beside = (name, body) =>
    `<div class="documentation-layout"><div>${body}</div>${figure(name)}</div>`;
  const record = (key) => {
    if (key === "links") return t("explore.grouped.links");
    if (key === "more" || (key.endsWith(".label") && key !== "add.label")) return shared(key);
    return text(key);
  };

  return `<div class="documentation-body standard-guide">
    <h4>${text("explore")}</h4>
    <p>${text("compare")}</p>
    <p>${link("perspective", "08")} · ${link("stack", "09")} · ${link("grouped", "10")} · ${link("notebook", "11")}</p>
    <p>${link("background", "05")}<br>${text("colors")}</p>
    <p>${link("show-codes", "06")} · ${link("show-personal", "07")}<br>${text("visibility")}</p>
    <p class="documentation-note">${text("preference")}</p>
    <section class="documentation-section">
      <div class="documentation-layout">
        <div>
          <h4>${text("records")}</h4>
          <p>${t("explore.grouped.identity")} ${text("label")}</p>
          ${documentationCardActions(image("account-list"), recordIcons, record)}
          <h5>${shared("links.label")}</h5>
          <p>${text("expand")}</p>
          <p>${text("protect")}</p>
          <h5>${shared("toolbar")}</h5>
          ${documentationCardActions(image("account-list"), cardIcons, shared)}
          <p class="documentation-note documentation-warning">${shared("warning")}</p>
        </div>
        ${documentationFigure({
          url: image("account-list"), width: 1290, height: 3912,
          alt: `${text("accounts.alt")} ${text("linked.alt")}`,
          caption: `${text("accounts.caption")} ${text("linked.caption")}`,
        })}
      </div>
    </section>
    <section class="documentation-section">
      <h4>${text("manual")}</h4>
      ${beside("order", `
        <p>${link("sort", "01")} · ${link("search", "04")}</p>
        <p>${text("filters")}</p>
        <ol>
          <li>${text("hold")}</li>
          <li>${t("explore.notebook.move")}</li>
          <li>${t("explore.notebook.aim")}</li>
          <li>${t("explore.notebook.drop")}</li>
        </ol>
        <p>${text("position")}</p>
        <p class="documentation-note">${text("cancel")}</p>`)}
    </section>
    <section class="documentation-section">
      <h4>${t("explore.grouped.qr")}</h4>
      ${beside("qr", `
        <p>${text("types")}</p>
        <p>${t("explore.grouped.qrActions")}</p>
        <p>${text("mixed")}</p>
        <h5>${t("explore.stack.info")}</h5>
        <p>${t("explore.notebook.info")} ${shared("sections")}</p>`)}
    </section>
    <section class="documentation-section">
      <h4>${shared("create")}</h4>
      ${beside("create", `
        <p>${text("start")}</p>
        <p>${shared("contact")} ${shared("fields")}</p>
        <p class="documentation-note">${shared("password")}</p>
        <p>${shared("info")}</p>
        <p>${text("save")}</p>
        <p>${link("perspective", "08")} · ${shared("create")}</p>`)}
    </section>
  </div>`;
}
