import { readFileSync } from "node:fs";
import { languages } from "../../guide-pages.js";
import { checkIcon, flag } from "../../i18n/language-menu.js";

const policies = JSON.parse(readFileSync(new URL("./review.json", import.meta.url), "utf8"));
const path = "/jm-notes/privacy/";
const canonical = "https://jegprofil.info" + path;
const loopback = new Set(["127.0.0.1", "::1", "::ffff:127.0.0.1"]);

function policyPage(lang) {
  const { title, notice, contents, sections } = policies[lang];
  const { ui } = JSON.parse(readFileSync(new URL(`../guide/locales/${lang}.json`, import.meta.url), "utf8"));
  const options = Object.entries(languages).map(([code, name]) =>
    `<a lang="${code}" href="?lang=${code}"${lang === code ? ' aria-current="page"' : ""}>${flag(code)}${name}${checkIcon}</a>`).join("");
  return `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>JM Notes V2.1 · ${title}</title>
<link rel="canonical" href="${canonical}?lang=${lang}">
<link rel="icon" href="/jm-notes/branding/jm-notes-launcher.png">
<link rel="stylesheet" href="/jm-notes/guide/v2.1/guide.css">
<style>
  main { max-width: 56rem; line-height: 1.65; }
  h1 { font-size: clamp(1.5rem, 4vw, 2.4rem); hyphens: auto; }
  h2 { font-size: 1.3rem; line-height: 1.35; margin: 1.8rem 0 .6rem; }
  aside { padding: .8rem 1rem; margin-bottom: 1rem; border-radius: .6rem; background: #fff1cb; color: #684205; font-weight: 650; }
  address { font-style: normal; }
  .contents ol { padding-left: 1.4rem; }
  .contents a { display: inline-block; padding: .3rem 0; }
  .num { color: #006b79; }
  .languages { margin-left: auto; }
  .languages nav { max-width: calc(100vw - 32px); }
  .section { padding: clamp(12px, 4vw, 2rem); }
  @media (max-width: 480px) { .contents ol { padding-left: 1.1rem; } }
</style></head>
<body><header>
<a class="guide-home" href="/jm-notes/?lang=${lang}"><img src="/jm-notes/branding/jm-notes-launcher.png" alt="" width="52" height="52">JM Notes</a>
<details class="languages"><summary aria-label="${ui.language} · ${languages[lang]}">${flag(lang)}${languages[lang]}</summary>
<nav aria-label="${ui.language}">${options}</nav></details></header>
<main><aside>${notice}</aside><article class="section"><h1>${title}</h1>
${contents}
${sections.join("\n")}
</article></main></body></html>`;
}

// The pending text is served only by Vite on loopback, outside the static
// release bundle. Review the real production assets with npm run preview.
export function reviewPolicy(req, res, next) {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname !== path && url.pathname !== path + "index.html") return next();
  if (!loopback.has(req.socket.remoteAddress) ||
      !["localhost", "127.0.0.1", "[::1]"].includes(req.headers.host?.split(/:(?=\d+$)/)[0])) {
    res.writeHead(404).end();
    return;
  }
  const requested = url.searchParams.get("lang");
  const lang = Object.hasOwn(policies, requested) ? requested : "en";
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  res.end(policyPage(lang));
}
