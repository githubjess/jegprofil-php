import { travelDocuments } from "./guide-category-information.js";
import { documentationFigure } from "./guide-documentation.js";

export function addAccountDocumentation(t, guideUrl) {
  const text = (key) => t(`explore.add.${key}`);
  const image = (id) => `${guideUrl}images/v1.5/add/${id}.png`;
  const figure = (id, cropped = false) => documentationFigure({
    url: id === "home" ? `${guideUrl}images/v1.5/grouped/main.png` : image(id),
    width: 1290, height: 2796, cropped,
    alt: text(`${id}.alt`), caption: text(`${id}.caption`),
  });
  const definitions = (keys) => `<dl class="category-methods">${keys.map(key =>
    `<div><dt>${text(key + ".label")}</dt><dd>${text(key)}</dd></div>`).join("")}</dl>`;
  // The four painted app icons share one strip. The plane is in the original menu.
  const options = ["scan", "photos", "files", "travel", "manual"];
  const heading = (id) => {
    const position = { scan: 0, photos: 1, files: 2, manual: 3 }[id];
    const background = id === "travel"
      ? `url('${image("menu")}') -32px -812px / 430px auto`
      : `url('${image("icons")}') ${-44 * position}px 0 / 176px auto`;
    return `<h4><span aria-hidden="true" style="background:${background} no-repeat"></span>${text(id + ".label")}</h4>`;
  };

  return `<div class="documentation-body add-guide">
    <section class="documentation-layout add-menu">
      <div>
        <h4>${text("title")}</h4>
        <div class="add-button">${figure("home", true)}</div>
        ${definitions(options)}
      </div>
      ${figure("menu", true)}
    </section>
    <section class="documentation-section documentation-layout">
      <div>
        ${heading("scan")}
        <p>${text("camera")}</p>
        <ol>
          <li>${text("review")}</li>
          <li>${text("import")}</li>
        </ol>
        <p>${text("records")}</p>
        <p class="documentation-note">${text("back")}</p>
      </div>
      ${figure("scanner")}
    </section>
    <section class="documentation-section">
      <h4>${text("saved")}</h4>
      <p>${text("limits")}</p>
      <div class="documentation-gallery category-networks">
        ${["photos", "files"].map(id => `<section>
          ${heading(id)}
          <div><p>${text(id + ".pick")}</p><p>${text(id + ".note")}</p></div>
          ${figure(id)}
        </section>`).join("")}
      </div>
    </section>
    <section class="documentation-section documentation-layout">
      <div>
        ${heading("travel")}
        <p>${text("destination")}</p>
        ${travelDocuments(t, guideUrl)}
        <p>${text("document")}</p>
        <p class="documentation-note documentation-warning">${t("explore.info.limits")} ${t("explore.info.responsibility")}</p>
        <a href="#home-control-info">13 · ${t("explore.info.name")} · ${t("explore.travel.name")}</a>
      </div>
      ${figure("country")}
    </section>
    <section class="documentation-section documentation-layout">
      <div>
        ${heading("manual")}
        <p>${text("setup")}</p>
        ${definitions(["issuer", "account", "label", "website", "icon", "method", "secret"])}
      </div>
      ${figure("manual")}
    </section>
    <section class="documentation-section">
      <h4>${text("method.label")}</h4>
      <p>${text("base32")}</p>
      ${definitions(["advanced", "totp", "hotp", "steam", "motp", "yandex", "wifi"])}
    </section>
    <section class="documentation-section">
      <h4>${text("save")}</h4>
      <p>${text("validate")}</p>
      <p>${text("confirm")}</p>
    </section>
  </div>`;
}
