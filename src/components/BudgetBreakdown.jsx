import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const ROWS = [
  { key: "hotelTotal", labelKey: "budget_hotel", color: "bg-orange-500" },
  { key: "foodTotal", labelKey: "budget_food", color: "bg-emerald-500" },
  { key: "extraTotal", labelKey: "budget_extra", color: "bg-sky-500" },
  { key: "bufferTotal", labelKey: "budget_buffer", color: "bg-zinc-400" },
];

export default function BudgetBreakdown({ budget, budgetInput, hotelAdjusted }) {
  const { t } = useLanguage();
  const grandTotal = Math.max(1, budget.grandTotal);

  return (
    <div className="rounded-3xl border border-black/5 bg-white p-5 shadow-sm shadow-black/5 dark:border-white/10 dark:bg-zinc-900 sm:p-6">
      <h3 className="text-lg font-extrabold text-zinc-900 dark:text-white">
        {t("results_budget_title")}
      </h3>

      <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-white/10">
        {ROWS.map((row) => (
          <div
            key={row.key}
            className={row.color}
            style={{ width: `${(budget[row.key] / grandTotal) * 100}%` }}
          />
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {ROWS.map((row) => (
          <div key={row.key} className="flex items-start gap-2">
            <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${row.color}`} />
            <div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                {t(row.labelKey)}
              </div>
              <div className="text-sm font-bold text-zinc-900 dark:text-white">
                ${budget[row.key]}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-col gap-1 border-t border-black/5 pt-4 dark:border-white/10">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-200">
            {t("budget_total")}
          </span>
          <span className="text-lg font-extrabold text-zinc-900 dark:text-white">
            ${budget.grandTotal}
          </span>
        </div>
        <div className="flex items-center justify-between text-xs text-zinc-400">
          <span>{budgetInput ? `$${budgetInput} budget` : ""}</span>
        </div>
      </div>

      <div
        className={`mt-3 flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold ${
          budget.overBudget
            ? "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"
            : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
        }`}
      >
        {budget.overBudget ? <AlertTriangle size={16} /> : <CheckCircle2 size={16} />}
        {budget.overBudget
          ? `${t("budget_over")}: $${Math.abs(budget.remaining)}`
          : `${t("budget_remaining")}: $${budget.remaining}`}
      </div>

      {hotelAdjusted && (
        <p className="mt-2 text-xs text-zinc-400">{t("budget_adjusted_note")}</p>
      )}
    </div>
  );
}
