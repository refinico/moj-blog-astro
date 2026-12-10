/**
 * Dane strony /najlepsze-modele-ai-2026/ (porównanie modeli AI).
 *
 * Ceny: USD za 1M tokenów, stan na 8 grudnia 2026, z cenników dostawców.
 * Modele z otwartymi wagami: stawki dostawców hostujących z OpenRouter.
 * Pomiary: Artificial Analysis Intelligence Index v5 (odczyt 8.12.2026),
 * Arena (tekst 22.11.2026, WebDev 4.12.2026), OpenRouter Rankings (tydzień do 8.12.2026).
 *
 * Aktualizacja: liczby zmieniamy tylko tutaj. Tabela, wykres, kalkulator
 * i liczby w tekście strony czytają ten plik.
 */

export const STAN_NA = '8 grudnia 2026';
export const STAN_NA_ISO = '2026-12-08';

export type ProviderId =
	| 'google'
	| 'anthropic'
	| 'openai'
	| 'deepseek'
	| 'zai'
	| 'moonshot'
	| 'thinking'
	| 'meta'
	| 'nvidia';

export interface Provider {
	id: ProviderId;
	name: string;
	/** Cennik albo strona z ofertą modeli. */
	url: string;
	urlLabel: string;
	/** Mnożnik stawki w trybie wsadowym (Batch), gdy dostawca go publikuje. */
	batch?: number;
	/** Przypisy pod tabelą. */
	notes: string[];
}

export interface Price {
	/** Stawka do sortowania i kalkulatora. Przy widełkach: górna granica. */
	value: number;
	/** Dolna granica widełek, gdy cena zależy od dostawcy. */
	from?: number;
	/** Cena przybliżona. */
	approx?: boolean;
}

export interface AaScore {
	/** Poziom wysiłku z najwyższym wynikiem w zestawieniu (pusty, gdy model ma jeden wariant). */
	variant: string;
	/** Artificial Analysis Intelligence Index v5. */
	index: number;
	/** Koszt jednego zadania z Indeksu AA (USD). */
	costPerTask: number;
	/** Szybkość generowania (tokeny na sekundę). */
	speed: number;
}

export interface LongContext {
	/** Powyżej tylu tokenów wejścia obowiązuje wyższa stawka. */
	threshold: number;
	input: number;
	output: number;
	cacheRead?: number;
}

export interface Model {
	/** Kotwica wiersza: #model-<id>. */
	id: string;
	provider: ProviderId;
	name: string;
	/** Rola modelu w ofercie dostawcy. */
	tier: string;
	/** Liczba parametrów, gdy dostawca ją podaje. */
	params?: string;
	/** Data premiery (ISO). */
	released: string;
	context: string;
	contextTokens: number;
	input: Price | null;
	output: Price | null;
	/** Odczyt z pamięci podręcznej (cache), USD za 1M tokenów. */
	cacheRead: number | null;
	openWeights: boolean;
	license?: string;
	/** Darmowy próg u dostawcy. */
	free?: boolean;
	longContext?: LongContext;
	/** Ceny w godzinach szczytu (DeepSeek). */
	peak?: { input: number; output: number; cacheRead: number };
	/** Krótka uwaga pod nazwą modelu. */
	remark?: string;
	/** Skąd jest cena, gdy nie z cennika dostawcy. */
	priceUrl?: string;
	/** Strona modelu w Artificial Analysis (slug). */
	aaSlug?: string;
	aa: AaScore | null;
}

const OR = 'https://openrouter.ai';
const AA_MODEL = 'https://artificialanalysis.ai/models/';

