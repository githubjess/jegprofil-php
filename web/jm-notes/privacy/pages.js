import { readFileSync } from "node:fs";
import { languages } from "../../guide-pages.js";
import { checkIcon, flag } from "../../i18n/language-menu.js";

const read = file => JSON.parse(readFileSync(new URL(file, import.meta.url), "utf8"));
const policies = read("./policy.json");
const base = "/jm-notes/privacy/";
const route = lang => lang === "en" ? base : base + lang + "/";
const canonical = lang => "https://jegprofil.info" + route(lang);

// Keep the app's ?lang= entry point while serving each translation as complete HTML.
const languageEntry = `<script>
  const language = new URLSearchParams(location.search).get("lang");
  if (${JSON.stringify(Object.keys(languages).filter(code => code !== "en"))}.includes(language)) {
    location.replace("${base}" + language + "/" + location.hash);
  }
</script>`;

function policyPage(lang) {
  const { title, contents, sections } = policies[lang];
  const { ui } = read(`../guide/locales/${lang}.json`);
  const { websitePrivacy, impressum, contact } = read(`../../locales/jm-notes/${lang}.json`);
  const options = Object.entries(languages).map(([code, name]) =>
    `<a lang="${code}" href="${route(code)}"${lang === code ? ' aria-current="page"' : ""}>${flag(code)}${name}${checkIcon}</a>`).join("");
  const alternates = Object.keys(languages).map(code =>
    `<link rel="alternate" hreflang="${code}" href="${canonical(code)}">`).join("\n");
  return `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${lang === "en" ? languageEntry : ""}
<title>JM Notes V2.1 · ${title}</title>
<link rel="canonical" href="${canonical(lang)}">
${alternates}
<link rel="icon" href="/jm-notes/branding/jm-notes-launcher.png">
<link rel="stylesheet" href="/jm-notes/guide/v2.1/guide.css">
<style>
  main { max-width: 56rem; line-height: 1.65; }
  h1 { font-size: clamp(1.5rem, 4vw, 2.4rem); hyphens: auto; }
  h2 { font-size: 1.3rem; line-height: 1.35; margin: 1.8rem 0 .6rem; }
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
<main><article class="section"><h1>${title}</h1>
${contents}
${sections.join("\n")}
</article>
<footer>
<a href="/jm-notes/?lang=${lang}">JM Notes</a>
<a href="/privacy/?lang=${lang}">${websitePrivacy}</a>
<a href="/contact/?lang=${lang}">${contact}</a>
<a href="/impressum/?lang=${lang}">${impressum}</a>
</footer></main></body></html>`;
}

export function* notesPolicyFiles() {
  for (const lang of Object.keys(languages)) {
    yield { path: route(lang).slice(1) + "index.html", html: policyPage(lang) };
  }
}

export function notesPolicyMiddleware(req, res, next) {
  const path = req.url.split("?")[0];
  const lang = Object.keys(languages).find(code =>
    path === route(code) || path === route(code) + "index.html");
  if (!lang) return next();
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.end(policyPage(lang));
}
