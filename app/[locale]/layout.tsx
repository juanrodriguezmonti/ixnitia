import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "../globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { type Locale, locales } from "@/lib/i18n"

const inter = Inter({ subsets: ["latin"] })
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Dev Teach - Formación IT profesional y desarrollo de software",
  description: "Educación tecnológica moderna y soluciones de software a medida para personas y empresas.",
  generator: "v0.app",
}

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { locale: Locale }
}) {
  return (
    <html lang={params.locale}>
      <body className={`${inter.className} antialiased`}>
        <div className="flex flex-col min-h-screen">
          <Header locale={params.locale} />
          <main className="flex-1">{children}</main>
          <Footer locale={params.locale} />
        </div>
        <Analytics />
      </body>
    </html>
  )
}