export const PROVIDERS: Provider[] = [
	{
		id: 'google',
		name: 'Google',
		url: 'https://aistudio.google.com/docs/pricing',
		urlLabel: 'Cennik Gemini API',
		batch: 0.5,
		notes: [
			'Jedna stawka w całym oknie, bez progów długości promptu. Cena wyjścia obejmuje tokeny myślenia.',
			'Gemini 4 Argon kosztuje tyle co Carbon. Od 15 grudnia 2026 nie da się go wybrać w AI Studio, a zapytania API trafiają do Carbon.',
			'Darmowy próg mają Gemini 4 Hydrogen i Gemini 3.8 Flash.',
			'Gemini 4 Hydrogen ma cztery poziomy myślenia: low, medium, high i xhigh.',
		],
	},
	{
		id: 'anthropic',
		name: 'Anthropic',
		url: 'https://platform.claude.com/docs/en/about-claude/pricing',
		urlLabel: 'Cennik Claude API',
		batch: 0.5,
		notes: ['Opus 5.5 ma tryb szybki (fast mode) za 8 / 40 USD.'],
	},
	{
		id: 'openai',
		name: 'OpenAI',
		url: 'https://developers.openai.com/api/docs/pricing',
		urlLabel: 'Cennik OpenAI API',
		batch: 0.5,
		notes: ['Zapytania w tle są tańsze o 30% przy oknie 2 godzin i o 40% przy oknie 8 godzin.'],
	},
	{
		id: 'deepseek',
		name: 'DeepSeek',
		url: 'https://api-docs.deepseek.com/quick_start/pricing',
		urlLabel: 'Cennik DeepSeek API',
		notes: [
			'W tabeli stawki poza szczytem. Szczyt trwa od 1:00 do 4:00 i od 6:00 do 10:00 UTC w dni robocze. Weekendy i chińskie święta liczą się poza szczytem.',
			'Oba modele mają okno 1M i odpowiedź do 384K tokenów.',
		],
	},
	{
		id: 'zai',
		name: 'Z.ai (Zhipu AI)',
		url: 'https://docs.z.ai/guides/overview/pricing',
		urlLabel: 'Cennik Z.ai',
		notes: [
			'GLM-5.3 kosztuje tyle samo co GLM-5.4.',
			'Za darmo w API: GLM-4.7-Flash, GLM-4.5-Flash i GLM-4.6V-Flash.',
		],
	},
	{
		id: 'moonshot',
		name: 'Moonshot AI',
		url: 'https://platform.kimi.ai/docs/pricing/chat',
		urlLabel: 'Cennik Kimi API',
		batch: 0.6,
		notes: ['Modele K3 mają okno 1 048 576 tokenów.', 'Stawki Kimi K3.1 Pro według zestawienia Artificial Analysis.'],
	},
	{
		id: 'thinking',
		name: 'Thinking Machines',
		url: 'https://thinkingmachines.ai/news/inkling-2-mini/',
		urlLabel: 'Ogłoszenie Inkling 2 Mini',
		notes: ['Wagi Inkling 2 Mini są na Hugging Face. Modele można też uruchamiać i dostrajać w usłudze Tinker.'],
	},
	{
		id: 'meta',
		name: 'Meta',
		url: 'https://research.meta.ai/blog/muse-spark-open',
		urlLabel: 'Ogłoszenie Muse Spark Open',
		notes: [
			'Ceny modeli z otwartymi wagami zależą od dostawcy hostującego. W tabeli stawki z OpenRouter.',
			'Przy Llama 4 Scout sprawdzamy limit okna u wybranego dostawcy.',
		],
	},
	{
		id: 'nvidia',
		name: 'Nvidia',
		url: 'https://build.nvidia.com/',
		urlLabel: 'Katalog modeli Nvidia',
		notes: ['Modele zoptymalizowane pod infrastrukturę Nvidii (NIM). W tabeli najniższe stawki u dostawców chmurowych.'],
	},
];

