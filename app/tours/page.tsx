"use client"

import Image from "next/image"
import Link from "next/link"
import { Clock, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { PremiumHeader } from "@/components/premium-header"
import { PremiumFooter } from "@/components/premium-footer"
import { useLanguage } from "@/contexts/language-context"
import { tours } from "@/lib/tours-data"

export default function ToursPage() {
  const { t, language } = useLanguage()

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
            <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-800">{t("popularTours")}</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tours.map((tour) => (
              <Card key={tour.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-64">
                  <Image
                    src={tour.image || "/placeholder.svg"}
                    alt={tour.name[language]}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{tour.name[language]}</h3>
                  <p className="text-gray-600 mb-4">{tour.overview[language]}</p>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock className="h-4 w-4" />
                      <span>{tour.duration}</span>
                    </div>
                    <div className="flex items-center gap-1 text-lg font-semibold text-orange-600">
                      <span>{t("contactForPrice")}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Link href={`/tours/${tour.id}`} className="flex-1">
                      <Button variant="outline" className="w-full bg-transparent">
                        View Details
                      </Button>
                    </Link>
                    <Button className="flex-1 bg-orange-600 hover:bg-orange-700">{t("bookTour")}</Button>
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
