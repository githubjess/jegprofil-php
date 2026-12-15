import { documentationControl, documentationImageLink, documentationNavigation } from "./guide-documentation.js";
import { sortAccountsDocumentation } from "./guide-sort-accounts.js";
import { settingsDocumentation } from "./guide-settings.js";
import { searchDocumentation } from "./guide-search.js";
import { cardBackgroundDocumentation } from "./guide-card-background.js";
import { visibilityDocumentation } from "./guide-visibility.js";
import { perspectiveDocumentation } from "./guide-perspective.js";
import { stackDocumentation } from "./guide-stack.js";
import { groupedDocumentation } from "./guide-grouped.js";
import { notebookDocumentation } from "./guide-notebook.js";
import { standardDocumentation } from "./guide-standard.js";
import { categoryInformation } from "./guide-category-information.js";
import { categoryCounters } from "./guide-category-counters.js";
import { folderDocumentation } from "./guide-folder.js";
import { addAccountDocumentation } from "./guide-add-account.js";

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
  ["sort", "sort.png", "illustrated", sortAccountsDocumentation],
  ["settings", "settings.png", "interactive", settingsDocumentation],
  ["count"],
  ["search", "home_search.png", "illustrated", searchDocumentation],
  ["background", "home_card_background.png", "illustrated", cardBackgroundDocumentation],
  ["show-codes", "home_hide_codes.png", "visibility"],
  ["show-personal", "home_hide_personal.png", "visibility"],
  ["perspective", "home_perspective.png", "illustrated", perspectiveDocumentation],
  ["stack", "home_classic_stack.png", "illustrated", stackDocumentation],
  ["grouped", "home_grouped_list.png", "illustrated", groupedDocumentation],
  ["notebook", "home_secure_notes.png", "illustrated", notebookDocumentation],
  ["standard", "home_standard_list.png", "illustrated", standardDocumentation],
  ["info", "info.png", "illustrated", categoryInformation],
  ["toggle", "expand.png", "illustrated", categoryCounters],
  ["folder", "folder.png", "illustrated", folderDocumentation],
  ["add", "add.png", "illustrated", addAccountDocumentation],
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
    ${documentationImageLink({
      url: `${guideUrl}images/v1.5/${image}`, alt: t("explore.alt"), width, height, lazy: false,
    })}
    ${markers}
  </figure>`;
}

function explanation(t, guideUrl, [id, icon, layout, renderBody], index) {
  const panel = documentationControl({
    id: controlId(id),
    number: index + 1,
    title: controlName(t, id),
    icon: icon ? `${guideUrl}images/v1.5/icons/${icon}` : "",
    intro: t(`explore.${id}.purpose`),
    instruction: t(`explore.${id}.use`),
    back: layout === "visibility" ? null : t("explore.settings.back-home"),
    layout,
    body: renderBody?.(t, guideUrl, badge),
  });
  // Both introductions share one comparison and return link, including in print.
  return id === "show-personal" ? panel + visibilityDocumentation(t, guideUrl) : panel;
}

export function exploreHomeScreen({ t, number, guideUrl }) {
  const index = controls.map(([id], index) => `<li><a href="#${controlId(id)}">${badge(index)}
    <span><span class="explore-sr-only">${index + 1}. </span>${controlName(t, id)}</span></a></li>`).join("");
  const categoryList = categories.map((id) =>
    `<div><dt>${controlName(t, id)}</dt><dd>${t(`explore.${id}.purpose`)}</dd></div>`).join("");
  return `<section class="explore-chapter" id="explore-home-screen" aria-labelledby="explore-home-title">
    <div class="explore-overview">
      <header>
        <h2 id="explore-home-title">${number} — ${t("explore.title")}</h2>
        <p class="intro">${t("explore.intro")}</p>
        <a class="explore-index-jump" href="#explore-index">${t("explore.index")} ↓</a>
      </header>
      <div class="explore-controls">
        ${illustration(t, guideUrl, homeScreenIllustration)}
        <nav class="explore-index" id="explore-index" aria-labelledby="explore-index-title">
          <h3 id="explore-index-title" tabindex="-1">${t("explore.index")}</h3>
          <ol>${index}</ol>
        </nav>
      </div>
      <section class="explore-categories" aria-labelledby="explore-categories-title">
        <h3 id="explore-categories-title">${t("explore.categories")}</h3>
        <dl>${categoryList}</dl>
      </section>
    </div>
    ${documentationNavigation({
      back: t("explore.settings.back-home"),
      index: t("explore.index"),
      entries: controls.map(([id], index) => ({ id: controlId(id), number: index + 1, title: controlName(t, id) })),
    })}
    <div class="documentation-content">
      ${controls.map((control, index) => explanation(t, guideUrl, control, index)).join("")}
    </div>
  </section>`;
}
