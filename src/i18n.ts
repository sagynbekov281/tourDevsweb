import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
// import LanguageDetector from 'i18next-browser-languagedetector';   // language detection is off for now (site is Russian only)
import ru from './locales/ru.json';
import ky from './locales/ky.json';
import en from './locales/en.json';
import { extra } from './locales/extra';
i18n/* .use(LanguageDetector) */.use(initReactI18next).init({
  resources: { ru: { translation: ru }, ky: { translation: ky }, en: { translation: en } },
  lng: 'ru', supportedLngs: ['ru', 'ky', 'en'], fallbackLng: 'ru', interpolation: { escapeValue: false }
});
// fill keys that are missing in the json files (deep merge, existing values are kept)
Object.entries(extra).forEach(([lng, bundle]) => i18n.addResourceBundle(lng, 'translation', bundle, true, false));
document.documentElement.lang = 'ru';
i18n.on('languageChanged', l => { document.documentElement.lang = l.slice(0, 2); });
export default i18n;