export const MODELS: Model[] = [
	// Google
	{
		id: 'gemini-4-carbon',
		provider: 'google',
		name: 'Gemini 4 Carbon',
		tier: 'Flagowiec',
		released: '2026-10-28',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 4 },
		output: { value: 20 },
		cacheRead: 0.2,
		openWeights: false,
		remark: 'w tej cenie także Gemini 4 Argon',
		aaSlug: 'gemini-4-carbon',
		aa: { variant: 'High', index: 60.1, costPerTask: 7.76, speed: 58 },
	},
	{
		id: 'gemini-4-neon',
		provider: 'google',
		name: 'Gemini 4 Neon',
		tier: 'Szybki pro',
		released: '2026-11-18',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 3 },
		output: { value: 15 },
		cacheRead: 0.15,
		openWeights: false,
		aaSlug: 'gemini-4-neon',
		aa: { variant: 'Xhigh', index: 61.5, costPerTask: 6.44, speed: 91 },
	},
	{
		id: 'gemini-4-hydrogen',
		provider: 'google',
		name: 'Gemini 4 Hydrogen',
		tier: 'Koń roboczy',
		released: '2026-11-12',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 1.5 },
		output: { value: 7.5 },
		cacheRead: 0.075,
		openWeights: false,
		free: true,
		aaSlug: 'gemini-4-hydrogen',
		aa: { variant: 'Xhigh', index: 54.1, costPerTask: 3.16, speed: 170 },
	},
	{
		id: 'gemini-3-8-flash',
		provider: 'google',
		name: 'Gemini 3.8 Flash',
		tier: 'Budżetowy',
		released: '2026-09-02',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 0.75 },
		output: { value: 3.75 },
		cacheRead: 0.075,
		openWeights: false,
		free: true,
		remark: 'od 1.01.2027: 1,50 / 7,50 USD',
		aaSlug: 'gemini-3-8-flash',
		aa: null,
	},
	// Anthropic
	{
		id: 'claude-fable-5-2',
		provider: 'anthropic',
		name: 'Claude Fable 5.2',
		tier: 'Flagowiec',
		released: '2026-11-09',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 8 },
		output: { value: 40 },
		cacheRead: 0.2,
		openWeights: false,
		aaSlug: 'claude-fable-5-2',
		aa: { variant: 'Max', index: 64.8, costPerTask: 26.54, speed: 111 },
	},
	{
		id: 'claude-opus-5-5',
		provider: 'anthropic',
		name: 'Claude Opus 5.5',
		tier: 'Agenci i kod',
		released: '2026-09-22',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 4 },
		output: { value: 20 },
		cacheRead: 0.2,
		openWeights: false,
		aaSlug: 'claude-opus-5-5',
		aa: { variant: 'Max', index: 59.1, costPerTask: 10.04, speed: 117 },
	},
	{
		id: 'claude-sonnet-5-5',
		provider: 'anthropic',
		name: 'Claude Sonnet 5.5',
		tier: 'Balans',
		released: '2026-09-28',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 2 },
		output: { value: 10 },
		cacheRead: 0.1,
		openWeights: false,
		aaSlug: 'claude-sonnet-5-5',
		aa: { variant: 'Max', index: 54.7, costPerTask: 10.02, speed: 142 },
	},
	{
		id: 'claude-haiku-5-5',
		provider: 'anthropic',
		name: 'Claude Haiku 5.5',
		tier: 'Budżetowy',
		released: '2026-10-07',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 0.1 },
		output: { value: 0.5 },
		cacheRead: 0.01,
		openWeights: false,
		longContext: { threshold: 100_000, input: 0.5, output: 2.5 },
		remark: 'powyżej 100K tokenów promptu: 0,50 / 2,50 USD',
		aaSlug: 'claude-haiku-5-5',
		aa: { variant: 'Max', index: 36.5, costPerTask: 0.41, speed: 254 },
	},
	// OpenAI
	{
		id: 'gpt-6-2-astra',
		provider: 'openai',
		name: 'GPT-6.2 Astra',
		tier: 'Flagowiec',
		released: '2026-11-17',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 8 },
		output: { value: 40 },
		cacheRead: 0.4,
		openWeights: false,
		longContext: { threshold: 272_000, input: 16, output: 60, cacheRead: 0.8 },
		remark: 'powyżej 272K tokenów wejścia: 16 / 60 USD',
		aaSlug: 'gpt-6-2-astra',
		aa: { variant: 'Max', index: 62.2, costPerTask: 4.0, speed: 40 },
	},
	{
		id: 'gpt-6-2-sol',
		provider: 'openai',
		name: 'GPT-6.2 Sol',
		tier: 'Codzienna praca',
		released: '2026-11-17',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 2 },
		output: { value: 10 },
		cacheRead: 0.1,
		openWeights: false,
		longContext: { threshold: 272_000, input: 4, output: 15, cacheRead: 0.2 },
		remark: 'powyżej 272K tokenów wejścia: 4 / 15 USD',
		aaSlug: 'gpt-6-2-sol',
		aa: { variant: 'Max', index: 57.3, costPerTask: 1.01, speed: 61 },
	},
	{
		id: 'gpt-6-1-terra',
		provider: 'openai',
		name: 'GPT-6.1 Terra',
		tier: 'Szybki, z wizją',
		released: '2026-10-26',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 1 },
		output: { value: 5 },
		cacheRead: 0.05,
		openWeights: false,
		longContext: { threshold: 272_000, input: 2, output: 7.5, cacheRead: 0.1 },
		remark: 'powyżej 272K tokenów wejścia: 2 / 7,50 USD',
		aaSlug: 'gpt-6-1-terra',
		aa: { variant: 'Max', index: 51.4, costPerTask: 0.96, speed: 60 },
	},
	// DeepSeek
	{
		id: 'deepseek-v4-pro',
		provider: 'deepseek',
		name: 'DeepSeek-V4-Pro',
		tier: 'Duży model',
		params: '1,6 bln parametrów',
		released: '2026-08-13',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 0.66 },
		output: { value: 1.98 },
		cacheRead: 0.022,
		openWeights: true,
		peak: { input: 1.32, output: 3.96, cacheRead: 0.044 },
		remark: 'w szczycie: 1,32 / 3,96 USD',
		aaSlug: 'deepseek-v4-pro',
		aa: { variant: 'Max', index: 23.1, costPerTask: 1.77, speed: 91 },
	},
	{
		id: 'deepseek-v4-1-flash',
		provider: 'deepseek',
		name: 'DeepSeek-V4.1-Flash',
		tier: 'Masowe zadania',
		params: '552 mld parametrów',
		released: '2026-10-17',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 0.15 },
		output: { value: 0.6 },
		cacheRead: 0.003,
		openWeights: true,
		peak: { input: 0.3, output: 1.2, cacheRead: 0.006 },
		remark: 'w szczycie: 0,30 / 1,20 USD',
		aaSlug: 'deepseek-v4-1-flash-1017',
		aa: { variant: 'Max', index: 32.4, costPerTask: 0.6, speed: 202 },
	},
	// Z.ai
	{
		id: 'glm-5-4',
		provider: 'zai',
		name: 'GLM-5.4',
		tier: 'Uniwersalny',
		released: '2026-12-02',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 1.4 },
		output: { value: 4.4 },
		cacheRead: 0.26,
		openWeights: false,
		aaSlug: 'glm-5-4',
		aa: { variant: 'Max', index: 41.7, costPerTask: 5.08, speed: 98 },
	},
	{
		id: 'glm-5-3-flash',
		provider: 'zai',
		name: 'GLM-5.3-Flash',
		tier: 'Budżetowy',
		released: '2026-08-26',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 0.15 },
		output: { value: 0.5 },
		cacheRead: 0.03,
		openWeights: true,
		aaSlug: 'glm-5-3-flash',
		aa: { variant: 'Max', index: 27.7, costPerTask: 0.58, speed: 57 },
	},
	// Moonshot AI
	{
		id: 'kimi-k3-1-pro',
		provider: 'moonshot',
		name: 'Kimi K3.1 Pro',
		tier: 'Agenci i kod',
		params: '2,8 bln parametrów',
		released: '2026-10-23',
		context: '1M',
		contextTokens: 1_048_576,
		input: { value: 2 },
		output: { value: 10 },
		cacheRead: 0.2,
		openWeights: true,
		priceUrl: `${AA_MODEL}kimi-k3-1-pro`,
		aaSlug: 'kimi-k3-1-pro',
		aa: { variant: '', index: 46.6, costPerTask: 3.68, speed: 33 },
	},
	{
		id: 'kimi-k3',
		provider: 'moonshot',
		name: 'Kimi K3',
		tier: 'Poprzednia generacja',
		params: '2,8 bln / 104 mld aktywnych',
		released: '2026-07-16',
		context: '1M',
		contextTokens: 1_048_576,
		input: { value: 3 },
		output: { value: 15 },
		cacheRead: 0.3,
		openWeights: true,
		license: 'Kimi K3 License',
		remark: 'Indeks AA tylko dla poziomu Low (tabela wysiłku niżej)',
		aaSlug: 'kimi-k3',
		aa: null,
	},
	// Thinking Machines
	{
		id: 'inkling-2-small',
		provider: 'thinking',
		name: 'Inkling 2 Small',
		tier: 'Uniwersalny',
		params: '594 mld / 17 mld aktywnych',
		released: '2026-11-05',
		context: '1M',
		contextTokens: 1_024_000,
		input: { value: 0.3 },
		output: { value: 1 },
		cacheRead: 0.03,
		openWeights: true,
		remark: 'stawka w API Tinker (beta)',
		priceUrl: `${OR}/thinkingmachines/inkling-2-small`,
		aaSlug: 'inkling-2-small',
		aa: { variant: '', index: 30.7, costPerTask: 1.18, speed: 116 },
	},
	{
		id: 'inkling-2-mini',
		provider: 'thinking',
		name: 'Inkling 2 Mini',
		tier: 'Lekki, lokalny',
		params: '26,4 mld / 3,4 mld aktywnych',
		released: '2026-11-20',
		context: '1M',
		contextTokens: 1_024_000,
		input: { from: 0.02, value: 0.15 },
		output: { from: 0.1, value: 0.6 },
		cacheRead: null,
		openWeights: true,
		license: 'Apache 2.0',
		remark: 'widełki u dostawców z OpenRouter',
		priceUrl: `${OR}/thinkingmachines/inkling-2-mini`,
		aaSlug: 'inkling-2-mini',
		aa: { variant: '', index: 20.1, costPerTask: 0.59, speed: 172 },
	},
	{
		id: 'inkling',
		provider: 'thinking',
		name: 'Inkling (1. gen.)',
		tier: 'Poprzednia generacja',
		params: '975 mld parametrów',
		released: '2026-07-15',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 1, approx: true },
		output: { value: 4.05, approx: true },
		cacheRead: null,
		openWeights: true,
		priceUrl: `${OR}/thinkingmachines/inkling`,
		aaSlug: 'inkling',
		aa: { variant: 'Xhigh', index: 12.5, costPerTask: 1.35, speed: 90 },
	},
	// Meta
	{
		id: 'muse-spark-open',
		provider: 'meta',
		name: 'Muse Spark Open',
		tier: 'Uniwersalny',
		params: '816 mld / 42 mld aktywnych',
		released: '2026-10-15',
		context: '1M',
		contextTokens: 1_048_576,
		input: { value: 1.25 },
		output: { value: 4.25 },
		cacheRead: null,
		openWeights: true,
		license: 'Muse Model License',
		priceUrl: `${OR}/meta/muse-spark-open`,
		aaSlug: 'muse-spark-open',
		aa: { variant: 'Xhigh', index: 24.9, costPerTask: 1.77, speed: 208 },
	},
	{
		id: 'llama-4-maverick',
		provider: 'meta',
		name: 'Llama 4 Maverick',
		tier: 'Uniwersalny',
		params: '400 mld parametrów',
		released: '2025-04-05',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 0.35 },
		output: { from: 1, value: 1.15 },
		cacheRead: null,
		openWeights: true,
		priceUrl: `${OR}/meta-llama/llama-4-maverick`,
		aaSlug: 'llama-4-maverick',
		aa: null,
	},
	{
		id: 'llama-4-scout',
		provider: 'meta',
		name: 'Llama 4 Scout',
		tier: 'Bardzo długi kontekst',
		released: '2025-04-05',
		context: '10M',
		contextTokens: 10_000_000,
		input: { from: 0.08, value: 0.25 },
		output: { from: 0.24, value: 0.7 },
		cacheRead: null,
		openWeights: true,
		priceUrl: `${OR}/meta-llama/llama-4-scout`,
		aaSlug: 'llama-4-scout',
		aa: null,
	},
	// Nvidia
	{
		id: 'nemotron-3-ultra',
		provider: 'nvidia',
		name: 'Nemotron 3 Ultra',
		tier: 'Duży model',
		params: '550 mld / 55 mld aktywnych',
		released: '2026-06-04',
		context: '262K',
		contextTokens: 262_144,
		input: { value: 0.5 },
		output: { value: 2.2 },
		cacheRead: null,
		openWeights: true,
		priceUrl: `${OR}/nvidia/nemotron-3-ultra-550b-a55b`,
		aaSlug: 'nemotron-3-ultra-550b-a55b',
		aa: { variant: 'Reasoning', index: 11.8, costPerTask: 2.5, speed: 178 },
	},
	{
		id: 'nemotron-3-5-super-vl',
		provider: 'nvidia',
		name: 'Nemotron 3.5 Super VL',
		tier: 'Tekst i obraz',
		params: '120 mld / 12 mld aktywnych',
		released: '2026-10-15',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 0.15 },
		output: { value: 0.5 },
		cacheRead: null,
		openWeights: true,
		priceUrl: `${OR}/nvidia/nemotron-3.5-super-vl`,
		aaSlug: 'nemotron-3-5-super-vl',
		aa: { variant: '', index: 13.6, costPerTask: 0.51, speed: 335 },
	},
];

