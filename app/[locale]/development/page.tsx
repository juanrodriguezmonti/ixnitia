import type { Locale } from "@/lib/i18n"
import { translations } from "@/lib/translations"
import { Card } from "@/components/ui/card"
import { Layers, TestTube, Shield, TrendingUp, FileCode, Wrench } from "lucide-react"

export default function DevelopmentPage({ params }: { params: { locale: Locale } }) {
  const t = translations[params.locale]

  const features = [
    { icon: Wrench, title: t.development.feature1, desc: t.development.feature1Desc },
    { icon: Layers, title: t.development.feature2, desc: t.development.feature2Desc },
    { icon: TestTube, title: t.development.feature3, desc: t.development.feature3Desc },
    { icon: Shield, title: t.development.feature4, desc: t.development.feature4Desc },
    { icon: TrendingUp, title: t.development.feature5, desc: t.development.feature5Desc },
    { icon: FileCode, title: t.development.feature6, desc: t.development.feature6Desc },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t.development.title}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">{t.development.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <Card key={idx} className="p-8 hover:shadow-lg transition-shadow">
                <feature.icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
