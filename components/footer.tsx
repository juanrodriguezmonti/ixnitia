import Link from "next/link"
import type { Locale } from "@/lib/i18n"
import { translations } from "@/lib/translations"

export function Footer({ locale }: { locale: Locale }) {
  const t = translations[locale]

  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href={`/${locale}`} className="font-bold text-xl tracking-tight inline-block mb-4">
              Dev<span className="text-primary">Tex</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">{t.footer.description}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t.footer.services}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href={`/${locale}/courses`} className="hover:text-foreground transition-colors">
                  {t.nav.courses}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/companies`} className="hover:text-foreground transition-colors">
                  {t.nav.companies}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/development`} className="hover:text-foreground transition-colors">
                  {t.nav.development}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t.footer.company}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href={`/${locale}/founder`} className="hover:text-foreground transition-colors">
                  {t.nav.founder}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/about`} className="hover:text-foreground transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="hover:text-foreground transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} DevTex. {t.footer.rights}.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-foreground transition-colors">
              {t.footer.privacy}
            </Link>
            <Link href="#" className="hover:text-foreground transition-colors">
              {t.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
