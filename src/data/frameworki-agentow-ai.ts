/**
 * Dane strony /blog/frameworki-agentow-ai/ (porównanie frameworków agentów AI).
 *
 * Stan na 30 grudnia 2026:
 * - gwiazdki, ostatnie wydania i archiwizacja repozytoriów: GitHub (API GraphQL, odczyt 30.12.2026),
 * - wersje: najnowsze wydanie w PyPI, npm albo Maven Central (dla platform i standardów: GitHub),
 * - pobrania: suma z ostatnich 30 dni (pypistats.org dla PyPI, api.npmjs.org dla npm). Gdy projekt wydaje
 *   nową wersję pod inną nazwą pakietu, sumujemy stary i nowy pakiet, a oba podajemy w polu pkg,
 * - daty premier, wyłączeń i incydentów: blogi i dokumentacja producentów (lista w SOURCES).
 *
 * Aktualizacja: liczby zmieniamy tylko tutaj. Hero, tabela, werdykt, katalog
 * i liczby w tekście strony czytają ten plik. Sama podmiana liczb nie wystarczy: wygaszenie projektu
 * albo jego wersji dla innego języka widać w README i w repozytoriach siostrzanych, a nie w gwiazdkach.
 */

export const STAN_NA = '30 grudnia 2026';
export const STAN_NA_ISO = '2026-12-30';

export type Lang = 'Python' | 'TypeScript' | '.NET' | 'Java' | 'Kotlin' | 'Go' | 'Rust' | 'Dart' | 'No-code' | 'Markdown';

/** Grupy filtra języków w katalogu. */
export const LANG_FILTERS = ['Python', 'TypeScript', '.NET', 'JVM', 'Go', 'No-code'] as const;
export type LangFilter = (typeof LANG_FILTERS)[number];

export function langGroup(lang: Lang): LangFilter | null {
	if (lang === 'Java' || lang === 'Kotlin') return 'JVM';
	if (lang === 'Rust' || lang === 'Dart' || lang === 'Markdown') return null;
	return lang;
}

export type Status = 'stabilny' | 'wczesny' | 'spowolniony' | 'platforma' | 'aplikacja' | 'standard' | 'archiwum';

export const STATUS_LABEL: Record<Status, string> = {
	stabilny: 'Stabilne API',
	wczesny: 'Wersja 0.x',
	spowolniony: 'Wolniejszy rozwój',
	platforma: 'Platforma',
	aplikacja: 'Aplikacja',
	standard: 'Standard',
	archiwum: 'Archiwum',
};

export interface Downloads {
	/** Pobrania z ostatnich 30 dni. */
	value: number;
	source: 'PyPI' | 'npm';
	pkg: string;
}

export interface Framework {
	/** Kotwica wiersza w katalogu: #fw-<id>. */
	id: string;
	name: string;
	/** Strona projektu albo dokumentacja. */
	url: string;
	/** Repozytorium na GitHubie (owner/name). */
	repo?: string;
	/** Krótka etykieta „najlepsze do...”. */
	best: string;
	/** Opis w jednym lub dwóch zdaniach. */
	desc: string;
	langs: Lang[];
	license: string;
	/** Najnowsza wersja na dzień STAN_NA. */
	version?: string;
	/** Gwiazdki na GitHubie na dzień STAN_NA. */
	stars?: number;
	downloads?: Downloads[];
	status: Status;
	/** Ostrzeżenie albo ważna zmiana z 2026 roku. */
	note?: string;
}

export interface Category {
	id: string;
	name: string;
	desc: string;
	items: Framework[];
}

