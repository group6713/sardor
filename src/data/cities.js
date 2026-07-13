export const cities = [
  {
    id: "tashkent",
    name: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" },
    description: {
      uz: "Zamonaviy poytaxt — mehmondo'stlik, katta osh markazlari va milliy bozorlar shahri.",
      ru: "Современная столица — гостеприимство, огромные плов-центры и национальные базары.",
      en: "The modern capital — hospitality, giant plov halls and vibrant national bazaars.",
    },
    gradient: "from-orange-500 via-amber-500 to-rose-500",
    emoji: "🏙️",
  },
  {
    id: "samarkand",
    name: { uz: "Samarqand", ru: "Самарканд", en: "Samarkand" },
    description: {
      uz: "Ipak yo'lining marvaridi — ko'k gumbazlar, Registon va afsonaviy mehmondo'stlik.",
      ru: "Жемчужина Шёлкового пути — голубые купола, Регистан и легендарное гостеприимство.",
      en: "Pearl of the Silk Road — turquoise domes, the Registan and legendary hospitality.",
    },
    gradient: "from-sky-500 via-cyan-500 to-teal-500",
    emoji: "🕌",
  },
  {
    id: "bukhara",
    name: { uz: "Buxoro", ru: "Бухара", en: "Bukhara" },
    description: {
      uz: "Muzey-shahar — tor ko'chalar, qadimiy hovlilar va sokin sharq ta'mi.",
      ru: "Город-музей — узкие улочки, старинные дворики и спокойный восточный колорит.",
      en: "An open-air museum city — narrow lanes, ancient courtyards and quiet eastern charm.",
    },
    gradient: "from-amber-600 via-yellow-600 to-orange-600",
    emoji: "🏛️",
  },
];

export function getCity(id) {
  return cities.find((c) => c.id === id);
}
