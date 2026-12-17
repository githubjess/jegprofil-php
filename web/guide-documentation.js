function controlNumber(number) {
  return String(number).padStart(2, "0");
}

export function documentationControl({ id, number, title, icon, intro, instruction, back, layout = "simple", body = "" }) {
  return `<section class="documentation-panel" data-layout="${layout}" id="${id}" aria-labelledby="${id}-title">
    <h3 class="documentation-heading" id="${id}-title" tabindex="-1">
      <span class="documentation-number">${controlNumber(number)}</span>
      ${icon ? `<img src="${icon}" alt="" width="24" height="24">` : ""}
      <span>${title}</span>
    </h3>
    <div class="documentation-prose">
      <p>${intro}</p>
      <p>${instruction}</p>
    </div>
    ${body}
    ${back ? documentationReturn(back) : ""}
  </section>`;
}

export function documentationReturn(back) {
  return `<a class="documentation-return" href="#explore-index">← ${back}</a>`;
}

export function documentationNavigation({ back, index, entries }) {
  return `<nav class="documentation-nav" aria-label="${index}" hidden>
    <a class="documentation-back" href="#explore-index">← ${back}</a>
    <details class="documentation-picker">
      <summary><span class="explore-sr-only">${index} </span><span class="documentation-selection-number"></span><span class="documentation-selection-title"></span></summary>
      <ol>${entries.map(({ id, number, title }) => `<li><a href="#${id}">
        <span class="documentation-number">${controlNumber(number)}</span><span>${title}</span>
      </a></li>`).join("")}</ol>
    </details>
  </nav>`;
}

export function documentationImageLink({ url, alt, width, height, lazy = true }, overlay = "") {
  return `<a href="${url}"><img class="documentation-image" src="${url}" alt="${alt}" width="${width}" height="${height}"${lazy ? ' loading="lazy"' : ""}>${overlay}</a>`;
}

export function documentationFigure({ caption, cropped = false, ...image }) {
  return `<figure class="documentation-figure${cropped ? " documentation-crop" : ""}">
    ${documentationImageLink(image)}
    <figcaption>${caption}</figcaption>
  </figure>`;
}

// Keep the app's nested counters distinct from totals in both summary tables.
export function documentationCounts(id, t, text, rows) {
  const header = key => t(`explore.settings.entry.backups.${key}`);
  return `<table class="guide-counts" aria-labelledby="${id}">
    <thead><tr>${["label", "value", "meaning"].map(k => `<th scope="col">${header(k)}</th>`).join("")}</tr></thead>
    <tbody>${rows.map(([key, count, level = "detail"]) => `<tr class="count-${level}">
      <th scope="row">${text(key)}</th><td>${count}</td><td>${text(key + ".detail")}</td>
    </tr>`).join("")}</tbody>
  </table>`;
}

// Show each icon at half size around its centre on a 1290 px phone capture.
export function documentationCardActions(source, icons, text) {
  return `<dl class="perspective-actions">
    ${icons.map(([key, x, y, width = 40]) => `<div>
      <dt><span aria-hidden="true" style="width:${width}px;background-image:url('${source}');background-position:${(width - x) / 2}px ${20 - y / 2}px"></span>${text(`${key}.label`)}</dt>
      <dd>${text(key)}</dd>
    </div>`).join("")}
  </dl>`;
}
