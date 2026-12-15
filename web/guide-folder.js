import { documentationFigure } from "./guide-documentation.js";

export function folderDocumentation(t, guideUrl) {
  const text = (key) => t(`explore.folder.${key}`);
  const figure = (file, alt, caption, cropped = false) => documentationFigure({
    url: `${guideUrl}images/v1.5/${file}.png`, width: 1290, height: 2796,
    alt, caption, cropped,
  });
  const phone = (id) => figure(`folder/${id}`, text(`${id}.alt`), text(id));
  const actions = (keys) => `<dl class="folder-actions">${keys.map((key) =>
    `<div><dt>${text(`${key}.label`)}</dt><dd>${text(key)}</dd></div>`).join("")}</dl>`;

  return `<div class="documentation-body folder-guide">
    <section class="documentation-layout">
      <div>
        <h4>${text("create")}</h4>
        <div class="folder-row">
          ${figure("toggle/counters", text("row.alt"), text("row"), true)}
        </div>
        ${actions(["nameField", "icon", "background"])}
      </div>
      <aside class="folder-dialog">
        ${figure("folder/create", text("create.alt"), text("defaults"), true)}
      </aside>
    </section>
    <section class="documentation-section">
      <h4>${text("customize")}</h4>
      <p>${text("choices")}</p>
      <p>${text("image")}</p>
      <div class="documentation-gallery folder-editor">
        ${phone("position")}${phone("colour")}${phone("applied")}
      </div>
      ${actions(["apply", "undo", "restore", "done", "cancel"])}
    </section>
    <section class="documentation-section">
      <h4>${text("finish")}</h4>
      <div class="documentation-gallery">
        ${phone("preview")}${phone("result")}
      </div>
      <p class="documentation-note">${text("counts")}</p>
    </section>
    <section class="documentation-section documentation-layout">
      <div>
        <h4>${text("tree")}</h4>
        <ul class="folder-tree">
          <li>${t("explore.personal.name")}
            <ul lang="en">
              <li>Default</li>
              <li>Banks<ul><li>Commerzbank</li><li>Easybank</li></ul></li>
              <li>Smartphones<ul><li>APPLE</li><li>SAMSUNG</li><li>HUAWEI Store</li></ul></li>
              <li><strong>Test</strong></li>
            </ul>
          </li>
        </ul>
        <p>${text("nested")}</p>
        <p><a href="#home-control-grouped">10 · ${t("explore.grouped.name")}</a> ${text("more")}</p>
      </div>
      <aside class="folder-menu">
        ${figure("grouped/folder-menu", t("explore.grouped.folder-menu.alt"), text("menu"), true)}
      </aside>
    </section>
  </div>`;
}
