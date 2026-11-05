"use client";

import type { ExperienceCertification, ExperienceCarouselItem } from "../types";
import { CircularCarousel } from "./CircularCarousel";
import { useLanguage } from "../../i18n";
import { experienceLocaleEs } from "../locales/es";
import { experienceLocaleEn } from "../locales/en";

interface HeroSectionProps {
	certifications: ExperienceCertification[];
	carouselItems: ExperienceCarouselItem[];
	slotsCount?: number;
}

export default function HeroSection({ certifications, carouselItems, slotsCount }: HeroSectionProps) {
	const { t } = useLanguage();
	const expT = t({ es: experienceLocaleEs, en: experienceLocaleEn });

	return (
		<section className="relative min-h-screen w-full overflow-hidden px-6 pb-24 pt-28 sm:pt-32 lg:pt-36">
			{/* Background Video */}
			<div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
				<video
					autoPlay
					loop
					muted
					playsInline
					preload="auto"
					src="/videos/experience-wheatley-floating-background.mp4"
					className="h-full w-full object-cover opacity-65"
				/>
			</div>
			<div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/80 via-black/45 to-[#0a0a0c]" />

			<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(242,201,76,0.12),transparent_55%)]" />
			<div className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_bottom,transparent_0%,transparent_50%,black_51%,transparent_52%)] bg-[length:100%_4px]" />

			<div className="relative mx-auto w-full max-w-7xl">
				<div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
					<div className="min-w-0 space-y-6">
						<div className="space-y-3">
							<p className="text-xs font-mono uppercase tracking-[0.2em] text-aperture-yellow sm:text-sm sm:tracking-[0.35em]">
								{expT.hero.pathTag}
							</p>
							<h1
								className="break-words text-4xl font-black leading-[1.05] text-aperture-yellow sm:text-5xl lg:text-6xl xl:text-7xl"
								style={{ fontFamily: "DIN, Helvetica, Arial, sans-serif" }}
							>
								{expT.hero.titleLine1}
								<br />
								{expT.hero.titleLine2}
							</h1>
						</div>
						<p className="max-w-2xl text-sm leading-7 text-zinc-300 sm:text-base">
							{expT.hero.description}
						</p>
					</div>

					<div className="min-w-0 space-y-6">
						<div className="flex items-center justify-between">
							<p className="font-mono text-xs uppercase tracking-[0.45em] text-aperture-yellow">
								{expT.hero.carouselTitle}
							</p>
							<span className="text-[10px] font-mono uppercase tracking-[0.35em] text-zinc-500">
								{expT.hero.carouselLooping}
							</span>
						</div>
						<div className="w-full min-w-0 overflow-hidden">
							<CircularCarousel items={carouselItems} slotsCount={slotsCount} />
						</div>
					</div>
				</div>

				{certifications.length > 0 ? (
					<div className="mt-12 flex flex-wrap gap-4 border-t border-white/10 pt-6">
						{certifications.map((badge) => (
							<div
								key={badge.id}
								className="group relative rounded-full border border-aperture-yellow/40 bg-aperture-yellow/10 px-4 py-2 text-[10px] font-mono uppercase tracking-[0.35em] text-aperture-yellow transition hover:bg-aperture-yellow hover:text-black"
							>
								{badge.url ? (
									<a href={badge.url} target="_blank" rel="noopener noreferrer">
										{badge.title}
									</a>
								) : (
									badge.title
								)}
								<div className="pointer-events-none absolute -top-12 left-1/2 w-max -translate-x-1/2 rounded-md border border-white/10 bg-black/80 px-3 py-1 text-[9px] font-mono uppercase tracking-[0.3em] text-zinc-200 opacity-0 transition group-hover:opacity-100">
									{badge.meta}
								</div>
							</div>
						))}
					</div>
				) : (
					<div className="mt-12 border-t border-white/10 pt-6">
						<p className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
							{expT.hero.noCertifications}
						</p>
					</div>
				)}
			</div>
		</section>
	);
}
