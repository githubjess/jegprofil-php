import { documentationFigure } from "./guide-documentation.js";

// Centre of each original icon in the 1290 × 2796 phone captures.
const categoryY = { authenticator: 769, esim: 809, wifi: 404, travel: 433, personal: 369 };
const documents = [
  ["vietnam", "Pre-Arrival Information · PAI"],
  ["cambodia", "Cambodia e-Arrival · CeA"],
  ["indonesia", "All Indonesia Arrival Card"],
  ["dominican", "E-TICKET"],
  ["laos", "Lao Digital Immigration Form · LDIF"],
];
const methods = [
  ["totp", "TOTP", "Time-based One-Time Password"],
  ["hotp", "HOTP", "HMAC-based One-Time Password"],
  ["steam", "Steam Guard"], ["motp", "mOTP"], ["yandex", "Yandex OTP"],
];

function categoryIcon(guideUrl, file, x, y) {
  return `<span class="category-symbol" aria-hidden="true"
    style="background-image:url('${guideUrl}images/v1.5/${file}.png');background-position:${15 - x / 3}px ${15 - y / 3}px"></span>`;
}

export function travelDocuments(t, guideUrl) {
  return `<dl class="category-documents">${documents.map(([key, label], index) =>
        `<div><dt>${categoryIcon(guideUrl, "info/documents", 220, 1092 + index * 180)}${t(`explore.info.${key}`)}</dt>
          <dd lang="en">${label}</dd></div>`).join("")}</dl>`;
}

export function categoryInformation(t, guideUrl) {
  const text = (key) => t(`explore.info.${key}`);
  const name = (id) => t(`explore.${id}.name`);
  const image = (file) => `${guideUrl}images/v1.5/${file}.png`;
  const icon = (file, x, y) => categoryIcon(guideUrl, file, x, y);
  const symbol = (id) => icon(`info/${id}`, 220, categoryY[id]);
  const heading = (id) => `<h4>${symbol(id)}${name(id)}</h4>`;
  const figure = (file, id = file) => documentationFigure({
    url: image(`info/${file}`), width: 1290, height: 2796,
    alt: `${name(id)} · ${text(file + ".alt")}`, caption: text(file + ".caption"),
  });
  const pair = (id, second) => `<p>${text("scroll")}</p>
    <div class="documentation-gallery">${figure(id)}${figure(second, id)}</div>`;
  const personal = `<li>${symbol("personal")}${text("card")}</li>`;

  return `<div class="documentation-body info-guide">
    <p>${text("access").replace("ⓘ", icon("grouped/main", 1004, 723))}</p>
    <section class="documentation-section">
      ${heading("authenticator")}
      <div class="documentation-layout">
        <div>
          <p>${text("signin")}</p>
          <dl class="category-methods">${methods.map(([key, title, expansion]) =>
            `<div><dt>${title}${expansion ? ` <span lang="en">(${expansion})</span>` : ""}</dt>
             <dd>${text(key)}</dd></div>`).join("")}</dl>
          <p class="documentation-note">${text("offline")}</p>
        </div>
        ${figure("authenticator")}
      </div>
    </section>
    <div class="documentation-section documentation-gallery category-networks">
      <section>
        ${heading("esim")}
        <div><p>${text("plan")}</p><p>${text("operator")}</p></div>
        ${figure("esim")}
      </section>
      <section>
        ${heading("wifi")}
        <div>
          <p>${text("connect")}</p>
          <p>${text("bands")}</p>
          <p class="documentation-note documentation-warning">${text("trust")}</p>
        </div>
        ${figure("wifi")}
      </section>
    </div>
    <section class="documentation-section">
      ${heading("travel")}
      <ol>${["register", "receive", "import", "display"].map(key => `<li>${text(key)}</li>`).join("")}</ol>
      <h5>${text("supported")}</h5>
      <p>${text("scope")}</p>
      ${travelDocuments(t, guideUrl)}
      <p class="documentation-note documentation-warning">${text("limits")} ${text("responsibility")}</p>
      ${pair("travel", "documents")}
    </section>
    <section class="documentation-section">
      ${heading("personal")}
      <p>${text("organize")}</p>
      <p><a href="#home-control-grouped">10 · ${name("grouped")} · ${t("explore.grouped.folderMenu")}</a></p>
      <h5>${text("accounts")}</h5>
      <p>${text("edit")}</p>
      <ol class="category-flow">
        ${personal}
        <li>${text("link")}</li>
        <li>${icon("standard/accounts", 1021, 1042)}${text("linked")}</li>
        <li>${text("unlink")}</li>
        ${personal}
      </ol>
      <p>${text("return")}</p>
      <p class="documentation-note">${text("storage")} <a href="#home-control-notebook">11 · ${name("notebook")}</a></p>
      ${pair("personal", "links")}
    </section>
  </div>`;
}