/** Pojedyncze wyniki testów z Indeksu AA v5 cytowane w tekście (w procentach). */
export const HIGHLIGHTS = {
	/** Kimi K3.1 Pro w Terminal-Bench 4.0: najwyższy wynik w zestawieniu AA. */
	kimiTerminalBench: 67.2,
	/** Claude Fable 5.2 (Max) w HLE-Diamond. */
	fableHleDiamond: 80.2,
};

/** Ten sam model na różnych poziomach wysiłku (Artificial Analysis, Indeks v5). */
export const EFFORT_LEVELS = ['Low', 'Medium', 'High', 'Xhigh', 'Max'] as const;

/** Data odczytu wierszy DeepSeek i Kimi, dopisanych po odczycie z 8 grudnia (wyniki pozostałych sprawdzone ponownie, bez zmian). */
export const EFFORT_ADDED_AT = '11 grudnia 2026';

/**
 * Komórka tabeli wysiłku:
 * - { index, cost }: wynik w Indeksie AA i koszt zadania,
 * - null: tego poziomu nie ma w zestawieniu AA ("brak"),
 * - { unscored: true }: poziom jest, ale AA nie podaje dla niego wyniku w Indeksie v5 ("b.d.").
 */
export type EffortStep = { index: number; cost: number } | { unscored: true } | null;

