import common from "../locales/en.json";
import notes from "../locales/jm-notes/en.json";
import { initTranslations } from "./translate-page.js";
import { initSectionNavigation } from "./section-navigation.js";

// Only reviewed product catalogs belong here. Keep the saved site language intact.
initTranslations({ en: { ...common, ...notes } });
initSectionNavigation();
