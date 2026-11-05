"use client";

import { ContactMe } from "./ContactMe";
import { useLanguage } from "../../i18n";
import { homeLocaleEs } from "../locales/es";
import { homeLocaleEn } from "../locales/en";

interface BookACallSectionProps {
  id?: string;
  className?: string;
}

export const BookACallSection = ({ id = "contact", className = "" }: BookACallSectionProps) => {
  const { t } = useLanguage();
  const homeT = t({ es: homeLocaleEs, en: homeLocaleEn });

  return (
    <section id={id} className={`relative overflow-hidden px-6 py-24 ${className}`.trim()}>
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/setup-dev-portal.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/80" />
        <div className="absolute inset-0 bg-black/35" />
      </div>

      <div className="mx-auto w-full max-w-5xl space-y-10">
        <div className="space-y-4">
          <h2
            className="text-4xl font-black text-white sm:text-5xl"
            style={{ fontFamily: "DIN, Helvetica, Arial, sans-serif" }}
          >
            {homeT.bookACall.title}
          </h2>
          <p className="text-sm leading-7 text-zinc-300">
            {homeT.bookACall.subtitle}
          </p>
        </div>

        <ContactMe />
      </div>
    </section>
  );
};

