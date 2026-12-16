import { documentationCardActions, documentationFigure } from "./guide-documentation.js";

// Centres on the original phone captures, in source pixels.
const mainIcons = ["authenticator", "esim", "wifi", "travel", "personal"]
  .map((id, index) => [id, 111, 723 + index * 168, 46]);
const accountIcons = [
  ["eye", 662, 1346], ["links", 1004, 1179, 64],
  ["more", 1014, 1346], ["drag", 1152, 1346],
];
const cardIcons = [
  ["view", 393, 5431], ["edit", 525, 5431], ["duplicate", 656, 5431],
  ["labels", 787, 5431], ["delete", 921, 5431],
];
const folderIcons = [
  ["createFolder", 498, 826], ["editFolder", 498, 970], ["deleteFolder", 498, 1114],
];
const recordIcons = ["details", "show", "favorite", "studio", "move", "remove"]
  .map((id, index) => [id, 348, 1276 + index * 135]);
const related = ["sort", "search", "background", "show-codes", "show-personal"];

export function groupedDocumentation(t, guideUrl) {
  const text = (key) => t(`explore.grouped.${key}`);
  const shared = (key) => t(`explore.perspective.${key}`);
  const link = (id, number) =>
    `<a href="#home-control-${id}">${number} · ${t(`explore.${id}.name`)}</a>`;
  const image = (name) => `${guideUrl}images/v1.5/grouped/${name}.png`;
  const figure = (name) => documentationFigure({
    url: image(name), width: 1290, height: 2796,
    alt: text(`${name}.alt`), caption: text(`${name}.caption`),
  });
  const expanded = documentationFigure({
    url: image("expanded"), width: 1290, height: 9313,
    alt: text("expanded.alt"), caption: text("categories.caption"),
  });
  const beside = (name, body) =>
    `<div class="documentation-layout"><div>${body}</div>${figure(name)}</div>`;
  const category = (key) => t(`explore.${key.endsWith(".label")
    ? key.replace(".label", ".name") : key + ".purpose"}`);
  const account = (key) => key.endsWith(".label") || key === "eye" ? shared(key) : text(key);
  return `<div class="documentation-body grouped-guide">
    <h4>${text("main")}</h4>
    ${beside("main", `
      <div class="grouped-categories">${documentationCardActions(image("main"), mainIcons, category)}</div>
      <p>${text("counts")}</p>
      <p>${t("explore.toggle.use")} ${t("explore.info.use")} ${link("info", "13")}</p>`)}
    <div class="documentation-section documentation-layout">
      <div>
        <section>
          <h4>${text("groups")}</h4>
          <p>${text("branch")}</p>
          <p>${text("custom")}</p>
          <p>${text("manage")}</p>
          <p class="documentation-note">${text("default")}</p>
          <h5>${shared("account")}</h5>
          <p>${text("identity")}</p>
          <p>${text("development.caption")} ${text("companies.caption")}</p>
          ${documentationCardActions(image("expanded"), accountIcons, account)}
          <p>${text("tint")}</p>
        </section>
        <section class="documentation-section">
          <h4>${text("qr")}</h4>
          <p>${text("preview")}</p>
          <p>${text("wifi.caption")} ${text("travel.caption")}</p>
          <p>${text("qrActions")}</p>
        </section>
        <section class="documentation-section">
          <h4>${shared("links.label")}</h4>
          <p>${text("linked")} ${text("linked.caption")}</p>
          ${documentationCardActions(image("expanded"), [["add", 1003, 4975, 64]], text)}
          <p>${text("inline")}</p>
          <p>${shared("sections")}</p>
          <p>${link("perspective", "08")} · ${shared("create")}</p>
          <h5>${shared("toolbar")}</h5>
          ${documentationCardActions(image("expanded"), cardIcons, shared)}
          <p class="documentation-note documentation-warning">${shared("warning")}</p>
        </section>
        <section class="documentation-section">
          <h4>${text("tree")}</h4>
          <p>${text("folders")}</p>
          <p>${text("folders.caption")} ${text("personal.caption")}</p>
          <p>${text("personal")}</p>
          <p>${link("stack", "09")} · ${t("explore.stack.info")}</p>
          <h5>${text("organize")}</h5>
          <p>${text("drop")}</p>
          <p>${text("limits")}</p>
        </section>
      </div>
      ${expanded}
    </div>
    <section class="documentation-section">
      <h4>${text("folderMenu")}</h4>
      ${beside("folder-menu", `
        <p>${text("folderOpen")} ${link("folder", "15")}</p>
        ${documentationCardActions(image("folder-menu"), folderIcons, text)}
        <p class="documentation-note documentation-warning">${text("promote")}</p>`)}
    </section>
    <section class="documentation-section">
      <h4>${text("recordMenu")}</h4>
      <p>${text("menu")}</p>
      ${beside("record-menu", documentationCardActions(image("record-menu"), recordIcons, text))}
      <p class="documentation-note documentation-warning">${text("unlink")}</p>
      <h5>${shared("related")}</h5>
      <p>${t("explore.sort.groups")} ${text("order")}</p>
      <p>${t("explore.visibility.search")} ${text("filter")}</p>
      <p>${text("visibility")}</p>
      <ul>${related.map((id) =>
        `<li><a href="#home-control-${id}">${t(`explore.${id}.name`)}</a></li>`).join("")}</ul>
    </section>
  </div>`;
}
