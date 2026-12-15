import { sortAccountsDocumentation } from "./guide-sort-accounts.js";
import { settingsDocumentation } from "./guide-settings.js";

// Marker centers are measured in pixels on the original, unmarked capture.
const homeScreenIllustration = {
  image: "home-screen.png",
  width: 1290,
  height: 2796,
  positions: {
    sort: [1074, 260],
    settings: [1218, 260],
    count: [197, 423],
    search: [655, 423],
    background: [799, 423],
    "show-codes": [982, 423],
    "show-personal": [1155, 423],
    perspective: [426, 561],
    stack: [607, 561],
    grouped: [787, 561],
    notebook: [970, 561],
    standard: [1151, 561],
    info: [1004, 723],
    toggle: [1188, 723],
    folder: [872, 1395],
    add: [645, 2598],
  },
};

const controls = [
  ["sort", "sort.png"],
  ["settings", "settings.png"],
  ["count"],
  ["search", "home_search.png"],
  ["background", "home_card_background.png"],
  ["show-codes", "home_hide_codes.png"],
  ["show-personal", "home_hide_personal.png"],
  ["perspective", "home_perspective.png"],
  ["stack", "home_classic_stack.png"],
  ["grouped", "home_grouped_list.png"],
  ["notebook", "home_secure_notes.png"],
  ["standard", "home_standard_list.png"],
  ["info", "info.png"],
  ["toggle", "expand.png"],
  ["folder", "folder.png"],
  ["add", "add.png"],
];
const categories = ["authenticator", "esim", "wifi", "travel", "personal"];
const controlId = (id) => `home-control-${id}`;
const controlName = (t, id) => t(`explore.${id}.name`);
const badge = (index) => `<span class="explore-number" aria-hidden="true">${index + 1}</span>`;

function illustration(t, guideUrl, { image, width, height, positions }) {
  const markers = controls.map(([id], index) => {
    const [x, y] = positions[id];
    return `<a class="explore-marker" href="#${controlId(id)}" aria-label="${index + 1}. ${controlName(t, id)}"
      style="--marker-x:${x / width * 100}%;--marker-y:${y / height * 100}%">${badge(index)}</a>`;
  }).join("");
  return `<figure class="explore-figure">
    <img src="${guideUrl}images/v1.5/${image}" alt="${t("explore.alt")}" width="${width}" height="${height}">
    ${markers}
  </figure>`;
}

function explanation(t, guideUrl, [id, icon, images = []], index) {
  const target = controlId(id);
  return `<section class="explore-explanation" id="${target}" aria-labelledby="${target}-title" tabindex="-1">
    <h3 id="${target}-title">
      ${badge(index)}
      <span class="explore-sr-only">${index + 1}. </span>
      ${controlName(t, id)}
      ${icon ? `<img class="explore-icon" src="${guideUrl}images/v1.5/icons/${icon}" alt="" width="24" height="24">` : ""}
    </h3>
    <p>${t(`explore.${id}.purpose`)}</p>
    <p>${t(`explore.${id}.use`)}</p>${id === "sort" ? sortAccountsDocumentation(t, guideUrl) : ""}${id === "settings" ? settingsDocumentation(t, guideUrl, badge) : ""}
    ${images.map(({ name, width, height, alt }) => `<img class="explore-extra-image" loading="lazy"
      src="${guideUrl}images/v1.5/${name}" alt="${t(alt)}" width="${width}" height="${height}">`).join("")}
  </section>`;
}

export function exploreHomeScreen({ t, number, guideUrl }) {
  const index = controls.map(([id], index) => `<li><a href="#${controlId(id)}">${badge(index)}
    <span><span class="explore-sr-only">${index + 1}. </span>${controlName(t, id)}</span></a></li>`).join("");
  const categoryList = categories.map((id) =>
    `<div><dt>${controlName(t, id)}</dt><dd>${t(`explore.${id}.purpose`)}</dd></div>`).join("");
  return `<section class="explore-chapter" id="explore-home-screen" aria-labelledby="explore-home-title">
    <header>
      <h2 id="explore-home-title">${number} — ${t("explore.title")}</h2>
      <p class="intro">${t("explore.intro")}</p>
      <a class="explore-index-jump" href="#explore-index">${t("explore.index")} ↓</a>
    </header>
    <div class="explore-controls">
      ${illustration(t, guideUrl, homeScreenIllustration)}
      <nav class="explore-index" id="explore-index" aria-labelledby="explore-index-title" tabindex="-1">
        <h3 id="explore-index-title">${t("explore.index")}</h3>
        <ol>${index}</ol>
      </nav>
    </div>
    <div class="explore-explanations">
      ${controls.map((control, index) => explanation(t, guideUrl, control, index)).join("")}
      <a class="explore-back" href="#explore-index" hidden>${t("explore.back")}</a>
    </div>
    <section class="explore-categories" aria-labelledby="explore-categories-title">
      <h3 id="explore-categories-title">${t("explore.categories")}</h3>
      <dl>${categoryList}</dl>
    </section>
  </section>`;
}
