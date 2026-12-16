const chapter = document.querySelector(".explore-chapter");
const overview = chapter.querySelector(".explore-overview");
const content = chapter.querySelector(".documentation-content");
const navigation = chapter.querySelector(".documentation-nav");
const backLink = navigation?.querySelector(".documentation-back");
const homeBackLabel = backLink?.textContent;
const picker = navigation?.querySelector(".documentation-picker");
const pickerNumber = picker?.querySelector(".documentation-selection-number");
const pickerTitle = picker?.querySelector(".documentation-selection-title");
const pickerLinks = [...(picker?.querySelectorAll("ol a") ?? [])];
const settings = chapter.querySelector(".settings-guide");
const settingsBack = settings?.querySelector(".explore-back");

function explorer(root, panels) {
  return {
    controls: [...root.querySelectorAll(":scope > .explore-controls :is(.explore-marker, .explore-index a)")],
    panels: [...panels],
  };
}

const home = explorer(overview ?? chapter,
  chapter.querySelectorAll(".documentation-panel, .explore-explanation"));
const settingsExplorer = settings ? explorer(settings, settings.querySelectorAll(".settings-detail")) : null;

function select(group, panel) {
  for (const explanation of group.panels) explanation.hidden = explanation !== panel;
  for (const link of group.controls) {
    if (panel && link.hash === `#${panel.id}`) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
}

function showReadingView(panel) {
  if (!navigation) return;
  const reading = Boolean(panel);
  chapter.classList.toggle("documentation-reading", reading);
  overview.hidden = reading;
  content.hidden = !reading;
  navigation.hidden = !reading;
  picker.open = false;
  for (const link of pickerLinks) {
    if (panel && link.hash === `#${panel.id}`) {
      link.setAttribute("aria-current", "page");
      pickerNumber.textContent = link.firstElementChild.textContent;
      pickerTitle.textContent = link.lastElementChild.textContent;
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

function reveal(hash) {
  const target = document.getElementById(hash.slice(1));
  const panel = home.panels.find((item) => item.contains(target));
  const entry = settingsExplorer?.panels.find((item) => item.contains(target));
  // The Appearance shortcut and Home open the same card background panel.
  const shortcut = target?.id === "settings-card-background";
  showReadingView(panel);
  if (panel) select(home, panel);
  if (settingsExplorer) select(settingsExplorer, entry);
  // Wait for the browser to follow the clicked link before changing its href.
  if (hash === location.hash && panel) {
    const fromSettings = entry || shortcut;
    for (const link of [backLink, panel.querySelector(".documentation-return")]) {
      if (!link) continue;
      link.href = fromSettings ? settingsBack.hash : "#explore-index";
      link.textContent = fromSettings ? `← ${settingsBack.textContent}` : homeBackLabel;
    }
  }
  return { target: shortcut ? panel : target, panel, entry };
}

function followLocation() {
  const { target, panel, entry } = reveal(location.hash);
  if (!target || !chapter.contains(target)) return;
  if (target !== panel && target !== entry && !target.matches(".explore-index, .organization-guide h6")) return;
  // Put focus on the title, so a keyboard focus ring does not outline the whole panel.
  const heading = target.querySelector(":scope > :is(h3, h4, h5)") ?? target;
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  if (navigation && target === panel) window.scrollTo(0, 0);
  else heading.scrollIntoView({ block: "nearest" });
}

chapter.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link?.getAttribute("href")?.startsWith("#") || event.defaultPrevented ||
      event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  if (location.hash === link.hash) {
    event.preventDefault();
    followLocation();
    return;
  }
  // Reveal the destination before the browser follows the fragment.
  reveal(link.hash);
});

picker?.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !picker.open) return;
  picker.open = false;
  picker.querySelector("summary").focus();
});

select(home, home.panels[0]);
for (const back of chapter.querySelectorAll(".explore-back")) back.hidden = false;
reveal(location.hash);
if (location.hash) requestAnimationFrame(followLocation);
window.addEventListener("hashchange", followLocation);