export interface EffortRow {
	id: string;
	name: string;
	/** Krótka uwaga pod nazwą modelu. */
	note?: string;
	/** Wariant bez myślenia (Non-reasoning), jeśli AA go mierzy. */
	nonReasoning?: EffortStep;
	/** Kolejność jak w EFFORT_LEVELS. Pusta tablica przy modelu z jednym wariantem. */
	steps: EffortStep[];
	/** Model z jednym wariantem, bez wyboru poziomu wysiłku. */
	single?: { index: number; cost: number };
}

export const EFFORT: EffortRow[] = [
	{
		id: 'claude-fable-5-2',
		name: 'Claude Fable 5.2',
		steps: [
			{ index: 53.9, cost: 3.1 },
			{ index: 56.3, cost: 3.8 },
			{ index: 61.9, cost: 9.08 },
			{ index: 62.2, cost: 14.83 },
			{ index: 64.8, cost: 26.54 },
		],
	},
	{
		id: 'gpt-6-2-astra',
		name: 'GPT-6.2 Astra',
		steps: [
			{ index: 45.7, cost: 0.66 },
			{ index: 57.0, cost: 1.62 },
			{ index: 60.3, cost: 2.07 },
			{ index: 61.8, cost: 2.52 },
			{ index: 62.2, cost: 4.0 },
		],
	},
	{
		id: 'claude-opus-5-5',
		name: 'Claude Opus 5.5',
		steps: [
			{ index: 34.8, cost: 0.98 },
			{ index: 48.3, cost: 2.45 },
			{ index: 51.8, cost: 3.46 },
			{ index: 57.5, cost: 6.05 },
			{ index: 59.1, cost: 10.04 },
		],
	},
	{
		id: 'gpt-6-2-sol',
		name: 'GPT-6.2 Sol',
		steps: [
			{ index: 40.6, cost: 0.18 },
			{ index: 52.4, cost: 0.41 },
			{ index: 54.8, cost: 0.56 },
			{ index: 55.6, cost: 0.65 },
			{ index: 57.3, cost: 1.01 },
		],
	},
	{
		id: 'claude-sonnet-5-5',
		name: 'Claude Sonnet 5.5',
		steps: [
			{ index: 25.6, cost: 0.51 },
			{ index: 30.9, cost: 0.78 },
			{ index: 41.5, cost: 1.64 },
			{ index: 49.9, cost: 4.09 },
			{ index: 54.7, cost: 10.02 },
		],
	},
	{
		id: 'gemini-4-hydrogen',
		name: 'Gemini 4 Hydrogen',
		steps: [
			{ index: 26.9, cost: 0.37 },
			{ index: 41.1, cost: 0.8 },
			{ index: 51.0, cost: 1.87 },
			{ index: 54.1, cost: 3.16 },
			null,
		],
	},
	{
		id: 'deepseek-v4-1-flash',
		name: 'DeepSeek-V4.1-Flash',
		nonReasoning: { index: 18.5, cost: 0.43 },
		steps: [null, null, { index: 28.7, cost: 0.46 }, null, { index: 32.4, cost: 0.6 }],
	},
	{
		id: 'deepseek-v4-pro',
		name: 'DeepSeek-V4-Pro',
		nonReasoning: { index: 12.6, cost: 0.98 },
		steps: [null, null, { index: 20.8, cost: 0.85 }, null, { index: 23.1, cost: 1.77 }],
	},
	{
		id: 'kimi-k3-1-pro',
		name: 'Kimi K3.1 Pro',
		note: 'jeden wariant, bez wyboru poziomu wysiłku',
		steps: [],
		single: { index: 46.6, cost: 3.68 },
	},
	{
		id: 'kimi-k3',
		name: 'Kimi K3',
		note: 'wycofany z rankingu AA',
		steps: [{ index: 17.4, cost: 2.37 }, null, null, null, { unscored: true }],
	},
];

