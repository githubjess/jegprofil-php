const policy = document.querySelector("#notes-policy");
policy.href = `/jm-notes/privacy/?lang=${document.documentElement.lang}`;
policy.hidden = false;

for (const marker of document.querySelectorAll(".arrows a, .marker")) {
  marker.addEventListener("click", () => {
    const target = document.getElementById(marker.getAttribute("href").slice(1));
    target?.focus({ preventScroll: true });
  });
}
