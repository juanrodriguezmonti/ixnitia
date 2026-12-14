import type { Locale } from "@/lib/i18n"
import { translations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Lock, CheckCircle2, Star, Zap, Target } from "lucide-react"

const heroPathLevels = [
  {
    id: 1,
    icon: Target,
    status: "unlocked",
    xp: 1000,
    courses: [
      { nameEs: "HTML/CSS Fundamentos", nameEn: "HTML/CSS Fundamentals" },
      { nameEs: "JavaScript Moderno", nameEn: "Modern JavaScript" },
      { nameEs: "Git y Control de Versiones", nameEn: "Git and Version Control" },
    ],
    skillsEs: ["HTML5", "CSS3", "JavaScript ES6+", "Git"],
    skillsEn: ["HTML5", "CSS3", "JavaScript ES6+", "Git"],
    duration: 8,
  },
  {
    id: 2,
    icon: Zap,
    status: "unlocked",
    xp: 2500,
    courses: [
      { nameEs: "React Avanzado", nameEn: "Advanced React" },
      { nameEs: "Node.js y APIs RESTful", nameEn: "Node.js and RESTful APIs" },
      { nameEs: "Testing Automatizado", nameEn: "Automated Testing" },
      { nameEs: "Clean Architecture", nameEn: "Clean Architecture" },
    ],
    skillsEs: ["React", "Node.js", "Testing", "Arquitectura Limpia"],
    skillsEn: ["React", "Node.js", "Testing", "Clean Architecture"],
    duration: 12,
  },
  {
    id: 3,
    icon: Star,
    status: "locked",
    xp: 5000,
    courses: [
      { nameEs: "Microservicios", nameEn: "Microservices" },
      { nameEs: "Cloud Computing (AWS/Azure)", nameEn: "Cloud Computing (AWS/Azure)" },
      { nameEs: "Seguridad Aplicada", nameEn: "Applied Security" },
      { nameEs: "Performance y Escalabilidad", nameEn: "Performance and Scalability" },
    ],
    skillsEs: ["Microservicios", "Cloud", "Seguridad", "Escalabilidad"],
    skillsEn: ["Microservices", "Cloud", "Security", "Scalability"],
    duration: 16,
  },
  {
    id: 4,
    icon: Trophy,
    status: "locked",
    xp: 7500,
    courses: [
      { nameEs: "Gestión de Equipos Técnicos", nameEn: "Technical Team Management" },
      { nameEs: "Arquitectura de Sistemas", nameEn: "Systems Architecture" },
      { nameEs: "DevOps Avanzado", nameEn: "Advanced DevOps" },
    ],
    skillsEs: ["Liderazgo", "Arquitectura", "DevOps"],
    skillsEn: ["Leadership", "Architecture", "DevOps"],
    duration: 12,
  },
  {
    id: 5,
    icon: Trophy,
    status: "locked",
    xp: 10000,
    courses: [
      { nameEs: "Maestría en Ingeniería de Software", nameEn: "Software Engineering Mastery" },
      { nameEs: "Proyecto Final: Sistema Completo", nameEn: "Final Project: Complete System" },
    ],
    skillsEs: ["Maestría completa", "Proyecto real"],
    skillsEn: ["Complete mastery", "Real project"],
    duration: 20,
  },
]

export default function HeroPathPage({ params }: { params: { locale: Locale } }) {
  const t = translations[params.locale]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
              <Trophy className="h-5 w-5" />
              <span className="text-sm font-semibold">{t.heroPath.title}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-balance">{t.heroPath.title}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">{t.heroPath.subtitle}</p>
            <Button size="lg" className="mt-4">
              {t.heroPath.startJourney}
            </Button>
          </div>
        </div>
      </section>

      {/* Hero Path Roadmap */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            {heroPathLevels.map((level, index) => {
              const Icon = level.icon
              const isLocked = level.status === "locked"

              return (
                <div key={level.id} className="relative">
                  {/* Connecting Line */}
                  {index < heroPathLevels.length - 1 && <div className="absolute left-8 top-24 w-0.5 h-20 bg-border" />}

                  <Card
                    className={`relative overflow-hidden transition-all ${
                      isLocked ? "opacity-60 bg-muted/50" : "hover:shadow-lg border-primary/20"
                    }`}
                  >
                    <div className="p-8">
                      <div className="flex items-start gap-6">
                        {/* Level Icon */}
                        <div
                          className={`flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center ${
                            isLocked ? "bg-muted" : "bg-gradient-to-br from-primary to-accent"
                          }`}
                        >
                          {isLocked ? (
                            <Lock className="h-8 w-8 text-muted-foreground" />
                          ) : (
                            <Icon className="h-8 w-8 text-primary-foreground" />
                          )}
                        </div>

                        {/* Level Content */}
                        <div className="flex-1 space-y-4">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="text-2xl font-bold">
                                  {t.heroPath.level} {level.id}
                                </h3>
                                <Badge variant={isLocked ? "secondary" : "default"}>
                                  {level.xp} {t.heroPath.xp}
                                </Badge>
                              </div>
                              <h4 className="text-xl font-semibold text-primary mb-1">
                                {t.heroPath[`level${level.id}` as keyof typeof t.heroPath]}
                              </h4>
                              <p className="text-muted-foreground">
                                {t.heroPath[`level${level.id}Desc` as keyof typeof t.heroPath]}
                              </p>
                            </div>

                            {!isLocked && (
                              <div className="flex-shrink-0">
                                <CheckCircle2 className="h-6 w-6 text-primary" />
                              </div>
                            )}
                          </div>

                          {/* Course List */}
                          <div className="space-y-2">
                            <p className="text-sm font-semibold text-muted-foreground">
                              {level.courses.length} {t.heroPath.courses}
                            </p>
                            <ul className="space-y-1">
                              {level.courses.map((course, idx) => (
                                <li key={idx} className="flex items-center gap-2 text-sm">
                                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                  <span>{params.locale === "es" ? course.nameEs : course.nameEn}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Skills & Duration */}
                          <div className="flex flex-wrap gap-4 pt-2">
                            <div className="flex items-center gap-2 text-sm">
                              <span className="font-semibold text-muted-foreground">{t.heroPath.skills}:</span>
                              <div className="flex flex-wrap gap-2">
                                {(params.locale === "es" ? level.skillsEs : level.skillsEn).map((skill, idx) => (
                                  <Badge key={idx} variant="outline" className="text-xs">
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <span className="font-semibold text-muted-foreground">{t.heroPath.duration}:</span>
                              <span>
                                {level.duration} {t.heroPath.weeks}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Progress indicator for current level */}
                    {!isLocked && level.id === 1 && (
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent" />
                    )}
                  </Card>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
