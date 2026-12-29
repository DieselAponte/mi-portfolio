"use client";

import { motion } from "framer-motion";
import { ImageOff } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "../../i18n";
import { homeLocaleEs } from "../locales/es";
import { homeLocaleEn } from "../locales/en";

interface AboutMeProps {
  imageUrl?: string | null;
}

export const AboutMe = ({ imageUrl }: AboutMeProps) => {
  const { t } = useLanguage();
  const homeT = t({ es: homeLocaleEs, en: homeLocaleEn });

  return (
    <div className="mx-auto w-full max-w-6xl">
      <motion.div
        className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
        viewport={{ once: true, amount: 0.35 }}
      >
        <div className="relative">
          {imageUrl ? (
            <div className="glass-panel relative h-[320px] w-full overflow-hidden rounded-2xl">
              <div className="relative h-full w-full">
                <Image
                  src={imageUrl}
                  alt="Diesel Aponte"
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 450px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="pointer-events-none absolute inset-3 rounded-xl border border-aperture-blue/30" />
              </div>
            </div>
          ) : (
            <div className="mx-auto flex aspect-square w-4/5 max-w-[320px] flex-col items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-zinc-700/60 bg-[#161618] p-4 text-center shadow-[0_12px_32px_rgba(0,0,0,0.7)] lg:mx-0">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-zinc-700 bg-zinc-800/80 text-zinc-500">
                <ImageOff aria-hidden="true" className="h-5 w-5" />
              </div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-400">
                {t({ es: "Sin imagen disponible", en: "No image available" })}
              </p>
            </div>
          )}
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.4em] text-aperture-blue">
            {homeT.about.tag}
          </p>
        </div>

        <div className="space-y-6 text-white">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            {homeT.about.heading}
          </h2>
          <p className="text-sm leading-7 text-zinc-300 sm:text-base">
            {homeT.about.description}
          </p>
          <div className="flex flex-wrap gap-3">
            <span className="rounded-full border border-aperture-gray/70 px-4 py-2 text-[11px] font-mono uppercase tracking-[0.3em] text-aperture-yellow">
              {homeT.about.pills.systemDesign}
            </span>
            <span className="rounded-full border border-aperture-gray/70 px-4 py-2 text-[11px] font-mono uppercase tracking-[0.3em] text-aperture-blue">
              {homeT.about.pills.motionDirection}
            </span>
            <span className="rounded-full border border-aperture-gray/70 px-4 py-2 text-[11px] font-mono uppercase tracking-[0.3em] text-aperture-orange">
              {homeT.about.pills.productStrategy}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
