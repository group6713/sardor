import { Sparkles, ArrowDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cities } from "@/data/cities";
import { foodPlaces } from "@/data/food";
import { hotels } from "@/data/hotels";

const allRatings = [...foodPlaces, ...hotels].map((p) => p.rating);
const avgRating = (
  allRatings.reduce((sum, r) => sum + r, 0) / allRatings.length
).toFixed(1);
const totalPlaces = foodPlaces.length + hotels.length;

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-teal-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950"
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-gradient-to-br from-orange-300/40 to-rose-300/40 blur-3xl dark:from-orange-500/10 dark:to-rose-500/10"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-gradient-to-br from-teal-300/40 to-sky-300/40 blur-3xl dark:from-teal-500/10 dark:to-sky-500/10"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/70 px-4 py-1.5 text-xs font-semibold text-orange-700 shadow-sm dark:border-orange-500/30 dark:bg-white/5 dark:text-orange-300">
            <Sparkles size={14} />
            {t("hero_badge")}
          </span>

          <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
            {t("hero_title")}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-lg">
            {t("hero_subtitle")}
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <a
              href="#planner"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              {t("hero_cta")}
              <ArrowDown size={16} />
            </a>
          </div>

          <div className="mx-auto mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-black/5 pt-8 dark:border-white/10">
            <Stat value={cities.length} label={t("hero_stat_cities")} />
            <Stat value={`${totalPlaces}+`} label={t("hero_stat_places")} />
            <Stat value={avgRating} label={t("hero_stat_rating")} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div className="text-center">
      <div className="text-2xl font-extrabold text-zinc-900 dark:text-white sm:text-3xl">
        {value}
      </div>
      <div className="mt-1 text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        {label}
      </div>
    </div>
  );
}
