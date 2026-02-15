export interface Tour {
  id: string;
  name: {
    en: string;
    es: string;
  };
  duration: string;
  image: string;
  gallery: string[];
  overview: {
    en: string;
    es: string;
  };
  included: {
    en: string[];
    es: string[];
  };
  notIncluded: {
    en: string[];
    es: string[];
  };
  itinerary: {
    day: number;
    title: {
      en: string;
      es: string;
    };
    description: {
      en: string;
      es: string;
    };
  }[];
  highlights: {
    en: string[];
    es: string[];
  };
}

export const tours: Tour[] = [
  {
    id: "marrakech-fes-3days",
    name: {
      en: "Shared Marrakech to Fes Desert Tour",
      es: "Tour Compartido del Desierto de Marrakech a Fez",
    },
    duration: "3 days / 2 nights",
    image: "/images/camel-sunset.webp",
    gallery: [
      "/images/gallery/koutoubia-mosque.jpeg",
      "/images/gallery/luxury-hotel-room.jpeg",
      "/images/gallery/desert-sunset-camel.jpeg",
      "/images/gallery/desert-camp-lanterns.jpeg",
      "/images/gallery/desert-night.jpeg",
      "/images/gallery/desert-night-1.jpeg",
      "/images/gallery/desert-night-2.jpeg",
    ],
    overview: {
      en: "Join a small group tour from Marrakech to Fes and experience the authentic Moroccan desert on a 3-day adventure filled with breathtaking landscapes and cultural highlights.",
      es: "Únete a un tour en grupo pequeño de Marrakech a Fez y experimenta el auténtico desierto marroquí en una aventura de 3 días llena de paisajes impresionantes y aspectos culturales destacados.",
    },
    included: {
      en: [
        "Transport in air-conditioned vehicle with English-speaking driver/guide",
        "2 breakfasts and 2 dinners",
        "Camel ride at sunset and sunrise",
        "Traditional Berber music night around campfire",
        "Sandboarding experience",
        "Luxury tent in Merzouga Desert with private bathroom",
      ],
      es: [
        "Transporte en vehículo con aire acondicionado con conductor/guía de habla inglesa",
        "2 desayunos y 2 cenas",
        "Paseo en camello al atardecer y amanecer",
        "Noche de música bereber tradicional alrededor de la fogata",
        "Experiencia de sandboarding",
        "Tienda de lujo en el Desierto de Merzouga con baño privado",
      ],
    },
    notIncluded: {
      en: [
        "Drinks and lunches",
        "Entrance fees to historical sites",
        "Tips and personal expenses",
      ],
      es: [
        "Bebidas y almuerzos",
        "Tarifas de entrada a sitios históricos",
        "Propinas y gastos personales",
      ],
    },
    itinerary: [
      {
        day: 1,
        title: {
          en: "Marrakech → Atlas Mountains → Ait Ben Haddou → Dades Valley",
          es: "Marrakech → Montañas del Atlas → Ait Ben Haddou → Valle del Dades",
        },
        description: {
          en: "Depart from Marrakech via the scenic Tizi n'Tichka pass through the High Atlas Mountains, visit the famous Ait Ben Haddou Kasbah (UNESCO site), and continue to Dades Valley.",
          es: "Salida de Marrakech por el pintoresco paso de Tizi n'Tichka a través de las Montañas del Alto Atlas, visita a la famosa Kasbah de Ait Ben Haddou (sitio UNESCO), y continuar al Valle del Dades.",
        },
      },
      {
        day: 2,
        title: {
          en: "Dades → Todra Gorges → Merzouga (Sahara)",
          es: "Dades → Gargantas del Todra → Merzouga (Sahara)",
        },
        description: {
          en: "Drive through Dades Valley, stop at Todra Gorges, arrive in Merzouga Desert for camel trek through golden dunes of Erg Chebbi, watch sunset and enjoy traditional dinner under the stars.",
          es: "Conducir por el Valle del Dades, parada en las Gargantas del Todra, llegar al Desierto de Merzouga para un trek en camello por las dunas doradas de Erg Chebbi, ver el atardecer y disfrutar de una cena tradicional bajo las estrellas.",
        },
      },
      {
        day: 3,
        title: {
          en: "Merzouga → Ziz Valley → Azrou/Ifrane → Fes",
          es: "Merzouga → Valle del Ziz → Azrou/Ifrane → Fez",
        },
        description: {
          en: "Early morning sunrise in the desert, scenic drive through Ziz Valley, stop in Cedar Forest near Azrou to see wild Barbary monkeys, arrival in Fes in the evening.",
          es: "Amanecer temprano en el desierto, conducción escénica por el Valle del Ziz, parada en el Bosque de Cedros cerca de Azrou para ver monos berberiscos salvajes, llegada a Fez por la noche.",
        },
      },
    ],
    highlights: {
      en: [
        "Small groups for intimate experience",
        "English-speaking driver/guide",
        "Comfortable luxury accommodation",
        "Fully organized tour with all logistics handled",
      ],
      es: [
        "Grupos pequeños para experiencia íntima",
        "Conductor/guía de habla inglesa",
        "Alojamiento de lujo cómodo",
        "Tour completamente organizado con toda la logística manejada",
      ],
    },
  },
  {
    id: "fes-marrakech-3days",
    name: {
      en: "Fes to Marrakech Shared Desert Tour",
      es: "Tour Compartido del Desierto de Fez a Marrakech",
    },
    duration: "3 days / 2 nights",
    image: "/images/camel-group.webp",
    gallery: [
      "/images/gallery/luxury-resort-night.jpeg",
      "/images/gallery/moroccan-terrace-sunset.jpeg",
      "/images/gallery/desert-tents-sunset.jpeg",
      "/images/gallery/luxury-desert-camp.jpeg",
      "/images/gallery/desert-camp-lanterns.jpeg",
      "/images/gallery/desert-camp-night.jpeg",
      "/images/gallery/camel-ride-4.jpeg",
      "/images/gallery/camel-ride-2.jpeg",
      "/images/gallery/camel-ride-3.jpeg",
    ],
    overview: {
      en: "Join a small-group, 3‑day adventure from Fes to Marrakech, traversing the majestic Erg Chebbi desert. Enjoy comfort, culture, and adventure on this unforgettable journey.",
      es: "Únete a una aventura de 3 días en grupo pequeño de Fez a Marrakech, atravesando el majestuoso desierto de Erg Chebbi. Disfruta de comodidad, cultura y aventura en este viaje inolvidable.",
    },
    included: {
      en: [
        "Transportation by deluxe van with English-speaking driver/guide",
        "2 nights accommodation with private bathrooms",
        "2 dinners and 2 breakfasts",
        "Camel trekking across the dunes",
        "Sandboarding experience",
      ],
      es: [
        "Transporte en van de lujo con conductor/guía de habla inglesa",
        "2 noches de alojamiento con baños privados",
        "2 cenas y 2 desayunos",
        "Trekking en camello por las dunas",
        "Experiencia de sandboarding",
      ],
    },
    notIncluded: {
      en: [
        "Lunches and beverages",
        "Entrance fees to attractions",
        "Tips and personal expenses",
      ],
      es: [
        "Almuerzos y bebidas",
        "Tarifas de entrada a atracciones",
        "Propinas y gastos personales",
      ],
    },
    itinerary: [
      {
        day: 1,
        title: {
          en: "Fes → Merzouga Desert",
          es: "Fez → Desierto de Merzouga",
        },
        description: {
          en: "Early departure from Fes through scenic Middle and High Atlas Mountains, passing Berber villages and cedar forests. Arrive at Erg Chebbi dunes and enjoy sunset camel ride.",
          es: "Salida temprana de Fez a través de las pintorescas Montañas del Atlas Medio y Alto, pasando por pueblos bereberes y bosques de cedros. Llegar a las dunas de Erg Chebbi y disfrutar del paseo en camello al atardecer.",
        },
      },
      {
        day: 2,
        title: {
          en: "Merzouga → Dades Valley",
          es: "Merzouga → Valle del Dades",
        },
        description: {
          en: "Wake up for sunrise in the dunes, return by camel or 4×4, journey westward with stops at panoramic viewpoints and Todgha Gorges before reaching Dades Valley.",
          es: "Despertar para el amanecer en las dunas, regresar en camello o 4×4, viaje hacia el oeste con paradas en miradores panorámicos y las Gargantas del Todgha antes de llegar al Valle del Dades.",
        },
      },
      {
        day: 3,
        title: {
          en: "Dades Valley → Marrakech",
          es: "Valle del Dades → Marrakech",
        },
        description: {
          en: "Continue through beautiful valleys and kasbahs, visit Aït Benhaddou (UNESCO site), cross the High Atlas Mountains, and arrive in Marrakech in the evening.",
          es: "Continuar por hermosos valles y kasbahs, visitar Aït Benhaddou (sitio UNESCO), cruzar las Montañas del Alto Atlas, y llegar a Marrakech por la noche.",
        },
      },
    ],
    highlights: {
      en: [
        "Small groups for personalized experience",
        "Authentic premium accommodation",
        "English-speaking guide offering local insight",
        "Worry-free travel with everything organized",
      ],
      es: [
        "Grupos pequeños para experiencia personalizada",
        "Alojamiento premium auténtico",
        "Guía de habla inglesa ofreciendo perspectiva local",
        "Viaje sin preocupaciones con todo organizado",
      ],
    },
  },
  {
    id: "marrakech-desert-3days",
    name: {
      en: "Shared 3 Days Desert Tour from Marrakech",
      es: "Tour Compartido de 3 Días al Desierto desde Marrakech",
    },
    duration: "3 days / 2 nights",
    image: "/images/luxury-desert-camp.webp",
    gallery: [
      "/images/gallery/luxury-bed-desert.jpeg",
      "/images/gallery/luxury-bed-desert-2.jpeg",
      "/images/gallery/desert-camp-night.jpeg",
      "/images/gallery/geodesic-tent-night.jpeg",
      "/images/gallery/geodesic-tent-luxury.jpeg",
      "/images/gallery/geodesic-tent-stars.jpeg",
      "/images/gallery/luxury-tent.jpeg",
      "/images/gallery/tent-inside.jpeg",
      "/images/gallery/tent-inside-2.jpeg",
      "/images/gallery/traditional-vibes.jpeg",
    ],
    overview: {
      en: "Experience the magic of the Moroccan desert on a small-group, 3‑day adventure from Marrakech to Merzouga (Erg Chebbi), including nights under the stars and unforgettable cultural immersion.",
      es: "Experimenta la magia del desierto marroquí en una aventura de 3 días en grupo pequeño de Marrakech a Merzouga (Erg Chebbi), incluyendo noches bajo las estrellas e inmersión cultural inolvidable.",
    },
    included: {
      en: [
        "Transportation in comfortable air-conditioned van with English-speaking driver/guide",
        "2 nights accommodation (hotel + luxury desert camp)",
        "2 breakfasts and 2 dinners",
        "Camel trek into the dunes at sunset",
        "Sandboarding experience",
        "Optional 4×4 transfer instead of camel ride",
      ],
      es: [
        "Transporte en van cómoda con aire acondicionado con conductor/guía de habla inglesa",
        "2 noches de alojamiento (hotel + campamento de lujo en el desierto)",
        "2 desayunos y 2 cenas",
        "Trek en camello a las dunas al atardecer",
        "Experiencia de sandboarding",
        "Transferencia opcional en 4×4 en lugar de paseo en camello",
      ],
    },
    notIncluded: {
      en: [
        "Lunches and drinks",
        "Entrance fees to attractions",
        "Tips and personal expenses",
      ],
      es: [
        "Almuerzos y bebidas",
        "Tarifas de entrada a atracciones",
        "Propinas y gastos personales",
      ],
    },
    itinerary: [
      {
        day: 1,
        title: {
          en: "Marrakech → Dades/Todra Valley",
          es: "Marrakech → Valle del Dades/Todra",
        },
        description: {
          en: "Early departure via Tizi n'Tichka pass through High Atlas Mountains, visit UNESCO-listed Aït Benhaddou Kasbah, continue through Ouarzazate and Valley of Roses to Dades Valley.",
          es: "Salida temprana por el paso de Tizi n'Tichka a través de las Montañas del Alto Atlas, visitar la Kasbah de Aït Benhaddou (UNESCO), continuar por Ouarzazate y el Valle de las Rosas hasta el Valle del Dades.",
        },
      },
      {
        day: 2,
        title: {
          en: "Dades Valley → Merzouga Desert",
          es: "Valle del Dades → Desierto de Merzouga",
        },
        description: {
          en: "Morning visit to Todra Gorge, continue to Merzouga through desert towns and palm groves, camel ride into Erg Chebbi dunes to reach desert camp for dinner and traditional music under stars.",
          es: "Visita matutina a la Garganta del Todra, continuar a Merzouga por pueblos del desierto y palmeras, paseo en camello a las dunas de Erg Chebbi para llegar al campamento del desierto para cenar y música tradicional bajo las estrellas.",
        },
      },
      {
        day: 3,
        title: {
          en: "Merzouga → Marrakech",
          es: "Merzouga → Marrakech",
        },
        description: {
          en: "Sunrise over the dunes followed by breakfast, return journey via Draa Valley and Ouarzazate, cross High Atlas Mountains back to Marrakech with evening arrival.",
          es: "Amanecer sobre las dunas seguido de desayuno, viaje de regreso por el Valle del Draa y Ouarzazate, cruzar las Montañas del Alto Atlas de vuelta a Marrakech con llegada por la noche.",
        },
      },
    ],
    highlights: {
      en: [
        "Small groups for personal experience",
        "Scenic and cultural highlights: Atlas Mountains, valleys, kasbahs, desert",
        "Memorable desert experience with camel rides, music, and stargazing",
        "Fully organized so you can enjoy the journey stress-free",
      ],
      es: [
        "Grupos pequeños para experiencia personal",
        "Aspectos escénicos y culturales destacados: Montañas del Atlas, valles, kasbahs, desierto",
        "Experiencia memorable del desierto con paseos en camello, música y observación de estrellas",
        "Completamente organizado para que puedas disfrutar del viaje sin estrés",
      ],
    },
  },
  {
    id: "fes-marrakech-4days",
    name: {
      en: "Shared Fes to Marrakech Desert Tour 4 Days",
      es: "Tour Compartido del Desierto de Fez a Marrakech 4 Días",
    },
    duration: "4 days / 3 nights",
    image: "/images/desert-walker.jpeg",
    gallery: [
      "/images/gallery/desert-resort-pool.jpeg",
      "/images/gallery/group-on-dune.jpeg",
      "/images/gallery/camel-caravan-celebration.jpeg",
      "/images/gallery/orange-dunes.jpeg",
      "/images/gallery/camel-rest-caravan.jpeg",
      "/images/gallery/geodesic-tent-stars.jpeg",
      "/images/gallery/camel-caravan.jpeg",
      "/images/gallery/camel-dunes.jpeg",
      "/images/gallery/geodesic-camp-night.jpeg",
    ],
    overview: {
      en: "Embark on a 4-day shared-group adventure from Fes to Marrakech, journeying through dramatic landscapes—from the cedar forests of the Middle Atlas to the golden dunes of Erg Chebbi.",
      es: "Embárcate en una aventura de 4 días en grupo compartido de Fez a Marrakech, viajando por paisajes dramáticos—desde los bosques de cedros del Atlas Medio hasta las dunas doradas de Erg Chebbi.",
    },
    included: {
      en: [
        "Air-conditioned transport by comfortable 4×4 or minibus",
        "English-speaking driver/guide",
        "3 nights accommodation (2 hotels + 1 luxury desert tent)",
        "3 breakfasts and 3 dinners",
        "Camel trek into Erg Chebbi and back",
        "Sandboarding in the dunes",
        "Off-road exploration of the Sahara",
      ],
      es: [
        "Transporte con aire acondicionado en 4×4 cómodo o minibús",
        "Conductor/guía de habla inglesa",
        "3 noches de alojamiento (2 hoteles + 1 tienda de lujo en el desierto)",
        "3 desayunos y 3 cenas",
        "Trek en camello a Erg Chebbi y regreso",
        "Sandboarding en las dunas",
        "Exploración todoterreno del Sahara",
      ],
    },
    notIncluded: {
      en: [
        "Lunches and beverages",
        "Entrance fees to monuments or sites",
        "Tips and personal expenses",
      ],
      es: [
        "Almuerzos y bebidas",
        "Tarifas de entrada a monumentos o sitios",
        "Propinas y gastos personales",
      ],
    },
    itinerary: [
      {
        day: 1,
        title: {
          en: "Fes → Midelt → Merzouga (Erg Chebbi)",
          es: "Fez → Midelt → Merzouga (Erg Chebbi)",
        },
        description: {
          en: "Depart around 08:00, travel through Ifrane ('Moroccan Switzerland'), Azrou cedar forest (watch wild Barbary macaques), and Midelt. Proceed along Ziz Valley's palm groves to reach Merzouga.",
          es: "Salida alrededor de las 08:00, viajar por Ifrane ('Suiza marroquí'), bosque de cedros de Azrou (observar macacos berberiscos salvajes), y Midelt. Continuar por las palmeras del Valle del Ziz para llegar a Merzouga.",
        },
      },
      {
        day: 2,
        title: {
          en: "Merzouga Desert Experience",
          es: "Experiencia del Desierto de Merzouga",
        },
        description: {
          en: "Morning fossil-hunting tour and visit to Khamlia for traditional Gnawa music. Afternoon camel ride into Erg Chebbi dunes, sunset over golden sands, dinner and desert music at camp.",
          es: "Tour matutino de búsqueda de fósiles y visita a Khamlia para música tradicional Gnawa. Paseo en camello por la tarde a las dunas de Erg Chebbi, atardecer sobre arenas doradas, cena y música del desierto en el campamento.",
        },
      },
      {
        day: 3,
        title: {
          en: "Merzouga → Todra Gorge → Dades Valley",
          es: "Merzouga → Garganta del Todra → Valle del Dades",
        },
        description: {
          en: "Optional sunrise camel trek, travel through Rissani (date market), Erfoud, and Todra Gorge for scenic canyon walks. Continue to Dades Valley for the night.",
          es: "Trek opcional en camello al amanecer, viajar por Rissani (mercado de dátiles), Erfoud, y la Garganta del Todra para caminatas escénicas por el cañón. Continuar al Valle del Dades para pasar la noche.",
        },
      },
      {
        day: 4,
        title: {
          en: "Dades Valley → Skoura Oasis → Aït Benhaddou → Marrakech",
          es: "Valle del Dades → Oasis de Skoura → Aït Benhaddou → Marrakech",
        },
        description: {
          en: "Morning drive along 'Valley of Roses' and Skoura Oasis, visit Ouarzazate film studios and UNESCO site of Aït Benhaddou. Cross High Atlas via Tizi‑n‑Tichka pass to end in Marrakech.",
          es: "Conducción matutina por el 'Valle de las Rosas' y el Oasis de Skoura, visitar los estudios de cine de Ouarzazate y el sitio UNESCO de Aït Benhaddou. Cruzar el Alto Atlas por el paso de Tizi‑n‑Tichka para terminar en Marrakech.",
        },
      },
    ],
    highlights: {
      en: [
        "Small, intimate groups for personalized journey",
        "Diverse landscapes: cedar forests, mountain passes, desert dunes",
        "Authentic desert immersion with camel rides, music, and stargazing",
        "All logistics handled for relaxed and seamless adventure",
      ],
      es: [
        "Grupos pequeños e íntimos para viaje personalizado",
        "Paisajes diversos: bosques de cedros, pasos de montaña, dunas del desierto",
        "Inmersión auténtica en el desierto con paseos en camello, música y observación de estrellas",
        "Toda la logística manejada para una aventura relajada y sin problemas",
      ],
    },
  },
  {
    id: "romantic-desert-dinner",
    name: {
      en: "Romantic Desert Dinner Under the Stars",
      es: "Cena Romántica en el Desierto Bajo las Estrellas",
    },
    duration: "4-5 hours",
    image: "/images/romantic-desert-dinner.jpeg",
    gallery: [
      "/images/romantic-desert-dinner.jpeg",
      "/images/gallery/desert-camp-lanterns.jpeg",
      "/images/gallery/luxury-desert-camp.jpeg",
      "/images/gallery/desert-tents-sunset.jpeg",
      "/images/gallery/luxury-camp.jpeg",
      "/images/gallery/luxury-camp-2.jpeg",
      "/images/gallery/luxury-tent.jpeg",
    ],
    overview: {
      en: "Experience the ultimate romantic evening in the Sahara Desert with a private candlelit dinner surrounded by hundreds of flickering candles and twinkling lights under a blanket of stars.",
      es: "Experimenta la velada romántica definitiva en el Desierto del Sahara con una cena privada a la luz de las velas rodeada de cientos de velas parpadeantes y luces centelleantes bajo un manto de estrellas.",
    },
    included: {
      en: [
        "Private transportation to desert location",
        "Professional setup with hundreds of candles and fairy lights",
        "3-course gourmet Moroccan dinner for two",
        "Traditional Berber carpets and luxury seating",
        "Complimentary mint tea and Moroccan pastries",
        "Professional photographer for memorable photos",
        "Stargazing session with telescope",
        "Traditional music performance (optional)",
      ],
      es: [
        "Transporte privado al lugar del desierto",
        "Montaje profesional con cientos de velas y luces de hadas",
        "Cena gourmet marroquí de 3 platos para dos",
        "Alfombras bereberes tradicionales y asientos de lujo",
        "Té de menta y pasteles marroquíes de cortesía",
        "Fotógrafo profesional para fotos memorables",
        "Sesión de observación de estrellas con telescopio",
        "Actuación de música tradicional (opcional)",
      ],
    },
    notIncluded: {
      en: [
        "Alcoholic beverages",
        "Personal expenses and tips",
        "Additional photography services",
        "Transportation from other cities",
      ],
      es: [
        "Bebidas alcohólicas",
        "Gastos personales y propinas",
        "Servicios de fotografía adicionales",
        "Transporte desde otras ciudades",
      ],
    },
    itinerary: [
      {
        day: 1,
        title: {
          en: "Sunset Arrival & Romantic Setup",
          es: "Llegada al Atardecer y Montaje Romántico",
        },
        description: {
          en: "Arrive at the desert location 1 hour before sunset. Watch the magical transformation as our team sets up hundreds of candles and fairy lights while you enjoy welcome drinks and witness the breathtaking desert sunset.",
          es: "Llegar al lugar del desierto 1 hora antes del atardecer. Observa la transformación mágica mientras nuestro equipo coloca cientos de velas y luces de hadas mientras disfrutas de bebidas de bienvenida y presencias el impresionante atardecer del desierto.",
        },
      },
      {
        day: 1,
        title: {
          en: "Gourmet Dinner & Stargazing",
          es: "Cena Gourmet y Observación de Estrellas",
        },
        description: {
          en: "Enjoy a private 3-course Moroccan dinner featuring traditional tagines, couscous, and local delicacies. After dinner, experience stargazing with a professional telescope while sipping mint tea and enjoying Moroccan sweets.",
          es: "Disfruta de una cena marroquí privada de 3 platos con tagines tradicionales, cuscús y delicias locales. Después de la cena, experimenta la observación de estrellas con un telescopio profesional mientras bebes té de menta y disfrutas de dulces marroquíes.",
        },
      },
    ],
    highlights: {
      en: [
        "Most romantic desert experience in Morocco",
        "Professional candlelit setup with hundreds of candles",
        "Private gourmet dinner under the stars",
        "Perfect for proposals, anniversaries, and special occasions",
        "Professional photography included",
        "Stargazing with telescope",
      ],
      es: [
        "La experiencia más romántica del desierto en Marruecos",
        "Montaje profesional a la luz de las velas con cientos de velas",
        "Cena gourmet privada bajo las estrellas",
        "Perfecto para propuestas, aniversarios y ocasiones especiales",
        "Fotografía profesional incluida",
        "Observación de estrellas con telescopio",
      ],
    },
  },
  {
    id: "desert-picnic-lunch",
    name: {
      en: "Desert Picnic Lunch Experience",
      es: "Experiencia de Almuerzo Picnic en el Desierto",
    },
    duration: "Half day (4-5 hours)",
    image: "/images/desert-picnic-lunch.jpeg",
    gallery: [
      "/images/desert-picnic-lunch.jpeg",
      "/images/gallery/orange-dunes.jpeg",
      "/images/gallery/group-on-dune.jpeg",
      "/images/gallery/camel-caravan-celebration.jpeg",
      "/images/gallery/desert-picnic-2.jpeg",
      "/images/gallery/camel-ride-2.jpeg",
      "/images/gallery/camel-ride-3.jpeg",
      "/images/gallery/camel-ride-4.jpeg",
      "/images/gallery/camel-ride-desert.jpeg",
    ],
    overview: {
      en: "Enjoy a delightful picnic lunch in the heart of the Sahara Desert, surrounded by golden dunes and endless horizons. Perfect for families, friends, and small groups seeking an authentic desert dining experience.",
      es: "Disfruta de un delicioso almuerzo picnic en el corazón del Desierto del Sahara, rodeado de dunas doradas y horizontes infinitos. Perfecto para familias, amigos y grupos pequeños que buscan una experiencia auténtica de comida en el desierto.",
    },
    included: {
      en: [
        "Round-trip transportation from Marrakech or nearby cities",
        "Traditional Berber carpets and cushions setup",
        "Authentic Moroccan picnic lunch with multiple dishes",
        "Fresh seasonal fruits and Moroccan pastries",
        "Unlimited mint tea, coffee, and soft drinks",
        "Professional guide and setup team",
        "Sandboarding equipment and instruction",
        "Photo opportunities and guidance",
        "Traditional music and storytelling (optional)",
      ],
      es: [
        "Transporte de ida y vuelta desde Marrakech o ciudades cercanas",
        "Montaje de alfombras y cojines bereberes tradicionales",
        "Almuerzo picnic marroquí auténtico con múltiples platos",
        "Frutas frescas de temporada y pasteles marroquíes",
        "Té de menta, café y refrescos ilimitados",
        "Guía profesional y equipo de montaje",
        "Equipo e instrucción de sandboarding",
        "Oportunidades fotográficas y orientación",
        "Música tradicional y narración de cuentos (opcional)",
      ],
    },
    notIncluded: {
      en: [
        "Personal expenses and souvenirs",
        "Tips for guides and staff",
        "Additional activities not mentioned",
        "Alcoholic beverages",
      ],
      es: [
        "Gastos personales y recuerdos",
        "Propinas para guías y personal",
        "Actividades adicionales no mencionadas",
        "Bebidas alcohólicas",
      ],
    },
    itinerary: [
      {
        day: 1,
        title: {
          en: "Desert Journey & Setup",
          es: "Viaje al Desierto y Montaje",
        },
        description: {
          en: "Depart from your accommodation and journey into the desert. Upon arrival at the perfect dune location, watch as our team sets up traditional Berber carpets and prepares the picnic area while you explore and take photos.",
          es: "Salir de tu alojamiento y viajar al desierto. Al llegar a la ubicación perfecta de las dunas, observa cómo nuestro equipo coloca alfombras bereberes tradicionales y prepara el área de picnic mientras exploras y tomas fotos.",
        },
      },
      {
        day: 1,
        title: {
          en: "Picnic Lunch & Desert Activities",
          es: "Almuerzo Picnic y Actividades del Desierto",
        },
        description: {
          en: "Enjoy a feast of traditional Moroccan dishes including tagines, salads, bread, and local specialties. After lunch, try sandboarding on the dunes, listen to Berber stories, and capture memorable photos before returning.",
          es: "Disfruta de un festín de platos tradicionales marroquíes incluyendo tagines, ensaladas, pan y especialidades locales. Después del almuerzo, prueba el sandboarding en las dunas, escucha historias bereberes y captura fotos memorables antes de regresar.",
        },
      },
    ],
    highlights: {
      en: [
        "Perfect for families and groups of friends",
        "Authentic Moroccan cuisine in stunning desert setting",
        "Traditional Berber hospitality and setup",
        "Sandboarding and desert exploration included",
        "Great photo opportunities with professional guidance",
        "Cultural storytelling and music experience",
      ],
      es: [
        "Perfecto para familias y grupos de amigos",
        "Cocina marroquí auténtica en un entorno desértico impresionante",
        "Hospitalidad y montaje bereber tradicional",
        "Sandboarding y exploración del desierto incluidos",
        "Grandes oportunidades fotográficas con orientación profesional",
        "Experiencia de narración cultural y música",
      ],
    },
  },
];
