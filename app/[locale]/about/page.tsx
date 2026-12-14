import type { Locale } from "@/lib/i18n"
import { translations } from "@/lib/translations"
import { Card } from "@/components/ui/card"
import { Target, Eye, Heart, Award } from "lucide-react"

export default function AboutPage({ params }: { params: { locale: Locale } }) {
  const t = translations[params.locale]

  const sections = [
    { icon: Target, title: t.about.mission, content: t.about.missionText },
    { icon: Eye, title: t.about.vision, content: t.about.visionText },
    { icon: Heart, title: t.about.values, content: t.about.valuesText },
    { icon: Award, title: t.about.commitment, content: t.about.commitmentText },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold text-center">{t.about.title}</h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {sections.map((section, idx) => (
              <Card key={idx} className="p-8 hover:shadow-lg transition-shadow">
                <section.icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">{section.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{section.content}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