export interface RankRow {
	name: string;
	value: string;
	/** Kotwica do wiersza tabeli, gdy model jest w zestawieniu. */
	modelId?: string;
}

export interface Ranking {
	id: string;
	title: string;
	what: string;
	date: string;
	url: string;
	rows: RankRow[];
}

export const RANKINGS: Ranking[] = [
	{
		id: 'aa',
		title: 'Artificial Analysis: Indeks v5',
		what: 'Punkty w 9 testach, najlepszy wariant modelu',
		date: '8 grudnia 2026',
		url: 'https://artificialanalysis.ai/leaderboards/models',
		rows: [
			{ name: 'Claude Fable 5.2 (Max)', value: '64,8', modelId: 'claude-fable-5-2' },
			{ name: 'GPT-6.2 Astra (Max)', value: '62,2', modelId: 'gpt-6-2-astra' },
			{ name: 'Gemini 4 Neon (Xhigh)', value: '61,5', modelId: 'gemini-4-neon' },
			{ name: 'Gemini 4 Carbon (High)', value: '60,1', modelId: 'gemini-4-carbon' },
			{ name: 'Claude Opus 5.5 (Max)', value: '59,1', modelId: 'claude-opus-5-5' },
			{ name: 'GPT-6.2 Sol (Max)', value: '57,3', modelId: 'gpt-6-2-sol' },
			{ name: 'Claude Sonnet 5.5 (Max)', value: '54,7', modelId: 'claude-sonnet-5-5' },
			{ name: 'Gemini 4 Hydrogen (Xhigh)', value: '54,1', modelId: 'gemini-4-hydrogen' },
		],
	},
	{
		id: 'arena-text',
		title: 'Arena: tekst',
		what: 'Głosy ludzi w ślepych pojedynkach',
		date: '22 listopada 2026',
		url: 'https://arena.ai/leaderboard/text',
		rows: [
			{ name: 'Gemini 4 Carbon (High)', value: '1527', modelId: 'gemini-4-carbon' },
			{ name: 'Gemini 4 Argon (High)', value: '1520', modelId: 'gemini-4-carbon' },
			{ name: 'Gemini 4 Neon (xHigh)', value: '1512', modelId: 'gemini-4-neon' },
			{ name: 'Muse Wonder (Max), Meta', value: '1512' },
			{ name: 'Claude Opus 5.5 (High)', value: '1507', modelId: 'claude-opus-5-5' },
			{ name: 'Claude Fable 5 (High)', value: '1504' },
			{ name: 'Claude Opus 4.6 (High)', value: '1503' },
			{ name: 'Claude Fable 5.2 (Max)', value: '1502', modelId: 'claude-fable-5-2' },
		],
	},
	{
		id: 'arena-webdev',
		title: 'Arena: WebDev',
		what: 'Głosy ludzi przy budowie stron i aplikacji',
		date: '4 grudnia 2026',
		url: 'https://arena.ai/leaderboard/code/webdev',
		rows: [
			{ name: 'Claude Opus 5.5 (Max)', value: '1818', modelId: 'claude-opus-5-5' },
			{ name: 'Claude Fable 5.2 (xHigh)', value: '1818', modelId: 'claude-fable-5-2' },
			{ name: 'Claude Sonnet 5.5 (xHigh)', value: '1772', modelId: 'claude-sonnet-5-5' },
			{ name: 'GPT-6.2 Astra (Max)', value: '1771', modelId: 'gpt-6-2-astra' },
			{ name: 'GPT-6 Astra (Max)', value: '1763' },
			{ name: 'Gemini 4 Carbon (High)', value: '1759', modelId: 'gemini-4-carbon' },
			{ name: 'Gemini 4 Neon (xHigh)', value: '1759', modelId: 'gemini-4-neon' },
			{ name: 'GPT-6.2 Sol (Max)', value: '1752', modelId: 'gpt-6-2-sol' },
		],
	},
	{
		id: 'openrouter',
		title: 'OpenRouter: użycie',
		what: 'Tokeny w ostatnim tygodniu',
		date: 'tydzień do 8 grudnia 2026',
		url: 'https://openrouter.ai/rankings',
		rows: [
			{ name: 'DeepSeek V4.1 Flash 1017', value: '85,9 bln', modelId: 'deepseek-v4-1-flash' },
			{ name: 'DeepSeek V4.1 Flash', value: '13,3 bln', modelId: 'deepseek-v4-1-flash' },
			{ name: 'GLM 5.3 Flash', value: '12 bln', modelId: 'glm-5-3-flash' },
			{ name: 'Hy4 Flash (Tencent)', value: '10,7 bln' },
			{ name: 'Claude Opus 5.5', value: '9,21 bln', modelId: 'claude-opus-5-5' },
			{ name: 'GPT-6 Luna', value: '7,42 bln' },
			{ name: 'Kimi K3.1 Pro', value: '4,78 bln', modelId: 'kimi-k3-1-pro' },
			{ name: 'MiniMax M3.1 Flash', value: '4,76 bln' },
		],
	},
];

