import type { Locale } from "@/lib/i18n"
import { translations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, BookOpen, Building2, Code2 } from "lucide-react"

export default function HomePage({ params }: { params: { locale: Locale } }) {
  const t = translations[params.locale]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">{t.home.heroTitle}</h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed">{t.home.heroSubtitle}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" asChild>
                <Link href={`/${params.locale}/courses`}>
                  {t.home.viewCourses}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href={`/${params.locale}/companies`}>{t.home.companySolutions}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* What is DevTex */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.home.whatIsDevTex}</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{t.home.whatIsDevTexDesc}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <BookOpen className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">{t.home.professionalTraining}</h3>
              <p className="text-muted-foreground leading-relaxed">{t.home.professionalTrainingDesc}</p>
            </Card>

            <Card className="p-8 hover:shadow-lg transition-shadow">
              <Building2 className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">{t.home.corporateTraining}</h3>
              <p className="text-muted-foreground leading-relaxed">{t.home.corporateTrainingDesc}</p>
            </Card>

            <Card className="p-8 hover:shadow-lg transition-shadow">
              <Code2 className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">{t.home.customSoftware}</h3>
              <p className="text-muted-foreground leading-relaxed">{t.home.customSoftwareDesc}</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Differentials */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t.home.differentialsTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[t.home.diff1, t.home.diff2, t.home.diff3, t.home.diff4, t.home.diff5].map((diff, idx) => (
              <div key={idx} className="flex gap-3 items-start">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-1">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <p className="text-muted-foreground leading-relaxed">{diff}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
