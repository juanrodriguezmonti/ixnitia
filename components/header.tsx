"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { LanguageSelector } from "./language-selector"
import type { Locale } from "@/lib/i18n"
import { translations } from "@/lib/translations"
import { Menu } from "lucide-react"
import { useState } from "react"

export function Header({ locale }: { locale: Locale }) {
  const t = translations[locale]
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { href: `/${locale}`, label: t.nav.home },
    { href: `/${locale}/courses`, label: t.nav.courses },
    { href: `/${locale}/hero-path`, label: t.nav.heroPath },
    { href: `/${locale}/companies`, label: t.nav.companies },
    { href: `/${locale}/development`, label: t.nav.development },
    { href: `/${locale}/methodology`, label: t.nav.methodology },
    { href: `/${locale}/founder`, label: t.nav.founder },
    { href: `/${locale}/about`, label: t.nav.about },
    { href: `/${locale}/contact`, label: t.nav.contact },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container flex h-16 items-center justify-between">
        <Link href={`/${locale}`} className="font-bold text-xl tracking-tight">
          Dev<span className="text-primary">Tex</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <LanguageSelector currentLocale={locale} />
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-4 lg:hidden">
          <LanguageSelector currentLocale={locale} />
          <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border/40 bg-background">
          <div className="container py-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
