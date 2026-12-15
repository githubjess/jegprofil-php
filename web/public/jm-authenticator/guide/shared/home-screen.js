const chapter = document.querySelector(".explore-chapter");
const controls = [...chapter.querySelectorAll(".explore-controls a")];
const panels = [...chapter.querySelectorAll(".explore-explanation")];
const back = chapter.querySelector(".explore-back");
const index = chapter.querySelector(".explore-index");

function select(panel) {
  for (const explanation of panels) explanation.hidden = explanation !== panel;
  for (const control of controls) {
    if (control.hash === `#${panel.id}`) control.setAttribute("aria-current", "true");
    else control.removeAttribute("aria-current");
  }
}

function panelFor(hash) {
  return panels.find((panel) => `#${panel.id}` === hash);
}

function followLocation() {
  const panel = panelFor(location.hash);
  if (!panel) {
    if (!location.hash) select(panels[0]);
    return;
  }
  select(panel);
  panel.focus({ preventScroll: true });
  panel.scrollIntoView({ block: "nearest" });
}

chapter.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  const panel = panelFor(link.hash);
  if (panel) {
    // Reveal the target before the browser follows the fragment link.
    select(panel);
    if (location.hash === link.hash) followLocation();
  }
  if (link === back) index.focus({ preventScroll: true });
});

select(panelFor(location.hash) ?? panels[0]);
back.hidden = false;
if (panelFor(location.hash)) requestAnimationFrame(followLocation);
window.addEventListener("hashchange", followLocation);