export interface MeasureSource {
	name: string;
	what: string;
	watch: string;
	links: { label: string; url: string }[];
}

export const MEASURES: MeasureSource[] = [
	{
		name: 'Artificial Analysis',
		what: 'Indeks inteligencji v5: 9 testów w czterech obszarach (praca z wiedzą, kod, nauka, wiedza ogólna). Do tego koszt i czas jednego zadania oraz szybkość.',
		watch: '60% Indeksu opiera się na testach z prywatnymi pytaniami, więc trudniej je „wykuć”. Wynik zależy od poziomu wysiłku modelu.',
		links: [
			{ label: 'Ranking', url: 'https://artificialanalysis.ai/leaderboards/models' },
			{ label: 'Metodologia', url: 'https://artificialanalysis.ai/methodology/intelligence-benchmarking' },
			{ label: 'Opis Indeksu v5', url: 'https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5' },
		],
	},
	{
		name: 'Arena (dawniej LMArena)',
		what: 'Ślepe pojedynki: ludzie wybierają lepszą z dwóch odpowiedzi. Osobne rankingi dla tekstu, WebDev, wizji i agentów.',
		watch: 'Mierzy preferencje, nie poprawność. Kilka punktów różnicy to często remis.',
		links: [
			{ label: 'Tekst', url: 'https://arena.ai/leaderboard/text' },
			{ label: 'WebDev', url: 'https://arena.ai/leaderboard/code/webdev' },
		],
	},
	{
		name: 'OpenRouter Rankings',
		what: 'Zużycie tokenów w tygodniu, czyli które modele naprawdę pracują w aplikacjach.',
		watch: 'Popularność to nie jakość. Liczy tylko ruch przez OpenRouter, razem z darmowymi wersjami modeli.',
		links: [{ label: 'Ranking', url: 'https://openrouter.ai/rankings' }],
	},
	{
		name: 'SWE-bench i SWE-Bench Pro',
		what: 'Naprawa prawdziwych zgłoszeń z repozytoriów na GitHubie.',
		watch: 'Wynik zależy od harnessu, czyli narzędzi i pętli wokół modelu. Porównujemy wyniki z tym samym harnessem.',
		links: [
			{ label: 'SWE-bench', url: 'https://www.swebench.com/' },
			{ label: 'SWE-Bench Pro (Scale)', url: 'https://labs.scale.com/leaderboard/swe_bench_pro' },
		],
	},
	{
		name: 'Terminal-Bench',
		what: 'Zadania agenta w terminalu: instalacje, skrypty, debugowanie.',
		watch: 'Wersje testu się zmieniają (w Indeksie AA jest wersja 4.0). Porównujemy wyniki z tej samej wersji.',
		links: [{ label: 'Terminal-Bench', url: 'https://www.tbench.ai/' }],
	},
	{
		name: 'ARC Prize (ARC-AGI)',
		what: 'Rozumowanie na nowych łamigłówkach, których model nie mógł widzieć, z kosztem na zadanie.',
		watch: 'Mierzy uogólnianie, a nie wiedzę biznesową czy pisanie.',
		links: [{ label: 'Ranking', url: 'https://arcprize.org/leaderboard' }],
	},
	{
		name: "Humanity's Last Exam",
		what: 'Bardzo trudne pytania eksperckie z wielu dziedzin.',
		watch: 'Wersja Diamond wchodzi do Indeksu AA, więc nie liczymy jej podwójnie przy porównaniach.',
		links: [{ label: 'Strona testu', url: 'https://lastexam.ai/' }],
	},
	{
		name: 'METR',
		what: 'Jak długie zadania, liczone czasem pracy człowieka, agent kończy z 50% skutecznością.',
		watch: 'Pomiarów jest mało, a przedziały niepewności są szerokie. Patrzymy na trend, nie na pojedynczy punkt.',
		links: [{ label: 'METR', url: 'https://metr.org/' }],
	},
	{
		name: 'Epoch AI',
		what: 'Niezależne uruchomienia wielu benchmarków i trendy w czasie.',
		watch: 'Dobre do pytania „jak szybko to rośnie”, słabsze do wyboru modelu na jutro.',
		links: [{ label: 'Benchmarking Hub', url: 'https://epoch.ai/benchmarks' }],
	},
	{
		name: 'Vals AI',
		what: 'Testy branżowe, m.in. prawo, finanse i podatki.',
		watch: 'Bliżej realnej pracy, ale część zestawień obejmuje tylko wybrane modele.',
		links: [{ label: 'Benchmarki', url: 'https://www.vals.ai/benchmarks' }],
	},
	{
		name: 'Po polsku',
		what: 'LLMzSzŁ (polskie egzaminy szkolne), PLCC (kompetencje językowe i kulturowe) i Open PL LLM Leaderboard od SpeakLeash.',
		watch: 'Polskie zestawienia odświeżają się rzadziej niż globalne. Sprawdzamy datę i to, czy nowe modele w ogóle są na liście.',
		links: [
			{ label: 'LLMzSzŁ (arXiv)', url: 'https://arxiv.org/abs/2501.02266' },
			{ label: 'PLCC (arXiv)', url: 'https://arxiv.org/abs/2503.00995' },
			{ label: 'Open PL LLM Leaderboard', url: 'https://huggingface.co/spaces/speakleash/open_pl_llm_leaderboard' },
		],
	},
];

