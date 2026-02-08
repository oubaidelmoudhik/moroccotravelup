export interface CampingExperience {
  id: string
  name: {
    en: string
    es: string
  }
  description: {
    en: string
    es: string
  }
  duration: string
  departureCities: string[]
  image: string
  activities: {
    en: string[]
    es: string[]
  }
  whySpecial: {
    en: string
    es: string
  }
  bestFor: {
    en: string
    es: string
  }
  difficulty: "Easy" | "Moderate" | "Challenging"
  season: "All Year" | "Spring-Fall" | "Summer" | "Winter"
  gallery?: string[]
}

export const campingExperiences: CampingExperience[] = [
  {
    id: "merzouga-desert-camping",
    name: {
      en: "Camping in Merzouga Desert (Erg Chebbi Dunes)",
      es: "Acampada en el Desierto de Merzouga (Dunas de Erg Chebbi)",
    },
    description: {
      en: "Sleep under the stars in the golden sand dunes of Erg Chebbi — one of North Africa's most iconic desert locations.",
      es: "Duerme bajo las estrellas en las dunas doradas de Erg Chebbi — una de las ubicaciones desérticas más icónicas del norte de África.",
    },
    duration: "2-3 days",
    departureCities: ["Marrakech", "Fes", "Errachidia"],
    image: "/images/camping-merzouga.jpeg",
    activities: {
      en: [
        "Sunset camel ride",
        "Traditional dinner around the fire",
        "Overnight in Berber tents (standard or luxury)",
        "Live music under the stars",
        "Sunrise over the dunes",
        "Sandboarding experience",
      ],
      es: [
        "Paseo en camello al atardecer",
        "Cena tradicional alrededor del fuego",
        "Noche en tiendas bereberes (estándar o lujo)",
        "Música en vivo bajo las estrellas",
        "Amanecer sobre las dunas",
        "Experiencia de sandboarding",
      ],
    },
    whySpecial: {
      en: "A full Sahara experience, ideal for those seeking peace, adventure, and authenticity.",
      es: "Una experiencia completa del Sahara, ideal para aquellos que buscan paz, aventura y autenticidad.",
    },
    bestFor: {
      en: "Adventure seekers and those wanting the ultimate desert experience",
      es: "Buscadores de aventuras y aquellos que quieren la experiencia desértica definitiva",
    },
    difficulty: "Easy",
    season: "All Year",
    gallery: [
      "/images/gallery/geodesic-camp-night.jpeg",
      "/images/gallery/geodesic-tent-luxury.jpeg",
      "/images/gallery/desert-camp-lanterns.jpeg",
      "/images/gallery/luxury-desert-camp.jpeg",
      "/images/gallery/desert-sunset-camel.jpeg",
    ],
  },
  {
    id: "zagora-desert-camping",
    name: {
      en: "Camping in Zagora Desert",
      es: "Acampada en el Desierto de Zagora",
    },
    description: {
      en: "A shorter and more accessible desert experience — perfect for travelers with limited time.",
      es: "Una experiencia desértica más corta y accesible — perfecta para viajeros con tiempo limitado.",
    },
    duration: "2 days / 1 night",
    departureCities: ["Marrakech"],
    image: "/images/camping-zagora.jpeg",
    activities: {
      en: [
        "Camel trekking",
        "One night stay in a desert camp",
        "Dinner under the stars with Berber hospitality",
        "Traditional music performance",
        "Desert sunrise experience",
      ],
      es: [
        "Trekking en camello",
        "Una noche en un campamento del desierto",
        "Cena bajo las estrellas con hospitalidad bereber",
        "Actuación de música tradicional",
        "Experiencia del amanecer en el desierto",
      ],
    },
    whySpecial: {
      en: "Quick desert getaway close to Marrakech, perfect for short trips.",
      es: "Escapada rápida al desierto cerca de Marrakech, perfecta para viajes cortos.",
    },
    bestFor: {
      en: "Those who want a quick desert getaway close to Marrakech",
      es: "Aquellos que quieren una escapada rápida al desierto cerca de Marrakech",
    },
    difficulty: "Easy",
    season: "All Year",
    gallery: [
      "/images/gallery/geodesic-camp-sunset.jpeg",
      "/images/gallery/luxury-bed-desert.jpeg",
      "/images/gallery/luxury-bed-desert-2.jpeg",
      "/images/gallery/camel-caravan.jpeg",
    ],
  },
  {
    id: "paradise-valley-camping",
    name: {
      en: "Camping in Paradise Valley (near Agadir)",
      es: "Acampada en el Valle del Paraíso (cerca de Agadir)",
    },
    description: {
      en: "A lush, scenic valley in the Atlas foothills with natural pools and palm groves — perfect for eco-camping.",
      es: "Un valle exuberante y pintoresco en las estribaciones del Atlas con piscinas naturales y palmeras — perfecto para eco-camping.",
    },
    duration: "1-2 nights",
    departureCities: ["Agadir"],
    image: "/images/camping-paradise-valley.jpeg",
    activities: {
      en: [
        "Swimming in natural rock pools",
        "Mountain hiking",
        "Overnight in tents or simple wooden huts",
        "Nature photography",
        "Rock climbing (optional)",
        "Berber village visits",
      ],
      es: [
        "Natación en piscinas naturales de roca",
        "Senderismo de montaña",
        "Noche en tiendas o cabañas de madera simples",
        "Fotografía de naturaleza",
        "Escalada en roca (opcional)",
        "Visitas a pueblos bereberes",
      ],
    },
    whySpecial: {
      en: "A peaceful escape in nature, away from the city — with water, greenery, and stars.",
      es: "Un escape pacífico en la naturaleza, lejos de la ciudad — con agua, vegetación y estrellas.",
    },
    bestFor: {
      en: "Nature lovers and those seeking a refreshing mountain escape",
      es: "Amantes de la naturaleza y aquellos que buscan un escape refrescante en la montaña",
    },
    difficulty: "Moderate",
    season: "Spring-Fall",
    gallery: [
      "/images/gallery/geodesic-tent-day.jpeg",
      "/images/gallery/desert-resort-pool.jpeg",
      "/images/gallery/moroccan-terrace-sunset.jpeg",
      "/images/gallery/luxury-resort-night.jpeg",
    ],
  },
  {
    id: "draa-valley-camping",
    name: {
      en: "Camping in Draa Valley (near Ouarzazate)",
      es: "Acampada en el Valle del Draa (cerca de Ouarzazate)",
    },
    description: {
      en: "A beautiful palm valley that runs from the Atlas to the edge of the Sahara — rich in culture and scenery.",
      es: "Un hermoso valle de palmeras que se extiende desde el Atlas hasta el borde del Sahara — rico en cultura y paisajes.",
    },
    duration: "2-4 days",
    departureCities: ["Marrakech", "Ouarzazate"],
    image: "/images/camping-draa-valley.jpeg",
    activities: {
      en: [
        "Explore old kasbahs and villages",
        "Camp among palm groves or on desert edges",
        "Trekking or camel rides along the valley",
        "Visit traditional pottery workshops",
        "Sunset photography sessions",
        "Cultural exchanges with locals",
      ],
      es: [
        "Explorar kasbahs y pueblos antiguos",
        "Acampar entre palmeras o en los bordes del desierto",
        "Trekking o paseos en camello por el valle",
        "Visitar talleres de cerámica tradicional",
        "Sesiones de fotografía al atardecer",
        "Intercambios culturales con locales",
      ],
    },
    whySpecial: {
      en: "Perfect blend of desert and oasis landscapes with rich cultural heritage.",
      es: "Mezcla perfecta de paisajes desérticos y de oasis con rico patrimonio cultural.",
    },
    bestFor: {
      en: "Culture enthusiasts and photography lovers",
      es: "Entusiastas de la cultura y amantes de la fotografía",
    },
    difficulty: "Easy",
    season: "All Year",
    gallery: [
      "/images/gallery/group-on-dune.jpeg",
      "/images/gallery/camel-caravan-celebration.jpeg",
      "/images/gallery/orange-dunes.jpeg",
      "/images/gallery/camel-dunes.jpeg",
    ],
  },
  {
    id: "atlas-mountains-camping",
    name: {
      en: "Camping in the Atlas Mountains",
      es: "Acampada en las Montañas del Atlas",
    },
    description: {
      en: "Sleep in tents high in the Atlas Mountains — ideal for nature lovers, hikers, and those seeking serenity.",
      es: "Duerme en tiendas en lo alto de las Montañas del Atlas — ideal para amantes de la naturaleza, excursionistas y aquellos que buscan serenidad.",
    },
    duration: "2-5 days",
    departureCities: ["Marrakech", "Imlil"],
    image: "/images/camping-atlas-mountains.jpeg",
    activities: {
      en: [
        "Hiking through Berber villages",
        "Overnight in traditional campsites",
        "Enjoying homemade mountain meals",
        "Summit attempts (optional)",
        "Stargazing at high altitude",
        "Traditional Berber cultural experiences",
      ],
      es: [
        "Senderismo por pueblos bereberes",
        "Noche en campamentos tradicionales",
        "Disfrutar de comidas caseras de montaña",
        "Intentos de cumbre (opcional)",
        "Observación de estrellas en alta altitud",
        "Experiencias culturales bereberes tradicionales",
      ],
    },
    whySpecial: {
      en: "A cultural and spiritual escape in the wild Moroccan mountains.",
      es: "Un escape cultural y espiritual en las montañas salvajes marroquíes.",
    },
    bestFor: {
      en: "Hikers, spiritual seekers, and mountain enthusiasts",
      es: "Excursionistas, buscadores espirituales y entusiastas de la montaña",
    },
    difficulty: "Challenging",
    season: "Spring-Fall",
    gallery: [
      "/images/gallery/camel-rest-caravan.jpeg",
      "/images/gallery/geodesic-tent-stars.jpeg",
      "/images/gallery/desert-tents-sunset.jpeg",
    ],
  },
]
