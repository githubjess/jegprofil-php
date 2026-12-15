// Both landing pages have a default page link and same-page section links.
export function initSectionNavigation() {
  const nav = document.querySelector(".jm-header .jm-nav");
  const overview = nav.querySelector('[aria-current="page"]');
  const sections = [...nav.querySelectorAll('a[href^="#"]')];

  function markCurrentSection() {
    const section = sections.find(link => link.hash === location.hash);
    nav.querySelector("[aria-current]")?.removeAttribute("aria-current");
    (section ?? overview).setAttribute("aria-current", section ? "location" : "page");
  }

  markCurrentSection();
  window.addEventListener("hashchange", markCurrentSection);
}
