const STORAGE_KEY = 'kibocode.idioma';

/** Idioma elegido a mano por el visitante, si lo hubo. */
export function getPreferredLanguage() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setPreferredLanguage(language) {
  try {
    window.localStorage.setItem(STORAGE_KEY, language);
  } catch {
    /* Navegación privada: no poder recordarlo no debe romper nada. */
  }
}