export const CATEGORIES: Category[] = [
	{
		id: 'sdk-dostawcow',
		name: 'SDK od producentów modeli i chmur',
		desc: 'Oficjalne zestawy od firm, które robią modele albo chmury. Najkrótsza droga do nowych funkcji, ale też najmocniejsze przywiązanie do jednego dostawcy.',
		items: [
			{
				id: 'openai-agents',
				name: 'OpenAI Agents SDK',
				url: 'https://openai.github.io/openai-agents-python/',
				repo: 'openai/openai-agents-python',
				best: 'Start na modelach OpenAI',
				desc: 'Lekki SDK z kilkoma klockami: agenci, przekazania zadań (handoffs), guardrails, sesje, pauzy na akceptację człowieka i wbudowane śledzenie. Ma też agentów do dłuższej pracy na plikach w piaskownicy. Działa z modelami innych firm, a od 30 listopada 2026 to główna droga OpenAI dla agentów pisanych w kodzie.',
				langs: ['Python', 'TypeScript'],
				license: 'MIT',
				version: '0.30.0 (Python), 0.25.0 (JS)',
				stars: 31694,
				downloads: [
					{ value: 17802975, source: 'PyPI', pkg: 'openai-agents' },
					{ value: 9502860, source: 'npm', pkg: '@openai/agents' },
				],
				status: 'wczesny',
			},
			{
				id: 'claude-agent-sdk',
				name: 'Claude Agent SDK',
				url: 'https://github.com/anthropics/claude-agent-sdk-python',
				repo: 'anthropics/claude-agent-sdk-python',
				best: 'Agent na wzór Claude Code',
				desc: 'Silnik Claude Code jako biblioteka: pętla agenta z narzędziami do plików, terminala i sieci, subagenci, hooki, uprawnienia, MCP i skille. Działa z modelami Claude, także przez Amazon Bedrock, Google Cloud i Microsoft Foundry.',
				langs: ['Python', 'TypeScript'],
				license: 'MIT (Python), warunki Anthropic (TS)',
				version: '0.2.205 (Python), 0.3.358 (TS)',
				stars: 8922,
				downloads: [
					{ value: 41127829, source: 'PyPI', pkg: 'claude-agent-sdk' },
					{ value: 97308296, source: 'npm', pkg: '@anthropic-ai/claude-agent-sdk' },
				],
				status: 'wczesny',
				note: 'Wersja hostowana przez Anthropic to Claude Managed Agents (beta od 8 kwietnia 2026).',
			},
			{
				id: 'google-adk',
				name: 'Google ADK',
				url: 'https://adk.dev/',
				repo: 'google/adk-python',
				best: 'Graf, A2A i Google Cloud',
				desc: 'Agent Development Kit w Pythonie, TypeScript, Go, Javie i Kotlinie. Od wersji 2.0 (Python 19 maja 2026, Java i Kotlin w grudniu) działa na silniku grafowym, natywnie obsługuje A2A i współpracuje także z modelami spoza Google.',
				langs: ['Python', 'TypeScript', 'Go', 'Java', 'Kotlin'],
				license: 'Apache 2.0',
				version: '2.17.1 (Python), 2.7.0 (TS), 2.11.0 (Go), 2.0.1 (Java), 2.2.0 (Kotlin)',
				stars: 22893,
				downloads: [
					{ value: 11939654, source: 'PyPI', pkg: 'google-adk' },
					{ value: 2161743, source: 'npm', pkg: '@google/adk' },
				],
				status: 'stabilny',
			},
			{
				id: 'ms-agent-framework',
				name: 'Microsoft Agent Framework',
				url: 'https://learn.microsoft.com/agent-framework/',
				repo: 'microsoft/agent-framework',
				best: '.NET, Azure, duże firmy',
				desc: 'Następca Semantic Kernel i AutoGena w jednym SDK dla .NET i Pythona, z wersją dla Go w publicznym podglądzie. Wersja 1.0 z 3 kwietnia 2026 dała stabilne API, a w zestawie są grafowe workflows, MCP, A2A i lokalny podgląd DevUI. Od wydania 1.29.0 nie ma już paczek dla .NET 8 i 9.',
				langs: ['.NET', 'Python', 'Go'],
				license: 'MIT',
				version: '1.29.0 (Python i .NET)',
				downloads: [{ value: 1931166, source: 'PyPI', pkg: 'agent-framework-core' }],
				status: 'stabilny',
				// Bez pola stars: repozytorium było czasowo prywatne (do 30.11.2026), a GitHub kasuje wtedy gwiazdki.
				note: '17 listopada 2026 do PyPI trafiły zainfekowane wersje 1.26.1 i 1.26.2 pakietu agent-framework, które kradły dane logowania. Microsoft je usunął. Od 8 grudnia wychodzą kolejne wydania, choć wpis Microsoftu o incydencie nadal radzi przypiąć 1.26.0. Gwiazdek nie podajemy, bo po czasowym ukryciu repozytorium licznik ruszył od zera.',
			},
			{
				id: 'strands',
				name: 'Strands Agents (AWS)',
				url: 'https://strandsagents.com/',
				repo: 'strands-agents/harness-sdk',
				best: 'Zespoły na AWS',
				desc: 'Dajesz modelowi prompt i narzędzia, a on sam planuje kolejne kroki. Od 21 września 2026 jest też Strands Harness, czyli gotowy agent z terminalem, plikami, siecią, pamięcią i sesjami.',
				langs: ['Python', 'TypeScript', 'Rust'],
				license: 'Apache 2.0',
				version: '1.71.0 (Python), 1.30.0 (TS)',
				stars: 9589,
				downloads: [
					{ value: 38731134, source: 'PyPI', pkg: 'strands-agents' },
					{ value: 3736041, source: 'npm', pkg: '@strands-agents/sdk' },
				],
				status: 'stabilny',
				note: 'Wynik „28 proc. mniej tokenów w sześciu testach” to pomiar samego AWS, nie niezależny benchmark.',
			},
		],
	},
	{
		id: 'grafy',
		name: 'Grafy i orkiestracja',
		desc: 'Niezależne frameworki, w których sam projektujesz przepływ: kroki, przejścia, stan i punkty kontrolne. Więcej pracy na starcie, więcej kontroli na produkcji.',
		items: [
			{
				id: 'langgraph',
				name: 'LangGraph',
				url: 'https://www.langchain.com/langgraph',
				repo: 'langchain-ai/langgraph',
				best: 'Kontrola i produkcja',
				desc: 'Agent jako graf stanów z punktami kontrolnymi: wstrzymasz przebieg do akceptacji człowieka, wznowisz go po awarii i cofniesz się do wcześniejszego kroku. Fundament wielu produkcyjnych agentów w Pythonie i TypeScript.',
				langs: ['Python', 'TypeScript'],
				license: 'MIT',
				version: '1.3.6 (Python), 1.8.2 (JS)',
				stars: 47033,
				downloads: [
					{ value: 63804945, source: 'PyPI', pkg: 'langgraph' },
					{ value: 23703471, source: 'npm', pkg: '@langchain/langgraph' },
				],
				status: 'stabilny',
				note: 'Stara linia 0.4 traci wsparcie w grudniu 2026. W listopadzie firma LangChain zebrała 300 mln dolarów przy wycenie 3 mld.',
			},
			{
				id: 'langchain',
				name: 'LangChain',
				url: 'https://www.langchain.com/langchain',
				repo: 'langchain-ai/langchain',
				best: 'Szybki agent na LangGraph',
				desc: 'Warstwa nad LangGraph: create_agent i middleware dają gotowego agenta z narzędziami bez rysowania grafu. Gdy potrzebujesz więcej kontroli, schodzisz piętro niżej.',
				langs: ['Python', 'TypeScript'],
				license: 'MIT',
				version: '1.7.1 (Python), 1.6.16 (JS)',
				stars: 151370,
				downloads: [
					{ value: 178812839, source: 'PyPI', pkg: 'langchain' },
					{ value: 18165632, source: 'npm', pkg: 'langchain' },
				],
				status: 'stabilny',
				note: 'Stara linia 0.3 traci wsparcie w grudniu 2026. Linia 1.x ma wsparcie długoterminowe.',
			},
			{
				id: 'llamaindex',
				name: 'LlamaIndex',
				url: 'https://www.llamaindex.ai/',
				repo: 'run-llama/llama_index',
				best: 'Agenci na dokumentach',
				desc: 'Mocny tam, gdzie agent czyta, parsuje i przeszukuje dokumenty. Przepływ składasz jako workflow sterowany zdarzeniami, z pauzą na odpowiedź człowieka.',
				langs: ['Python'],
				license: 'MIT',
				version: '0.14.26 (core), 2.26.1 (workflows)',
				stars: 53415,
				downloads: [{ value: 5108111, source: 'PyPI', pkg: 'llama-index-core' }],
				status: 'spowolniony',
				note: 'Od września 2026 firma stawia przede wszystkim na LlamaParse, komercyjną platformę do parsowania dokumentów, a wydania frameworka wychodzą rzadziej. Wersja dla TypeScript jest w archiwum od 30 kwietnia 2026.',
			},
			{
				id: 'haystack',
				name: 'Haystack',
				url: 'https://haystack.deepset.ai/',
				repo: 'deepset-ai/haystack',
				best: 'RAG i potoki w firmie',
				desc: 'Od wersji 3.0 (20 lipca 2026) agenci są w centrum: hooki sterujące pętlą, skille i gotowe agenty do deep research i zaawansowanego RAG. Za projektem stoi berlińska firma deepset.',
				langs: ['Python'],
				license: 'Apache 2.0',
				version: '3.6.0',
				stars: 27352,
				downloads: [{ value: 629984, source: 'PyPI', pkg: 'haystack-ai' }],
				status: 'stabilny',
			},
		],
	},
	{
		id: 'zespoly',
		name: 'Zespoły agentów',
		desc: 'Kilku agentów z rolami, którzy dzielą się pracą. Świetne do prototypów i warsztatów. Na produkcji wymagają twardych reguł i dobrego śledzenia.',
		items: [
			{
				id: 'crewai',
				name: 'CrewAI',
				url: 'https://www.crewai.com/',
				repo: 'crewAIInc/crewAI',
				best: 'Role i szybkie POC',
				desc: 'Dwa tryby: Crews, czyli zespół agentów z rolami i zadaniami, oraz Flows, czyli przepływ sterowany zdarzeniami ze stanem. Bardzo szybki start i duża społeczność, a komercyjna platforma nazywa się AMP.',
				langs: ['Python'],
				license: 'MIT',
				version: '1.15.56',
				stars: 62416,
				downloads: [{ value: 2553822, source: 'PyPI', pkg: 'crewai' }],
				status: 'stabilny',
			},
			{
				id: 'ag2',
				name: 'AG2',
				url: 'https://ag2.ai/',
				repo: 'ag2ai/ag2',
				best: 'Od współtwórców AutoGena',
				desc: 'Od wersji 1.0 (27 lipca 2026) to nowy framework współtwórców AutoGena: współpraca agentów, narzędzia i człowiek w pętli. Kod pisany pod AutoGena 0.2 działa na AG2 Classic (pakiet autogen), który dostaje już tylko krytyczne poprawki.',
				langs: ['Python'],
				license: 'Apache 2.0',
				version: '1.4.5',
				stars: 5159,
				downloads: [{ value: 243748, source: 'PyPI', pkg: 'ag2' }],
				status: 'stabilny',
			},
			{
				id: 'agentscope',
				name: 'AgentScope',
				url: 'https://github.com/agentscope-ai/agentscope',
				repo: 'agentscope-ai/agentscope',
				best: 'Multi-agent od Alibaby',
				desc: 'Framework z Alibaby do systemów wielu agentów, z naciskiem na przejrzystość przebiegów i kontrolę po stronie dewelopera. Intensywnie rozwijany, seria 2.x.',
				langs: ['Python'],
				license: 'Apache 2.0',
				version: '2.0.13',
				stars: 38169,
				downloads: [{ value: 202345, source: 'PyPI', pkg: 'agentscope' }],
				status: 'stabilny',
			},
			{
				id: 'camel',
				name: 'CAMEL',
				url: 'https://www.camel-ai.org/',
				repo: 'camel-ai/camel',
				best: 'Badania i symulacje',
				desc: 'Projekt badawczy o dużych społecznościach agentów: odgrywanie ról, symulacje i generowanie danych treningowych. Ostatnie wydanie pochodzi z marca 2026, choć w repozytorium nadal trwają prace.',
				langs: ['Python'],
				license: 'Apache 2.0',
				version: '0.2.90',
				stars: 18174,
				downloads: [{ value: 52037, source: 'PyPI', pkg: 'camel-ai' }],
				status: 'spowolniony',
			},
		],
	},
	{
		id: 'lekkie',
		name: 'Lekkie i typowane (Python)',
		desc: 'Mało magii, dużo kontroli. Dla zespołów, które piszą agenta jak zwykły kod: z typami, testami i własną architekturą.',
		items: [
			{
				id: 'pydantic-ai',
				name: 'Pydantic AI',
				url: 'https://ai.pydantic.dev/',
				repo: 'pydantic/pydantic-ai',
				best: 'Typy i testowalność',
				desc: 'Agent jak porządna aplikacja w Pythonie: typowane wejścia i wyjścia, walidacja i wstrzykiwanie zależności. Wersja 2 (23 czerwca 2026) dodała capabilities i osobny Harness z pamięcią i guardrailami, od 23 grudnia już w wersji 1.0. Trwałe wykonanie działa na dziesięciu silnikach, między innymi Temporal, DBOS i Prefect.',
				langs: ['Python'],
				license: 'MIT',
				version: '2.85.0',
				stars: 22021,
				// pydantic-ai-slim to rdzeń; pakiet pydantic-ai (6,3 mln) tylko go dociąga, więc nie sumujemy.
				downloads: [{ value: 40663543, source: 'PyPI', pkg: 'pydantic-ai-slim' }],
				status: 'stabilny',
			},
			{
				id: 'agno',
				name: 'Agno',
				url: 'https://www.agno.com/',
				repo: 'agno-agi/agno',
				best: 'SDK i runtime u siebie',
				desc: 'Trzy warstwy: SDK do budowy agentów, AgentOS jako runtime w Twojej chmurze i na Twojej bazie danych oraz panel sterowania. Wersja 3.0 z sierpnia 2026 dodała między innymi trwałe wykonanie w tle.',
				langs: ['Python'],
				license: 'Apache 2.0',
				version: '3.3.6',
				stars: 43657,
				downloads: [{ value: 3022541, source: 'PyPI', pkg: 'agno' }],
				status: 'stabilny',
			},
			{
				id: 'dspy',
				name: 'DSPy',
				url: 'https://dspy.ai/',
				repo: 'stanfordnlp/dspy',
				best: 'Optymalizacja zamiast promptów',
				desc: 'Projekt ze Stanfordu: zamiast ręcznie poprawiać prompty, opisujesz moduły i metrykę, a optymalizatory dobierają instrukcje i przykłady. Dobre uzupełnienie każdego frameworka agentów.',
				langs: ['Python'],
				license: 'MIT',
				version: '3.5.1',
				stars: 39788,
				downloads: [{ value: 6112677, source: 'PyPI', pkg: 'dspy' }],
				status: 'stabilny',
			},
			{
				id: 'smolagents',
				name: 'smolagents',
				url: 'https://huggingface.co/docs/smolagents',
				repo: 'huggingface/smolagents',
				best: 'Agenci piszący kod',
				desc: 'Minimalistyczna biblioteka Hugging Face, w której agent zamiast wywołań w JSON pisze i wykonuje kod w Pythonie. Świetna do nauki i eksperymentów. Od maja 2026 wychodzą już tylko drobne poprawki, ostatnie w grudniu.',
				langs: ['Python'],
				license: 'Apache 2.0',
				version: '1.26.2',
				stars: 31056,
				downloads: [{ value: 757772, source: 'PyPI', pkg: 'smolagents' }],
				status: 'spowolniony',
			},
			{
				id: 'beeai',
				name: 'BeeAI Framework',
				url: 'https://framework.beeai.dev/',
				repo: 'i-am-bee/beeai-framework',
				best: 'Przewidywalne agenty od IBM',
				desc: 'Framework w Pythonie i TypeScript rozwijany przez IBM pod opieką Linux Foundation, z agentem sterowanym regułami (RequirementAgent) dla przewidywalnych zachowań.',
				langs: ['Python', 'TypeScript'],
				license: 'Apache 2.0',
				version: '0.1.87 (Python), 0.1.33 (TS)',
				stars: 3474,
				downloads: [{ value: 25239, source: 'PyPI', pkg: 'beeai-framework' }],
				status: 'wczesny',
			},
			{
				id: 'atomic-agents',
				name: 'Atomic Agents',
				url: 'https://github.com/Eigenwise/atomic-agents',
				repo: 'Eigenwise/atomic-agents',
				best: 'Małe, przewidywalne klocki',
				desc: 'Agenci z małych modułów o ściśle określonym wejściu i wyjściu, zbudowani na Instructor i Pydantic. Dla zespołów, które nie lubią ukrytej logiki.',
				langs: ['Python'],
				license: 'MIT',
				version: '2.17.0',
				stars: 6380,
				downloads: [{ value: 55743, source: 'PyPI', pkg: 'atomic-agents' }],
				status: 'stabilny',
			},
			{
				id: 'langroid',
				name: 'Langroid',
				url: 'https://langroid.github.io/langroid/',
				repo: 'langroid/langroid',
				best: 'Agenci jak aktorzy',
				desc: 'Lekki framework badaczy związanych z CMU i UW-Madison: agenci wymieniają wiadomości jak aktorzy. Mała społeczność, ale regularne wydania.',
				langs: ['Python'],
				license: 'MIT',
				version: '0.71.12',
				stars: 4162,
				downloads: [{ value: 18956, source: 'PyPI', pkg: 'langroid' }],
				status: 'wczesny',
			},
			{
				id: 'griptape',
				name: 'Griptape',
				url: 'https://www.griptape.ai/',
				repo: 'griptape-ai/griptape',
				best: 'Struktury i reguły',
				desc: 'Agenci, potoki i workflow z wyraźnym podziałem na pamięć, narzędzia i reguły zachowania. Mniejsza społeczność, stabilne wydania.',
				langs: ['Python'],
				license: 'Apache 2.0',
				version: '1.14.1',
				stars: 2601,
				downloads: [{ value: 35913, source: 'PyPI', pkg: 'griptape' }],
				status: 'stabilny',
			},
		],
	},
	{
		id: 'typescript',
		name: 'TypeScript i web',
		desc: 'Dla zespołów, które żyją w Node.js, Next.js i na brzegu sieci. Tu agent częściej jest częścią produktu niż osobnym systemem.',
		items: [
			{
				id: 'ai-sdk',
				name: 'Vercel AI SDK',
				url: 'https://ai-sdk.dev/',
				repo: 'vercel/ai',
				best: 'Agent w aplikacji webowej',
				desc: 'Jedno API dla dziesiątek dostawców modeli i gotowe hooki do interfejsu. Wersja 7 (25 czerwca 2026) dodała akceptację wywołań narzędzi, trwały WorkflowAgent i eksperymentalne adaptery do harnessów, między innymi Claude Code, Codex, Deep Agents i OpenCode.',
				langs: ['TypeScript'],
				license: 'Apache 2.0',
				version: '7.1.23',
				stars: 28814,
				downloads: [{ value: 213472715, source: 'npm', pkg: 'ai' }],
				status: 'stabilny',
			},
			{
				id: 'eve',
				name: 'eve (Vercel)',
				url: 'https://eve.dev/',
				repo: 'vercel/eve',
				best: 'Agent jako folder plików',
				desc: 'Otwarty framework Vercela do agentów, którzy pracują długo po stronie serwera. Agent to folder z instrukcjami, narzędziami, skillami i subagentami, a postęp zapisuje się w trakcie pracy, więc przetrwa przerwę. Wersja 1.0 wyszła 17 listopada 2026.',
				langs: ['TypeScript'],
				license: 'Apache 2.0',
				version: '1.32.0',
				stars: 6354,
				// Nazwę eve nosiła wcześniej inna, mała biblioteka: jej wersje 0.x to dziś ok. 3 proc. pobrań.
				downloads: [{ value: 8947572, source: 'npm', pkg: 'eve' }],
				status: 'stabilny',
			},
			{
				id: 'mastra',
				name: 'Mastra',
				url: 'https://mastra.ai/',
				repo: 'mastra-ai/mastra',
				best: 'Pełny framework w TS',
				desc: 'Agenci, workflow z zawieszaniem i wznawianiem, pamięć, RAG i ewaluacje w jednym frameworku od twórców Gatsby. Rdzeń na Apache 2.0, funkcje enterprise na osobnej licencji.',
				langs: ['TypeScript'],
				license: 'Apache 2.0 (rdzeń)',
				version: '1.91.0',
				stars: 30435,
				downloads: [{ value: 16293851, source: 'npm', pkg: '@mastra/core' }],
				status: 'stabilny',
			},
			{
				id: 'cloudflare-agents',
				name: 'Cloudflare Agents SDK',
				url: 'https://developers.cloudflare.com/agents/',
				repo: 'cloudflare/agents',
				best: 'Agenci na brzegu sieci',
				desc: 'Każdy agent to osobny Durable Object z własnym stanem, bazą SQL i harmonogramem zadań. Dobry do agentów, które żyją długo i obsługują wielu użytkowników naraz.',
				langs: ['TypeScript'],
				license: 'MIT',
				version: '0.39.0',
				stars: 6354,
				downloads: [{ value: 16071298, source: 'npm', pkg: 'agents' }],
				status: 'wczesny',
			},
			{
				id: 'genkit',
				name: 'Genkit',
				url: 'https://genkit.dev/',
				repo: 'genkit-ai/genkit',
				best: 'Google i Firebase',
				desc: 'Framework Google do aplikacji AI w TypeScript, Go i Darcie (od 7 października 2026 w wersji 1.0), z lokalnym narzędziem do podglądu przepływów. Wersja dla Pythona jest w podglądzie. Naturalny wybór przy Firebase i Flutterze.',
				langs: ['TypeScript', 'Go', 'Dart', 'Python'],
				license: 'Apache 2.0',
				version: '1.45.0',
				stars: 6766,
				downloads: [{ value: 1166331, source: 'npm', pkg: 'genkit' }],
				status: 'stabilny',
			},
			{
				id: 'voltagent',
				name: 'VoltAgent',
				url: 'https://voltagent.dev/',
				repo: 'VoltAgent/voltagent',
				best: 'Agenci TS z konsolą',
				desc: 'Otwarty framework agentów w TypeScript z własną konsolą do podglądu i debugowania przebiegów.',
				langs: ['TypeScript'],
				license: 'MIT',
				version: '2.11.1',
				stars: 11262,
				downloads: [{ value: 176924, source: 'npm', pkg: '@voltagent/core' }],
				status: 'stabilny',
			},
			{
				id: 'open-mercato',
				name: 'Open Mercato',
				url: 'https://www.openmercato.com/',
				repo: 'open-mercato/open-mercato',
				best: 'CRM i ERP z agentami',
				desc: 'Otwarty framework aplikacji biznesowych na Next.js i PostgreSQL, z gotowymi modułami CRM, sprzedaży i magazynu. Ma typowanych agentów, serwer MCP i akceptację zmian w danych przez człowieka, a agentom kodującym daje AGENTS.md, skille i pracę od specyfikacji.',
				langs: ['TypeScript'],
				license: 'MIT (rdzeń)',
				version: '0.11.0',
				stars: 2079,
				downloads: [{ value: 157852, source: 'npm', pkg: '@open-mercato/core' }],
				status: 'wczesny',
				note: 'To fundament całej aplikacji, a nie sama biblioteka do agentów. Moduły enterprise mają osobną licencję.',
			},
		],
	},
	{
		id: 'jvm-dotnet',
		name: 'Java, Kotlin i .NET',
		desc: 'Agenci tam, gdzie stoją systemy transakcyjne. Bez przepisywania backendu na Pythona. Microsoft Agent Framework (.NET) i Google ADK (Java i Kotlin) są w pierwszej kategorii.',
		items: [
			{
				id: 'spring-ai',
				name: 'Spring AI',
				url: 'https://spring.io/projects/spring-ai',
				repo: 'spring-projects/spring-ai',
				best: 'Agenci w Spring Boot',
				desc: 'Oficjalny projekt Spring: modele, narzędzia, MCP i wzorce agentowe w stylu znanym każdemu zespołowi Spring Boot.',
				langs: ['Java'],
				license: 'Apache 2.0',
				version: '2.1.1',
				stars: 9811,
				status: 'stabilny',
			},
			{
				id: 'langchain4j',
				name: 'LangChain4j',
				url: 'https://docs.langchain4j.dev/',
				repo: 'langchain4j/langchain4j',
				best: 'Java poza Springiem',
				desc: 'Niezależna od LangChain Inc. biblioteka dla Javy: modele, narzędzia, RAG i moduł agentowy, z integracjami dla Quarkusa i Springa.',
				langs: ['Java'],
				license: 'Apache 2.0',
				version: '1.26.0',
				stars: 13581,
				status: 'stabilny',
			},
			{
				id: 'embabel',
				name: 'Embabel',
				url: 'https://github.com/embabel/embabel-agent',
				repo: 'embabel/embabel-agent',
				best: 'Planowanie celów na JVM',
				desc: 'Framework od Roda Johnsona, twórcy Springa. Agent planuje kroki do celu (GOAP), a akcje to zwykłe, typowane metody w Javie albo Kotlinie.',
				langs: ['Kotlin', 'Java'],
				license: 'Apache 2.0',
				version: '1.5.6',
				stars: 4594,
				status: 'stabilny',
			},
			{
				id: 'koog',
				name: 'Koog',
				url: 'https://github.com/JetBrains/koog',
				repo: 'JetBrains/koog',
				best: 'Kotlin i Java od JetBrains',
				desc: 'Framework agentów od JetBrains z osobnym API dla Kotlina i dla Javy. Java działa na JVM, a Kotlin także na Androidzie, iOS i innych platformach Kotlin Multiplatform.',
				langs: ['Kotlin', 'Java'],
				license: 'Apache 2.0',
				version: '1.5.0',
				stars: 4695,
				status: 'stabilny',
			},
			{
				id: 'semantic-kernel',
				name: 'Semantic Kernel',
				url: 'https://learn.microsoft.com/semantic-kernel/',
				repo: 'microsoft/semantic-kernel',
				best: 'Istniejące systemy na SK',
				desc: 'Poprzednik Agent Framework w .NET, Pythonie i Javie. Wciąż wydawany, ale Microsoft kieruje nowe projekty do Agent Framework i ma gotowy przewodnik migracji.',
				langs: ['.NET', 'Python', 'Java'],
				license: 'MIT',
				version: '1.83.0 (.NET), 1.48.0 (Python)',
				stars: 28925,
				downloads: [{ value: 364491, source: 'PyPI', pkg: 'semantic-kernel' }],
				status: 'stabilny',
			},
		],
	},
	{
		id: 'harnessy',
		name: 'Harnessy, czyli gotowe pętle agenta',
		desc: 'Hit 2026 roku: zamiast klocków dostajesz działającego agenta z planowaniem, plikami, terminalem, subagentami i pamięcią. Ty dokładasz narzędzia, reguły i testy. Claude Agent SDK, Strands Harness i Pydantic AI Harness opisujemy w swoich kategoriach.',
		items: [
			{
				id: 'deepagents',
				name: 'Deep Agents',
				url: 'https://github.com/langchain-ai/deepagents',
				repo: 'langchain-ai/deepagents',
				best: 'Długie zadania na LangGraph',
				desc: 'Harness od LangChain: planowanie zadań, system plików, subagenci i rozbudowany prompt systemowy, zbudowany na LangGraph. Wzorowany na agentach w stylu Claude Code i Deep Research.',
				langs: ['Python', 'TypeScript'],
				license: 'MIT',
				version: '0.7.58 (Python), 1.18.0 (JS)',
				stars: 32322,
				downloads: [
					{ value: 12513412, source: 'PyPI', pkg: 'deepagents' },
					{ value: 3078960, source: 'npm', pkg: 'deepagents' },
				],
				status: 'wczesny',
			},
			{
				id: 'copilot-sdk',
				name: 'Microsoft Copilot SDK',
				url: 'https://github.com/microsoft/copilot-sdk',
				repo: 'microsoft/copilot-sdk',
				best: 'Silnik Copilota w Twojej aplikacji',
				desc: 'Dawniej GitHub Copilot SDK. Ten sam silnik, który napędza Copilot CLI: planowanie, narzędzia i edycja plików, dostępny z sześciu języków. Od 28 października 2026 ten harness uruchomisz też w chmurze, w Microsoft Foundry (podgląd).',
				langs: ['TypeScript', 'Python', 'Go', '.NET', 'Java', 'Rust'],
				license: 'MIT',
				version: '2.0.16',
				stars: 10808,
				downloads: [
					{ value: 8029708, source: 'npm', pkg: '@microsoft/copilot-sdk + @github/copilot-sdk' },
					{ value: 3282421, source: 'PyPI', pkg: 'microsoft-copilot-sdk + github-copilot-sdk' },
				],
				status: 'stabilny',
				note: 'Wymaga subskrypcji GitHub Copilot, chyba że podłączysz własne klucze do modeli.',
			},
			{
				id: 'codex-sdk',
				name: 'OpenAI Codex SDK',
				url: 'https://github.com/openai/codex',
				repo: 'openai/codex',
				best: 'Agent kodujący z Twojego kodu',
				desc: 'Programistyczny dostęp do agenta Codex z TypeScript i Pythona: uruchamiasz wątki pracy nad repozytorium z własnej aplikacji albo z CI. Przydatny, gdy agentem ma być akurat agent programista.',
				langs: ['TypeScript', 'Python'],
				license: 'Apache 2.0',
				version: '0.180.0',
				stars: 140731,
				downloads: [
					{ value: 9478567, source: 'npm', pkg: '@openai/codex-sdk' },
					{ value: 2979861, source: 'PyPI', pkg: 'openai-codex' },
				],
				status: 'wczesny',
			},
			{
				id: 'grok-build-sdk',
				name: 'Grok Build SDK',
				url: 'https://docs.grok.com/build/agents-window/sdk/typescript',
				best: 'Agent z dawnego Cursora',
				desc: 'Dawniej Cursor SDK. Uruchamiasz z własnego kodu tego samego agenta, który działa w edytorze, lokalnie albo w chmurze producenta. Edytor nazywa się dziś Grok Build, ale pakiety zachowały stare nazwy.',
				langs: ['TypeScript', 'Python'],
				license: 'Komercyjna',
				version: '1.7.0',
				downloads: [
					{ value: 7927201, source: 'npm', pkg: '@cursor/sdk' },
					{ value: 946577, source: 'PyPI', pkg: 'cursor-sdk' },
				],
				status: 'stabilny',
				note: 'Lokalnie działa tylko pętla agenta. Modele zawsze uruchamia producent, więc trudniej się stąd wyprowadzić.',
			},
			{
				id: 'deepseek-harness',
				name: 'DeepSeek Harness',
				url: 'https://github.com/deepseek-ai/deepseek-harness',
				repo: 'deepseek-ai/deepseek-harness',
				best: 'Harness zbudowany z wtyczek',
				desc: 'Otwarty harness od DeepSeek z sierpnia 2026, w którym każdy element jest wtyczką. Uruchomisz go jednym poleceniem z interfejsem w przeglądarce, a do własnego programu włączysz przez SDK dla Pythona. Działa też z modelami innych firm.',
				langs: ['TypeScript', 'Python'],
				license: 'MIT',
				version: '0.4.0-rc.2',
				stars: 302961,
				downloads: [{ value: 3350947, source: 'npm', pkg: '@deepseek-ai/dsh' }],
				status: 'wczesny',
				note: 'To wersja deweloperska. Autorzy zapowiadają zmiany łamiące zgodność i sami odradzają użycie na produkcji, bo projekt nie przeszedł audytu bezpieczeństwa. Przy oficjalnym API DeepSeeka domyślnie wysyła też logi sesji, co można wyłączyć.',
			},
			{
				id: 'openhands-sdk',
				name: 'OpenHands Agent SDK',
				url: 'https://github.com/OpenHands/software-agent-sdk',
				repo: 'OpenHands/software-agent-sdk',
				best: 'Otwarty agent programista',
				desc: 'SDK, na którym stoi OpenHands, otwarty agent do programowania (97 tys. gwiazdek). Daje pętlę agenta, narzędzia i izolowane środowiska do automatyzacji pracy nad kodem.',
				langs: ['Python', 'TypeScript'],
				license: 'MIT',
				version: '1.73.1',
				stars: 1576,
				downloads: [{ value: 4691096, source: 'PyPI', pkg: 'openhands-sdk' }],
				status: 'stabilny',
			},
			{
				id: 'pi',
				name: 'Pi',
				url: 'https://github.com/earendil-works/pi',
				repo: 'earendil-works/pi',
				best: 'Minimalny toolkit agenta',
				desc: 'Zestaw do budowy agentów: jedno API do wielu modeli, pętla agenta, interfejs terminalowy i agent programista w CLI. Mały rdzeń, który łatwo rozbudować.',
				langs: ['TypeScript'],
				license: 'MIT',
				version: '1.12.0',
				stars: 130714,
				status: 'stabilny',
			},
			{
				id: 'goose',
				name: 'goose',
				url: 'https://github.com/aaif-goose/goose',
				repo: 'aaif-goose/goose',
				best: 'Otwarty agent w AAIF',
				desc: 'Otwarty agent ogólnego przeznaczenia zapoczątkowany przez Block, dziś projekt Agentic AI Foundation. Działa lokalnie, z wybranym modelem i rozszerzeniami MCP.',
				langs: ['Rust'],
				license: 'Apache 2.0',
				version: '1.64.0',
				stars: 58402,
				status: 'stabilny',
			},
			{
				id: 'openclaw',
				name: 'OpenClaw',
				url: 'https://github.com/openclaw/openclaw',
				repo: 'openclaw/openclaw',
				best: 'Osobisty agent (to aplikacja)',
				desc: 'Najgłośniejszy projekt agentowy 2026 roku: osobisty asystent, który działa na Twoim komputerze i łączy model z aplikacjami, plikami i kontami. Rozszerzasz go skillami, ale to gotowa aplikacja, a nie framework.',
				langs: ['TypeScript'],
				license: 'MIT',
				version: '2026.12.24',
				stars: 397131,
				status: 'aplikacja',
				note: 'Ma szeroki dostęp do plików i kont. Firmy bezpieczeństwa radzą uruchamiać go w maszynie wirtualnej albo na osobnym urządzeniu.',
			},
		],
	},
	{
		id: 'pamiec',
		name: 'Pamięć i kontekst',
		desc: 'Żeby agent pamiętał użytkownika, ustalenia i fakty między sesjami. Pamięć to dziś osobna warstwa, a nie po prostu lista wiadomości.',
		items: [
			{
				id: 'mem0',
				name: 'Mem0',
				url: 'https://mem0.ai/',
				repo: 'mem0ai/mem0',
				best: 'Pamięć dla dowolnego agenta',
				desc: 'Warstwa pamięci, którą dokładasz do istniejącego agenta: zapisuje fakty o użytkowniku i sesjach, a potem podaje tylko to, co istotne. Wersja otwarta i chmurowa.',
				langs: ['Python', 'TypeScript'],
				license: 'Apache 2.0',
				version: '2.2.1',
				stars: 71183,
				downloads: [{ value: 2525212, source: 'PyPI', pkg: 'mem0ai' }],
				status: 'stabilny',
			},
			{
				id: 'graphiti',
				name: 'Graphiti (Zep)',
				url: 'https://www.getzep.com/',
				repo: 'getzep/graphiti',
				best: 'Graf wiedzy w czasie',
				desc: 'Buduje graf wiedzy, który pamięta, kiedy dany fakt był prawdziwy, więc agent odróżni stan obecny od historycznego. Rdzeń pamięci w Zep, dostępny też jako serwer MCP. Od grudnia 2026 w wersji 1.0.',
				langs: ['Python'],
				license: 'Apache 2.0',
				version: '1.0.1',
				stars: 34060,
				downloads: [{ value: 1291053, source: 'PyPI', pkg: 'graphiti-core' }],
				status: 'stabilny',
			},
			{
				id: 'letta',
				name: 'Letta',
				url: 'https://www.letta.com/',
				repo: 'letta-ai/letta-code',
				best: 'Agenci ze stanem (dawniej MemGPT)',
				desc: 'Następca MemGPT: agenci, którzy sami zarządzają swoją pamięcią i żyją dłużej niż jedna rozmowa. Dziś to Letta Code, gotowy harness z pamięcią, oraz SDK dla TypeScript. Dawny serwer w Pythonie wycofano w sierpniu 2026.',
				langs: ['TypeScript'],
				license: 'Apache 2.0',
				version: '0.34.132',
				stars: 4107,
				downloads: [{ value: 308336, source: 'npm', pkg: '@letta-ai/letta-code' }],
				status: 'wczesny',
			},
		],
	},
	{
		id: 'glos-przegladarka',
		name: 'Głos, przeglądarka i komputer',
		desc: 'Agenci, którzy rozmawiają przez telefon, klikają w przeglądarce albo obsługują aplikacje. Inne wymagania: opóźnienia, odporność na zmiany interfejsu i bezpieczeństwo.',
		items: [
			{
				id: 'livekit-agents',
				name: 'LiveKit Agents',
				url: 'https://docs.livekit.io/agents/',
				repo: 'livekit/agents',
				best: 'Głos w czasie rzeczywistym',
				desc: 'Framework do agentów głosowych i wideo na infrastrukturze WebRTC: rozpoznawanie mowy, model, synteza i wykrywanie końca wypowiedzi w jednym potoku.',
				langs: ['Python', 'TypeScript'],
				license: 'Apache 2.0',
				version: '1.9.7 (Python), 1.12.1 (JS)',
				stars: 16136,
				downloads: [{ value: 4641468, source: 'PyPI', pkg: 'livekit-agents' }],
				status: 'stabilny',
			},
			{
				id: 'pipecat',
				name: 'Pipecat',
				url: 'https://www.pipecat.ai/',
				repo: 'pipecat-ai/pipecat',
				best: 'Głos z dowolnym dostawcą',
				desc: 'Otwarty framework od Daily do rozmów głosowych i multimodalnych, z wymiennymi dostawcami mowy, modeli i transportu.',
				langs: ['Python'],
				license: 'BSD-2-Clause',
				version: '1.19.0',
				stars: 18307,
				downloads: [{ value: 2623342, source: 'PyPI', pkg: 'pipecat-ai' }],
				status: 'stabilny',
			},
			{
				id: 'browser-use',
				name: 'Browser Use',
				url: 'https://browser-use.com/',
				repo: 'browser-use/browser-use',
				best: 'Agent w przeglądarce',
				desc: 'Daje agentowi przeglądarkę: model widzi stronę i sam klika, wpisuje i przechodzi dalej. Najpopularniejszy projekt tej kategorii na GitHubie.',
				langs: ['Python'],
				license: 'MIT',
				version: '1.0.12',
				stars: 124714,
				downloads: [{ value: 7372808, source: 'PyPI', pkg: 'browser-use' }],
				status: 'stabilny',
			},
			{
				id: 'stagehand',
				name: 'Stagehand',
				url: 'https://www.stagehand.dev/',
				repo: 'browserbase/stagehand',
				best: 'Automatyzacja web w kodzie',
				desc: 'Od Browserbase: łączy zwykły kod automatyzacji z poleceniami w języku naturalnym (act, extract, observe), więc nie każdy krok musi zgadywać model. Ma SDK dla TypeScript, Pythona i Go.',
				langs: ['TypeScript', 'Python', 'Go'],
				license: 'MIT',
				version: '4.5.0',
				stars: 26448,
				downloads: [{ value: 9915656, source: 'npm', pkg: '@browserbasehq/stagehand' }],
				status: 'stabilny',
			},
			{
				id: 'skyvern',
				name: 'Skyvern',
				url: 'https://www.skyvern.com/',
				repo: 'Skyvern-AI/skyvern',
				best: 'Formularze i portale',
				desc: 'Automatyzuje powtarzalne procesy w przeglądarce, takie jak formularze i portale, z pomocą modeli widzących ekran. Uwaga na licencję AGPL przy wbudowywaniu w produkt.',
				langs: ['Python'],
				license: 'AGPL-3.0',
				version: '1.0.60',
				stars: 23790,
				status: 'stabilny',
			},
		],
	},
	{
		id: 'low-code',
		name: 'Low-code i platformy wizualne',
		desc: 'Agenci składani z bloczków na kanwie. Najszybsza droga dla zespołów biznesowych, ale też największe ryzyko, gdy platforma zmieni zasady albo zniknie.',
		items: [
			{
				id: 'n8n',
				name: 'n8n',
				url: 'https://n8n.io/',
				repo: 'n8n-io/n8n',
				best: 'Agent jako krok procesu',
				desc: 'Platforma automatyzacji z węzłem AI Agent i setkami integracji, do postawienia u siebie. Najlepsza, gdy agent jest jednym z kroków większego procesu. Od września 2026 ma też samodzielnych agentów, na razie w podglądzie.',
				langs: ['No-code', 'TypeScript'],
				license: 'Sustainable Use (fair-code)',
				version: '3.7.8',
				stars: 216072,
				status: 'platforma',
				note: 'Linia 3.x jest stabilna od 26 listopada 2026 i działa tylko w Dockerze, bez instalacji przez npm. Zniknęły też starsze tryby węzła AI Agent. Przed przejściem z 2.x uruchom wbudowany raport migracji.',
			},
			{
				id: 'dify',
				name: 'Dify',
				url: 'https://dify.ai/',
				repo: 'langgenius/dify',
				best: 'Aplikacje LLM na kanwie',
				desc: 'Platforma do budowy aplikacji i agentów na kanwie, z RAG, narzędziami i monitoringiem, do hostowania u siebie.',
				langs: ['No-code', 'Python'],
				license: 'Dify Open Source License',
				version: '1.21.1',
				stars: 163996,
				status: 'platforma',
				note: 'Licencja się zmienia. Wydanie 1.21.1 ma jeszcze Apache 2.0 z dodatkowymi warunkami, między innymi dla usług wielodzierżawczych. Główna gałąź kodu od 29 grudnia 2026 jest na zwykłym Apache 2.0.',
			},
			{
				id: 'langflow',
				name: 'Langflow',
				url: 'https://www.langflow.org/',
				repo: 'langflow-ai/langflow',
				best: 'Wizualne przepływy agentów',
				desc: 'Wizualny edytor przepływów i agentów z eksportem do API i serwera MCP. Rozwijany przez DataStax, dziś część IBM.',
				langs: ['No-code', 'Python'],
				license: 'MIT',
				version: '1.14.1',
				stars: 157603,
				status: 'platforma',
			},
			{
				id: 'sim',
				name: 'Sim',
				url: 'https://www.sim.ai/',
				repo: 'simstudioai/sim',
				best: 'Otwarta kanwa agentów',
				desc: 'Otwarta alternatywa dla komercyjnych kanw agentowych: przepływy z blokami agentów, narzędzi i warunków, do uruchomienia w chmurze albo u siebie.',
				langs: ['No-code', 'TypeScript'],
				license: 'Apache 2.0',
				version: '0.9.92',
				stars: 30398,
				status: 'platforma',
			},
			{
				id: 'copilot-studio',
				name: 'Microsoft Copilot Studio',
				url: 'https://www.microsoft.com/microsoft-copilot/microsoft-copilot-studio',
				best: 'Agenci w Microsoft 365',
				desc: 'Kanwa Microsoftu do agentów dla Teams, Microsoft 365 i Power Platform, z konektorami do systemów firmowych. Naturalna, gdy firma i tak stoi na ekosystemie Microsoftu.',
				langs: ['No-code'],
				license: 'Komercyjna',
				status: 'platforma',
			},
		],
	},
	{
		id: 'hosting',
		name: 'Uruchamianie i hosting agentów',
		desc: 'Gdzie agent naprawdę działa: izolacja, sesje, pamięć, tożsamość i rozliczenia. Tu zapada decyzja, jak mocno zwiążesz się z jedną chmurą.',
		items: [
			{
				id: 'agentcore',
				name: 'Amazon Bedrock AgentCore',
				url: 'https://aws.amazon.com/bedrock/agentcore/',
				best: 'Runtime na AWS',
				desc: 'Usługi AWS do uruchamiania agentów z dowolnego frameworka: runtime, pamięć, tożsamość, bramka do narzędzi i obserwowalność. Ma też zarządzany harness oparty na Strands.',
				langs: ['Python', 'TypeScript'],
				license: 'Komercyjna',
				status: 'platforma',
			},
			{
				id: 'foundry-agent-service',
				name: 'Microsoft Foundry Agent Service',
				url: 'https://learn.microsoft.com/azure/foundry/agents/overview',
				best: 'Runtime na Azure',
				desc: 'Usługa Azure do uruchamiania agentów: od agentów z samego promptu po kontenery z własnym kodem (Agent Framework, LangGraph i inne), z izolacją sesji i pamięcią.',
				langs: ['.NET', 'Python'],
				license: 'Komercyjna',
				status: 'platforma',
			},
			{
				id: 'gemini-agent-platform',
				name: 'Gemini platform (Google Cloud)',
				url: 'https://cloud.google.com/gemini/platform',
				best: 'Runtime na Google Cloud',
				desc: 'Dawniej Vertex AI, a od kwietnia 2026 Gemini Enterprise Agent Platform. Miejsce na wdrożenie agentów ADK i innych frameworków, z sesjami i bankiem pamięci.',
				langs: ['Python', 'TypeScript', 'Go', 'Java'],
				license: 'Komercyjna',
				status: 'platforma',
			},
			{
				id: 'claude-managed-agents',
				name: 'Claude Managed Agents',
				url: 'https://platform.claude.com/docs/en/managed-agents/overview',
				best: 'Hostowane agenty Claude',
				desc: 'Infrastruktura agentów utrzymywana przez Anthropic: kontenery, uprawnienia i pętla agenta po stronie dostawcy. Beta od 8 kwietnia 2026, od 1 grudnia także w Amazon Bedrock (podgląd). Od 12 listopada całą usługę można też postawić u siebie, na razie po zgłoszeniu do Anthropic.',
				langs: ['Python', 'TypeScript'],
				license: 'Komercyjna',
				status: 'platforma',
			},
			{
				id: 'langsmith-agent-server',
				name: 'LangSmith Agent Server',
				url: 'https://www.langchain.com/langsmith/agent-server',
				best: 'Runtime agentów LangChain',
				desc: 'Runtime LangChain (dawniej LangGraph Platform): trwałe wykonanie, akceptacje człowieka, pamięć, kolejka zadań, studio do debugowania oraz natywne MCP i A2A. Działa w chmurze, hybrydowo albo u siebie.',
				langs: ['Python', 'TypeScript'],
				license: 'Komercyjna',
				status: 'platforma',
			},
		],
	},
	{
		id: 'protokoly',
		name: 'Protokoły i standardy',
		desc: 'Wspólne języki agentów, narzędzi i interfejsów. To one, a nie frameworki, decydują, czy za rok przeniesiesz agenta bez przepisywania.',
		items: [
			{
				id: 'mcp',
				name: 'MCP (Model Context Protocol)',
				url: 'https://modelcontextprotocol.io/',
				repo: 'modelcontextprotocol/modelcontextprotocol',
				best: 'Narzędzia i dane dla agenta',
				desc: 'Standard podłączania narzędzi i danych do agentów. Specyfikacja 2026-07-28 przeszła na bezstanowy rdzeń, a Roots, Sampling i Logging są przestarzałe, choć działają jeszcze co najmniej rok. Projekt Agentic AI Foundation.',
				langs: ['Python', 'TypeScript', '.NET', 'Java', 'Go'],
				license: 'Otwarta specyfikacja',
				version: 'spec 2026-07-28',
				stars: 10050,
				downloads: [
					{ value: 429298095, source: 'PyPI', pkg: 'mcp' },
					// Core to wspólny rdzeń pakietów server i client, więc liczymy tylko jego, bez dublowania.
					{ value: 662294083, source: 'npm', pkg: '@modelcontextprotocol/sdk + @modelcontextprotocol/core' },
				],
				status: 'standard',
				note: 'Dawny pakiet SDK dla TypeScript (@modelcontextprotocol/sdk) ma zapewnione poprawki co najmniej do 27 stycznia 2027. Nowe projekty zaczynaj od pakietów server i client.',
			},
			{
				id: 'a2a',
				name: 'A2A (Agent2Agent)',
				url: 'https://a2a-protocol.org/',
				repo: 'a2aproject/A2A',
				best: 'Rozmowy agent z agentem',
				desc: 'Protokół współpracy agentów różnych firm i frameworków. Wersja 1.0 z marca 2026 dodała między innymi podpisane karty agentów, a od 17 sierpnia 2026 A2A jest projektem AAIF.',
				langs: ['Python', 'TypeScript', '.NET', 'Java', 'Go'],
				license: 'Apache 2.0',
				version: '1.0.1',
				stars: 27130,
				downloads: [
					{ value: 14751507, source: 'PyPI', pkg: 'a2a-sdk' },
					{ value: 33136695, source: 'npm', pkg: '@a2a-js/sdk' },
				],
				status: 'standard',
			},
			{
				id: 'ag-ui',
				name: 'AG-UI',
				url: 'https://docs.ag-ui.com/',
				repo: 'ag-ui-protocol/ag-ui',
				best: 'Agent i interfejs',
				desc: 'Protokół zdarzeń między agentem a interfejsem użytkownika: strumieniowanie, wspólny stan i akceptacje. Zapoczątkowany przez CopilotKit, obsługiwany przez wiele frameworków z tej listy.',
				langs: ['TypeScript', 'Python'],
				license: 'MIT',
				version: '1.0.9',
				stars: 24120,
				downloads: [{ value: 41389919, source: 'npm', pkg: '@ag-ui/core' }],
				status: 'standard',
			},
			{
				id: 'acp',
				name: 'Agent Client Protocol',
				url: 'https://agentclientprotocol.com/',
				repo: 'agentclientprotocol/agent-client-protocol',
				best: 'Agent i edytor kodu',
				desc: 'Standard zapoczątkowany przez Zed, który łączy agentów programistów z edytorami, tak jak LSP łączy edytory z językami. Dzięki niemu jeden agent działa w wielu IDE.',
				langs: ['Rust', 'TypeScript', 'Python'],
				license: 'Apache 2.0',
				version: 'schemat 1.39.1',
				stars: 4977,
				status: 'standard',
			},
			{
				id: 'agents-md',
				name: 'AGENTS.md',
				url: 'https://agents.md/',
				repo: 'agentsmd/agents.md',
				best: 'Instrukcje dla agentów w repo',
				desc: 'Prosty plik z instrukcjami dla agentów programistów, czytany przez wiele narzędzi. Zapoczątkowany przez OpenAI, dziś projekt Agentic AI Foundation.',
				langs: ['Markdown'],
				license: 'MIT',
				stars: 26291,
				status: 'standard',
			},
			{
				id: 'agent-skills',
				name: 'Agent Skills',
				url: 'https://agentskills.io/',
				repo: 'agentskills/agentskills',
				best: 'Przenośne umiejętności',
				desc: 'Otwarty format skilli: folder z instrukcją SKILL.md, skryptami i zasobami, który agent ładuje dopiero wtedy, gdy jest potrzebny. Opublikowany przez Anthropic w grudniu 2025, od 22 października 2026 projekt Agentic AI Foundation. Obsługuje go ponad 70 platform.',
				langs: ['Markdown'],
				license: 'Apache 2.0',
				stars: 28561,
				status: 'standard',
			},
			{
				id: 'a2ui',
				name: 'A2UI',
				url: 'https://a2ui.org/',
				repo: 'a2ui-project/a2ui',
				best: 'Interfejs od agenta',
				desc: 'Otwarty format, w którym agent wysyła opis interfejsu, a aplikacja rysuje go własnymi, natywnymi komponentami. Bezpieczniejsze niż kod HTML generowany przez model.',
				langs: ['TypeScript', 'Python'],
				license: 'Apache 2.0',
				version: 'spec 1.0',
				stars: 20615,
				status: 'standard',
			},
		],
	},
	{
		id: 'produkcja',
		name: 'Obserwowalność, testy i trwałe wykonanie',
		desc: 'To odróżnia demo od produkcji: ślady wywołań, testy jakości, koszty i wznawianie po awarii. Te narzędzia działają z każdym frameworkiem z tej listy.',
		items: [
			{
				id: 'langfuse',
				name: 'Langfuse',
				url: 'https://langfuse.com/',
				repo: 'langfuse/langfuse',
				best: 'Otwarte śledzenie i ewaluacje',
				desc: 'Otwarta platforma do śledzenia, ewaluacji i zarządzania promptami, do postawienia u siebie. Podłączysz ją do praktycznie każdego frameworka przez OpenTelemetry. Od stycznia 2026 należy do ClickHouse.',
				langs: ['Python', 'TypeScript'],
				license: 'MIT (rdzeń)',
				version: '4.107 (serwer), 5.4.0 (SDK)',
				stars: 39236,
				downloads: [{ value: 33628458, source: 'PyPI', pkg: 'langfuse' }],
				status: 'stabilny',
			},
			{
				id: 'langsmith',
				name: 'LangSmith',
				url: 'https://www.langchain.com/langsmith',
				best: 'Śledzenie w ekosystemie LangChain',
				desc: 'Komercyjna platforma LangChain do śledzenia, ewaluacji i wdrażania agentów. Działa też z innymi frameworkami, ale najwygodniej z LangGraph.',
				langs: ['Python', 'TypeScript'],
				license: 'Komercyjna',
				status: 'platforma',
			},
			{
				id: 'phoenix',
				name: 'Arize Phoenix',
				url: 'https://phoenix.arize.com/',
				repo: 'Arize-ai/phoenix',
				best: 'Śledzenie na OpenTelemetry',
				desc: 'Otwarte narzędzie Arize do śledzenia i ewaluacji, oparte na OpenTelemetry i OpenInference. Licencja Elastic 2.0 ogranicza oferowanie go jako usługi.',
				langs: ['Python', 'TypeScript'],
				license: 'Elastic 2.0',
				version: '23.5.0',
				stars: 12892,
				downloads: [{ value: 527617, source: 'PyPI', pkg: 'arize-phoenix' }],
				status: 'stabilny',
			},
			{
				id: 'opik',
				name: 'Opik',
				url: 'https://www.comet.com/site/products/opik/',
				repo: 'comet-ml/opik',
				best: 'Ewaluacje i optymalizacja',
				desc: 'Otwarta platforma Comet do śledzenia, testów i automatycznej optymalizacji promptów i agentów.',
				langs: ['Python', 'TypeScript'],
				license: 'Apache 2.0',
				version: '2.5.24',
				stars: 23744,
				downloads: [{ value: 2426466, source: 'PyPI', pkg: 'opik' }],
				status: 'stabilny',
			},
			{
				id: 'mlflow',
				name: 'MLflow',
				url: 'https://mlflow.org/',
				repo: 'mlflow/mlflow',
				best: 'Gdy firma już ma MLflow',
				desc: 'Od wersji 3 klasyczne narzędzie MLOps śledzi też aplikacje GenAI i agentów, z ewaluacjami i wersjonowaniem promptów. Naturalne w firmach na Databricks.',
				langs: ['Python'],
				license: 'Apache 2.0',
				version: '3.19.0',
				stars: 30909,
				downloads: [{ value: 20926168, source: 'PyPI', pkg: 'mlflow' }],
				status: 'stabilny',
			},
			{
				id: 'logfire',
				name: 'Pydantic Logfire',
				url: 'https://pydantic.dev/logfire',
				repo: 'pydantic/logfire',
				best: 'Obserwowalność dla Pydantic AI',
				desc: 'Platforma obserwowalności od twórców Pydantic, zbudowana na OpenTelemetry, z pierwszorzędną obsługą Pydantic AI. SDK jest otwarte, platforma komercyjna.',
				langs: ['Python', 'TypeScript'],
				license: 'MIT (SDK)',
				version: '6.3.0 (SDK)',
				stars: 4632,
				status: 'platforma',
			},
			{
				id: 'promptfoo',
				name: 'Promptfoo',
				url: 'https://www.promptfoo.dev/',
				repo: 'promptfoo/promptfoo',
				best: 'Testy i red teaming w CI',
				desc: 'Testy promptów, agentów i RAG z linii poleceń oraz skanowanie podatności (red teaming), łatwe do wpięcia w CI. Od 2026 roku należy do OpenAI, które poleca je zamiast wygaszonego Evals. Kod zostaje otwarty i działa z modelami różnych firm.',
				langs: ['TypeScript'],
				license: 'MIT',
				version: '0.128.0',
				stars: 29052,
				status: 'wczesny',
			},
			{
				id: 'temporal',
				name: 'Temporal',
				url: 'https://temporal.io/',
				repo: 'temporalio/temporal',
				best: 'Trwałe wykonanie',
				desc: 'Silnik trwałych workflow: agent przeżyje restart, przekroczony czas czy awarię i wznowi pracę od ostatniego kroku. Ma gotowe integracje z OpenAI Agents SDK i Pydantic AI.',
				langs: ['Go', 'Python', 'TypeScript', 'Java', '.NET'],
				license: 'MIT',
				version: '1.33.0 (serwer), 1.38.0 (SDK Python)',
				stars: 25358,
				downloads: [{ value: 52254907, source: 'PyPI', pkg: 'temporalio' }],
				status: 'stabilny',
			},
			{
				id: 'dbos',
				name: 'DBOS',
				url: 'https://www.dbos.dev/',
				repo: 'dbos-inc/dbos-transact-py',
				best: 'Trwałość w Postgresie',
				desc: 'Lekka biblioteka trwałego wykonania, która zapisuje stan w Postgresie zamiast w osobnym klastrze. Integruje się między innymi z Pydantic AI.',
				langs: ['Python', 'TypeScript'],
				license: 'MIT',
				version: '3.9.0',
				stars: 1792,
				downloads: [{ value: 5631137, source: 'PyPI', pkg: 'dbos' }],
				status: 'stabilny',
			},
			{
				id: 'trigger-dev',
				name: 'Trigger.dev',
				url: 'https://trigger.dev/',
				repo: 'triggerdotdev/trigger.dev',
				best: 'Długie zadania w TS',
				desc: 'Otwarta platforma do długich zadań w tle w TypeScript, z ponawianiem i kolejkami. Przydatna dla agentów, które pracują minutami albo godzinami.',
				langs: ['TypeScript'],
				license: 'Apache 2.0',
				version: '4.9.10',
				stars: 17044,
				status: 'stabilny',
			},
		],
	},
	{
		id: 'archiwum',
		name: 'Wygaszone i zamrożone',
		desc: 'Projekty, które w 2026 przestały się rozwijać albo zostały wyłączone. Nie zaczynaj na nich nowych wdrożeń, a jeśli już na nich stoisz, zaplanuj migrację.',
		items: [
			{
				id: 'openai-agent-builder',
				name: 'OpenAI Agent Builder',
				url: 'https://openai.com/index/introducing-agentkit/',
				best: 'Wyłączony 30.11.2026',
				desc: 'Wizualny kreator z pakietu AgentKit, pokazany w październiku 2025 i wyłączony 30 listopada 2026 razem z produktem Evals. OpenAI kieruje do Agents SDK (logika w kodzie) albo do Workspace Agents w ChatGPT.',
				langs: ['No-code'],
				license: 'Komercyjna',
				status: 'archiwum',
			},
			{
				id: 'autogen',
				name: 'AutoGen',
				url: 'https://github.com/microsoft/autogen',
				repo: 'microsoft/autogen',
				best: 'Następca: Agent Framework',
				desc: 'Pionier rozmów wielu agentów z Microsoft Research. Repozytorium jest w archiwum od 20 listopada 2026 i nie dostaje nawet poprawek bezpieczeństwa. Następcą jest Microsoft Agent Framework. Kod dla linii 0.2 utrzymuje jeszcze AG2 Classic, ale tylko z krytycznymi poprawkami.',
				langs: ['Python', '.NET'],
				license: 'MIT (kod)',
				version: '0.7.5',
				stars: 62031,
				downloads: [{ value: 408874, source: 'PyPI', pkg: 'autogen-agentchat' }],
				status: 'archiwum',
			},
			{
				id: 'flowise',
				name: 'Flowise',
				url: 'https://github.com/FlowiseAI/Flowise',
				repo: 'FlowiseAI/Flowise',
				best: 'Archiwum od 13.08.2026',
				desc: 'Popularna kanwa agentów, przejęta przez Workday w 2025 roku. Zamrożenie kodu 29 lipca 2026, repozytorium w archiwum od 13 sierpnia 2026, bez dalszych łatek bezpieczeństwa.',
				langs: ['No-code', 'TypeScript'],
				license: 'Apache 2.0 (z wyjątkami)',
				version: '3.1.4',
				stars: 55635,
				status: 'archiwum',
			},
			{
				id: 'swarm',
				name: 'OpenAI Swarm',
				url: 'https://github.com/openai/swarm',
				repo: 'openai/swarm',
				best: 'Tylko do nauki',
				desc: 'Edukacyjny eksperyment OpenAI z 2024 roku, zastąpiony przez Agents SDK. Dobry do zrozumienia wzorca przekazań, nie do produkcji.',
				langs: ['Python'],
				license: 'MIT',
				stars: 22409,
				status: 'archiwum',
			},
			{
				id: 'metagpt',
				name: 'MetaGPT',
				url: 'https://github.com/FoundationAgents/MetaGPT',
				repo: 'FoundationAgents/MetaGPT',
				best: 'Zamrożony',
				desc: 'Głośny projekt „firmy programistycznej z agentów” z 72 tys. gwiazdek. Ostatnie wydanie w marcu 2025, ostatnia zmiana w kodzie w styczniu 2026.',
				langs: ['Python'],
				license: 'MIT',
				version: '0.8.2',
				stars: 71893,
				status: 'archiwum',
			},
			{
				id: 'taskweaver',
				name: 'TaskWeaver',
				url: 'https://github.com/microsoft/TaskWeaver',
				repo: 'microsoft/TaskWeaver',
				best: 'Archiwum',
				desc: 'Framework Microsoftu do agentów analizujących dane przez kod. Repozytorium jest w archiwum od 23 marca 2026.',
				langs: ['Python'],
				license: 'MIT',
				stars: 6169,
				status: 'archiwum',
			},
			{
				id: 'superagi',
				name: 'SuperAGI',
				url: 'https://github.com/TransformerOptimus/SuperAGI',
				repo: 'TransformerOptimus/SuperAGI',
				best: 'Porzucony',
				desc: 'Jedna z pierwszych platform agentów z 2023 roku. Ostatnie wydanie w styczniu 2024, ostatnia zmiana w kodzie w styczniu 2025.',
				langs: ['Python'],
				license: 'MIT',
				stars: 17764,
				status: 'archiwum',
			},
		],
	},
];

