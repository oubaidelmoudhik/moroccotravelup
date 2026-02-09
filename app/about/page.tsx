"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Users, Award, Globe, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PremiumHeader } from "@/components/premium-header";
import { PremiumFooter } from "@/components/premium-footer";
import { useLanguage } from "@/contexts/language-context";

export default function AboutPage() {
  const { t, language } = useLanguage();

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
            <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-800">
              {t("aboutUs")}
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                {t("aboutUs")}
              </h2>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                {t("aboutDesc")}
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {language === "en"
                  ? "Founded by Said Lamghari, Morocco Travel Up specializes in creating authentic desert experiences that showcase the beauty and culture of Morocco. Our team of local experts ensures every journey is safe, comfortable, and unforgettable."
                  : "Fundada por Said Lamghari, Morocco Travel Up se especializa en crear experiencias auténticas del desierto que muestran la belleza y cultura de Marruecos. Nuestro equipo de expertos locales asegura que cada viaje sea seguro, cómodo e inolvidable."}
              </p>
              <p className="text-gray-600 leading-relaxed">
                {language === "en"
                  ? "We pride ourselves on small group tours (maximum 10 people) that provide personalized attention and authentic cultural immersion. From luxury desert camps to traditional Berber experiences, we offer the perfect balance of adventure and comfort."
                  : "Nos enorgullecemos de los tours en grupos pequeños (máximo 10 personas) que brindan atención personalizada e inmersión cultural auténtica. Desde campamentos de lujo en el desierto hasta experiencias bereberes tradicionales, ofrecemos el equilibrio perfecto entre aventura y comodidad."}
              </p>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src="/images/camel-group.webp"
                alt="About Morocco Travel Up"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="text-center">
              <CardContent className="p-6">
                <Users className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {t("smallGroups")}
                </h3>
                <p className="text-gray-600">{t("smallGroupsDesc")}</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <Award className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {t("expertGuides")}
                </h3>
                <p className="text-gray-600">{t("expertGuidesDesc")}</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <Globe className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {t("globalReach")}
                </h3>
                <p className="text-gray-600">{t("globalReachDesc")}</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <Heart className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {t("authenticExperiences")}
                </h3>
                <p className="text-gray-600">{t("authenticExperiencesDesc")}</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {t("readyForAdventure")}
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              {language === "en"
                ? "Join us for an unforgettable journey through Morocco's most spectacular landscapes. Contact us today to start planning your desert adventure."
                : "Únete a nosotros para un viaje inolvidable a través de los paisajes más espectaculares de Marruecos. Contáctanos hoy para comenzar a planificar tu aventura en el desierto."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/tours">
                <Button className="bg-orange-600 hover:bg-orange-700">
                  {t("viewOurTours")}
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline">{t("contactUs")}</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PremiumFooter />
    </main>
  );
}
