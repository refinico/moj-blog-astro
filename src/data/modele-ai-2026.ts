/**
 * Dane strony /najlepsze-modele-ai-2026/ (porównanie modeli AI).
 *
 * Ceny: USD za 1M tokenów, stan na 30 grudnia 2026, z cenników dostawców.
 * Modele z otwartymi wagami: stawki dostawców hostujących z OpenRouter.
 * Pomiary: Artificial Analysis Intelligence Index v5.1 (odczyt 30.12.2026),
 * Arena (tekst 28.12.2026, WebDev 29.12.2026), OpenRouter Rankings (tydzień do 29.12.2026).
 *
 * Aktualizacja: liczby zmieniamy tylko tutaj. Tabela, wykres, kalkulator
 * i liczby w tekście strony czytają ten plik. Punktów z różnych wersji Indeksu AA nie mieszamy.
 */

export const STAN_NA = '30 grudnia 2026';
export const STAN_NA_ISO = '2026-12-30';

export type ProviderId =
	| 'google'
	| 'anthropic'
	| 'openai'
	| 'mistral'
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
	/** Artificial Analysis Intelligence Index v5.1. */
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
	/** Okno u dostawców hostujących, gdy krótsze niż w specyfikacji. Bierze je kalkulator. */
	providerContext?: number;
	input: Price | null;
	output: Price | null;
	/** Odczyt z pamięci podręcznej (cache), USD za 1M tokenów. */
	cacheRead: number | null;
	openWeights: boolean;
	license?: string;
	/** Darmowy próg u dostawcy. */
	free?: boolean;
	/** Model bez trybu wsadowego, choć dostawca go ma dla innych modeli. */
	noBatch?: boolean;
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
	/** Tokeny na sekundę z AA, gdy model nie ma wyniku w Indeksie v5.1. */
	speed?: number;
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
			'Gemini Helium kosztuje tyle samo co Gemini 4 Hydrogen i ma pięć poziomów myślenia: minimal, low, medium, high i xhigh.',
			'Gemini 4 Argon wycofano 15 grudnia 2026. Zapytania z istniejących projektów trafiają do Carbon i są liczone po jego stawkach.',
			'Darmowy próg mają Gemini Helium, Gemini 4 Hydrogen i Gemini 3.8 Flash.',
		],
	},
	{
		id: 'anthropic',
		name: 'Anthropic',
		url: 'https://platform.claude.com/docs/en/about-claude/pricing',
		urlLabel: 'Cennik Claude API',
		batch: 0.5,
		notes: ['Opus 5.6 ma tryb szybki (fast mode) za 8 / 40 USD.', 'W Opus 5.6, Sonnet 5.6 i Fable 5.2 nie da się wyłączyć myślenia.'],
	},
	{
		id: 'openai',
		name: 'OpenAI',
		url: 'https://developers.openai.com/api/docs/pricing',
		urlLabel: 'Cennik OpenAI API',
		batch: 0.5,
		notes: [
			'Powyżej 272K tokenów wejścia wyższa stawka obejmuje całe zapytanie, a nie tylko nadwyżkę.',
			'GPT-6.2 Astra, poprzednik 6.3 Astra, ma w cenniku tę samą stawkę.',
			'Zapytania w tle są tańsze o 30% przy oknie 2 godzin i o 40% przy oknie 8 godzin.',
		],
	},
	{
		id: 'mistral',
		name: 'Mistral AI',
		url: 'https://mistral.ai/pricing/api/',
		urlLabel: 'Cennik Mistral API',
		notes: [
			'Mistral 5 Flash i Nano to wersje preview z 17 grudnia 2026, trenowane wstępnie razem z Nvidią.',
			'Według Mistrala ich licencja (zmodyfikowana MIT) pozwala na darmowe użycie, chyba że ktoś dużo na modelu zarabia, jak firmy hostujące i duże przedsiębiorstwa.',
			'Przetwarzanie w wybranym regionie, także w UE, jest droższe o 10%.',
		],
	},
	{
		id: 'deepseek',
		name: 'DeepSeek',
		url: 'https://api-docs.deepseek.com/quick_start/pricing',
		urlLabel: 'Cennik DeepSeek API',
		notes: [
			'W tabeli stawki poza szczytem. Szczyt trwa od 1:00 do 4:00 i od 6:00 do 10:00 UTC w dni robocze. Weekendy i chińskie święta liczą się poza szczytem.',
			'Pod nazwą deepseek-flash działa od 14 grudnia 2026 wersja 1214. Nazwa w API i ceny zostały bez zmian.',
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
		notes: [
			'Modele K3 mają okno 1 048 576 tokenów.',
			'Stawka Kimi K3.2 Flash pochodzi z dokumentacji Kimi, a Kimi K3.1 Pro z zestawienia Artificial Analysis.',
			'Tryb wsadowy (60% stawki) mają K3.1 Pro i K3, a K3.2 Flash nie.',
		],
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
			'U dostawców okno Llama 4 bywa krótsze niż w specyfikacji. Kalkulator bierze limit dostawców.',
		],
	},
	{
		id: 'nvidia',
		name: 'Nvidia',
		url: 'https://build.nvidia.com/',
		urlLabel: 'Katalog modeli Nvidia',
		notes: ['Modele zoptymalizowane pod infrastrukturę Nvidii (NIM). W tabeli widełki stawek u dostawców z OpenRouter.'],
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
		aaSlug: 'gemini-4-carbon',
		aa: { variant: 'High', index: 55.3, costPerTask: 8.75, speed: 69 },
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
		aa: { variant: 'Xhigh', index: 59.4, costPerTask: 10.81, speed: 105 },
	},
	{
		id: 'gemini-helium',
		provider: 'google',
		name: 'Gemini Helium',
		tier: 'Koń roboczy',
		released: '2026-12-18',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 1.5 },
		output: { value: 7.5 },
		cacheRead: 0.075,
		openWeights: false,
		free: true,
		remark: 'w tej cenie także Gemini 4 Hydrogen',
		aaSlug: 'gemini-helium',
		aa: { variant: 'Xhigh', index: 55.3, costPerTask: 3.8, speed: 212 },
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
		aa: { variant: 'Max', index: 61.9, costPerTask: 32.67, speed: 108 },
	},
	{
		id: 'claude-opus-5-6',
		provider: 'anthropic',
		name: 'Claude Opus 5.6',
		tier: 'Agenci i kod',
		released: '2026-12-21',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 4 },
		output: { value: 20 },
		cacheRead: 0.2,
		openWeights: false,
		remark: 'w tej cenie także Opus 5.5',
		aaSlug: 'claude-opus-5-6',
		aa: { variant: 'Max', index: 65.2, costPerTask: 11.54, speed: 122 },
	},
	{
		id: 'claude-sonnet-5-6',
		provider: 'anthropic',
		name: 'Claude Sonnet 5.6',
		tier: 'Balans',
		released: '2026-12-21',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 2 },
		output: { value: 10 },
		cacheRead: 0.1,
		openWeights: false,
		remark: 'w tej cenie także Sonnet 5.5',
		aaSlug: 'claude-sonnet-5-6',
		aa: { variant: 'Max', index: 59.3, costPerTask: 7.96, speed: 167 },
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
		aa: { variant: 'Max', index: 34.2, costPerTask: 2.28, speed: 252 },
	},
	// OpenAI
	{
		id: 'gpt-6-3-astra',
		provider: 'openai',
		name: 'GPT-6.3 Astra',
		tier: 'Flagowiec',
		released: '2026-12-11',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 8 },
		output: { value: 40 },
		cacheRead: 0.4,
		openWeights: false,
		longContext: { threshold: 272_000, input: 16, output: 60, cacheRead: 0.8 },
		remark: 'powyżej 272K tokenów wejścia: 16 / 60 USD',
		aaSlug: 'gpt-6-3-astra',
		aa: { variant: 'Max', index: 61.5, costPerTask: 9.33, speed: 52 },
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
		aa: { variant: 'Max', index: 53.8, costPerTask: 1.14, speed: 81 },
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
		aa: { variant: 'Max', index: 47.1, costPerTask: 1.08, speed: 73 },
	},
	{
		id: 'gpt-6-luna',
		provider: 'openai',
		name: 'GPT-6 Luna',
		tier: 'Budżetowy',
		released: '2026-09-22',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 0.1 },
		output: { value: 0.5 },
		cacheRead: 0.01,
		openWeights: false,
		longContext: { threshold: 272_000, input: 0.2, output: 0.75, cacheRead: 0.02 },
		remark: 'powyżej 272K tokenów wejścia: 0,20 / 0,75 USD',
		aaSlug: 'gpt-6-luna',
		aa: { variant: 'Max', index: 24.4, costPerTask: 0.27, speed: 141 },
	},
	// Mistral AI
	{
		id: 'mistral-5-flash',
		provider: 'mistral',
		name: 'Mistral 5 Flash',
		tier: 'Uniwersalny',
		params: '422 mld / 24 mld aktywnych',
		released: '2026-12-17',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 0.21 },
		output: { value: 0.6 },
		cacheRead: 0.025,
		openWeights: true,
		license: 'Mistral Open-Weight 5 (zmod. MIT)',
		remark: 'wersja preview',
		aaSlug: 'mistral-5-0-flash',
		aa: { variant: 'Max', index: 36.7, costPerTask: 0.97, speed: 164 },
	},
	{
		id: 'mistral-5-nano',
		provider: 'mistral',
		name: 'Mistral 5 Nano',
		tier: 'Lekki i tani',
		params: '95 mld / 7 mld aktywnych',
		released: '2026-12-17',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 0.105 },
		output: { value: 0.3 },
		cacheRead: 0.0125,
		openWeights: true,
		license: 'Mistral Open-Weight 5 (zmod. MIT)',
		remark: 'wersja preview',
		aaSlug: 'mistral-5-0-nano',
		aa: { variant: 'Max', index: 33.5, costPerTask: 0.57, speed: 280 },
	},
	{
		id: 'mistral-large-4',
		provider: 'mistral',
		name: 'Mistral Large 4',
		tier: 'Duży model',
		params: '1 bln / 52 mld aktywnych',
		released: '2026-10-06',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 0.7 },
		output: { value: 2.1 },
		cacheRead: 0.07,
		openWeights: true,
		license: 'własna licencja Mistrala',
		aaSlug: 'mistral-large-4',
		aa: { variant: 'High', index: 24.4, costPerTask: 1.79, speed: 107 },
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
		aa: null,
		speed: 76,
	},
	{
		id: 'deepseek-v4-1-flash',
		provider: 'deepseek',
		name: 'DeepSeek-V4.1-Flash',
		tier: 'Masowe zadania',
		released: '2026-12-14',
		context: '1M',
		contextTokens: 1_000_000,
		input: { value: 0.15 },
		output: { value: 0.6 },
		cacheRead: 0.003,
		openWeights: true,
		license: 'MIT',
		peak: { input: 0.3, output: 1.2, cacheRead: 0.006 },
		remark: 'wersja 1214, w szczycie: 0,30 / 1,20 USD',
		aaSlug: 'deepseek-v4-1-flash',
		aa: { variant: 'Max', index: 39.6, costPerTask: 1.17, speed: 221 },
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
		openWeights: true,
		license: 'własna licencja Z.ai',
		aaSlug: 'glm-5-4',
		aa: { variant: 'Max', index: 37.2, costPerTask: 9.25, speed: 109 },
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
		license: 'MIT',
		aaSlug: 'glm-5-3-flash',
		aa: { variant: 'Max', index: 25.9, costPerTask: 1.26, speed: 61 },
	},
	// Moonshot AI
	{
		id: 'kimi-k3-2-flash',
		provider: 'moonshot',
		name: 'Kimi K3.2 Flash',
		tier: 'Szybki i tani',
		released: '2026-12-21',
		context: '1M',
		contextTokens: 1_048_576,
		input: { value: 0.3 },
		output: { value: 1.2 },
		cacheRead: 0.006,
		openWeights: false,
		noBatch: true,
		priceUrl: 'https://platform.kimi.ai/docs/guide/kimi-k3-2-flash-quickstart',
		aaSlug: 'kimi-k3-2-flash',
		aa: { variant: 'Max', index: 43.7, costPerTask: 1.13, speed: 148 },
	},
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
		aa: { variant: 'Max', index: 43.2, costPerTask: 4.55, speed: 35 },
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
		remark: 'wycofany z rankingu AA',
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
		aa: { variant: '', index: 27.9, costPerTask: 1.39, speed: 125 },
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
		input: { from: 0.025, value: 0.15 },
		output: { from: 0.099, value: 0.6 },
		cacheRead: null,
		openWeights: true,
		license: 'Apache 2.0',
		remark: 'widełki u dostawców z OpenRouter',
		priceUrl: `${OR}/thinkingmachines/inkling-2-mini`,
		aaSlug: 'inkling-2-mini',
		aa: { variant: '', index: 19, costPerTask: 0.72, speed: 114 },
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
		input: { value: 1.2 },
		output: { value: 5 },
		cacheRead: null,
		openWeights: true,
		priceUrl: `${OR}/thinkingmachines/inkling`,
		aaSlug: 'inkling',
		aa: null,
		speed: 131,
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
		aa: null,
		speed: 193,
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
		providerContext: 524_288,
		input: { value: 0.35 },
		output: { value: 1 },
		cacheRead: null,
		openWeights: true,
		remark: 'u dostawcy z OpenRouter okno 524K',
		priceUrl: `${OR}/meta-llama/llama-4-maverick`,
		aaSlug: 'llama-4-maverick',
		aa: null,
		speed: 128,
	},
	{
		id: 'llama-4-scout',
		provider: 'meta',
		name: 'Llama 4 Scout',
		tier: 'Bardzo długi kontekst',
		released: '2025-04-05',
		context: '10M',
		contextTokens: 10_000_000,
		providerContext: 327_680,
		input: { from: 0.08, value: 0.15 },
		output: { from: 0.24, value: 0.45 },
		cacheRead: null,
		openWeights: true,
		remark: 'u dostawców z OpenRouter okno do 328K',
		priceUrl: `${OR}/meta-llama/llama-4-scout`,
		aaSlug: 'llama-4-scout',
		aa: null,
		speed: 86,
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
		input: { from: 0.25, value: 0.75 },
		output: { from: 1.2, value: 3.3 },
		cacheRead: null,
		openWeights: true,
		priceUrl: `${OR}/nvidia/nemotron-3-ultra-550b-a55b`,
		aaSlug: 'nemotron-3-ultra-550b-a55b',
		aa: null,
		speed: 168,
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
		input: { from: 0.06, value: 0.2 },
		output: { from: 0.35, value: 0.625 },
		cacheRead: null,
		openWeights: true,
		priceUrl: `${OR}/nvidia/nemotron-3.5-super-vl`,
		aaSlug: 'nemotron-3-5-super-vl',
		aa: { variant: '', index: 12.5, costPerTask: 0.7, speed: 366 },
	},
];