export const ALL_FRAMEWORKS: Framework[] = CATEGORIES.flatMap((c) => c.items);
export const FRAMEWORK_COUNT = ALL_FRAMEWORKS.length;

export function byId(id: string): Framework {
	const item = ALL_FRAMEWORKS.find((f) => f.id === id);
	if (!item) throw new Error(`frameworki-agentow-ai: brak pozycji o id „${id}”`);
	return item;
}

/* ------------------------------------------------------------------ */
/* Tabela czołówki                                                     */
/* ------------------------------------------------------------------ */

export interface MatrixRow {
	/** Id pozycji z katalogu: nazwa, wersja, licencja, gwiazdki i pobrania idą z katalogu. */
	id: string;
	orchestration: string;
	state: string;
	platform: string;
	forWhom: string;
}

export const MATRIX: MatrixRow[] = [
	{
		id: 'langgraph',
		orchestration: 'Graf stanów',
		state: 'Checkpointy, pauza na akceptację, wznawianie i cofanie kroków',
		platform: 'LangSmith (śledzenie, Agent Server)',
		forWhom: 'Zespoły, które chcą pełnej kontroli nad przepływem',
	},
	{
		id: 'crewai',
		orchestration: 'Załoga ról (Crews) i przepływy zdarzeń (Flows)',
		state: 'Stan w Flows, udział człowieka w zadaniach',
		platform: 'CrewAI AMP',
		forWhom: 'Szybkie POC i procesy z jasnym podziałem ról',
	},
	{
		id: 'openai-agents',
		orchestration: 'Pętla agenta i przekazania zadań',
		state: 'Sesje, pauza na akceptację i wznawianie, trwałość przez Temporal, Restate, DBOS albo Dapr',
		platform: 'Platforma OpenAI (śledzenie)',
		forWhom: 'Zespoły na modelach OpenAI',
	},
	{
		id: 'claude-agent-sdk',
		orchestration: 'Pętla Claude Code z subagentami',
		state: 'Wznawianie sesji, hooki, tryby uprawnień',
		platform: 'Claude Managed Agents',
		forWhom: 'Agenci pracujący na plikach, terminalu i narzędziach',
	},
	{
		id: 'google-adk',
		orchestration: 'Graf (od 2.0) i hierarchia agentów',
		state: 'Stan sesji, pauza na decyzję człowieka',
		platform: 'Gemini platform (Google Cloud)',
		forWhom: 'Google Cloud i systemy rozmawiające przez A2A',
	},
	{
		id: 'ms-agent-framework',
		orchestration: 'Agenci i grafowe workflows',
		state: 'Checkpointy w workflows, akceptacje, Durable Extension',
		platform: 'Microsoft Foundry Agent Service',
		forWhom: '.NET, Azure i duże organizacje',
	},
	{
		id: 'strands',
		orchestration: 'Pętla sterowana modelem, gotowy harness',
		state: 'Trwałe sesje i pamięć w harnessie',
		platform: 'Amazon Bedrock AgentCore',
		forWhom: 'Zespoły na AWS',
	},
	{
		id: 'pydantic-ai',
		orchestration: 'Typowany agent i capabilities',
		state: 'Trwałe wykonanie (między innymi Temporal, DBOS, Prefect), akceptacja narzędzi',
		platform: 'Pydantic Logfire',
		forWhom: 'Pythonowcy, którzy chcą typów i testów',
	},
	{
		id: 'llamaindex',
		orchestration: 'Workflow sterowany zdarzeniami',
		state: 'Kontekst workflow, pauza na odpowiedź człowieka',
		platform: 'LlamaParse (dawniej LlamaCloud)',
		forWhom: 'Agenci na dokumentach i RAG',
	},
	{
		id: 'agno',
		orchestration: 'Agenci, zespoły i workflows',
		state: 'Sesje w Twojej bazie, wykonanie w tle',
		platform: 'AgentOS i panel sterowania',
		forWhom: 'Zespoły, które chcą runtime u siebie',
	},
	{
		id: 'mastra',
		orchestration: 'Agenci i workflows',
		state: 'Zawieszanie i wznawianie workflow, pamięć',
		platform: 'Mastra platform',
		forWhom: 'Backend agentów w TypeScript',
	},
	{
		id: 'ai-sdk',
		orchestration: 'Pętla agenta w aplikacji',
		state: 'Akceptacje narzędzi, trwały WorkflowAgent',
		platform: 'Vercel (AI Gateway, Workflow)',
		forWhom: 'Agent wbudowany w produkt webowy',
	},
];

