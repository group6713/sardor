import { RefreshCw, Info } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getCity } from "@/data/cities";
import BudgetBreakdown from "./BudgetBreakdown";
import HotelCard from "./HotelCard";
import PlaceCard from "./PlaceCard";
import ItineraryDay from "./ItineraryDay";

export default function ResultsView({ plan, onEdit }) {
  const { t, lang } = useLanguage();
  const city = getCity(plan.cityId);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-orange-600 dark:text-orange-400">
            {city.emoji} {city.name[lang]} · {plan.days} {t("results_subtitle_prefix")}
          </p>
          <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-white sm:text-3xl">
            {t("results_title")}
          </h2>
        </div>
        <button
          type="button"
          onClick={onEdit}
          className="flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:border-orange-300 hover:text-orange-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 cursor-pointer"
        >
          <RefreshCw size={14} />
          {t("edit_search")}
        </button>
      </div>

      <BudgetBreakdown
        budget={plan.budget}
        budgetInput={plan.budgetInput}
        hotelAdjusted={plan.hotel.adjusted}
      />

      {plan.hotel.recommended && (
        <div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <HotelCard hotel={plan.hotel.recommended} featured />
            {plan.hotel.alternatives.map((h) => (
              <HotelCard key={h.id} hotel={h} />
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="mb-4 text-lg font-extrabold text-zinc-900 dark:text-white">
          {t("top_picks_title")}
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {plan.foodTopPicks.map((f) => (
            <PlaceCard key={f.id} place={f} />
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-4 text-lg font-extrabold text-zinc-900 dark:text-white">
          {t("itinerary_title")}
        </h3>
        <div className="flex flex-col gap-4">
          {plan.itinerary.map((day) => (
            <ItineraryDay key={day.day} day={day} />
          ))}
        </div>
      </div>

      <div className="flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-200">
        <Info size={18} className="mt-0.5 shrink-0" />
        <div>
          <p className="font-bold">{t("disclaimer_title")}</p>
          <p className="mt-0.5 leading-relaxed">{t("disclaimer_text")}</p>
        </div>
      </div>
    </div>
  );
}
