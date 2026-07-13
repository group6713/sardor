import { Sunrise, Sun, Moon, UtensilsCrossed, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import PlaceCard from "./PlaceCard";

function AttractionBlock({ icon: Icon, label, attraction }) {
  const { lang } = useLanguage();
  if (!attraction) return null;

  return (
    <div className="flex gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300">
        <Icon size={15} />
      </div>
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-teal-600 dark:text-teal-400">
          {label}
          <span className="flex items-center gap-1 font-normal normal-case text-zinc-400">
            <Clock size={11} />
            {attraction.duration}
          </span>
        </div>
        <div className="font-bold text-zinc-900 dark:text-white">
          {attraction.name[lang]}
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {attraction.description[lang]}
        </p>
      </div>
    </div>
  );
}

export default function ItineraryDay({ day }) {
  const { t } = useLanguage();

  return (
    <div className="rounded-3xl border border-black/5 bg-white p-5 shadow-sm shadow-black/5 dark:border-white/10 dark:bg-zinc-900 sm:p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-rose-500 text-sm font-extrabold text-white">
          {day.day}
        </span>
        <h3 className="font-extrabold text-zinc-900 dark:text-white">
          {day.day}-{t("day_label")}
        </h3>
      </div>

      <div className="flex flex-col gap-4">
        <AttractionBlock icon={Sunrise} label={t("morning")} attraction={day.morning} />

        {day.lunch && (
          <div className="flex gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
              <UtensilsCrossed size={15} />
            </div>
            <div className="flex-1">
              <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-orange-600 dark:text-orange-400">
                {t("lunch")}
              </div>
              <PlaceCard place={day.lunch} compact />
            </div>
          </div>
        )}

        <AttractionBlock icon={Sun} label={t("afternoon")} attraction={day.afternoon} />

        {day.dinner && (
          <div className="flex gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
              <UtensilsCrossed size={15} />
            </div>
            <div className="flex-1">
              <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-orange-600 dark:text-orange-400">
                {t("dinner")}
              </div>
              <PlaceCard place={day.dinner} compact />
            </div>
          </div>
        )}

        <AttractionBlock icon={Moon} label={t("evening_tip")} attraction={day.eveningTip} />
      </div>
    </div>
  );
}
