import { catalogs } from "./catalogs.js";
import { enhanceLanguageMenu } from "./language-menu.js";
import { resolveLegalPage } from "./legal-pages.js";
import { initTranslations } from "./translate-page.js";

const header = document.querySelector(".jm-policy-navigation");
const localizedPath = document.body.dataset.localizedPath;

if (localizedPath) {
  const preference = "jm-authenticator:website-language";
  const selector = header.querySelector("#jm-language");
  const language = document.documentElement.lang;
  const url = new URL(location.href);
  const legacy = document.querySelector(".legacy-nav");

  function preferredLanguage() {
    try { return localStorage.getItem(preference); }
    catch { return null; }
  }

  function savePreference(code) {
    try { localStorage.setItem(preference, code); }
    catch { /* Navigation remains available without storage. */ }
  }

  function localizedUrl(path, code) {
    return `${path}${code === "en" ? "" : `${code}/`}${location.hash}`;
  }

  function legacyDestination(code) {
    if (!legacy || !location.hash) return null;
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); }
    catch { return null; }
    const target = document.getElementById(id);
    if (!target || !legacy.contains(target)) return null;
    const link = target.matches("[data-legacy]") ? target : target.closest("li").querySelector("[data-legacy]");
    const versionPath = link.pathname.replace(/\/v1\.3\/.*$/, "/v1.3/");
    return localizedUrl(versionPath, code);
  }

  const requested = url.searchParams.get("lang");
  const preferred = preferredLanguage();
  const defaultEntry = url.pathname.replace(/index\.html$/, "") === localizedPath;
  const sameDocumentation = document.referrer.startsWith(location.origin + "/jm-authenticator/guide/") ||
    document.referrer.startsWith(location.origin + "/jm-authenticator/support/");
  const initial = Object.hasOwn(catalogs, requested) ? requested
    : defaultEntry && !sameDocumentation && Object.hasOwn(catalogs, preferred) ? preferred
    : language;
  const destination = legacyDestination(initial);
  if (Object.hasOwn(catalogs, requested)) savePreference(requested);

  if (destination || language !== initial) {
    location.replace(destination ?? localizedUrl(localizedPath, initial));
  } else {
    if (legacy) {
      legacy.open = false;
      window.addEventListener("hashchange", () => {
        const matched = legacyDestination(language);
        if (matched) location.replace(matched);
      });
    }
    for (const link of document.querySelectorAll("a[data-legal-page]")) {
      const target = resolveLegalPage(link.dataset.legalPage, language);
      if (target) {
        link.href = target.href;
        link.hreflang = target.language;
      }
    }
    const toggle = header.querySelector(".nav-toggle");
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", String(toggle.getAttribute("aria-expanded") === "false"));
    });
    selector.value = language;
    const menu = enhanceLanguageMenu(selector);
    menu.sync();
    selector.closest(".jm-language").hidden = false;
    selector.addEventListener("change", () => {
      savePreference(selector.value);
      if (selector.value !== language) location.assign(localizedUrl(localizedPath, selector.value));
    });
    for (const link of document.querySelectorAll(".footer-languages a")) {
      link.addEventListener("click", () => {
        savePreference(link.hreflang);
        link.hash = location.hash;
      });
    }
  }
} else {
  initTranslations(catalogs, { root: header, updateDocument: false });
}
