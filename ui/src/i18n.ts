/**
 * i18n configuration for Paperclip UI
 *
 * Uses react-i18next with browser language detection and English fallback.
 *
 * ─── Adding a new language ───────────────────────────────────────────
 * 1. Create a new JSON file in `ui/src/locales/` (e.g. `fr.json`).
 *    Copy the structure from `en.json` and translate every value.
 * 2. Import the file below and add it to the `resources` object.
 *    The key must be a valid BCP 47 language tag (e.g. "fr", "zh-CN").
 * 3. That's it — the language detector will pick it up automatically
 *    when a user's browser matches, or they can switch manually.
 * ─────────────────────────────────────────────────────────────────────
 */
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import en from "./locales/en.json";
import ja from "./locales/ja.json";
import zhCN from "./locales/zh-CN.json";
import zhTW from "./locales/zh-TW.json";
import ko from "./locales/ko.json";
import de from "./locales/de.json";
import fr from "./locales/fr.json";
import es from "./locales/es.json";
import ptBR from "./locales/pt-BR.json";
import pl from "./locales/pl.json";
import ru from "./locales/ru.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ja: { translation: ja },
      "zh-CN": { translation: zhCN },
      "zh-TW": { translation: zhTW },
      ko: { translation: ko },
      de: { translation: de },
      fr: { translation: fr },
      es: { translation: es },
      "pt-BR": { translation: ptBR },
      pl: { translation: pl },
      ru: { translation: ru },
    },
    fallbackLng: "en",
    interpolation: {
      escapeValue: false, // React already escapes
    },
    detection: {
      order: ["navigator", "htmlTag", "localStorage", "cookie"],
      caches: ["localStorage"],
    },
  });

export default i18n;
