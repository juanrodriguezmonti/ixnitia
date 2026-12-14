export type Locale = "es" | "en"

export const defaultLocale: Locale = "es"

export const locales: Locale[] = ["es", "en"]

export function getLocaleFromPathname(pathname: string): Locale {
  const segments = pathname.split("/")
  const localeSegment = segments[1] as Locale
  return locales.includes(localeSegment) ? localeSegment : defaultLocale
}