/** Pojedyncze wyniki testów z Indeksu AA v5.1 cytowane w tekście (w procentach). */
export const HIGHLIGHTS = {
	/** Kimi K3.1 Pro w Terminal-Bench 4.1: drugi wynik w zestawieniu AA, najlepszy wśród otwartych wag. */
	kimiTerminalBench: 69.2,
	/** Claude Fable 5.2 (Max) w HLE-Diamond: najwyższy wynik w zestawieniu. */
	fableHleDiamond: 80.2,
	/** Claude Sonnet 5.6 (High) w FrontierCode 2.0. */
	sonnetFrontierCode: 52.4,
	/** Claude Opus 5.6 w FrontierCode 2.0: najwyższy wynik w zestawieniu. */
	opusFrontierCode: 54.3,
};

/** Ten sam model na różnych poziomach wysiłku (Artificial Analysis, Indeks v5.1). */
export const EFFORT_LEVELS = ['Low', 'Medium', 'High', 'Xhigh', 'Max'] as const;

/**
 * Komórka tabeli wysiłku:
 * - { index, cost }: wynik w Indeksie AA i koszt zadania,
 * - null: tego poziomu nie ma w zestawieniu AA ("brak"),
 * - { unscored: true }: poziom jest, ale bez wyniku w Indeksie v5.1 ("b.d.").
 */
