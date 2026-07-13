import { Star, MapPin, Crown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { amenities as amenityDict } from "@/data/terms";

const LEVEL_STYLES = {
  budget: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  comfort: "bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300",
  luxury: "bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300",
};

export default function HotelCard({ hotel, featured = false }) {
  const { t, lang } = useLanguage();

  return (
    <div
      className={`flex flex-col gap-3 rounded-2xl border p-5 shadow-sm ${
        featured
          ? "border-orange-300 bg-gradient-to-br from-orange-50 to-amber-50 shadow-orange-500/10 dark:border-orange-400/40 dark:from-orange-500/10 dark:to-amber-500/5"
          : "border-black/5 bg-white shadow-black/5 dark:border-white/10 dark:bg-zinc-900"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          {featured && (
            <span className="mb-1 flex items-center gap-1 text-xs font-bold text-orange-600 dark:text-orange-400">
              <Crown size={13} /> {t("hotel_recommended")}
            </span>
          )}
          <h4 className="font-bold text-zinc-900 dark:text-white">{hotel.name}</h4>
          <div className="mt-1 flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
            <MapPin size={12} />
            {hotel.address}
          </div>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${LEVEL_STYLES[hotel.level]}`}
        >
          ${hotel.pricePerNight}/{t("per_night")}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
        <span className="flex items-center gap-1 font-bold text-amber-500">
          <Star size={14} fill="currentColor" />
          <span className="text-zinc-900 dark:text-white">{hotel.rating}</span>
        </span>
        <span className="text-xs text-zinc-400">
          {hotel.reviewCount.toLocaleString()} {t("reviews_based_on")}
        </span>
      </div>

      <p className="text-sm italic leading-relaxed text-zinc-600 dark:text-zinc-300">
        &ldquo;{hotel.highlight[lang]}&rdquo;
      </p>

      <div className="flex flex-wrap gap-1.5">
        {hotel.amenities.map((a) => (
          <span
            key={a}
            className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600 dark:bg-white/10 dark:text-zinc-300"
          >
            {amenityDict[a]?.[lang] ?? a}
          </span>
        ))}
      </div>
    </div>
  );
}
