import { Star, MapPin, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { dishes, tags as tagDict } from "@/data/terms";

const PRICE_STYLES = {
  budget: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  mid: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
  premium: "bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300",
};

export default function PlaceCard({ place, compact = false }) {
  const { t, lang } = useLanguage();

  return (
    <div
      className={`flex flex-col gap-3 rounded-2xl border border-black/5 bg-white shadow-sm shadow-black/5 dark:border-white/10 dark:bg-zinc-900 ${
        compact ? "p-4" : "p-5"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h4 className="font-bold text-zinc-900 dark:text-white">{place.name}</h4>
          <div className="mt-1 flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
            <MapPin size={12} />
            {place.address}
          </div>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${PRICE_STYLES[place.priceLevel]}`}
        >
          ${place.avgPrice}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
        <span className="flex items-center gap-1 font-bold text-amber-500">
          <Star size={14} fill="currentColor" />
          <span className="text-zinc-900 dark:text-white">{place.rating}</span>
        </span>
        <span className="text-xs text-zinc-400">
          {place.reviewCount.toLocaleString()} {t("reviews_based_on")}
        </span>
      </div>

      {!compact && (
        <p className="text-sm italic leading-relaxed text-zinc-600 dark:text-zinc-300">
          &ldquo;{place.highlight[lang]}&rdquo;
        </p>
      )}

      <div className="flex flex-wrap gap-1.5">
        {place.specialties.slice(0, compact ? 2 : 4).map((d) => (
          <span
            key={d}
            className="rounded-full bg-orange-50 px-2 py-0.5 text-xs font-medium text-orange-700 dark:bg-orange-500/10 dark:text-orange-300"
          >
            {dishes[d]?.[lang] ?? d}
          </span>
        ))}
      </div>

      {!compact && (
        <div className="flex flex-wrap gap-1.5">
          {place.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600 dark:bg-white/10 dark:text-zinc-300"
            >
              {tagDict[tag]?.[lang] ?? tag}
            </span>
          ))}
        </div>
      )}

      {!compact && (
        <div className="flex items-center gap-1.5 border-t border-black/5 pt-3 text-[11px] text-zinc-400 dark:border-white/10">
          <ShieldCheck size={12} />
          {t("source_note")}
        </div>
      )}
    </div>
  );
}
