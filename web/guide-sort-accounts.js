import { documentationFigure } from "./guide-documentation.js";

const accountNames = ["Atlas Mail", "Birch Cloud", "Cedar Notes"];
const usernames = ["alex@example.test", "morgan@example.test", "zoe@example.test"];
const options = [
  ["name-ascending", "ascending", accountNames],
  ["name-descending", "descending", [...accountNames].reverse()],
  ["username-ascending", "ascending", usernames],
  ["username-descending", "descending", [...usernames].reverse()],
];

export function sortAccountsDocumentation(t, guideUrl) {
  const assetUrl = `${guideUrl}images/v1.5/sort/`;
  const text = (key) => t(`explore.sort.${key}`);
  const icon = (name) => `<img class="sort-guide-icon" src="${assetUrl}${name}.png" alt="" width="24" height="24">`;
  const screenshot = (name, width, height) => documentationFigure({
    url: `${assetUrl}${name}.png`, width, height, cropped: true,
    alt: text(`${name}.alt`), caption: text(`${name}.caption`),
  });
  const examples = options.map(([key, direction, values]) => `<div>
    <dt>${icon(direction)} ${text(`${key}.name`)}</dt>
    <dd><p>${text(`${key}.description`)}</p>
      <ol class="sort-guide-example" aria-label="${text("example")}" dir="ltr">
        ${values.map((value) => `<li><bdi>${value}</bdi></li>`).join("")}
      </ol>
    </dd>
  </div>`).join("");
  return `<div class="documentation-body sort-guide">
    <div class="documentation-layout">
      ${screenshot("sort-menu", 1290, 1122)}
      <div>
        <h4>${text("options")}</h4>
        <dl class="sort-guide-options">${examples}</dl>
      </div>
    </div>
    <h4>${text("behavior")}</h4>
    <ul class="sort-guide-behavior">
      ${["scope", "groups", "priority", "manual"].map((key) => `<li>${text(key)}</li>`).join("")}
    </ul>
    <div class="documentation-section">
      <h4 class="sort-guide-filter-heading">${icon("tag")} ${text("filter.name")}</h4>
      <ol class="sort-guide-steps">
        ${["open", "apply", "edit", "clear"].map((key) => `<li>${text(`filter.${key}`)}</li>`).join("")}
      </ol>
      <p class="documentation-note">${text("filter.example")}</p>
      <div class="documentation-gallery">
        ${screenshot("tag-picker", 850, 810)}
        ${screenshot("tag-results", 1040, 1130)}
      </div>
      <p>${text("filter.results")}</p>
      <p>${text("filter.empty")}</p>
    </div>
  </div>`;
}
