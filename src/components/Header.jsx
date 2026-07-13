import { Compass } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-sm">
            <Compass size={20} strokeWidth={2.2} />
          </span>
          <span className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
            {t("brand")}
          </span>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-300 sm:flex">
          <a href="#planner" className="transition-colors hover:text-orange-600 dark:hover:text-orange-400">
            {t("nav_planner")}
          </a>
          <a href="#how" className="transition-colors hover:text-orange-600 dark:hover:text-orange-400">
            {t("nav_about")}
          </a>
        </nav>

        <LanguageSwitcher />
      </div>
    </header>
  );
}
