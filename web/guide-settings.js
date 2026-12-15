// Coordinates in the published composite, beside the original row icons.
const groups = [
  ["general", [["language", 517], ["appearance", 767], ["autofill", 1016], ["organisation", 1265]]],
  ["security", [["security", 1674]]],
  ["backup", [["backups", 2085], ["imports", 2336], ["transfer", 2629]]],
  ["data", [["erase", 3015]]],
  ["about", [
    ["animated-welcome", 3610], ["replay-welcome", 3965], ["whats-new", 4217],
    ["user-guide", 4469], ["share", 4721], ["rate", 4972], ["privacy", 5224], ["about", 5475],
  ]],
];
const entries = groups.flatMap(([group, rows]) => rows.map(([id, y]) => ({ group, id, y })))
  .map((entry, index) => ({ ...entry, number: index + 1 }));
const height = 5786;

export function settingsDocumentation(t, guideUrl, badge) {
  const text = (key) => t(`explore.settings.${key}`);
  const imageBase = `${guideUrl}images/v1.5/settings/`;
  const name = (id) => text(`entry.${id}.name`);
  const target = (id) => `settings-entry-${id}`;
  const markers = entries.map(({ id, y, number }) => `<a class="explore-marker settings-marker" href="#${target(id)}"
    aria-label="${number}. ${name(id)}" style="--marker-y:${y / height * 100}%">${badge(number - 1)}</a>`).join("");
  const index = groups.map(([group]) => {
    const groupEntries = entries.filter((entry) => entry.group === group);
    return `<div class="settings-index-group">
      <h5>${text(`group.${group}`)}</h5>
      <ol start="${groupEntries[0].number}">${groupEntries.map(({ id, number }) =>
        `<li><a href="#${target(id)}">${badge(number - 1)}
          <span><span class="explore-sr-only">${number}. </span>${name(id)}</span>
        </a></li>`).join("")}</ol>
    </div>`;
  }).join("");
  const details = entries.map(({ id, number }) => `<section class="settings-detail" id="${target(id)}"
    aria-labelledby="${target(id)}-title" tabindex="-1">
    <h5 id="${target(id)}-title">${badge(number - 1)}
      <span><span class="explore-sr-only">${number}. </span>${name(id)}</span>
      <img src="${imageBase}icons/${id}.png" alt="" width="34" height="34">
    </h5>
    <p>${text(`entry.${id}.description`)}</p>
    ${id === "erase" ? `<p class="settings-warning">${text("erase.warning")}</p>` : ""}
  </section>`).join("");
  return `<div class="settings-guide">
    <h4>${text("title")}</h4>
    <p>${text("intro")}</p>
    <div class="settings-links">
      <a href="#explore-index">← ${text("back-home")}</a>
      <a class="explore-index-jump" href="#settings-index">${text("index")}</a>
    </div>
    <div class="explore-controls">
      <figure class="explore-figure">
        <img src="${imageBase}overview.png" width="1290" height="${height}" loading="lazy"
          alt="${text("overview.alt")}">
        ${markers}
      </figure>
      <div class="settings-guide-side">
        <nav class="explore-index settings-index" id="settings-index" aria-labelledby="settings-index-title" tabindex="-1">
          <h4 id="settings-index-title">${text("index")}</h4>
          ${index}
        </nav>
        <div class="explore-explanations settings-details">
          ${details}
          <a class="explore-back" href="#settings-index" hidden>${text("back-settings")}</a>
        </div>
      </div>
    </div>
  </div>`;
}
