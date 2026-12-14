import type { Locale } from "@/lib/i18n"
import { translations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { LinkedinIcon } from "lucide-react"
import Image from "next/image"

export default function FounderPage({ params }: { params: { locale: Locale } }) {
  const t = translations[params.locale]

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-6">{t.founder.title}</h1>
        </div>
      </section>

      {/* Bio */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-shrink-0">
                  <div className="w-48 h-48 rounded-lg overflow-hidden bg-muted">
                    <Image
                      src="/images/juan-rodriguez-monti.png"
                      alt="Juan Rodríguez Monti"
                      width={192}
                      height={192}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">Juan Rodríguez Monti</h2>
                    <p className="text-muted-foreground font-medium">Software Engineering Manager</p>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{t.founder.bio}</p>
                  <Button asChild>
                    <a href="https://juanrodriguezmonti.github.io" target="_blank" rel="noopener noreferrer">
                      <LinkedinIcon className="mr-2 h-4 w-4" />
                      {t.founder.viewProfile}
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