/* ------------------------------------------------------------------ */
/* Werdykt w 30 sekund                                                 */
/* ------------------------------------------------------------------ */

export interface Decision {
	when: string;
	/** Id pozycji z katalogu: pierwszy wybór. */
	pick: string[];
	/** Id pozycji z katalogu: alternatywy. */
	also?: string[];
	why: string;
}

export const DECISIONS: Decision[] = [
	{
		when: 'Potrzebujesz pełnej kontroli: pauz na akceptację, wznawiania po awarii i audytu każdego kroku',
		pick: ['langgraph'],
		also: ['google-adk', 'ms-agent-framework'],
		why: 'Graf ze stanem i checkpointami to dziś produkcyjny standard. ADK 2.0 i Agent Framework mają podobny model.',
	},
	{
		when: 'Budujesz na Claude, a agent ma pracować na plikach, terminalu i narzędziach',
		pick: ['claude-agent-sdk'],
		also: ['deepagents'],
		why: 'Dostajesz tę samą pętlę, która napędza Claude Code, razem z hookami i uprawnieniami.',
	},
	{
		when: 'Pracujesz na modelach OpenAI i chcesz prostego startu',
		pick: ['openai-agents'],
		why: 'Kilka prostych klocków i wbudowane śledzenie. Po wyłączeniu Agent Builder to główna ścieżka OpenAI.',
	},
	{
		when: 'Firma stoi na .NET i Azure',
		pick: ['ms-agent-framework'],
		why: 'Stabilne API 1.x, następca Semantic Kernel i AutoGena, hosting w Foundry.',
	},
	{
		when: 'Firma stoi na Google Cloud albo od początku potrzebujesz A2A',
		pick: ['google-adk'],
		why: 'Graf od wersji 2.0, pięć języków i A2A wbudowane od początku.',
	},
	{
		when: 'Firma stoi na AWS',
		pick: ['strands'],
		why: 'Najprostsza droga do Amazon Bedrock AgentCore, a harness daje gotowego agenta na start.',
	},
	{
		when: 'Piszesz w Pythonie i chcesz typów, testów i niezależności od dostawcy',
		pick: ['pydantic-ai'],
		also: ['agno'],
		why: 'Agent jak zwykły, testowalny kod. Agno, gdy potrzebujesz też gotowego runtime.',
	},
	{
		when: 'Piszesz w TypeScript, a agent jest częścią aplikacji webowej',
		pick: ['ai-sdk'],
		also: ['mastra', 'eve'],
		why: 'AI SDK do interfejsu i pętli agenta. Mastra, gdy chcesz pełny framework z workflow i pamięcią, a eve, gdy agent ma pracować długo po stronie serwera.',
	},
	{
		when: 'Budujesz CRM, ERP albo panel firmowy i chcesz, żeby agenty kodujące trzymały się jednej architektury',
		pick: ['open-mercato'],
		why: 'Moduły biznesowe, uprawnienia i obsługa wielu firm są gotowe, a reguły dla Claude Code, Codex i Cursora leżą w repozytorium. Dopisujesz to, co wyróżnia Twoją firmę.',
	},
	{
		when: 'Chcesz szybko pokazać zespół agentów na warsztacie albo w POC',
		pick: ['crewai'],
		why: 'Role i zadania zrozumie każdy, także bez kodu. Na produkcji przejdź na Flows.',
	},
	{
		when: 'Agent ma głównie czytać dokumenty i szukać w nich odpowiedzi',
		pick: ['haystack'],
		also: ['llamaindex'],
		why: 'Haystack 3 ma gotowego agenta do zaawansowanego RAG. LlamaIndex też dobrze radzi sobie z dokumentami, ale jego twórcy skupiają się dziś na komercyjnym LlamaParse.',
	},
	{
		when: 'Biznes chce budować sam, bez programistów',
		pick: ['n8n', 'dify'],
		why: 'Kanwa i gotowe integracje. Sprawdź licencję i miej plan wyjścia, bo platformy potrafią zniknąć.',
	},
	{
		when: 'Systemy stoją na Javie albo Kotlinie',
		pick: ['spring-ai', 'embabel', 'koog'],
		why: 'Agenci obok istniejących systemów, bez przepisywania backendu na Pythona.',
	},
];

