"use client";

import { useLanguage } from "../../../i18n";
import { projectsLocaleEs } from "../../locales/es";
import { projectsLocaleEn } from "../../locales/en";

export const HeaderTitle = () => {
	const { t } = useLanguage();
	const projectsT = t({ es: projectsLocaleEs, en: projectsLocaleEn });

	return (
		<div className="space-y-4">
			<h1
				className="text-4xl font-black text-white sm:text-5xl"
				style={{ fontFamily: "DIN, Helvetica, Arial, sans-serif" }}
			>
				{projectsT.header.titlePrefix}
				<span className="text-aperture-yellow">{projectsT.header.titleHighlight}</span>
			</h1>
			<p className="max-w-2xl text-sm leading-7 text-zinc-300">
				{projectsT.header.description}
			</p>
		</div>
	);
};
