import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import en from './locales/en.json'
import fr from './locales/fr.json'
import de from './locales/de.json'
import es from './locales/es.json'
import pt from './locales/pt.json'
import tr from './locales/tr.json'

const savedLanguage = localStorage.getItem('portfolio-language')

const browserLanguage = navigator.language
  .split('-')[0]
  .toLowerCase()

const supportedLanguages = [
  'en',
  'fr',
  'de',
  'es',
  'pt',
  'tr',
]

const defaultLanguage =
  savedLanguage &&
  supportedLanguages.includes(savedLanguage)
    ? savedLanguage
    : supportedLanguages.includes(browserLanguage)
      ? browserLanguage
      : 'en'

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: en,
      },
      fr: {
        translation: fr,
      },
      de: {
        translation: de,
      },
      es: {
        translation: es,
      },
      pt: {
        translation: pt,
      },
      tr: {
        translation: tr,
      },
    },

    lng: defaultLanguage,

    fallbackLng: 'en',

    interpolation: {
      escapeValue: false,
    },
  })

export default i18n