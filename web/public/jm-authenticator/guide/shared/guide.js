function fragment() {
  try {
    return decodeURIComponent(location.hash.slice(1));
  } catch {
    return "";
  }
}

if (document.body.dataset.guidePage === "chapter") {
  const language = document.documentElement.lang;
  const search = document.querySelector(".guide-search");
  const field = search.querySelector("input");
  const results = document.querySelector("#guide-results");
  const status = search.querySelector(".search-status");
  const toc = [...document.querySelectorAll(".guide-toc a")];

  const normalize = (value) => value.toLocaleLowerCase(language)
    .normalize("NFD").replace(/\p{Diacritic}/gu, "").normalize("NFC");
  const entries = [...document.querySelectorAll(".chapter, .task")].map((node) => {
    const chapter = node.closest(".chapter");
    const title = node.querySelector(node === chapter ? "h2" : "h3").textContent;
    const label = node === chapter ? title : `${title} · ${chapter.querySelector("h2").textContent}`;
    return { id: node.id, label, title: normalize(title), content: normalize(node.textContent) };
  });

  function showResults() {
    results.replaceChildren();
    const query = normalize(field.value).match(/[\p{Letter}\p{Number}]+/gu);
    if (!query) {
      status.textContent = "";
      return;
    }
    const matches = entries.map((entry) => ({
      entry,
      score: query.reduce((score, word) =>
        score + (entry.title.includes(word) ? 4 : entry.content.includes(word) ? 1 : 0), 0),
    })).filter(({ entry }) => query.every((word) => entry.content.includes(word)))
      .sort((first, second) => second.score - first.score)
      .slice(0, 10);
    status.textContent = matches.length
      ? status.dataset.count.replace("%n", matches.length)
      : status.dataset.none;
    for (const { entry } of matches) {
      const row = document.createElement("li");
      const link = document.createElement("a");
      link.href = `#${entry.id}`;
      link.textContent = entry.label;
      row.append(link);
      results.append(row);
    }
  }

  function markChapter(moveFocus = false) {
    const target = document.getElementById(fragment());
    const chapter = target?.closest(".chapter");
    for (const link of toc) {
      if (chapter && link.hash === `#${chapter.id}`) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    if (chapter && moveFocus) {
      const heading = target.matches("h2,h3") ? target
        : (target.querySelector("h2,h3") ?? target.closest(".task")?.querySelector("h3"));
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    }
  }

  search.hidden = false;
  field.addEventListener("input", showResults);
  field.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      field.value = "";
      showResults();
    }
  });
  document.querySelector("main").addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link && link.hash === location.hash) markChapter(true);
  });
  markChapter();
  window.addEventListener("hashchange", () => markChapter(true));
}
