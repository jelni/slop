export const LOCALES = ["en", "de"];

export const STRINGS = {
  en: {
    "nav.workspace": "Mission Control",
    "nav.sale": "Black Friday",
    "add.button": "+ Add task",
    "search.placeholder": "Search tasks…",
    "filter.all": "All orders",
    "filter.open": "On deck",
    "filter.done": "Shipped",
    "palette.title": "Command palette",
  },
  de: {
    "nav.workspace": "Kontrollzentrum",
    "nav.sale": "Black Friday",
    "add.button": "+ Aufgabe hinzufügen",
    "search.placeholder": "Aufgaben suchen…",
    "filter.all": "Alle Aufträge",
    "filter.open": "An Deck",
    "filter.done": "Versandt",
    "palette.title": "Befehlspalette",
  },
};

export function t(locale, key) {
  return (STRINGS[locale] && STRINGS[locale][key]) || STRINGS.en[key] || key;
}

export function nextLocale(locale) {
  const index = LOCALES.indexOf(locale);
  return LOCALES[(index + 1) % LOCALES.length];
}
