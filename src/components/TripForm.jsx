import { useState } from "react";
import { Check, Users, CalendarDays, Wallet, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cities } from "@/data/cities";

function OptionCard({ selected, onClick, title, subtitle, emoji }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative flex flex-1 flex-col items-start gap-1 rounded-2xl border-2 p-4 text-left transition-all cursor-pointer ${
        selected
          ? "border-orange-500 bg-orange-50 shadow-sm dark:border-orange-400 dark:bg-orange-500/10"
          : "border-black/10 bg-white hover:border-orange-300 dark:border-white/10 dark:bg-white/5 dark:hover:border-orange-400/50"
      }`}
    >
      {selected && (
        <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-white">
          <Check size={12} strokeWidth={3} />
        </span>
      )}
      {emoji && <span className="text-2xl">{emoji}</span>}
      <span className="font-semibold text-zinc-900 dark:text-white">{title}</span>
      {subtitle && (
        <span className="text-xs leading-snug text-zinc-500 dark:text-zinc-400">
          {subtitle}
        </span>
      )}
    </button>
  );
}

export default function TripForm({ onPlan, isGenerating }) {
  const { t, lang } = useLanguage();
  const [cityId, setCityId] = useState(cities[0].id);
  const [days, setDays] = useState(7);
  const [travelers, setTravelers] = useState(1);
  const [budget, setBudget] = useState(1000);
  const [foodPreference, setFoodPreference] = useState("milliy");
  const [hotelLevel, setHotelLevel] = useState("comfort");

  function handleSubmit(e) {
    e.preventDefault();
    onPlan({
      cityId,
      days: Math.max(1, Math.min(30, Number(days) || 1)),
      travelers: Math.max(1, Math.min(20, Number(travelers) || 1)),
      budget: Math.max(50, Number(budget) || 0),
      foodPreference,
      hotelLevel,
    });
  }

  const foodOptions = [
    { id: "milliy", label: t("food_national"), emoji: "🍚" },
    { id: "aralash", label: t("food_mixed"), emoji: "🍽️" },
    { id: "vegetarian", label: t("food_vegetarian"), emoji: "🥗" },
  ];

  const hotelOptions = [
    { id: "budget", label: t("hotel_budget"), emoji: "🛏️" },
    { id: "comfort", label: t("hotel_comfort"), emoji: "🏨" },
    { id: "luxury", label: t("hotel_luxury"), emoji: "✨" },
  ];

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-black/5 bg-white p-5 shadow-xl shadow-black/5 dark:border-white/10 dark:bg-zinc-900 sm:p-8"
    >
      <h2 className="text-xl font-extrabold text-zinc-900 dark:text-white sm:text-2xl">
        {t("form_title")}
      </h2>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        {t("form_subtitle")}
      </p>

      <div className="mt-6">
        <label className="mb-2 block text-sm font-semibold text-zinc-800 dark:text-zinc-100">
          {t("form_city")}
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          {cities.map((c) => (
            <OptionCard
              key={c.id}
              selected={cityId === c.id}
              onClick={() => setCityId(c.id)}
              emoji={c.emoji}
              title={c.name[lang]}
              subtitle={c.description[lang]}
            />
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div>
          <label className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-zinc-800 dark:text-zinc-100">
            <CalendarDays size={15} /> {t("form_days")}
          </label>
          <div className="flex items-center gap-2 rounded-xl border border-black/10 bg-white px-3 py-2.5 dark:border-white/10 dark:bg-white/5">
            <input
              type="number"
              min={1}
              max={30}
              value={days}
              onChange={(e) => setDays(e.target.value)}
              className="w-full bg-transparent text-lg font-bold text-zinc-900 outline-none dark:text-white"
            />
            <span className="text-xs text-zinc-400">{t("form_days_unit")}</span>
          </div>
        </div>

        <div>
          <label className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-zinc-800 dark:text-zinc-100">
            <Users size={15} /> {t("form_travelers")}
          </label>
          <div className="flex items-center gap-2 rounded-xl border border-black/10 bg-white px-3 py-2.5 dark:border-white/10 dark:bg-white/5">
            <input
              type="number"
              min={1}
              max={20}
              value={travelers}
              onChange={(e) => setTravelers(e.target.value)}
              className="w-full bg-transparent text-lg font-bold text-zinc-900 outline-none dark:text-white"
            />
          </div>
        </div>
      </div>

      <div className="mt-6">
        <label className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-zinc-800 dark:text-zinc-100">
          <Wallet size={15} /> {t("form_budget")}
        </label>
        <div className="flex items-center gap-2 rounded-xl border border-black/10 bg-white px-3 py-2.5 dark:border-white/10 dark:bg-white/5">
          <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">$</span>
          <input
            type="number"
            min={50}
            step={10}
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full bg-transparent text-lg font-bold text-zinc-900 outline-none dark:text-white"
          />
        </div>
        <p className="mt-1.5 text-xs text-zinc-400">{t("form_budget_hint")}</p>
      </div>

      <div className="mt-6">
        <label className="mb-2 block text-sm font-semibold text-zinc-800 dark:text-zinc-100">
          {t("form_food")}
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          {foodOptions.map((opt) => (
            <OptionCard
              key={opt.id}
              selected={foodPreference === opt.id}
              onClick={() => setFoodPreference(opt.id)}
              emoji={opt.emoji}
              title={opt.label}
            />
          ))}
        </div>
      </div>

      <div className="mt-6">
        <label className="mb-2 block text-sm font-semibold text-zinc-800 dark:text-zinc-100">
          {t("form_hotel")}
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          {hotelOptions.map((opt) => (
            <OptionCard
              key={opt.id}
              selected={hotelLevel === opt.id}
              onClick={() => setHotelLevel(opt.id)}
              emoji={opt.emoji}
              title={opt.label}
            />
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isGenerating}
        className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 px-6 py-4 text-base font-bold text-white shadow-lg shadow-orange-500/25 transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 cursor-pointer"
      >
        <Sparkles size={18} />
        {isGenerating ? t("form_generating") : t("form_submit")}
      </button>
    </form>
  );
}
