// O inglês é o idioma padrão e fica na raiz; o português fica sob /pt/.
export const defaultLocale = "en-US";
export const locales = {
  "en-US": { label: "English", short: "EN", prefix: "", ogLocale: "en_US" },
  "pt-BR": {
    label: "Português (Brasil)",
    short: "PT",
    prefix: "pt",
    ogLocale: "pt_BR",
  },
} as const;

export type Locale = keyof typeof locales;

export function isLocale(value: string): value is Locale {
  return Object.hasOwn(locales, value);
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en-US" ? "pt-BR" : "en-US";
}
