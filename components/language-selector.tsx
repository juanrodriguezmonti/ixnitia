"use client"

import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Globe } from "lucide-react"
import type { Locale } from "@/lib/i18n"

export function LanguageSelector({ currentLocale }: { currentLocale: Locale }) {
  const pathname = usePathname()
  const router = useRouter()

  const toggleLanguage = () => {
    const newLocale = currentLocale === "es" ? "en" : "es"
    const newPathname = pathname.replace(`/${currentLocale}`, `/${newLocale}`)
    router.push(newPathname)
  }

  return (
    <Button variant="ghost" size="sm" onClick={toggleLanguage} className="gap-2">
      <Globe className="h-4 w-4" />
      <span className="uppercase font-medium">{currentLocale === "es" ? "EN" : "ES"}</span>
    </Button>
  )
}
