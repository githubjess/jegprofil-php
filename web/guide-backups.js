import { documentationCounts, documentationFigure } from "./guide-documentation.js";

const topics = [
  "overview", "full", "storage", "password", "accounts", "file", "qr", "notes",
  "restore", "unlock", "contents", "filters", "arrows", "all", "individual",
  "folders", "linked", "selection", "confirmation", "result", "present",
  "log", "filtering", "single", "bulk", "manage", "safety",
];
const historyImages = {
  collapsed: [1194, 594], expanded: [1194, 972], "entry-menu": [600, 342, true],
  "internal-only": [1194, 551], "external-only": [1194, 1350],
  "select-none": [1194, 1224], "select-both": [1194, 1224],
  "remove-entries": [1050, 1037, true], manage: [1050, 1367, true], safety: [1050, 925, true],
};
const restoreImages = {
  picker: [1125, 1040], unlock: [1125, 2150], contents: [1125, 1884],
  available: [1125, 1905], branch: [1125, 1750], cleared: [1125, 1881],
  partial: [1125, 1884], account: [1125, 1915], card: [1125, 1957],
  folders: [860, 711], parent: [780, 500], review: [1125, 1934],
  confirmation: [885, 996, true], result: [1125, 2150], present: [1290, 3156],
};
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
  const options = (...keys) => `<dl>${keys.map(k =>
    `<dt>${text(k)}</dt><dd>${text(k + ".detail")}</dd>`).join("")}</dl>`;
  const figure = key => {
    const [width, height, cropped] = historyImages[key] ?? restoreImages[key] ?? illustrations[key];
    const directory = historyImages[key] ? "history" : restoreImages[key] ? "restore" : "backups";
    return documentationFigure({
      url: `${imageBase}${directory}/${key}.png`, width, height, cropped,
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
  const legend = (start, keys, counts = []) => `<ul class="restore-legend">${keys.map((key, i) =>
    `<li><span aria-hidden="true" style="--symbol:${start + i}"></span>${text(key)}${counts.length ? `<strong>${counts[i]}</strong>` : ""}</li>`
  ).join("")}</ul>`;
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
    ${heading("restore")}
    ${beside("picker", paragraphs("recover") + steps("open","findFile","places") + paragraphs("formats","exports","notesFile"))}
    ${back}
    ${heading("unlock")}
    ${beside("unlock", steps("checkFile","secret","inspect") + warning("warning"))}
    ${back}
    ${heading("contents")}
    <p>${text("summary")} <a href="#backup-present">${title("present")}</a></p>
    ${beside("contents", paragraphs("compare") +
      legend(0, ["auth","esim","wifi","travel","personal"], [18,2,2,1,13]) +
      `<p><strong>${text("included")}</strong></p>${paragraphs("sum")}`)}
    ${back}
    ${heading("filters")}
    ${beside("available", table("filters", ["label","meaning"], [
      ["showAll","whole"], ["available","possible"], ["chosen","choice"],
    ]) + paragraphs("independent","later","branchCount"))}
    ${back}
    ${heading("arrows")}
    ${beside("branch", paragraphs("follow","pulse","expand"))}
    ${back}
    ${heading("all")}
    <p><a href="#backup-contents">${title("contents")}</a> · ${text("automatic")}</p>
    ${steps("inspectAll","request","accept")}
    ${paragraphs("again","consent")}
    ${back}
    ${heading("individual")}
    ${beside("cleared", steps("clearAll","drill","mark","proceed") +
      legend(5, ["unchecked","checked","mixed","exists","red"]) + paragraphs("zero"))}
    ${pair("partial","account")}
    ${back}
    ${heading("folders")}
    ${beside("folders", paragraphs("tree","folderChoice"))}
    ${beside("card", paragraphs("path","rebuild","fourth"))}
    ${back}
    ${heading("linked")}
    ${beside("parent", paragraphs("relationship","shared","dependency"))}
    ${back}
    ${heading("selection")}
    ${beside("review", paragraphs("sections","sync","context","example"))}
    ${back}
    ${heading("confirmation")}
    ${beside("confirmation", paragraphs("other","confirmOnly","preferences","apply"))}
    ${back}
    ${heading("result")}
    ${beside("result", paragraphs("outcome","breakdown","skipped","finish"))}
    ${back}
    ${heading("present")}
    ${beside("present", `<p><strong>${text("message")}</strong></p>` +
      documentationCounts("backup-present", t, text, [
        ["summaryAccounts", 23, "total"], ["summaryRepeated", 0], ["summaryExisting", 23], ["summaryNew", 0],
        ["summaryCards", 30, "total"], ["summaryIdentical", 30], ["summaryMissing", 0], ["summaryNewIds", 0],
        ["summaryEligible", 0, "total"],
      ]) + paragraphs("normal","hidden","exit"))}
    ${back}
    ${heading("log")}
    ${paragraphs("toggleLog","entryDetails")}
    ${pair("collapsed","expanded")}
    ${back}
    ${heading("filtering")}
    ${paragraphs("storageFilter","filterCount")}
    ${pair("internal-only","external-only")}
    ${back}
    ${heading("single")}
    ${beside("entry-menu", paragraphs("entryActions") +
      `<p>${text("restoreEntry")} <a href="#backup-restore">${title("restore")}</a></p>` +
      paragraphs("deleteEntry"))}
    ${back}
    ${heading("bulk")}
    ${steps("selectEntries","selectionCount")}
    ${pair("select-none","select-both")}
    ${beside("remove-entries", options("historyOnly","removeFiles") +
      warning("fileWarning") + paragraphs("confirmRemoval"))}
    ${back}
    ${heading("manage")}
    ${beside("manage", paragraphs("gear") + options("setFolder","findBackups","addFiles"))}
    ${back}
    ${heading("safety")}
    ${beside("safety", paragraphs("shield") + warning("safetyNotice"))}
    ${back}
    <a class="explore-back" href="#settings-index">${t("explore.settings.back-settings")}</a>
  </div>`;
}
