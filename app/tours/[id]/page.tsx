"use client"

import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Clock, ArrowLeft, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PremiumHeader } from "@/components/premium-header"
import { PremiumFooter } from "@/components/premium-footer"
import { ImageGallery } from "@/components/image-gallery"
import { useLanguage } from "@/contexts/language-context"
import { tours } from "@/lib/tours-data"

export default function TourDetailPage() {
  const params = useParams()
  const { t, language } = useLanguage()
  const tour = tours.find((t) => t.id === params.id)

  const handleBookTour = () => {
    window.open("https://wa.me/212668676975", "_blank")
  }

  const handleGetQuote = () => {
    window.open("https://wa.me/212668676975", "_blank")
  }

  if (!tour) {
    return (
      <main className="min-h-screen">
        <PremiumHeader />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Tour not found</h1>
          <Link href="/tours">
            <Button>
              {t("backTo")} {t("tours")}
            </Button>
          </Link>
        </div>
        <PremiumFooter />
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <PremiumHeader />

      <section className="py-8 mt-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/tours">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                {t("tours")}
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="relative h-96 mb-6 rounded-lg overflow-hidden">
                <Image src={tour.image || "/placeholder.svg"} alt={tour.name[language]} fill className="object-cover" />
              </div>

              <h1 className="text-3xl font-bold text-gray-800 mb-4">{tour.name[language]}</h1>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="h-5 w-5" />
                  <span>{tour.duration}</span>
                </div>
                <div className="text-2xl font-bold text-amber-600">{t("contactForPrice")}</div>
              </div>

              <p className="text-gray-600 mb-8 text-lg leading-relaxed">{tour.overview[language]}</p>

              {/* Image Gallery */}
              <ImageGallery images={tour.gallery} title={tour.name[language]} />

              {/* Itinerary */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">{t("itinerary")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {tour.itinerary.map((day) => (
                      <div key={day.day} className="border-l-4 border-orange-200 pl-4">
                        <h4 className="font-semibold text-gray-800 mb-2">
                          Day {day.day}: {day.title[language]}
                        </h4>
                        <p className="text-gray-600">{day.description[language]}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Included/Not Included */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-green-600 flex items-center gap-2">
                      <Check className="h-5 w-5" />
                      {t("included")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {tour.included[language].map((item, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-red-600 flex items-center gap-2">
                      <X className="h-5 w-5" />
                      {t("notIncluded")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {tour.notIncluded[language].map((item, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <X className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Why Choose This Tour */}
              <Card>
                <CardHeader>
                  <CardTitle>{t("whyChoose")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {tour.highlights[language].map((highlight, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Booking Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <div className="text-2xl font-bold text-amber-600 mb-2">{t("contactForPrice")}</div>
                    <div className="text-gray-500">Custom pricing available</div>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t("checkIn")}</label>
                      <input
                        type="date"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">{t("guests")}</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500">
                        <option value="1">1 {t("guests")}</option>
                        <option value="2">2 {t("guests")}</option>
                        <option value="3">3 {t("guests")}</option>
                        <option value="4">4 {t("guests")}</option>
                        <option value="5+">5+ {t("guests")}</option>
                      </select>
                    </div>
                  </div>

                  <Button
                    onClick={handleBookTour}
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 text-lg mb-4"
                  >
                    {t("bookTour")}
                  </Button>

                  <Button onClick={handleGetQuote} variant="outline" className="w-full mb-4 bg-transparent">
                    {t("getQuote")}
                  </Button>

                  <div className="text-center text-sm text-gray-500 mb-4">{t("available247")}</div>

                  <div className="border-t pt-4">
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                      <span>Contact us:</span>
                    </div>
                    <div className="space-y-2 text-sm">
                      <a
                        href="tel:0668676975"
                        className="flex items-center gap-2 text-orange-600 hover:text-orange-700"
                      >
                        <span>📞 0668676975</span>
                      </a>
                      <a
                        href="mailto:otouh1209@gmail.com"
                        className="flex items-center gap-2 text-orange-600 hover:text-orange-700"
                      >
                        <span>✉️ otouh1209@gmail.com</span>
                      </a>
                      <a
                        href="https://wa.me/212668676975"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-orange-600 hover:text-orange-700"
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
