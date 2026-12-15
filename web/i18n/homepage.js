import { catalogs } from "./catalogs.js";
import { initTranslations } from "./translate-page.js";
import { initSectionNavigation } from "./section-navigation.js";

// An explicit language link can override the saved language for this visit.
// Ordinary home visits keep the existing preference and URL behavior.
initTranslations(catalogs, { queryLanguage: new URLSearchParams(location.search).has("lang") });
initSectionNavigation();
