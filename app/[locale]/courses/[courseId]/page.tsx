import type { Locale } from "@/lib/i18n"
import { translations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowLeft, Clock, Users, Target, CheckCircle2 } from "lucide-react"
import { notFound } from "next/navigation"

const courses = [
  // Frontend
  { id: "nextjs", category: "frontend", level: "intermediate", duration: 10, modality: "online" },
  { id: "reactAdv", category: "frontend", level: "advanced", duration: 8, modality: "online" },
  { id: "typescriptFe", category: "frontend", level: "intermediate", duration: 6, modality: "online" },

  // Backend
  { id: "fastapi", category: "backend", level: "intermediate", duration: 10, modality: "online" },
  { id: "nodejs", category: "backend", level: "intermediate", duration: 10, modality: "online" },
  { id: "microservices", category: "backend", level: "advanced", duration: 12, modality: "hybrid" },

  // Python
  { id: "python", category: "python", level: "beginner", duration: 8, modality: "online" },
  { id: "pythonAdv", category: "python", level: "advanced", duration: 8, modality: "online" },
  { id: "pythonScraping", category: "python", level: "intermediate", duration: 6, modality: "online" },

  // Data Science
  { id: "dataScienceFund", category: "dataScience", level: "beginner", duration: 10, modality: "online" },
  { id: "machineLearning", category: "dataScience", level: "intermediate", duration: 12, modality: "online" },
  { id: "deepLearning", category: "dataScience", level: "advanced", duration: 14, modality: "hybrid" },

  // Security
  { id: "securityFund", category: "security", level: "beginner", duration: 6, modality: "online" },
  { id: "webSecurity", category: "security", level: "intermediate", duration: 8, modality: "online" },
  { id: "cloudSecurity", category: "security", level: "advanced", duration: 10, modality: "online" },
  { id: "devsecops", category: "security", level: "advanced", duration: 8, modality: "hybrid" },
  { id: "appSecurity", category: "security", level: "advanced", duration: 12, modality: "hybrid" },
  { id: "pentesting", category: "security", level: "advanced", duration: 10, modality: "hybrid" },

  // Cloud
  { id: "awsIntro", category: "cloud", level: "beginner", duration: 6, modality: "online" },
  { id: "awsMid", category: "cloud", level: "intermediate", duration: 10, modality: "online" },
  { id: "awsAdv", category: "cloud", level: "advanced", duration: 12, modality: "hybrid" },
]

export default function CourseDetailPage({
  params,
}: {
  params: { locale: Locale; courseId: string }
}) {
  const t = translations[params.locale]
  const course = courses.find((c) => c.id === params.courseId)

  if (!course) {
    notFound()
  }

  const courseKey = `${course.id}Name` as keyof typeof t.courses
  const descKey = `${course.id}Desc` as keyof typeof t.courses
  const syllabusKey = `${course.id}Syllabus` as keyof typeof t.courses

  return (
    <div className="flex flex-col">
      {/* Back navigation */}
      <div className="container py-6">
        <Button variant="ghost" asChild>
          <Link href={`/${params.locale}/courses`}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            {params.locale === "es" ? "Volver a cursos" : "Back to courses"}
          </Link>
        </Button>
      </div>

      {/* Hero */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2 mb-4">
              <Badge variant="secondary">{t.courses[course.category as keyof typeof t.courses]}</Badge>
              <Badge variant="outline">{t.courses[course.level as keyof typeof t.courses]}</Badge>
              <Badge variant="outline">{t.courses[course.modality as keyof typeof t.courses]}</Badge>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">{t.courses[courseKey]}</h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">{t.courses[descKey]}</p>

            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <div>
                  <div className="font-semibold">{t.courses.duration}</div>
                  <div className="text-muted-foreground">
                    {course.duration} {t.courses.weeks}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <div>
                  <div className="font-semibold">{t.courses.level}</div>
                  <div className="text-muted-foreground">{t.courses[course.level as keyof typeof t.courses]}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                <div>
                  <div className="font-semibold">{t.courses.modality}</div>
                  <div className="text-muted-foreground">{t.courses[course.modality as keyof typeof t.courses]}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Syllabus */}
              <div>
                <h2 className="text-3xl font-bold mb-6">{t.courses.syllabus}</h2>
                <Card className="p-6">
                  <ul className="space-y-4">
                    {(t.courses[syllabusKey] as string[]).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium leading-relaxed">{item}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>

              {/* What you'll learn */}
              <div>
                <h2 className="text-3xl font-bold mb-6">
                  {params.locale === "es" ? "Qué aprenderás" : "What you'll learn"}
                </h2>
                <Card className="p-6">
                  <ul className="space-y-3">
                    {(t.courses[syllabusKey] as string[]).slice(0, 5).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="p-6 sticky top-24">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-4">
                      {params.locale === "es" ? "Detalles del curso" : "Course details"}
                    </h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{t.courses.level}:</span>
                        <span className="font-medium">{t.courses[course.level as keyof typeof t.courses]}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{t.courses.duration}:</span>
                        <span className="font-medium">
                          {course.duration} {t.courses.weeks}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{t.courses.modality}:</span>
                        <span className="font-medium">{t.courses[course.modality as keyof typeof t.courses]}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          {params.locale === "es" ? "Categoría" : "Category"}:
                        </span>
                        <span className="font-medium">{t.courses[course.category as keyof typeof t.courses]}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t">
                    <Button className="w-full" size="lg">
                      {t.courses.enrollNow}
                    </Button>
                  </div>

                  <div className="pt-4 text-center">
                    <Button variant="ghost" className="w-full" asChild>
                      <Link href={`/${params.locale}/contact`}>
                        {params.locale === "es" ? "¿Tienes preguntas? Contáctanos" : "Have questions? Contact us"}
                      </Link>
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
