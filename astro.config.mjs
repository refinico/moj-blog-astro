// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { shortLinks } from './src/data/shortlinks.mjs';

// Adres kanoniczny: agentpmo.pl; workflow ustawia SITE_URL na ten sam adres przy deployu.
export default defineConfig({
	site: process.env.SITE_URL || 'https://agentpmo.pl',
	integrations: [mdx(), sitemap()],
	// Stare adresy wpisów po zmianie nazwy pliku: linki udostępnione wcześniej dalej działają.
	// Krótkie linki /go/... są dodawane z src/data/shortlinks.mjs.
	redirects: {
		'/blog/2026-12-04-forward-deployed-engineer-ktos-musi-usiasc-przy-biurku-klienta': '/blog/2026-12-03-forward-deployed-engineer-ktos-musi-usiasc-przy-biurku-klienta/',
		'/blog/2026-12-21-ta-sama-cena-nowy-mozg-opus-5-6-i-sonnet-5-6-okiem-po': '/blog/2026-12-22-ta-sama-cena-nowy-mozg-opus-5-6-i-sonnet-5-6-okiem-po/',
		// Stare linki z stopki, które nie miały odpowiedników wpisów.
		'/blog/najlepsze-modele-ai-2026': '/najlepsze-modele-ai-2026/',
		'/blog/rag-i-bazy-wektorowe': '/blog/2025-08-06-cztery-rzeczy-ktore-naprawde-poprawiaja-aplikacje-ai-lekcja/',
		'/blog/promptowanie-dla-developerow': '/blog/2026-11-25-ludzie-umieja-pisac-prompty-nie-wiedza-po-co/',
		...shortLinks,
	},
	vite: {
		plugins: [tailwindcss()],
	},
});
