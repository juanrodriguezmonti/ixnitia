import type { Locale } from "@/lib/i18n"
import { translations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowRight, Clock } from "lucide-react"

const courses = [
  // 3 Frontend Courses
  {
    id: "nextjs",
    category: "frontend",
    level: "intermediate",
    modality: "online",
    duration: 10,
  },
  {
    id: "reactAdv",
    category: "frontend",
    level: "advanced",
    modality: "online",
    duration: 12,
  },
  {
    id: "typescriptFe",
    category: "frontend",
    level: "intermediate",
    modality: "online",
    duration: 8,
  },

  // 3 Backend Courses
  {
    id: "fastapi",
    category: "backend",
    level: "intermediate",
    modality: "online",
    duration: 10,
  },
  {
    id: "nodejs",
    category: "backend",
    level: "intermediate",
    modality: "online",
    duration: 10,
  },
  {
    id: "microservices",
    category: "backend",
    level: "advanced",
    modality: "hybrid",
    duration: 12,
  },

  // 3 Python Courses
  {
    id: "python",
    category: "python",
    level: "beginner",
    modality: "online",
    duration: 8,
  },
  {
    id: "pythonAdv",
    category: "python",
    level: "advanced",
    modality: "online",
    duration: 10,
  },
  {
    id: "pythonScraping",
    category: "python",
    level: "intermediate",
    modality: "online",
    duration: 6,
  },

  // 3 Data Science/ML Courses
  {
    id: "dataScienceFund",
    category: "dataScience",
    level: "beginner",
    modality: "online",
    duration: 10,
  },
  {
    id: "machineLearning",
    category: "dataScience",
    level: "intermediate",
    modality: "online",
    duration: 12,
  },
  {
    id: "deepLearning",
    category: "dataScience",
    level: "advanced",
    modality: "hybrid",
    duration: 14,
  },

  // 6 Security Courses
  {
    id: "securityFund",
    category: "security",
    level: "beginner",
    modality: "online",
    duration: 6,
  },
  {
    id: "webSecurity",
    category: "security",
    level: "intermediate",
    modality: "online",
    duration: 8,
  },
  {
    id: "cloudSecurity",
    category: "security",
    level: "advanced",
    modality: "online",
    duration: 10,
  },
  {
    id: "devsecops",
    category: "security",
    level: "advanced",
    modality: "hybrid",
    duration: 8,
  },
  {
    id: "appSecurity",
    category: "security",
    level: "advanced",
    modality: "hybrid",
    duration: 12,
  },
  {
    id: "pentesting",
    category: "security",
    level: "advanced",
    modality: "hybrid",
    duration: 10,
  },

  // 3 AWS/Cloud Courses
  {
    id: "awsIntro",
    category: "cloud",
    level: "beginner",
    modality: "online",
    duration: 6,
  },
  {
    id: "awsMid",
    category: "cloud",
    level: "intermediate",
    modality: "online",
    duration: 10,
  },
  {
    id: "awsAdv",
    category: "cloud",
    level: "advanced",
    modality: "hybrid",
    duration: 12,
  },
]

export default function CoursesPage({ params }: { params: { locale: Locale } }) {
  const t = translations[params.locale]

  // Group courses by category
  const coursesByCategory = courses.reduce(
    (acc, course) => {
      if (!acc[course.category]) {
        acc[course.category] = []
      }
      acc[course.category].push(course)
      return acc
    },
    {} as Record<string, typeof courses>,
  )

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">{t.courses.title}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed text-balance">{t.courses.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Courses by Category */}
      <section className="py-16 md:py-24">
        <div className="container space-y-16">
          {Object.entries(coursesByCategory).map(([category, categoryCourses]) => (
            <div key={category}>
              <h2 className="text-3xl font-bold mb-8">{t.courses[category as keyof typeof t.courses]}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categoryCourses.map((course) => {
                  const courseKey = `${course.id}Name` as keyof typeof t.courses
                  const descKey = `${course.id}Desc` as keyof typeof t.courses
                  const syllabusKey = `${course.id}Syllabus` as keyof typeof t.courses

                  return (
                    <Card key={course.id} className="p-6 hover:shadow-lg transition-all flex flex-col">
                      <div className="mb-4">
                        <div className="flex items-center gap-2 mb-3">
                          <Badge variant="secondary">{t.courses[course.category as keyof typeof t.courses]}</Badge>
                          <Badge variant="outline">{t.courses[course.level as keyof typeof t.courses]}</Badge>
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-balance">{t.courses[courseKey]}</h3>
                        <p className="text-muted-foreground leading-relaxed text-sm">{t.courses[descKey]}</p>
                      </div>

                      <div className="space-y-4 mb-6 flex-1">
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">{t.courses.duration}:</span>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span className="font-medium">
                                {course.duration} {t.courses.weeks}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">{t.courses.modality}:</span>
                            <span className="font-medium">{t.courses[course.modality as keyof typeof t.courses]}</span>
                          </div>
                        </div>

                        {/* Syllabus Preview */}
                        <div className="pt-2">
                          <p className="text-xs font-semibold text-muted-foreground mb-2">{t.courses.syllabus}:</p>
                          <ul className="space-y-1">
                            {(t.courses[syllabusKey] as string[]).slice(0, 3).map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
                                <div className="w-1 h-1 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                            <li className="text-xs text-muted-foreground italic pl-3">
                              +{(t.courses[syllabusKey] as string[]).length - 3}{" "}
                              {params.locale === "es" ? "más..." : "more..."}
                            </li>
                          </ul>
                        </div>
                      </div>

                      <Button variant="outline" className="w-full bg-transparent" asChild>
                        <Link href={`/${params.locale}/courses/${course.id}`}>
                          {t.courses.viewProgram}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </Card>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