/* ---------- Pomocnicze ---------- */

export function provider(id: ProviderId): Provider {
	const found = PROVIDERS.find((p) => p.id === id);
	if (!found) throw new Error(`Brak dostawcy: ${id}`);
	return found;
}

export function model(id: string): Model {
	const found = MODELS.find((m) => m.id === id);
	if (!found) throw new Error(`Brak modelu: ${id}`);
	return found;
}

/** Numer przypisu dostawcy (kolejność jak w PROVIDERS). */
export function footnote(id: ProviderId): number {
	return PROVIDERS.findIndex((p) => p.id === id) + 1;
}

/** Liczba po polsku: przecinek dziesiętny, spacja w tysiącach. */
export function pl(value: number, digits = 1): string {
	return value.toLocaleString('pl-PL', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

/** Stawka w USD: 4,00 · 0,15 · 0,075 · 0,003. */
export function usd(value: number): string {
	if (value >= 1) return pl(value, 2);
	const fixed = value.toFixed(3).replace(/0$/, '');
	return fixed.replace('.', ',');
}

export function priceLabel(price: Price | null): string {
	if (!price) return 'b.d.';
	const core = price.from != null ? `${usd(price.from)} do ${usd(price.value)}` : usd(price.value);
	return price.approx ? `~${core}` : core;
}

/** Data premiery: 17.11.2026. */
export function releaseLabel(iso: string): string {
	const [y, m, d] = iso.split('-');
	return `${d}.${m}.${y}`;
}

export function priceUrl(m: Model): string {
	return m.priceUrl ?? provider(m.provider).url;
}

export function aaUrl(m: Model): string | null {
	return m.aaSlug ? `${AA_MODEL}${m.aaSlug}` : null;
}

/** Dane dla kalkulatora (w przeglądarce). */
export function calculatorData() {
	return MODELS.filter((m) => m.input && m.output).map((m) => ({
		id: m.id,
		name: m.name,
		provider: provider(m.provider).name,
		input: m.input!.value,
		output: m.output!.value,
		approx: Boolean(m.input!.from != null || m.output!.from != null || m.input!.approx),
		cacheRead: m.cacheRead,
		contextTokens: m.contextTokens,
		long: m.longContext ?? null,
		peak: m.peak ?? null,
		batch: provider(m.provider).batch ?? null,
		aa: m.aa ? m.aa.index : null,
	}));
}

export type CalculatorModel = ReturnType<typeof calculatorData>[number];
