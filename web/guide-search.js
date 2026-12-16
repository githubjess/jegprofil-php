import { documentationImageLink } from "./guide-documentation.js";

const screenshotWidth = 1290;
const screenshotHeight = 2796;
const highlights = {
  "before-search": [[605, 374, 99, 99]],
  "search-results": [
    [35, 381, 324, 84],
    [41, 627, 1207, 167],
    [1093, 848, 61, 83],
    [1116, 1006, 55, 81],
    [1116, 1517, 55, 81],
    [1096, 2034, 57, 82],
    [1116, 2196, 55, 81],
  ],
};

function screenshot(t, guideUrl, name) {
  const file = name === "before-search" ? "toggle/counters" : `search/${name}`;
  const url = `${guideUrl}images/v1.5/${file}.png`;
  const outlines = highlights[name].map(([x, y, width, height]) =>
    `<span class="search-guide-highlight" aria-hidden="true" style="left:${x / screenshotWidth * 100}%;top:${y / screenshotHeight * 100}%;width:${width / screenshotWidth * 100}%;height:${height / screenshotHeight * 100}%"></span>`,
  ).join("");
  return `<figure class="documentation-figure">
    <figcaption><strong>${t(`${name}.caption`)}</strong></figcaption>
    ${documentationImageLink({
      url, alt: t(`${name}.alt`), width: screenshotWidth, height: screenshotHeight,
    }, outlines)}
  </figure>`;
}

export function searchDocumentation(t, guideUrl) {
  const text = (key) => t(`explore.search.${key}`);
  const guideName = (key) => t(`explore.${key}.name`);
  const views = ["perspective", "stack", "grouped", "standard", "notebook"];
  return `<div class="documentation-body search-guide">
    <h4>${text("example.heading")}</h4>
    <p>${text("example.intro")}</p>
    <ul class="search-guide-results">
      <li><strong>${guideName("authenticator")} · 2</strong>
        <ul>
          <li>Companies · 1 — <span lang="en">ONE.COM</span></li>
          <li>Tests · 1 — <span lang="en">JM Authenticator Test</span> (<span lang="en">JM Test iPhone</span>)</li>
        </ul>
      </li>
      <li><strong>${guideName("esim")} · 1</strong>
        <ul><li>Mobile Providers · 1 — Vodafone CallYa</li></ul>
      </li>
    </ul>
    <p>${text("example.counts")}</p>
    <div class="documentation-gallery search-guide-gallery">
      ${screenshot(text, guideUrl, "before-search")}
      ${screenshot(text, guideUrl, "search-results")}
    </div>
    <section class="documentation-section">
      <h4>${text("fields.heading")}</h4>
      <p>${text("fields.accounts")}</p>
      <p>${text("fields.cards")}</p>
    </section>
    <section class="documentation-section">
      <h4>${text("views.heading")}</h4>
      <dl class="search-guide-views">
        ${views.map((view) => `<div><dt>${guideName(view)}</dt><dd>${text(`views.${view}`)}</dd></div>`).join("")}
      </dl>
      <p>${text("views.notebook-fields")}</p>
    </section>
    <section class="documentation-section">
      <h4>${text("reset.heading")}</h4>
      <p>${text("reset.tags")}</p>
      <p>${text("reset.empty")}</p>
      <p>${text("reset.clear")}</p>
    </section>
  </div>`;
}
