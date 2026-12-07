/**
 * Krótkie linki przekierowujące.
 *
 * Klucz: ścieżka krótka zaczynająca się od `/go/` (bez ukośnika na końcu).
 * Wartość: docelowa ścieżka wewnętrzna zaczynająca się od `/`.
 *
 * Każdy wpis Astro wygeneruje jako statyczną stronę przekierowania
 * (meta refresh + canonical + noindex), więc działa na GitHub Pages.
 *
 * Przykład:
 *   '/go/scrum-umarl-niech-zyje-scrum': '/blog/2026-12-07-scrum-umarl-niech-zyje-scrum/',
 */
export const shortLinks = {
	'/go/scrum-umarl-niech-zyje-scrum': '/blog/2026-12-07-scrum-umarl-niech-zyje-scrum/',
};

for (const [from, to] of Object.entries(shortLinks)) {
	if (!from.startsWith('/go/') || from === '/go/') {
		throw new Error(`shortLinks: klucz musi zaczynać się od /go/: ${from}`);
	}
	if (!to.startsWith('/')) {
		throw new Error(`shortLinks: cel musi być wewnętrzną ścieżką zaczynającą się od /: ${to}`);
	}
}