/* ------------------------------------------------------------------ */
/* Sześć zmian 2026 roku                                               */
/* ------------------------------------------------------------------ */

/** Suma pobrań ze wszystkich pakietów pozycji (PyPI + npm). */
export function totalDownloads(id: string): number {
	return (byId(id).downloads ?? []).reduce((sum, d) => sum + d.value, 0);
}

const mcpDownloads = totalDownloads('mcp');
const crewai = byId('crewai');
const strands = byId('strands');
const crewaiDownloads = totalDownloads('crewai');
const strandsPypi = strands.downloads?.find((d) => d.source === 'PyPI')?.value ?? 0;

export interface Trend {
	stat: string;
	title: string;
	text: string;
	source: { label: string; url: string };
}

export const TRENDS: Trend[] = [
	{
		stat: '7',
		title: 'Od frameworka do harnessu',
		text: 'Claude Agent SDK, Microsoft Copilot SDK, DeepSeek Harness, Strands Harness, Deep Agents, Pydantic AI Harness i AI SDK 7. Producenci dają gotową pętlę agenta z plikami, terminalem, planowaniem i pamięcią, a Ty dokładasz narzędzia i reguły.',
		source: { label: 'Pydantic, 23.06.2026', url: 'https://pydantic.dev/articles/pydantic-ai-v2' },
	},
	{
		stat: '0.x',
		title: 'Wielu dorosło, ale nie wszyscy',
		text: 'Agent Framework 1.0 (kwiecień), ADK 2.0 (maj), Pydantic AI 2 (czerwiec), Haystack 3 (lipiec), Agno 3 (sierpień), eve 1.0 (listopad). W wersji 0.x zostały między innymi SDK od OpenAI i Anthropic, Deep Agents i rdzeń LlamaIndex, więc tam licz się ze zmianami API.',
		source: { label: 'Microsoft, 3.04.2026', url: 'https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/' },
	},
	{
		stat: '30.11',
		title: 'Platformy znikają szybciej niż kod',
		text: 'OpenAI wyłączył Agent Builder po nieco ponad roku. Flowise trafił do archiwum w sierpniu, AutoGen też jest dziś tylko do odczytu. Przepływy z kreatorów trzeba było przepisać.',
		source: { label: 'OpenAI, nota z 3.06.2026', url: 'https://openai.com/index/introducing-agentkit/' },
	},
	{
		stat: formatDownloads(mcpDownloads),
		title: 'MCP jest wszędzie',
		text: 'Tyle pobrań oficjalnych SDK MCP dla Pythona i TypeScript w ostatnim miesiącu. Specyfikacja 2026-07-28 uprościła protokół do bezstanowego rdzenia, a A2A dołączył w sierpniu do Agentic AI Foundation.',
		source: { label: 'MCP, 28.07.2026', url: 'https://blog.modelcontextprotocol.io/posts/2026-07-28/' },
	},
	{
		stat: '17.11',
		title: 'Łańcuch dostaw to nowy front',
		text: 'Do PyPI trafiły zainfekowane wersje agent-framework z kodem kradnącym dane uwierzytelniające. Kto zainstalował je bez przypiętej wersji, musiał traktować maszynę i CI jako przejęte.',
		source: { label: 'Microsoft, listopad 2026', url: 'https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-repository-update/' },
	},
	{
		stat: `${Math.round(strandsPypi / crewaiDownloads)}×`,
		title: 'Gwiazdki to nie użycie',
		text: `CrewAI ma ${formatStars(crewai.stars ?? 0)} gwiazdek i ${formatDownloads(crewaiDownloads)} pobrań miesięcznie. Strands ma ${formatStars(strands.stars ?? 0)} gwiazdek, a pobrań ${Math.round(strandsPypi / crewaiDownloads)} razy więcej. Gwiazdki mierzą ciekawość, pobrania także CI i zależności, a jakości nie mierzy żadna z tych liczb.`,
		source: { label: 'GitHub, PyPI, 30.12.2026', url: 'https://pypistats.org/' },
	},
];

