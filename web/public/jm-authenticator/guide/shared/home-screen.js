const chapter = document.querySelector(".explore-chapter");
const settings = chapter.querySelector(".settings-guide");
const explorer = (root, panels) => ({
  controls: [...root.querySelectorAll(":scope > .explore-controls :is(.explore-marker, .explore-index a)")],
  panels: [...root.querySelectorAll(panels)],
});
const homeExplorer = explorer(chapter, ":scope > .explore-explanations > .explore-explanation");
const explorers = settings ? [homeExplorer, explorer(settings, ".settings-detail")] : [homeExplorer];

function select({ panels, controls }, panel) {
  for (const explanation of panels) explanation.hidden = explanation !== panel;
  for (const control of controls) {
    if (control.hash === `#${panel.id}`) control.setAttribute("aria-current", "true");
    else control.removeAttribute("aria-current");
  }
}

function targetFor(hash) {
  return document.getElementById(hash.slice(1));
}

function reveal(target) {
  for (const group of explorers) {
    const panel = group.panels.find((item) => item.contains(target));
    if (panel) select(group, panel);
  }
}

function showSettingsIndexSelection() {
  const index = settings.querySelector(".settings-index");
  if (index.scrollHeight <= index.clientHeight) return;
  const choice = index.querySelector("a[aria-current]").getBoundingClientRect();
  const bounds = index.getBoundingClientRect();
  if (choice.top < bounds.top) index.scrollTop += choice.top - bounds.top;
  if (choice.bottom > bounds.bottom) index.scrollTop += choice.bottom - bounds.bottom;
}

function followLocation() {
  if (!location.hash) {
    select(homeExplorer, homeExplorer.panels[0]);
    return;
  }
  const target = targetFor(location.hash);
  if (!target || !chapter.contains(target)) return;
  reveal(target);
  if (target.matches(".settings-detail")) showSettingsIndexSelection();
  if (target.matches(".explore-explanation, .settings-detail, .explore-index")) {
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "nearest" });
  }
}

chapter.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link?.getAttribute("href")?.startsWith("#") || event.defaultPrevented ||
      event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  // Reveal both the entry and its Home panel before the browser follows the fragment.
  reveal(targetFor(link.hash));
  if (location.hash === link.hash) followLocation();
});

for (const group of explorers) select(group, group.panels[0]);
settings?.classList.add("is-interactive");
for (const back of chapter.querySelectorAll(".explore-back")) back.hidden = false;
if (location.hash) {
  reveal(targetFor(location.hash));
  requestAnimationFrame(followLocation);
}
window.addEventListener("hashchange", followLocation);
