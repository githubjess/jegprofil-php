import { documentationImageLink } from "./guide-documentation.js";

const categories = [
  ["authenticator", 18], ["esim", 2], ["wifi", 2], ["travel", 1], ["personal", 13],
];
const groups = [
  ["Default", 4], ["Development", 3], ["Web Applications", 2], ["Companies", 4],
  ["Shop &amp;Travel", 2], ["Gov. offices", 1], ["Tests", 2],
];

// Marker centres and outlines in the original screenshot's pixel coordinates.
const width = 1290;
const height = 2796;
const marks = [
  [414, 423, 28, 369, 335, 106],
  [1107, 650, 1055, 676, 105, 94],
  [1040, 879, 1094, 824, 90, 975],
];

export function categoryCounters(t, guideUrl, badge) {
  const text = (key) => t(`explore.toggle.${key}`);
  const name = (id) => t(`explore.${id}.name`);
  const link = (id, number) => `<a href="#home-control-${id}">${number} · ${name(id)}</a>`;
  const overlay = marks.map(([cx, cy, x, y, w, h], i) =>
    `<span aria-hidden="true" class="search-guide-highlight"
      style="left:${x / width * 100}%;top:${y / height * 100}%;width:${w / width * 100}%;height:${h / height * 100}%"></span>
    <span class="counter-marker" style="left:${cx / width * 100}%;top:${cy / height * 100}%">${badge(i)}</span>`,
  ).join("");
  const heading = (i, title) => `<h4>${badge(i)}${title}</h4>`;
  const list = (rows, label) => `<dl class="counter-list">
    ${rows.map(([key, count]) => `<div><dt>${label(key)}</dt><dd>${count}</dd></div>`).join("")}
  </dl>`;

  return `<div class="documentation-body counter-guide">
    <div class="documentation-layout">
      <figure class="documentation-figure">
        ${documentationImageLink({
          url: `${guideUrl}images/v1.5/toggle/counters.png`, width, height, alt: text("alt"),
        }, overlay)}
        <figcaption>${text("caption")}</figcaption>
      </figure>
      <div>
        ${heading(0, text("toolbar"))}
        <p>${text("breakdown")} ${text("once")}</p>
        <p>${link("count", "03")}</p>
        ${heading(1, text("main"))}
        ${list(categories, name)}
        <p class="documentation-note">${text("difference")}</p>
        ${heading(2, text("sub"))}
        ${list(groups, label => `<span lang="en">${label}</span>`)}
        <p class="documentation-note"><strong>${groups.map(([, count]) => count).join(" + ")} = 18</strong> · ${name("authenticator")}</p>
        <p>${text("included")}</p>
      </div>
    </div>
    <section class="documentation-section">
      <h4>${text("changes")}</h4>
      <ul>
        <li>${text("change")}</li>
        <li>${text("move")}</li>
        <li>${text("links")}</li>
      </ul>
      <h4>${text("results")}</h4>
      <p>${text("example")} ${link("search", "04")}</p>
      <p>${t("explore.visibility.search")}</p>
      <p>${text("visibility")}</p>
      <p>${link("show-codes", "06")} · ${link("show-personal", "07")}</p>
    </section>
  </div>`;
}
