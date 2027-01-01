import { initTranslations } from "./translate-page.js";
import { initSectionNavigation } from "./section-navigation.js";

const notes = import.meta.glob("../locales/jm-notes/*.json", { eager: true, import: "default" });
const catalogs = Object.fromEntries(Object.entries(notes).map(([path, messages]) => [
  path.split("/").pop().replace(".json", ""), messages,
]));
const selector = document.querySelector("#jm-language");
const tabs = [...document.querySelectorAll('[role="tab"]')];
const panel = document.querySelector("#planner-view");
const description = document.querySelector("#mode-description");
const buttons = [...document.querySelectorAll("[data-shot]")];
const viewer = document.querySelector("#image-dialog");
const full = document.querySelector("#image-full");
const original = document.querySelector("#original-file");
const policy = document.querySelector("#policy-dialog");
// Enable only after the dedicated policy and its localized routes are approved.
const policyRoutes = {}; // Approved paths under /jm-notes/privacy/ by locale.
const localReview = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);

initTranslations(catalogs, { queryLanguage: true });
initSectionNavigation();

function updateImages() {
  const language = document.documentElement.lang;
  const messages = catalogs[language];
  for (const button of buttons) {
    const { shot, shotTitle } = button.dataset;
    const image = button.querySelector("img");
    const device = shot.startsWith("tablet-") ? "tablet" : "phone";
    const title = messages[shotTitle];
    const label = image ? `${messages[device]} — ${title}` : title;
    const action = image ? messages.original : button.textContent.trim();
    button.setAttribute("aria-label", action === label ? label : `${action} — ${label}`);
    if (image) {
      image.alt = `JM Notes — ${label}`;
      image.src = `/jm-notes/showcase/${language}/${shot}.png`;
    }
  }
}

function selectTab(tab) {
  const mode = tab.dataset.mode;
  for (const item of tabs) {
    item.setAttribute("aria-selected", String(item === tab));
    item.tabIndex = item === tab ? 0 : -1;
  }
  panel.setAttribute("aria-labelledby", tab.id);
  description.dataset.i18n = mode + "Text";
  description.textContent = catalogs[document.documentElement.lang][description.dataset.i18n];
  for (const device of ["phone", "tablet"]) {
    const button = document.querySelector(`#${device}-display`);
    button.dataset.shot = `${device}-${mode}`;
    button.dataset.shotTitle = mode;
  }
  updateImages();
}

for (const [index, tab] of tabs.entries()) {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", event => {
    const next = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectTab(tabs[next]);
    tabs[next].focus();
  });
}

function updateLinks() {
  const language = document.documentElement.lang;
  const suffix = language === "en" ? "" : language + "/";
  for (const [id, family] of [["guidePhone", "smartphone"], ["guideTablet", "tablet"]]) {
    const link = document.getElementById(id);
    link.href = `/jm-notes/guide/v2.1/${family}/${suffix}`;
    link.hreflang = language;
  }
  document.querySelector("#contact").href = `/contact/?lang=${language}`;
  document.querySelector(".policy-line").hidden = !localReview && !policyRoutes[language];
  document.querySelector("#footerPrivacy").hidden = !localReview && !policyRoutes[language];
  updateImages();
}

selector.addEventListener("change", updateLinks);
updateLinks();

function openDialog(dialog, trigger) {
  dialog.showModal();
  dialog.querySelector(".close").focus();
  dialog.addEventListener("close", () => trigger.focus(), { once: true });
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    const language = document.documentElement.lang;
    const { shot, shotTitle } = button.dataset;
    const tablet = shot.startsWith("tablet-");
    const title = catalogs[language][shotTitle];
    const device = catalogs[language][tablet ? "tablet" : "phone"];
    const url = `/jm-notes/showcase/${language}/${shot}.png`;
    document.querySelector("#image-title").textContent = title;
    full.alt = `JM Notes — ${device} — ${title}`;
    full.dataset.family = tablet ? "tablet" : "phone";
    full.width = tablet ? 2732 : 1170;
    full.height = tablet ? 2048 : 2532;
    full.src = url;
    original.href = url;
    document.querySelector("#image-meta").textContent = `${full.width} × ${full.height} px · PNG`;
    openDialog(viewer, button);
    const content = viewer.querySelector(".image-content");
    content.scrollTo({ top: 0, left: 0, behavior: "instant" });
  });
}

for (const button of document.querySelectorAll("#privacy-link, #footerPrivacy")) {
  button.addEventListener("click", () => {
    const language = document.documentElement.lang;
    if (policyRoutes[language]) location.assign(policyRoutes[language]);
    else if (localReview) openDialog(policy, button);
  });
}

for (const dialog of [viewer, policy]) {
  for (const button of dialog.querySelectorAll("[data-close]")) {
    button.addEventListener("click", () => dialog.close());
  }
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}
