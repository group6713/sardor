import { ClipboardList, Search, MapPinned } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const STEPS = [
  {
    icon: ClipboardList,
    titleKey: "how_step1_title",
    textKey: "how_step1_text",
  },
  {
    icon: Search,
    titleKey: "how_step2_title",
    textKey: "how_step2_text",
  },
  {
    icon: MapPinned,
    titleKey: "how_step3_title",
    textKey: "how_step3_text",
  },
];

const FALLBACK = {
  uz: [
    ["Sayohatingizni ayting", "Shahar, kunlar soni, byudjet va ta'm afzalliklaringizni tanlang."],
    ["Biz solishtiramiz", "Yandex va Instagram obro'siga ega joylar orasidan byudjetingizga mos eng yaxshilarini tanlaymiz."],
    ["Tayyor reja oling", "Mehmonxona, ovqatxonalar va diqqatga sazovor joylar bilan to'liq kunma-kun reja."],
  ],
  ru: [
    ["Расскажите о поездке", "Выберите город, число дней, бюджет и предпочтения в еде."],
    ["Мы сравниваем варианты", "Отбираем лучшие места по бюджету среди заведений с хорошей репутацией на Яндексе и в Instagram."],
    ["Получите готовый план", "Полный план по дням с отелем, ресторанами и достопримечательностями."],
  ],
  en: [
    ["Tell us your trip", "Pick a city, number of days, budget and food preference."],
    ["We compare options", "We match the best-reputed places on Yandex and Instagram to your budget."],
    ["Get your full plan", "A complete day-by-day plan with hotel, restaurants and sights."],
  ],
};

export default function HowItWorks() {
  const { lang, t } = useLanguage();

  return (
    <section id="how" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h2 className="text-center text-2xl font-extrabold text-zinc-900 dark:text-white sm:text-3xl">
        {t("nav_about")}
      </h2>
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {STEPS.map((step, i) => {
          const [title, text] = FALLBACK[lang][i];
          const Icon = step.icon;
          return (
            <div
              key={step.titleKey}
              className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm shadow-black/5 dark:border-white/10 dark:bg-zinc-900"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-rose-500 text-white">
                <Icon size={20} />
              </div>
              <h3 className="mt-4 font-bold text-zinc-900 dark:text-white">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                {text}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
