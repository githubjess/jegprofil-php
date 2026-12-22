// Highlights the numbered marker, index entry and chapter link that match the
// current location. The guide stays fully usable without this script.
const markers = [...document.querySelectorAll(".explore-marker, .explore-index a, .guide-toc a")];

function highlight() {
  const id = decodeURIComponent(location.hash.slice(1));
  for (const link of markers) {
    if (id && link.getAttribute("href") === `#${id}`) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
}

addEventListener("hashchange", highlight);
highlight();
