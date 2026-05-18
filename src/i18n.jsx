import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import Backend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'ru', 
    supportedLngs: ['uz', 'ru', 'en'],
    debug: true,       

    backend: {
      loadPath: '/locales/{{lng}}.json', 
    },

    // MANA SHU QATORLARNI QO'SHAMIZ:
    ns: ['header'], // default namespace o'rniga json ichidagi asosiy kalitni beramiz
    defaultNS: 'header',

    interpolation: {
      escapeValue: false, 
    },
    react: {
      useSuspense: false // Yuklanish paytida qotib qolmasligi uchun
    }
  });

export default i18n;