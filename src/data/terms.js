export const dishes = {
  osh: { uz: "Osh (Palov)", ru: "Плов", en: "Plov (Pilaf)" },
  shashlik: { uz: "Shashlik", ru: "Шашлык", en: "Shashlik (grill)" },
  manti: { uz: "Manti", ru: "Манты", en: "Manti (dumplings)" },
  lagmon: { uz: "Lag'mon", ru: "Лагман", en: "Lagman noodles" },
  somsa: { uz: "Somsa", ru: "Самса", en: "Somsa (pastry)" },
  norin: { uz: "Norin", ru: "Нарын", en: "Norin" },
  dimlama: { uz: "Dimlama", ru: "Домляма", en: "Dimlama stew" },
  chuchvara: { uz: "Chuchvara", ru: "Чучвара", en: "Chuchvara dumplings" },
  tandirGosht: { uz: "Tandir go'sht", ru: "Тандыр гушт", en: "Tandoor-roasted meat" },
  nonTandir: { uz: "Tandir non", ru: "Тандырная лепёшка", en: "Tandoor bread" },
  salad: { uz: "Milliy salatlar", ru: "Национальные салаты", en: "National salads" },
  soup: { uz: "Sho'rvalar", ru: "Супы", en: "Soups" },
};

export const tags = {
  authentic: { uz: "Original ta'm", ru: "Аутентичный вкус", en: "Authentic taste" },
  family: { uz: "Oilaviy muhit", ru: "Семейная атмосфера", en: "Family-friendly" },
  central: { uz: "Markazda joylashgan", ru: "В центре города", en: "Central location" },
  view: { uz: "Chiroyli manzara", ru: "Красивый вид", en: "Great view" },
  fastService: { uz: "Tez xizmat", ru: "Быстрое обслуживание", en: "Fast service" },
  liveMusic: { uz: "Jonli musiqa", ru: "Живая музыка", en: "Live music" },
  courtyard: { uz: "Hovlili milliy interyer", ru: "Национальный дворик", en: "Traditional courtyard" },
  breakfast: { uz: "Nonushta mavjud", ru: "Завтрак включён", en: "Breakfast included" },
  wifi: { uz: "Bepul Wi-Fi", ru: "Бесплатный Wi-Fi", en: "Free Wi-Fi" },
  pool: { uz: "Basseyn", ru: "Бассейн", en: "Pool" },
  spa: { uz: "Spa xizmati", ru: "Спа-услуги", en: "Spa services" },
  parking: { uz: "Avtoturargoh", ru: "Парковка", en: "Parking" },
  oldCity: { uz: "Eski shahar yaqinida", ru: "Рядом со старым городом", en: "Near the old city" },
  budgetFriendly: { uz: "Narxi mos", ru: "Доступная цена", en: "Great value" },
};

export const amenities = {
  breakfast: tags.breakfast,
  wifi: tags.wifi,
  pool: tags.pool,
  spa: tags.spa,
  parking: tags.parking,
  aircon: { uz: "Konditsioner", ru: "Кондиционер", en: "Air conditioning" },
  concierge: { uz: "Gid xizmati", ru: "Услуги гида", en: "Concierge / guide desk" },
  restaurant: { uz: "O'z restorani", ru: "Собственный ресторан", en: "On-site restaurant" },
};

export function tr(term) {
  return function (lang) {
    return term?.[lang] ?? term?.uz ?? "";
  };
}
