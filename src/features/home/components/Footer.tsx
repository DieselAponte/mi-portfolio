"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "../../i18n";
import { sharedLocaleEs } from "../../shared/locales/es";
import { sharedLocaleEn } from "../../shared/locales/en";
import { homeLocaleEs } from "../locales/es";
import { homeLocaleEn } from "../locales/en";

interface FooterLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterProps {
  className?: string;
}

export const Footer = ({ className = "" }: FooterProps) => {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();
  const sharedT = t({ es: sharedLocaleEs, en: sharedLocaleEn });
  const homeT = t({ es: homeLocaleEs, en: homeLocaleEn });

  const footerLinkGroups: Record<string, FooterLinkItem[]> = {
    [t({ es: "Navegación", en: "Navigation" })]: [
      { label: sharedT.nav.home, href: "/" },
      { label: sharedT.nav.experience, href: "/experience" },
      { label: sharedT.nav.projects, href: "/projects" },
      { label: sharedT.nav.blog, href: "/blog" },
      { label: sharedT.nav.guestbook, href: "/guestbook" },
    ],
    [t({ es: "Secciones", en: "Sections" })]: [
      { label: homeT.whatIDo.title, href: "/#what-i-do" },
      { label: homeT.casesOfStudy.title, href: "/#cases" },
      { label: homeT.about.tag, href: "/#about" },
      { label: sharedT.nav.bookACall, href: "/book-a-call" },
    ],
    [t({ es: "Contacto", en: "Contact" })]: [
      { label: sharedT.nav.bookACall, href: "/book-a-call" },
      { label: homeT.bookACall.formTitle, href: "/#contact" },
      { label: "GitHub", href: "https://github.com/apontedev", external: true },
    ],
  };

  return (
    <footer
      className={`relative z-10 border-t border-aperture-gray/60 bg-[#0a0a0c] ${className}`.trim()}
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-12">
        <div className="grid gap-10 lg:grid-cols-[280px_1fr]">
          <div className="flex items-center gap-4">
            <div className="relative flex h-20 w-20 flex-shrink-0 items-center justify-center overflow-hidden rounded-full border border-aperture-blue/30 bg-[#101014] p-3 shadow-[0_0_25px_rgba(86,204,242,0.15)] transition-all duration-300 hover:border-aperture-blue/60 hover:shadow-[0_0_35px_rgba(86,204,242,0.3)]">
              <Image
                src="/icons/Aperture-Science-Emblem.png"
                alt="Aperture Science Emblem"
                width={56}
                height={56}
                className="object-contain filter drop-shadow-[0_0_8px_rgba(86,204,242,0.5)]"
              />
            </div>
            <div className="space-y-1">
              <p className="text-lg font-bold tracking-tight text-white">Diesel Aponte</p>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-aperture-blue">
                Aperture Division
              </p>
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400">
                {homeT.hero.role}
              </p>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {Object.entries(footerLinkGroups).map(([title, links]) => (
              <div key={title} className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-aperture-yellow">
                  {title}
                </p>
                <div className="flex flex-col gap-2 text-sm text-zinc-400">
                  {links.map((link) =>
                    link.external ? (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition hover:text-aperture-orange"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        key={link.label}
                        href={link.href}
                        className="transition hover:text-aperture-orange"
                      >
                        {link.label}
                      </Link>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-aperture-gray/40 pt-6 text-center sm:flex-row sm:text-left">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-500">
            © {currentYear} Diesel Aponte. {sharedT.footer.rights}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-600">
            {sharedT.footer.systemStatus}
          </p>
        </div>
      </div>
    </footer>
  );
};
