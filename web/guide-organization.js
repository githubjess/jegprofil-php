import { documentationCardActions, documentationFigure } from "./guide-documentation.js";

const topics = ["categories", "create", "edit", "manage", "order", "placement", "folders", "card", "tags"];
const groups = [
  ["Default", 4], ["Shop &amp;Travel", 2], ["Development", 3], ["Web Applications", 2],
  ["Companies", 4], ["Gov. offices", 1], ["Tests", 2],
];
const folders = [["Default", 8], ["Banks", 2], ["Smartphones", 3], ["Test", 0]];

export function organizationDocumentation(t, guideUrl) {
  const imageBase = `${guideUrl}images/v1.5/`;
  const text = (key) => t(`explore.settings.entry.organisation.${key}`);
  const grouped = (key) => t(`explore.grouped.${key}`);
  const shared = (key) => t(`explore.perspective.${key}`);
  const url = (key) => `${imageBase}settings/organization/${key}.png`;
  const figure = (key, width = 1290, height = 2796, cropped = false) => documentationFigure({
    url: url(key), width, height, cropped, alt: text(`${key}.alt`), caption: text(`${key}.caption`),
  });
  const control = (id, number) => `<a href="#home-control-${id}">${number} · ${t(`explore.${id}.name`)}</a>`;
  const heading = (key) => `<h6 id="organization-${key}" tabindex="-1">${text(key)}</h6>`;
  const counts = (rows) => `<dl class="organization-counts" lang="en">${rows.map(([name, count]) =>
    `<div><dt>${name}</dt><dd>${count}</dd></div>`).join("")}</dl>`;
  const back = `<a class="explore-back" href="#settings-entry-organisation">↑ ${text("name")}</a>`;
  const categories = ["authenticator", "esim", "wifi", "travel", "personal"];
  const categoryActions = [["editAction", 541, 137], ["manageAction", 541, 269], ["deleteAction", 541, 401]];
  const toolbar = ["view", "edit", "duplicate", "labels", "delete"].map((key, i) => [key, 393 + 132 * i, 1526]);
  const tagFilter = documentationFigure({
    url: `${imageBase}sort/tag-picker.png`, width: 850, height: 810, cropped: true,
    alt: t("explore.sort.tag-picker.alt"), caption: t("explore.sort.tag-picker.caption"),
  });
  return `<div class="organization-guide">
    <nav aria-label="${text("name")}"><ol>${topics.map((key) =>
      `<li><a href="#organization-${key}">${text(key)}</a></li>`).join("")}</ol></nav>
    <div class="settings-topic">
      <div>
        ${heading("categories")}
        <p>${text("orientation")}</p>
        <p>${text("totals")}</p>
        <dl class="organization-types">${categories.map((id) =>
          `<dt>${t(`explore.${id}.name`)}</dt><dd>${t(`explore.${id}.purpose`)}</dd>`).join("")}</dl>
        <p>${text("example")}</p>${counts(groups)}
        <p>${text("default")}</p>
        <p>${control("grouped", "10")} · ${control("info", "13")} · ${control("toggle", "14")}</p>
        ${heading("create")}
        <ol>${["start", "validate", "appearance"].map((key) => `<li>${text(key)}</li>`).join("")}</ol>
        <p class="documentation-note">${text("empty")}</p>
        <p>${text("choose")}</p>
      </div>
      ${figure("categories", 1290, 6189)}
    </div>
    ${back}
    <section class="documentation-section">
      ${heading("edit")}
      <p>${text("menu")}</p>
      ${documentationCardActions(url("category-menu"), categoryActions, text)}
      <div class="documentation-gallery">
        ${figure("category-menu", 1290, 570, true)}
        ${figure("edit", 1194, 1482, true)}
      </div>
      <p>${text("categoryTags")}</p>
      <p class="documentation-note documentation-warning">${text("delete")}</p>
      ${heading("manage")}
      <p>${text("search")}</p>
      <p>${text("assign")}</p>
      <p class="documentation-note">${text("changes")}</p>
      <div class="documentation-gallery organization-phones">${figure("accounts")}${figure("mobile")}</div>
      ${back}
    </section>
    <section class="documentation-section settings-topic">
      <div>
        ${heading("order")}
        <ol>${["drag", "position", "drop"].map((key) => `<li>${text(key)}</li>`).join("")}</ol>
        ${heading("placement")}
        <p>${text("place")}</p>
        <p>${text("mixed")}</p>
        <p>${text("apply")}</p>
        <p class="documentation-note">${text("immediate")}</p>
      </div>
      ${figure("move")}
    </section>
    ${back}
    <section class="documentation-section">
      ${heading("folders")}
      <p>${text("tree")} ${control("grouped", "10")}</p>${counts(folders)}
      <p>${text("newFolder")} ${control("folder", "15")}</p>
      <p>${text("folderMenu")}</p>
      <div class="documentation-gallery">
        ${figure("create-folder", 840, 926, true)}${figure("folder-menu", 672, 480, true)}
      </div>
      <dl class="organization-types">${["createFolder", "editFolder", "deleteFolder"].map((key) =>
        `<dt>${grouped(key + ".label")}</dt><dd>${grouped(key)}</dd>`).join("")}</dl>
      <p class="documentation-note documentation-warning">${grouped("promote")}</p>
      <p>${text("reorder")}</p><p>${grouped("limits")}</p>
      ${back}
    </section>
    <section class="documentation-section settings-topic">
      <div>
        ${heading("card")}
        <p>${text("expand")}</p>
        <p>${shared("sections")}</p>
        <strong>${shared("toolbar")}</strong>
        ${documentationCardActions(url("card"), toolbar, shared)}
        <p class="documentation-note documentation-warning">${shared("warning")}</p>
      </div>
      ${figure("card")}
    </section>
    ${back}
    <section class="documentation-section">
      ${heading("tags")}
      <p>${text("newTag")}</p><p>${text("members")}</p>
      <p class="documentation-note documentation-warning">${text("removeTag")}</p>
      <div class="settings-topic">
        <div>
          <strong>${t("explore.sort.filter.name")}</strong>
          <p>${t("explore.sort.filter.open")} ${t("explore.sort.filter.apply")}</p>
          <p>${t("explore.sort.filter.example")}</p>
          <p>${control("sort", "01")}</p>
        </div>
        ${tagFilter}
      </div>
      ${back}
    </section>
    <a class="explore-back" href="#settings-index" hidden>${t("explore.settings.back-settings")}</a>
  </div>`;
}
