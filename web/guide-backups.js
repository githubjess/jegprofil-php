import { documentationFigure } from "./guide-documentation.js";

const topics = ["overview", "full", "storage", "password", "accounts", "file", "qr", "notes"];
const illustrations = {
  overview: [1290, 3382], full: [1290, 2280], confirm: [1050, 1585, true],
  saved: [1050, 1483, true], history: [1194, 1350, true], storage: [1146, 1186, true],
  folder: [1290, 687, true], password: [1290, 1340, true], empty: [1290, 2374],
  selected: [1290, 2374], file: [1290, 2278], external: [1050, 1909, true],
  exported: [1050, 1483, true], "qr-demo": [1290, 2520], notes: [1290, 2280],
};

export function backupDocumentation(t, imageBase) {
  const text = key => t(`explore.settings.entry.backups.${key}`);
  const title = key => `06.${topics.indexOf(key) + 1} · ${text(key)}`;
  const heading = key => `<h6 id="backup-${key}" tabindex="-1">${title(key)}</h6>`;
  const paragraphs = (...keys) => keys.map(k => `<p>${text(k)}</p>`).join("");
  const warning = k => `<p class="documentation-note documentation-warning"><strong>${text(k)}</strong></p>`;
  const steps = (...keys) => `<ol>${keys.map(k => `<li>${text(k)}</li>`).join("")}</ol>`;
  const figure = key => {
    const [width, height, cropped] = illustrations[key];
    return documentationFigure({
      url: `${imageBase}backups/${key}.png`, width, height, cropped,
      alt: text(`${key}.alt`), caption: text(`${key}.caption`),
    });
  };
  const pair = (a, b) => `<div class="documentation-gallery">${figure(a)}${figure(b)}</div>`;
  const beside = (image, body) => `<div class="settings-topic">${figure(image)}<div>${body}</div></div>`;
  const table = (topic, headers, rows) => `<table aria-labelledby="backup-${topic}">
    <thead><tr>${headers.map(k => `<th scope="col">${text(k)}</th>`).join("")}</tr></thead>
    <tbody>${rows.map(([key, ...cells]) => `<tr><th scope="row">${text(key)}</th>${cells.map((k, i) =>
      `<td><b aria-hidden="true">${text(headers[i + 1])}</b>${k.startsWith(".") ? k : text(k)}</td>`).join("")}</tr>`).join("")}</tbody>
  </table>`;
  const back = `<a class="explore-back" href="#settings-entry-backups">↑ ${text("name")}</a>`;
  return `<div class="security-guide backup-guide">
    <nav aria-label="${text("name")}"><ol>${topics.map(k =>
      `<li><a href="#backup-${k}">${title(k)}</a></li>`).join("")}</ol></nav>
    ${heading("overview")}
    ${beside("overview", `${paragraphs("intro")}
      <dl>${["full", "accounts", "notes", "restore"].map((k,i) =>
        `<dt><i aria-hidden="true" style="--action:${i}"></i>${text(k)}</dt><dd>${text(k + ".summary")}</dd>`).join("")}
        <dt>${text("log")}</dt><dd>${text("log.summary")}</dd></dl>${paragraphs("scope")}`)}
    ${table("overview", ["function","includes","format","protection","use"], [
      ["full","full.summary",".jmvault","yes","move"], ["file","subset",".jmvault","yes","choose"],
      ["qr","otp","scan","no","transfer"], ["notes","cards",".jmnotes","yes","separate"],
    ])}
    ${back}
    ${heading("full")}
    ${beside("full", steps("open","create","destination","filename","enter","repeat","submit","confirm","picker","review") + paragraphs("cancel","error"))}
    ${pair("confirm","saved")}
    ${table("full", ["group","coverage"], [
      ["records","secrets"], ["cards","data"], ["structure","order"], ["style","looks"],
      ["views","display"], ["privacy","portable"], ["device","excluded"],
    ])}
    ${beside("history", `<p><strong>${text("counter")}</strong></p>${paragraphs("total","extra","reason")}
      <p><a href="#home-control-count">03 · ${t("explore.count.name")}</a> ·
      <a href="#home-control-toggle">14 · ${t("explore.toggle.name")}</a></p>`)}
    ${back}
    ${heading("storage")}
    ${beside("storage", paragraphs("outside","inside","twice","failure"))}
    ${table("storage", ["location","access","switch","uninstall","loss","use"], [
      ["recommended","provider","copy","remains","remote","move"],
      ["internal","private","local","removed","lost","quick"],
      ["both","two","via","one","remote","dual"],
    ])}
    ${beside("folder",paragraphs("managed","conflicts"))}
    ${back}
    ${heading("password")}
    ${warning("warning")}
    ${beside("password",paragraphs("limits","match","eye","unique"))}
    ${back}
    ${heading("accounts")}
    ${steps("start","select","clear","method")}
    ${pair("empty","selected")}
    ${paragraphs("eligible")}
    ${back}
    ${heading("file")}
    ${beside("file",steps("export","option","set","save","check") + paragraphs("links","organize","unchanged"))}
    ${pair("external","exported")}
    ${back}
    ${heading("qr")}
    ${warning("danger")}
    ${beside("qr-demo",paragraphs("support","omit") + steps("show","sequence","verify","done"))}
    ${back}
    ${heading("notes")}
    ${beside("notes",paragraphs("notebook","relations") + steps("noteopen","notename","notepass","notesave") + paragraphs("difference"))}
    <p><strong>${text("when")}</strong></p>
    ${paragraphs("routine","versions")}
    ${back}
    <a class="explore-back" href="#settings-index">${t("explore.settings.back-settings")}</a>
  </div>`;
}
