import type { Locale } from "@/lib/i18n"
import { translations } from "@/lib/translations"
import { Card } from "@/components/ui/card"

export default function MethodologyPage({ params }: { params: { locale: Locale } }) {
  const t = translations[params.locale]

  const stages = [
    { title: t.methodology.stage1, desc: t.methodology.stage1Desc },
    { title: t.methodology.stage2, desc: t.methodology.stage2Desc },
    { title: t.methodology.stage3, desc: t.methodology.stage3Desc },
    { title: t.methodology.stage4, desc: t.methodology.stage4Desc },
    { title: t.methodology.stage5, desc: t.methodology.stage5Desc },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t.methodology.title}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">{t.methodology.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Stages */}
      <section className="py-16 md:py-24">
        <div className="container max-w-4xl">
          <div className="space-y-6">
            {stages.map((stage, idx) => (
              <Card key={idx} className="p-8 hover:shadow-lg transition-shadow">
                <div className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{stage.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{stage.desc}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
