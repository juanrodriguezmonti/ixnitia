import type { Locale } from "@/lib/i18n"
import { translations } from "@/lib/translations"
import { Card } from "@/components/ui/card"
import { Layers, Sparkles, TestTube, Shield, TrendingUp, FileCode } from "lucide-react"

export default function StandardsPage({ params }: { params: { locale: Locale } }) {
  const t = translations[params.locale]

  const standards = [
    { icon: Layers, title: t.standards.cleanArchitecture, desc: t.standards.cleanArchitectureDesc },
    { icon: Sparkles, title: t.standards.bestPractices, desc: t.standards.bestPracticesDesc },
    { icon: TestTube, title: t.standards.testing, desc: t.standards.testingDesc },
    { icon: Shield, title: t.standards.security, desc: t.standards.securityDesc },
    { icon: TrendingUp, title: t.standards.scalability, desc: t.standards.scalabilityDesc },
    { icon: FileCode, title: t.standards.maintainability, desc: t.standards.maintainabilityDesc },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t.standards.title}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">{t.standards.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {standards.map((standard, idx) => (
              <Card key={idx} className="p-8 hover:shadow-lg transition-shadow">
                <standard.icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">{standard.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{standard.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
