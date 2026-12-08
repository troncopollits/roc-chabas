import { getRelativeLocaleUrl } from "astro:i18n";
import { ui, defaultLang } from "./ui.js";

// Devuelve una función t('clave') para el idioma indicado
export function useTranslations(lang) {
  return function t(key) {
    return ui[lang]?.[key] ?? ui[defaultLang][key] ?? key;
  };
}

// Construye la URL de una página en un idioma: ('es', 'arxiu') → /es/arxiu
export function localizePath(lang, path = "") {
  return getRelativeLocaleUrl(lang, path);
}

// Quita el prefijo de idioma: /es/arxiu → arxiu
export function getPathWithoutLang(pathname) {
  return pathname.replace(/^\/es(\/|$)/, "/").replace(/^\/|\/$/g, "");
}