export type EffortStep = { index: number; cost: number } | { unscored: true } | null;

export interface EffortRow {
	id: string;
	name: string;
	/** Krótka uwaga pod nazwą modelu. */
	note?: string;
	/** Wariant bez myślenia (Non-reasoning), jeśli AA go mierzy. */
	nonReasoning?: EffortStep;
	/** Kolejność jak w EFFORT_LEVELS. */
	steps: EffortStep[];
}

export const EFFORT: EffortRow[] = [
	{
		id: 'claude-opus-5-6',
		name: 'Claude Opus 5.6',
		steps: [
			{ index: 58.7, cost: 1.44 },
			{ index: 58.9, cost: 1.62 },
			{ index: 61.2, cost: 2.2 },
			{ index: 62.1, cost: 3.48 },
			{ index: 65.2, cost: 11.54 },
		],
	},
	{
		id: 'claude-fable-5-2',
		name: 'Claude Fable 5.2',
		steps: [
			{ index: 50.6, cost: 3.74 },
			{ index: 53.6, cost: 4.57 },
			{ index: 58.1, cost: 11.0 },
			{ index: 59.0, cost: 18.22 },
			{ index: 61.9, cost: 32.67 },
		],
	},
	{
		id: 'gpt-6-3-astra',
		name: 'GPT-6.3 Astra',
		note: 'tryb Persistent: 60,7 pkt za 32,18 USD',
		steps: [
			{ index: 38.6, cost: 0.41 },
			{ index: 53.7, cost: 1.2 },
			{ index: 57.6, cost: 2.4 },
			{ index: 58.9, cost: 3.39 },
			{ index: 61.5, cost: 9.33 },
		],
	},
	{
		id: 'claude-sonnet-5-6',
		name: 'Claude Sonnet 5.6',
		steps: [
			{ index: 45.9, cost: 0.56 },
			{ index: 49.1, cost: 0.74 },
			{ index: 54.2, cost: 1.43 },
			{ index: 57.4, cost: 2.84 },
			{ index: 59.3, cost: 7.96 },
		],
	},
	{
		id: 'gemini-helium',
		name: 'Gemini Helium',
		note: 'ma też poziom Minimal: 20,9 pkt za 0,18 USD',
		steps: [
			{ index: 25.1, cost: 0.27 },
			{ index: 39.9, cost: 0.91 },
			{ index: 50.1, cost: 2.25 },
			{ index: 55.3, cost: 3.8 },
			null,
		],
	},
	{
		id: 'gpt-6-2-sol',
		name: 'GPT-6.2 Sol',
		steps: [
			{ index: 35.9, cost: 0.22 },
			{ index: 47.9, cost: 0.47 },
			{ index: 51.1, cost: 0.65 },
			{ index: 51.8, cost: 0.73 },
			{ index: 53.8, cost: 1.14 },
		],
	},
	{
		id: 'kimi-k3-2-flash',
		name: 'Kimi K3.2 Flash',
		steps: [
			{ index: 27.9, cost: 0.24 },
			{ index: 33.1, cost: 0.4 },
			{ index: 39.5, cost: 0.55 },
			{ index: 40.7, cost: 0.67 },
			{ index: 43.7, cost: 1.13 },
		],
	},
	{
		id: 'kimi-k3-1-pro',
		name: 'Kimi K3.1 Pro',
		steps: [null, null, { unscored: true }, null, { index: 43.2, cost: 4.55 }],
	},
	{
		id: 'deepseek-v4-1-flash',
		name: 'DeepSeek-V4.1-Flash',
		note: 'wersja 1214',
		nonReasoning: { index: 25.3, cost: 0.72 },
		steps: [{ index: 35.4, cost: 0.77 }, null, { index: 37.4, cost: 1.14 }, null, { index: 39.6, cost: 1.17 }],
	},
	{
		id: 'deepseek-v4-pro',
		name: 'DeepSeek-V4-Pro',
		note: 'bez wyniku w Indeksie v5.1',
		nonReasoning: { unscored: true },
		steps: [null, null, { unscored: true }, null, { unscored: true }],
	},
	{
		id: 'kimi-k3',
		name: 'Kimi K3',
		note: 'wycofany z rankingu AA',
		steps: [{ unscored: true }, null, null, null, { unscored: true }],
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
		title: 'Artificial Analysis: Indeks v5.1',
		what: 'Punkty w 9 testach, najlepszy wariant modelu',
		date: '30 grudnia 2026',
		url: 'https://artificialanalysis.ai/leaderboards/models',
		rows: [
			{ name: 'Claude Opus 5.6 (Max)', value: '65,2', modelId: 'claude-opus-5-6' },
			{ name: 'Claude Fable 5.2 (Max)', value: '61,9', modelId: 'claude-fable-5-2' },
			{ name: 'GPT-6.3 Astra (Max)', value: '61,5', modelId: 'gpt-6-3-astra' },
			{ name: 'Gemini 4 Neon (Xhigh)', value: '59,4', modelId: 'gemini-4-neon' },
			{ name: 'Claude Sonnet 5.6 (Max)', value: '59,3', modelId: 'claude-sonnet-5-6' },
			{ name: 'Gemini 4 Carbon (High)', value: '55,3', modelId: 'gemini-4-carbon' },
			{ name: 'Gemini Helium (Xhigh)', value: '55,3', modelId: 'gemini-helium' },
			{ name: 'GPT-6.2 Sol (Max)', value: '53,8', modelId: 'gpt-6-2-sol' },
		],
	},
	{
		id: 'arena-text',
		title: 'Arena: tekst',
		what: 'Głosy ludzi w ślepych pojedynkach',
		date: '28 grudnia 2026',
		url: 'https://arena.ai/leaderboard/text',
		rows: [
			{ name: 'GPT-6.3 Astra (Max)', value: '1551', modelId: 'gpt-6-3-astra' },
			{ name: 'Gemini 4 Carbon (High)', value: '1531', modelId: 'gemini-4-carbon' },
			{ name: 'Gemini 4 Argon (High)', value: '1523' },
			{ name: 'Gemini 4 Neon (xHigh)', value: '1519', modelId: 'gemini-4-neon' },
			{ name: 'Muse Wonder (Max), Meta', value: '1514' },
			{ name: 'Claude Fable 5 (High)', value: '1504' },
			{ name: 'Claude Fable 5.2 (Max)', value: '1504', modelId: 'claude-fable-5-2' },
			{ name: 'Claude Opus 5.5 (High)', value: '1503' },
		],
	},
	{
		id: 'arena-webdev',
		title: 'Arena: WebDev',
		what: 'Głosy ludzi przy budowie stron i aplikacji',
		date: '29 grudnia 2026',
		url: 'https://arena.ai/leaderboard/code/webdev',
		rows: [
			{ name: 'GPT-6.3 Astra (Max)', value: '1933', modelId: 'gpt-6-3-astra' },
			{ name: 'Claude Opus 5.6 (Max)', value: '1914', modelId: 'claude-opus-5-6' },
			{ name: 'Claude Opus 5.6 (High)', value: '1862', modelId: 'claude-opus-5-6' },
			{ name: 'Claude Opus 5.5 (Max)', value: '1821' },
			{ name: 'Claude Fable 5.2 (xHigh)', value: '1816', modelId: 'claude-fable-5-2' },
			{ name: 'GPT-6.2 Astra (Max)', value: '1778' },
			{ name: 'Kimi K3.2 Flash (Max)', value: '1772', modelId: 'kimi-k3-2-flash' },
			{ name: 'Claude Sonnet 5.5 (xHigh)', value: '1769' },
		],
	},
	{
		id: 'openrouter',
		title: 'OpenRouter: użycie',
		what: 'Tokeny w ostatnim tygodniu',
		date: 'tydzień do 29 grudnia 2026',
		url: 'https://openrouter.ai/rankings',
		rows: [
			{ name: 'DeepSeek V4.1 Flash 1214', value: '121 bln', modelId: 'deepseek-v4-1-flash' },
			{ name: 'DeepSeek V4.1 Flash 1017', value: '26,9 bln', modelId: 'deepseek-v4-1-flash' },
			{ name: 'Hy4.1 Flash (Tencent)', value: '21,6 bln' },
			{ name: 'DeepSeek V4.1 Flash', value: '9,56 bln', modelId: 'deepseek-v4-1-flash' },
			{ name: 'GPT-6 Luna', value: '7,32 bln', modelId: 'gpt-6-luna' },
			{ name: 'GLM 5.3 Flash', value: '6,5 bln', modelId: 'glm-5-3-flash' },
			{ name: 'Muse Ember 1.1 (Meta)', value: '5,93 bln' },
			{ name: 'Kimi K3.1 Pro', value: '5,82 bln', modelId: 'kimi-k3-1-pro' },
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
		what: 'Indeks inteligencji v5.1: 9 testów w czterech obszarach (praca z wiedzą, kod, nauka, wiedza ogólna). Do tego koszt i czas jednego zadania oraz szybkość.',
		watch: '60% wagi Indeksu to testy z prywatnymi pytaniami, więc trudniej je „wykuć”. Wynik zależy od poziomu wysiłku, a po zmianie wersji Indeksu punktów nie porównujemy wprost.',
		links: [
			{ label: 'Ranking', url: 'https://artificialanalysis.ai/leaderboards/models' },
			{ label: 'Metodologia', url: 'https://artificialanalysis.ai/methodology/intelligence-benchmarking' },
			{ label: 'Opis Indeksu v5.1', url: 'https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1' },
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
		watch: 'Wersje testu się zmieniają (w Indeksie AA jest wersja 4.1). Porównujemy wyniki z tej samej wersji.',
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

/** Stawka w USD: 4,00 · 0,15 · 0,075 · 0,0125 · 0,003. */
export function usd(value: number): string {
	if (value >= 1) return pl(value, 2);
	const digits = Math.abs(value * 1000 - Math.round(value * 1000)) > 1e-6 ? 4 : 3;
	const fixed = value.toFixed(digits).replace(/0$/, '');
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
		contextTokens: m.providerContext ?? m.contextTokens,
		long: m.longContext ?? null,
		peak: m.peak ?? null,
		batch: m.noBatch ? null : (provider(m.provider).batch ?? null),
		aa: m.aa ? m.aa.index : null,
	}));
}

export type CalculatorModel = ReturnType<typeof calculatorData>[number];