/* ------------------------------------------------------------------ */
/* Źródła                                                              */
/* ------------------------------------------------------------------ */

export interface Source {
	publisher: string;
	title: string;
	date: string;
	url: string;
}

export const SOURCES: Source[] = [
	{ publisher: 'GitHub', title: 'Repozytoria projektów: gwiazdki, wydania, status archiwum (API GraphQL)', date: '30.12.2026', url: 'https://github.com/' },
	{ publisher: 'pypistats.org', title: 'Pobrania pakietów PyPI z ostatnich 30 dni', date: '30.12.2026', url: 'https://pypistats.org/' },
	{ publisher: 'npm', title: 'Pobrania pakietów npm z ostatnich 30 dni', date: '30.12.2026', url: 'https://www.npmjs.com/' },
	{ publisher: 'Microsoft', title: 'Microsoft Agent Framework Version 1.0', date: '3.04.2026', url: 'https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/' },
	{ publisher: 'Microsoft', title: 'Microsoft Agent Framework repository update', date: '25.11.2026', url: 'https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-repository-update/' },
	{ publisher: 'Help Net Security', title: 'Credential stealer slipped into Microsoft’s official Python agent framework', date: '19.11.2026', url: 'https://www.helpnetsecurity.com/2026/11/19/microsoft-agent-framework-package-pypi-compromised/' },
	{ publisher: 'OpenAI', title: 'Introducing AgentKit (nota o wygaszeniu Agent Builder i Evals)', date: '3.06.2026', url: 'https://openai.com/index/introducing-agentkit/' },
	{ publisher: 'OpenAI', title: 'Deprecations (Promptfoo jako następca Evals)', date: 'dostęp 30.12.2026', url: 'https://developers.openai.com/api/docs/deprecations' },
	{ publisher: 'OpenAI', title: 'OpenAI to acquire Promptfoo', date: '9.03.2026', url: 'https://openai.com/index/openai-to-acquire-promptfoo/' },
	{ publisher: 'OpenAI', title: 'Codex SDK', date: 'dostęp 30.12.2026', url: 'https://learn.chatgpt.com/docs/codex-sdk' },
	{ publisher: 'Model Context Protocol', title: 'The 2026-07-28 Specification', date: '28.07.2026', url: 'https://blog.modelcontextprotocol.io/posts/2026-07-28/' },
	{ publisher: 'Model Context Protocol', title: 'MCP TypeScript SDK, README', date: 'dostęp 30.12.2026', url: 'https://github.com/modelcontextprotocol/typescript-sdk' },
	{ publisher: 'Agentic AI Foundation', title: 'A2A joins AAIF’s open agentic stack', date: '17.08.2026', url: 'https://aaif.io/blog/a2a-joins-aaif' },
	{ publisher: 'Agentic AI Foundation', title: 'Agent Skills: Sharing Team Expertise Across AI Agents', date: '22.10.2026', url: 'https://aaif.io/blog/agent-skills-sharing-team-expertise-across-ai-agents' },
	{ publisher: 'Google', title: 'ADK 2.0', date: '19.05.2026, dostęp 30.12.2026', url: 'https://adk.dev/2.0/' },
	{ publisher: 'Google', title: 'ADK Kotlin, wydania', date: 'dostęp 30.12.2026', url: 'https://github.com/google/adk-kotlin/releases' },
	{ publisher: 'Google', title: 'Genkit', date: 'dostęp 30.12.2026', url: 'https://genkit.dev/' },
	{ publisher: 'Google Cloud', title: 'Name changes (Vertex AI, Gemini Enterprise Agent Platform, Gemini platform)', date: '28.12.2026', url: 'https://docs.cloud.google.com/gemini/platform/name-changes' },
	{ publisher: 'Pydantic', title: 'Pydantic AI v2: capabilities, a leaner core, and the Harness', date: '23.06.2026', url: 'https://pydantic.dev/articles/pydantic-ai-v2' },
	{ publisher: 'Pydantic', title: 'Durable Execution', date: 'dostęp 30.12.2026', url: 'https://pydantic.dev/docs/ai/capabilities/durable_execution/overview/' },
	{ publisher: 'Vercel', title: 'AI SDK 7 is now available', date: '25.06.2026', url: 'https://vercel.com/changelog/ai-sdk-7' },
	{ publisher: 'Vercel', title: 'Introducing eve 1.0', date: '17.11.2026', url: 'https://vercel.com/blog/eve-is-now-generally-available' },
	{ publisher: 'deepset', title: 'Introducing Haystack 3.0', date: '20.07.2026', url: 'https://haystack.deepset.ai/blog/haystack-3-release' },
	{ publisher: 'Agno', title: 'Agno 3.0 and the agent platform that builds itself', date: '27.08.2026', url: 'https://www.agno.com/blog/agno-3-0' },
	{ publisher: 'The Register', title: 'AWS bolts together open source agent harness, says it sips fewer tokens than rivals', date: '21.09.2026', url: 'https://www.theregister.com/ai-and-ml/2026/09/21/aws-bolts-together-open-source-agent-harness-says-it-sips-fewer-tokens-than-rivals/5297915' },
	{ publisher: 'Anthropic', title: 'Claude Platform release notes (Claude Managed Agents)', date: '8.04, 12.11 i 1.12.2026', url: 'https://platform.claude.com/docs/en/release-notes/overview' },
	{ publisher: 'LangChain', title: 'LangChain Raises $300M Series C at $3B Valuation', date: '13.11.2026', url: 'https://www.langchain.com/blog/series-c' },
	{ publisher: 'LangChain', title: 'Release policy (LangChain 0.3 i LangGraph 0.4)', date: 'dostęp 30.12.2026', url: 'https://docs.langchain.com/oss/python/release-policy' },
	{ publisher: 'LlamaIndex', title: 'README frameworka (nota o LlamaParse)', date: 'dostęp 30.12.2026', url: 'https://github.com/run-llama/llama_index' },
	{ publisher: 'LlamaIndex', title: 'LlamaIndex.TS, repozytorium w archiwum', date: '30.04.2026', url: 'https://github.com/run-llama/LlamaIndexTS' },
	{ publisher: 'AG2', title: 'AG2 v1.0.0', date: '27.07.2026', url: 'https://github.com/ag2ai/ag2/releases/tag/v1.0.0' },
	{ publisher: 'Letta', title: 'README repozytorium letta', date: 'dostęp 30.12.2026', url: 'https://github.com/letta-ai/letta' },
	{ publisher: 'Langfuse', title: 'Langfuse joins ClickHouse', date: '16.01.2026', url: 'https://langfuse.com/blog/joining-clickhouse' },
	{ publisher: 'Flowise', title: 'The Future of Flowise', date: '29.07.2026', url: 'https://github.com/FlowiseAI/Flowise/discussions/6727' },
	{ publisher: 'Dify', title: 'Adopt the standard Apache License 2.0', date: '29.12.2026', url: 'https://github.com/langgenius/dify/pull/49841' },
	{ publisher: 'Open Mercato', title: 'README i dokumentacja modułu AI Assistant', date: 'dostęp 30.12.2026', url: 'https://github.com/open-mercato/open-mercato' },
	{ publisher: 'n8n', title: 'v3.0 Breaking changes', date: 'dostęp 30.12.2026', url: 'https://docs.n8n.io/changelog/v30-breaking-changes' },
	{ publisher: 'Microsoft', title: 'Introducing the Microsoft Copilot harness', date: '28.10.2026', url: 'https://blogs.microsoft.com/blog/2026/10/28/introducing-the-microsoft-copilot-harness-unlocking-the-potential-of-truly-multi-model-agentic-work/' },
	{ publisher: 'Microsoft', title: 'Microsoft Copilot SDK, README', date: 'dostęp 30.12.2026', url: 'https://github.com/microsoft/copilot-sdk' },
	{ publisher: 'Grok Build', title: 'Grok Build TypeScript SDK', date: 'dostęp 30.12.2026', url: 'https://docs.grok.com/build/agents-window/sdk/typescript' },
	{ publisher: 'DeepSeek', title: 'DeepSeek Harness: README, nota bezpieczeństwa i dokumentacja', date: 'dostęp 30.12.2026', url: 'https://github.com/deepseek-ai/deepseek-harness' },
	{ publisher: 'Microsoft Learn', title: 'Foundry Agent Service overview', date: 'dostęp 30.12.2026', url: 'https://learn.microsoft.com/azure/foundry/agents/overview' },
	{ publisher: 'Malwarebytes', title: 'OpenClaw: What is it and can you use it safely?', date: '02.2026', url: 'https://www.malwarebytes.com/blog/news/2026/02/openclaw-what-is-it-and-can-you-use-it-safely' },
	{ publisher: 'Gartner', title: 'Gartner Predicts Over 40% of Agentic AI Projects Will Be Canceled by End of 2027', date: '25.06.2025', url: 'https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027' },
];

