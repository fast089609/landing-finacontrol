export const languages = { es: "Español", en: "English" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "es";
export const allLangs = Object.keys(languages) as Lang[];
export const ogLocales: Record<Lang, string> = { es: "es_ES", en: "en_US" };

/** "/" para el idioma por defecto, "/en/" para inglés. */
export function homePath(lang: Lang): string {
	return lang === defaultLang ? "/" : `/${lang}/`;
}
