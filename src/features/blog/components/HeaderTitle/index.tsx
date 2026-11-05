"use client";

import { useLanguage } from "../../../i18n";
import { blogLocaleEs } from "../../locales/es";
import { blogLocaleEn } from "../../locales/en";

export const HeaderTitle = () => {
	const { t } = useLanguage();
	const blogT = t({ es: blogLocaleEs, en: blogLocaleEn });

	return (
		<header className="space-y-5">
			<h1 className="text-4xl font-black leading-[1.05] text-aperture-yellow sm:text-5xl md:text-6xl lg:text-7xl">
				{blogT.header.title}
			</h1>
			<h2 className="text-2xl font-semibold leading-tight text-white sm:text-3xl md:text-4xl">
				{blogT.header.subtitle}
			</h2>
			<p className="max-w-2xl text-sm font-mono text-aperture-yellow sm:text-base">
				{blogT.header.description}
			</p>
		</header>
	);
};
