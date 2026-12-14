import type { Locale } from "@/lib/i18n"
import { translations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { GraduationCap, ClipboardCheck, TrendingUp, ArrowRight } from "lucide-react"

export default function CompaniesPage({ params }: { params: { locale: Locale } }) {
  const t = translations[params.locale]

  const services = [
    {
      icon: GraduationCap,
      title: t.companies.customCourses,
      desc: t.companies.customCoursesDesc,
    },
    {
      icon: ClipboardCheck,
      title: t.companies.itEvaluation,
      desc: t.companies.itEvaluationDesc,
    },
    {
      icon: TrendingUp,
      title: t.companies.devPlans,
      desc: t.companies.devPlansDesc,
    },
  ]

  const process = [t.companies.step1, t.companies.step2, t.companies.step3, t.companies.step4, t.companies.step5]

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t.companies.title}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">{t.companies.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <Card key={idx} className="p-8 hover:shadow-lg transition-shadow">
                <service.icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t.companies.processTitle}</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {process.map((step, idx) => (
                <div key={idx} className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg mx-auto mb-4">
                    {idx + 1}
                  </div>
                  <p className="text-sm font-medium">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              {params.locale === "es" ? "¿Listo para potenciar tu equipo?" : "Ready to empower your team?"}
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href={`/${params.locale}/contact`}>
                  {t.companies.requestDiagnosis}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href={`/${params.locale}/contact`}>{t.companies.talkToSpecialist}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
