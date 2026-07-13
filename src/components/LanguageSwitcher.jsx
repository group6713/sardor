import { LANGS } from "@/data/dictionary";
import { useLanguage } from "@/context/LanguageContext";

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center gap-1 rounded-full bg-black/5 p-1 dark:bg-white/10">
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLang(l.code)}
          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide transition-colors cursor-pointer ${
            lang === l.code
              ? "bg-orange-500 text-white shadow-sm"
              : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
          }`}
        >
          {l.code}
        </button>
      ))}
    </div>
  );
}
