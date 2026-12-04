#!/usr/bin/env node
/**
 * Kontrola wpisów względem docs/NOTA_REDAKCYJNA.md.
 *
 * Użycie:
 *   npm run lint:content                 # wszystkie wpisy, raport
 *   npm run lint:content -- plik.md ...  # wybrane pliki
 *   npm run lint:content -- --strict     # kod wyjścia 1 przy błędach (np. w CI)
 *
 * BŁĄD łamie twardy zakaz z noty. UWAGA to sygnał do ręcznego sprawdzenia.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join, basename } from 'node:path';

const BLOG_DIR = 'src/content/blog';
const args = process.argv.slice(2);
const strict = args.includes('--strict');
const fileArgs = args.filter((a) => !a.startsWith('--'));
const files = fileArgs.length
	? fileArgs
	: readdirSync(BLOG_DIR)
			.filter((f) => /\.mdx?$/.test(f))
			.sort()
			.map((f) => join(BLOG_DIR, f));

const META_WORDS = /\b(wersj[aięą] v\d|v1\b|v2\b|grill\w*|zgrill\w*|(pierwsza|druga|trzecia|kolejna|zasadnicza) korekta|zaczynają się korekty|korekt\w* (wobec|wersji)|weryfikacja potwierdzi\w*|w (tym|niniejszym) (tekście|artykule))/i;
const TEMPLATE_HEADINGS = /^##\s+(Wstęp|Problem|Analiza(\s*\d)?|Wnioski|CTA|Podsumowanie)\b.*$/gim;
const FIRST_PERSON = /\b(robiłem|widziałem|uważam|moim zdaniem|jestem audytorem|przejrzałem|zrobiłem|napisałem|polecam)\b/i;
const BANNED_OPENERS = /\b(Zanurzmy się|Szczerze\?|Oto co warto wiedzieć|w dzisiejszym dynamicznym)/i;

let errors = 0;
let warnings = 0;

for (const file of files) {
	const raw = readFileSync(file, 'utf8');
	const parts = raw.split(/^---\s*$/m);
	if (parts.length < 3) continue;
	const front = parts[1];
	const body = parts.slice(2).join('---');
	const sourcesIdx = body.search(/^##\s+Źródła/m);
	const prose = (sourcesIdx >= 0 ? body.slice(0, sourcesIdx) : body).replace(/`[^`]*`/g, '');
	const issues = [];
	const err = (m) => issues.push(['BŁĄD', m]);
	const warn = (m) => issues.push(['UWAGA', m]);

	const dashes = (prose.match(/[—–]/g) || []).length;
	if (dashes) err(`myślniki/półpauzy w treści: ${dashes}`);

	const meta = prose.match(META_WORDS);
	if (meta) err(`kulisy redakcji w treści: „${meta[0]}”`);

	const tpl = [...prose.matchAll(TEMPLATE_HEADINGS)].map((m) => m[1]);
	if (tpl.length) err(`nagłówki-szablony: ${tpl.join(', ')}`);

	if (!/^##\s+Czego się dowiesz/m.test(prose)) err('brak sekcji „Czego się dowiesz”');
	if (!/^##\s+One shot, jednym strzałem/m.test(body)) err('brak sekcji „One shot, jednym strzałem”');

	const opener = prose.match(BANNED_OPENERS);
	if (opener) err(`zakazane otwarcie: „${opener[0]}”`);

	const desc = (front.match(/^description:\s*"(.*)"\s*$/m) || [])[1] || '';
	const firstPara = prose
		.split(/\n\s*\n/)
		.map((p) => p.trim())
		.find((p) => p && !p.startsWith('#') && !/^[-*>\d]/.test(p));
	if (desc && firstPara && firstPara.startsWith(desc.slice(0, 40))) err('opis to kopia pierwszego zdania');

	const tags = (front.match(/^tags:\s*\[(.*)\]/m) || [])[1] || '';
	if (tags.split(',').filter((t) => t.trim()).length < 3) warn('mniej niż 3 tagi');

	const fp = prose.match(FIRST_PERSON);
	if (fp) warn(`pierwsza osoba autora: „${fp[0]}”`);

	if (!/\?\s*$/m.test(prose.slice(-1500))) warn('brak pytania do czytelników przy końcu');

	const paras = prose
		.split(/\n\s*\n/)
		.map((p) => p.trim())
		.filter((p) => p && !p.startsWith('#') && !/^[-*>|]|^\d+\./.test(p));
	const longParas = paras.filter((p) => (p.match(/[.!?](\s|$)/g) || []).length > 3).length;
	if (longParas) warn(`akapity dłuższe niż 3 zdania: ${longParas}`);

	const sentences = paras.join(' ').split(/(?<=[.!?])\s+/);
	const longSent = sentences.filter((s) => s.split(/\s+/).length > 25).length;
	if (longSent) warn(`zdania dłuższe niż 25 słów: ${longSent}`);

	const seen = new Map();
	for (const s of sentences.map((x) => x.trim().toLowerCase()).filter((x) => x.split(/\s+/).length >= 5)) {
		seen.set(s, (seen.get(s) || 0) + 1);
	}
	const dup = [...seen.values()].filter((n) => n > 1).length;
	if (dup) err(`powtórzone zdania: ${dup}`);

	if (issues.length) {
		console.log(`\n${basename(file)}`);
		for (const [lvl, m] of issues) {
			console.log(`  ${lvl}: ${m}`);
			lvl === 'BŁĄD' ? errors++ : warnings++;
		}
	}
}

console.log(`\nPliki: ${files.length}. Błędy: ${errors}. Uwagi: ${warnings}.`);
if (strict && errors) process.exit(1);
