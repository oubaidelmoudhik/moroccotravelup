"use client"

import Image from "next/image"
import Link from "next/link"
import { Clock, ArrowLeft, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PremiumHeader } from "@/components/premium-header"
import { PremiumFooter } from "@/components/premium-footer"
import { useLanguage } from "@/contexts/language-context"
import { campingExperiences } from "@/lib/camping-data"

export default function CampingPage() {
  const { t, language } = useLanguage()

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-800"
      case "Moderate":
        return "bg-yellow-100 text-yellow-800"
      case "Challenging":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <main className="min-h-screen">
      <PremiumHeader />

      <section className="py-24 mt-20">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-12">
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                {t("home")}
              </Button>
            </Link>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-800">{t("campingExperiences")}</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {campingExperiences.map((experience) => (
              <Card
                key={experience.id}
                className="overflow-hidden premium-shadow rounded-3xl border-0 hover:scale-105 transition-all duration-500"
              >
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={experience.image || "/placeholder.svg"}
                    alt={experience.name[language]}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <Badge className={`${getDifficultyColor(experience.difficulty)} px-3 py-1 text-sm font-semibold`}>
                      {t(experience.difficulty.toLowerCase() as any)}
                    </Badge>
                  </div>

                  <div className="absolute top-4 right-4 glass-effect px-3 py-2 rounded-full">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-amber-400 fill-current" />
                      <span className="text-white text-sm font-semibold">4.8</span>
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 glass-effect px-4 py-2 rounded-full">
                    <div className="flex items-center gap-2 text-white">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm font-medium">{experience.duration}</span>
                    </div>
                  </div>
                </div>

                <CardContent className="p-8">
                  <h3 className="text-2xl font-display font-bold text-gray-800 mb-4">{experience.name[language]}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{experience.description[language]}</p>

                  {/* Info Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <div className="text-sm font-semibold text-gray-700 mb-1">{t("departureCities")}</div>
                      <div className="text-sm text-gray-600">{experience.departureCities.join(", ")}</div>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-700 mb-1">{t("season")}</div>
                      <div className="text-sm text-gray-600">
                        {t(experience.season.toLowerCase().replace("-", "") as any)}
                      </div>
                    </div>
                  </div>

                  {/* Contact for Price */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-sm text-gray-500">Price</div>
                    <div className="text-lg font-bold text-green-600">{t("contactForPrice")}</div>
                  </div>

                  <div className="flex gap-3">
                    <Link href={`/camping/${experience.id}`} className="flex-1">
                      <Button
                        variant="outline"
                        className="w-full border-2 border-gray-200 hover:border-green-500 hover:bg-green-50 transition-all duration-300 bg-transparent"
                      >
                        View Details
                      </Button>
                    </Link>
                    <Button className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                      {t("bookCamping")}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <PremiumFooter />
    </main>
  )
}
