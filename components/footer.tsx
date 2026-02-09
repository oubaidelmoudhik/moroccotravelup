"use client";

import Link from "next/link";
import { Phone, Mail, Instagram, MapPin, Clock } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-orange-400 mb-4">
              Moroccotravelhub
            </h3>
            <p className="text-gray-300 mb-4">{t("aboutDesc")}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  {t("home")}
                </Link>
              </li>
              <li>
                <Link
                  href="/tours"
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  {t("tours")}
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  {t("about")}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  {t("contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t("contactUs")}</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-orange-400" />
                <a
                  href="tel:0668676975"
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  0668676975
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-orange-400" />
                <a
                  href="mailto:otouh1209@gmail.com"
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  otouh1209@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-orange-400" />
                <span className="text-gray-300">Morocco</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-orange-400" />
                <span className="text-gray-300">{t("available247")}</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/devagency.ma/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-orange-400 transition-colors"
              >
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Moroccotravelhub. All rights reserved.
          </p>
          <p className="text-gray-400 mt-2">
            {t("builtBy")}{" "}
            <a
              href="https://devagency.ma"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-400 hover:text-orange-300 transition-colors"
            >
              DEV Agency
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
