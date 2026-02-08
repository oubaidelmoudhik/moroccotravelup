"use client"

import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Clock, ArrowLeft, MapPin, Calendar, Star, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PremiumHeader } from "@/components/premium-header"
import { PremiumFooter } from "@/components/premium-footer"
import { useLanguage } from "@/contexts/language-context"
import { campingExperiences } from "@/lib/camping-data"
import { ImageGallery } from "@/components/image-gallery"

export default function CampingDetailPage() {
  const params = useParams()
  const { t, language } = useLanguage()
  const experience = campingExperiences.find((e) => e.id === params.id)

  const handleBookCamping = () => {
    window.open("https://wa.me/212668676975", "_blank")
  }

  const handleGetQuote = () => {
    window.open("https://wa.me/212668676975", "_blank")
  }

  if (!experience) {
    return (
      <main className="min-h-screen">
        <PremiumHeader />
        <div className="container mx-auto px-6 py-24 text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Camping experience not found</h1>
          <Link href="/camping">
            <Button>
              {t("backTo")} {t("camping")}
            </Button>
          </Link>
        </div>
        <PremiumFooter />
      </main>
    )
  }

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
          <div className="flex items-center gap-4 mb-8">
            <Link href="/camping">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                {t("camping")}
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="relative h-96 mb-8 rounded-3xl overflow-hidden">
                <Image
                  src={experience.image || "/placeholder.svg"}
                  alt={experience.name[language]}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-6 left-6">
                  <Badge className={`${getDifficultyColor(experience.difficulty)} px-4 py-2 text-sm font-semibold`}>
                    {t(experience.difficulty.toLowerCase() as any)}
                  </Badge>
                </div>
              </div>

              <h1 className="text-4xl font-display font-bold text-gray-800 mb-6">{experience.name[language]}</h1>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <Clock className="h-6 w-6 text-green-600 mx-auto mb-2" />
                  <div className="text-sm font-semibold text-gray-700">{t("duration")}</div>
                  <div className="text-sm text-gray-600">{experience.duration}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <MapPin className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                  <div className="text-sm font-semibold text-gray-700">{t("departureCities")}</div>
                  <div className="text-sm text-gray-600">{experience.departureCities[0]}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <Calendar className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                  <div className="text-sm font-semibold text-gray-700">{t("season")}</div>
                  <div className="text-sm text-gray-600">
                    {t(experience.season.toLowerCase().replace("-", "") as any)}
                  </div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <Star className="h-6 w-6 text-amber-600 mx-auto mb-2" />
                  <div className="text-sm font-semibold text-gray-700">Rating</div>
                  <div className="text-sm text-gray-600">4.8/5</div>
                </div>
              </div>

              <p className="text-gray-600 mb-8 text-lg leading-relaxed">{experience.description[language]}</p>

              {/* Image Gallery */}
              {experience.gallery && experience.gallery.length > 0 && (
                <ImageGallery images={experience.gallery} title={experience.name[language]} />
              )}

              {/* Activities */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">{t("activities")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {experience.activities[language].map((activity, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600">{activity}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Why Special & Best For */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-green-600">{t("whySpecial")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 leading-relaxed">{experience.whySpecial[language]}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-blue-600">{t("bestFor")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 leading-relaxed">{experience.bestFor[language]}</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Booking Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24 premium-shadow">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <div className="text-2xl font-bold text-green-600 mb-2">{t("contactForPrice")}</div>
                    <div className="text-gray-500">Custom pricing available</div>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t("checkIn")}</label>
                      <input
                        type="date"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t("guests")}</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
                        <option value="1">1 {t("guests")}</option>
                        <option value="2">2 {t("guests")}</option>
                        <option value="3">3 {t("guests")}</option>
                        <option value="4">4 {t("guests")}</option>
                        <option value="5+">5+ {t("guests")}</option>
                      </select>
                    </div>
                  </div>

                  <Button
                    onClick={handleBookCamping}
                    className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white py-3 text-lg mb-4 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    {t("bookCamping")}
                  </Button>

                  <Button onClick={handleGetQuote} variant="outline" className="w-full mb-4 bg-transparent">
                    {t("getQuote")}
                  </Button>

                  <div className="text-center text-sm text-gray-500 mb-4">{t("available247")}</div>

                  <div className="border-t pt-4">
                    <div className="space-y-2 text-sm">
                      <a href="tel:0668676975" className="flex items-center gap-2 text-green-600 hover:text-green-700">
                        <span>📞 0668676975</span>
                      </a>
                      <a
                        href="mailto:otouh1209@gmail.com"
                        className="flex items-center gap-2 text-green-600 hover:text-green-700"
                      >
                        <span>✉️ otouh1209@gmail.com</span>
                      </a>
                      <a
                        href="https://wa.me/212668676975"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-green-600 hover:text-green-700"
                      >
                        <span>💬 WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <PremiumFooter />
    </main>
  )
}