/* ------------------------------------------------------------------ */
/* Formatowanie liczb po polsku                                        */
/* ------------------------------------------------------------------ */

// Deklaracja funkcji (a nie const), bo TRENDS wyżej woła formatery już przy ładowaniu modułu.
function plDecimal(value: number): string {
	return value.toFixed(1).replace('.', ',').replace(/,0$/, '');
}

/** 45965 → „46 tys.”, 8740 → „8,7 tys.”, 207 → „207”. */
export function formatStars(n: number): string {
	if (n >= 10_000) return `${Math.round(n / 1000)} tys.`;
	if (n >= 1000) return `${plDecimal(n / 1000)} tys.`;
	return String(n);
}

/** 1091592178 → „1,1 mld”, 60292060 → „60 mln”, 2464272 → „2,5 mln”, 720826 → „721 tys.”. */
export function formatDownloads(n: number): string {
	if (n >= 1_000_000_000) return `${plDecimal(n / 1_000_000_000)} mld`;
	if (n >= 10_000_000) return `${Math.round(n / 1_000_000)} mln`;
	if (n >= 1_000_000) return `${plDecimal(n / 1_000_000)} mln`;
	if (n >= 1000) return `${Math.round(n / 1000)} tys.`;
	return String(n);
}

/** Polska odmiana po liczbie: 84 → few („pozycje”), 85 i 12 → many („pozycji”). */
export function plural(n: number, few: string, many: string): string {
	const units = n % 10;
	const tens = n % 100;
	return units >= 2 && units <= 4 && (tens < 12 || tens > 14) ? few : many;
}

/** Domena z adresu URL (do faviconu). */
export function domain(url: string): string {
	try {
		return new URL(url).hostname.replace(/^www\./, '');
	} catch {
		return '';
	}
}
