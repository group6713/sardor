import { Compass, Heart } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-black/5 bg-white dark:border-white/10 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-8 text-center sm:px-6">
        <span className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-rose-500 text-white">
            <Compass size={14} />
          </span>
          <span className="font-bold text-zinc-900 dark:text-white">{t("brand")}</span>
        </span>
        <p className="flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
          {t("footer_made")} <Heart size={12} className="text-rose-500" fill="currentColor" />
        </p>
        <p className="text-xs text-zinc-400 dark:text-zinc-500">
          © {new Date().getFullYear()} {t("brand")}. {t("footer_rights")}
        </p>
      </div>
    </footer>
  );
}
