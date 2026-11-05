"use client";

import { useLanguage } from "../hooks/useLanguage";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";

export function LanguageToggleSwitch() {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      role="region"
      aria-label="Selector de idioma"
      className="fixed left-6 top-6 z-50 flex items-center select-none"
    >
      <div className="relative flex items-center rounded-full border border-white/10 bg-black/75 p-1 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition-colors hover:border-white/20">
        <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_top,rgba(86,204,242,0.15),transparent_70%)]" />

        {/* Globe icon */}
        <div className="relative pl-2 pr-1.5 text-zinc-400">
          <Globe className="h-3.5 w-3.5 text-zinc-400" />
        </div>

        {/* Language Options Switch */}
        <div className="relative flex items-center gap-0.5">
          {/* ES button */}
          <button
            type="button"
            onClick={() => setLocale("es")}
            className={`relative z-10 px-2.5 py-1 text-[10px] font-mono font-semibold uppercase tracking-[0.2em] transition-colors duration-200 ${
              locale === "es" ? "text-black" : "text-zinc-400 hover:text-zinc-200"
            }`}
            aria-pressed={locale === "es"}
          >
            {locale === "es" && (
              <motion.div
                layoutId="active-lang-pill"
                className="absolute inset-0 rounded-full bg-aperture-blue shadow-[0_0_12px_rgba(86,204,242,0.6)]"
                transition={{ type: "spring", stiffness: 450, damping: 30 }}
              />
            )}
            <span className="relative z-10">ES</span>
          </button>

          {/* ENG button */}
          <button
            type="button"
            onClick={() => setLocale("en")}
            className={`relative z-10 px-2.5 py-1 text-[10px] font-mono font-semibold uppercase tracking-[0.2em] transition-colors duration-200 ${
              locale === "en" ? "text-black" : "text-zinc-400 hover:text-zinc-200"
            }`}
            aria-pressed={locale === "en"}
          >
            {locale === "en" && (
              <motion.div
                layoutId="active-lang-pill"
                className="absolute inset-0 rounded-full bg-aperture-blue shadow-[0_0_12px_rgba(86,204,242,0.6)]"
                transition={{ type: "spring", stiffness: 450, damping: 30 }}
              />
            )}
            <span className="relative z-10">ENG</span>
          </button>
        </div>
      </div>
    </div>
  );
}

