import { documentationCounts, documentationFigure } from "./guide-documentation.js";

const topics = [
  "name", "prepare", "choose", "method", "pair",
  "permission", "compare", "send", "complete", "review",
];
const illustrations = {
  settings: [1218, 978, true], roles: [1290, 606, true],
  everything: [1290, 1485], wifi: [1290, 1485],
  pairing: [1290, 1602], camera: [1029, 1716, true], network: [1029, 1434, true],
  "sender-code": [1290, 1641], "receiver-code": [1125, 1212],
  sent: [1290, 1350], received: [1125, 1152], review: [1125, 1692],
};

export function transferDocumentation(t, imageBase) {
  const text = key => t(`explore.settings.entry.transfer.${key}`);
  const title = key => `08.${topics.indexOf(key) + 1} · ${text(key)}`;
  const heading = key => `<h6 id="transfer-${key}" tabindex="-1">${title(key)}</h6>`;
  const back = `<a class="explore-back" href="#settings-entry-transfer">↑ ${text("name")}</a>`;
  const paragraphs = (...keys) => keys.map(k => `<p>${text(k)}</p>`).join("");
  const role = key => `<strong class="transfer-role ${key}">${text(key)}</strong>`;
  const picture = key => {
    const [width, height, cropped] = illustrations[key];
    return documentationFigure({
      url: `${imageBase}transfer/${key}.png`, width, height, cropped,
      alt: text(key + ".alt"), caption: text(key + ".caption"),
    });
  };
  const beside = (key, body) => `<div class="settings-topic">${picture(key)}<div>${body}</div></div>`;
  const pair = (sender, receiver) => `<div class="documentation-gallery transfer-pair">
    <div role="group" aria-label="${text("sender")}">${role("sender")}${picture(sender)}</div>
    <div role="group" aria-label="${text("receiver")}">${role("receiver")}${picture(receiver)}</div>
  </div>`;
  const roles = (sender, receiver) => `<dl>
    <dt>${role("sender")}</dt><dd>${text(sender)}</dd>
    <dt>${role("receiver")}</dt><dd>${text(receiver)}</dd>
  </dl>`;
  return `<div class="security-guide transfer-guide">
    <nav aria-label="${text("name")}"><ol>${topics.map(k =>
      `<li><a href="#transfer-${k}">${title(k)}</a></li>`).join("")}</ol></nav>
    ${heading("name")}
    ${beside("settings", paragraphs("purpose") + roles("original", "destination"))}
    ${back}
    ${heading("prepare")}
    ${beside("roles", paragraphs("open") + `<p><strong>${text("path")}</strong></p>` + roles("sendChoice", "receiveChoice"))}
    ${back}
    ${heading("choose")}
    ${beside("everything", role("sender") + paragraphs("all", "partial", "links"))}
    ${back}
    ${heading("method")}
    ${beside("wifi", role("sender") + `<dl>
      <dt>${text("bluetooth")}</dt><dd>${text("nearby")}</dd>
      <dt>${text("local")}</dt><dd>${text("join")}</dd>
    </dl>` + paragraphs("enable"))}
    ${back}
    ${heading("pair")}
    <p class="documentation-note">${text("example")}</p>
    ${pair("pairing", "camera")}
    ${back}
    ${heading("permission")}
    ${beside("network", role("receiver") + paragraphs("allow", "prompts"))}
    ${back}
    ${heading("compare")}
    <p class="documentation-note"><strong>${text("match")}</strong></p>
    ${pair("sender-code", "receiver-code")}
    ${paragraphs("order")}
    ${back}
    ${heading("send")}
    ${paragraphs("transmit")}
    <dl class="transfer-totals">${[["accounts", 23], ["cards", 30], ["categories", 12], ["tags", 3]].map(
      ([key, n]) => `<div><dt>${text(key)}</dt><dd>${n}</dd></div>`).join("")}</dl>
    ${back}
    ${heading("complete")}
    ${pair("sent", "received")}
    ${paragraphs("separate")}
    <p class="documentation-note">${text("window")}</p>
    ${back}
    ${heading("review")}
    ${role("receiver")}
    ${paragraphs("verified", "organization")}
    ${beside("review", documentationCounts("transfer-review", t, text, [
      ["totalAccounts", 23, "main"], ["existing", 0], ["available", 23, "total"],
      ["totalCards", 30, "main"], ["missing", 30], ["newId", 0], ["identical", 0],
    ]))}
    ${paragraphs("check")}
    ${back}
    <a class="explore-back" href="#settings-index">${t("explore.settings.back-settings")}</a>
  </div>`;
}
