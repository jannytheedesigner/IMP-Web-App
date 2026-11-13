import { createInstance } from "i18next";
import { initReactI18next } from "react-i18next";
import en from "../content/i18n/en.json";
import fr from "../content/i18n/fr.json";
import ny from "../content/i18n/ny.json";

const i18n = createInstance();

void i18n.use(initReactI18next).init({
  resources: { en, fr, ny },
  lng: "en",
  fallbackLng: "en",
  supportedLngs: ["en", "ny", "fr"],
  interpolation: { escapeValue: false },
  defaultNS: "translation",
  initImmediate: false,
});

export default i18n;