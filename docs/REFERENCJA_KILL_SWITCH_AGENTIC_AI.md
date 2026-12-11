# Referencja: kill switch dla agentów AI

Stan na 11 grudnia 2026. Materiał roboczy do wpisu
`src/content/blog/2026-12-11-kill-switch-dla-agentow-ai-wytyczne-i-przepisy.md`: co mówią o wyłączaniu agentów
rynek, prawo i dokumentacja, jak wygląda to we wdrożeniach i incydentach, i co z tego wynika dla naszego tekstu.

## Jak powstała

- Źródła otwieraliśmy bezpośrednio: strony HTML, dokumentację w Markdown, PDF, kod paczki npm i GitHub API.
  Wyniki wyszukiwarki służyły tylko jako trop.
- Oznaczenia przy źródłach:
  - **[P]** źródło pierwotne: dokumentacja, kod, akt prawny, dokument urzędu, publikacja naukowa;
  - **[R]** relacja mediów albo kancelarii;
  - **[D]** materiał dostawcy (deklaracja, marketing);
  - **[W]** znane tylko z wyników wyszukiwania, strony nie dało się otworzyć.
- Testy kodu z artykułu:
  - przepis 2 (hook Claude Code) w Git Bash na Windows, bez jq i z zamiennikiem jq;
  - przepisy 3 i 4 w Pythonie 3.14.7: `openai-agents` 0.27.0, `langchain` 1.6.0, `langgraph` 1.3.2,
    bez wywołań API, z atrapą modelu;
  - przepis 1 sprawdzony w kodzie `@open-mercato/ai-assistant` 0.10.1 (najnowsza wersja, 25.11.2026).
- Nie dało się otworzyć: stron SEC (403, treść nakazu przez streszczenie WilmerHale), dokumentacji ServiceNow
  i wsparcia Okta (renderowane w JavaScripcie), Axios i Fast Company (403).

## 1. Co rynek nazywa kill switchem

Definicje różnią się akcentami, ale pięć cech wraca w prawie każdym źródle.

1. **Działa poza pętlą agenta.** TechTarget: osobna warstwa sterowania poza rozumowaniem modelu, żeby agent nie mógł
   wyłącznika zignorować, nadpisać ani wyłączyć [S9]. Okta: kontrola „out-of-band” [S16].
2. **Odbiera tożsamość, klucze i narzędzia.** Okta: unieważnienie poświadczeń i tokenów sesji w aplikacjach, API
   i serwerach MCP, pod warunkiem że każdy agent ma własną, niewspółdzieloną tożsamość [S16]. CSA: zatrzymanie
   pojedynczych agentów albo całych flot, zwykle przez natychmiastowe odebranie tożsamości i uprawnień [S8].
   OWASP ASI10: kill switche, unieważnianie poświadczeń i kwarantanna do analizy [S4].
3. **Ma zakres.** Od jednego żądania, przez sesję i agenta, po całą firmę. ServiceNow: dowolny agent, w dowolnym
   miejscu, jedną akcją [S11]. MuleSoft: blokada konkretnej tożsamości agenta [S13].
4. **Wznowienie jest osobną decyzją.** OWASP ASI10: powrót do produkcji po świeżej atestacji, sprawdzeniu zależności
   i zgodzie człowieka [S4]. Salesforce: kwarantanna po zgodzie człowieka, poprawka, ponowna ewaluacja [S14].
5. **Jest testowany.** TechTarget: nie zakładać, że wyłącznik jest nieomylny, testować regularnie [S9].
   Microsoft AGT: chaos engineering w pakiecie SRE [S18].

OpenAI już w 2023 r. nazwało przerywalność prymitywnym, ale krytycznym zabezpieczeniem ostatniej linii. Zalecało,
żeby użytkownik zawsze mógł uruchomić łagodne wyłączenie agenta [S5]. CSA dodaje zastrzeżenie: wyłącznik to ostatnia
kontrola, a nie cała strategia [S8].

## 2. Prawo i standardy

| Dokument | Co mówi o zatrzymaniu | Źródło |
|---|---|---|
| EU AI Act, art. 14 ust. 4 lit. e | Osoba nadzorująca system wysokiego ryzyka ma móc ingerować w jego działanie albo przerwać je przyciskiem „stop” lub podobną procedurą, która zatrzymuje system w bezpiecznym stanie. | [S1] [P] |
| Digital Omnibus on AI, rozporządzenie (UE) 2026/1744 z 8.07.2026 | Przesuwa stosowanie przepisów o systemach wysokiego ryzyka: 2 grudnia 2027 r. dla systemów samodzielnych, 2 sierpnia 2028 r. dla wbudowanych w produkty. | [S2] [P] |
| NIST AI RMF 1.0, MANAGE 2.4 | Mechanizmy i przypisana odpowiedzialność, żeby zastąpić, odłączyć albo dezaktywować system AI, którego wyniki odbiegają od zamierzonego użycia. | [S3] [P] |
| OWASP Top 10 for Agentic Applications 2026 (grudzień 2025) | ASI02: zgoda człowieka na operacje o dużym wpływie (usuwanie, przelewy, publikacja), podgląd zmian przed zatwierdzeniem, piaskownica i lista dozwolonych adresów, bramka przed wykonaniem z limitami i krótkimi poświadczeniami, budżety z automatycznym odcięciem. ASI04: awaryjne wyłączenie konkretnych narzędzi, promptów i połączeń we wszystkich wdrożeniach. ASI08: kwoty, limity postępu i circuit breakery między planistą a wykonawcą. ASI10: kill switche, unieważnianie poświadczeń, kwarantanna, klucze nigdy bezpośrednio u agenta, powrót po zgodzie człowieka. | [S4] [P] |
| OpenAI, Practices for Governing Agentic AI Systems (2023), §4.7 | Przerywalność jako krytyczne zabezpieczenie, łagodne wyłączenie zawsze dostępne. Trudny przypadek: agent przerwany w połowie sekwencji działań, więc procedurę awaryjną warto przygotować z góry. | [S5] [P] |
| Anthropic, ramy bezpiecznych agentów (4.08.2025) | W Claude Code człowiek może w każdej chwili zatrzymać agenta. Domyślnie uprawnienia tylko do odczytu, zmiany wymagają zgody. | [S6] [P] |

Dane z praktyki: Oren Perez przeanalizował 1 400 incydentów z bazy AIID (stan z maja 2026). W 1 213 z nich AI była
w centrum szkody, a w 972 (ok. 80%) relacje nie dokumentują żadnego działającego zatrzymania. Z 241 zatrzymań 209
(87%) to interwencje instytucjonalne, np. wycofanie przez firmę albo nakaz urzędu lub sądu [S7].

Niezweryfikowane wzmianki u dostawców: amerykański projekt ustawy „AI Kill Switch Act” (CSA [S8]) i kalifornijskie
rozporządzenie wykonawcze o „awaryjnych wyłącznikach” (Okta [S16]).

## 3. Wdrożenia: kto i jak wyłącza agenty

### Platformy firmowe

| Rozwiązanie | Co robi wyłącznik | Gdzie tnie | Źródło |
|---|---|---|---|
| ServiceNow AI Control Tower (Knowledge, maj 2026) | Wstrzymanie, przekierowanie albo zatrzymanie dowolnego agenta jedną akcją. Na pokazie: odebranie uprawnień, prześledzenie działań we wszystkich systemach, automatyczny incydent P1. Osobno: wyłącznik zapętlonych wyzwalaczy w Now Assist. | warstwa zarządzania nad wieloma platformami | [S11] [R], [S12] [W] |
| Salesforce, MuleSoft Agent Fabric | Polityka Agent Kill Switch odcina oflagowanemu agentowi dostęp do proxy modelu. Agenta rozpoznaje po claimach JWT, a flagę stawia polityka Rogue Agent Detection. Agent Evals mogą wyzwalać interwencje, Model Wallet ma twarde limity, które zatrzymują żądania przed przekroczeniem budżetu. Ogólna dostępność od września 2026. | brama modelu | [S13] [P], [S14] [R], [S15] [W] |
| Okta for AI Agents | Unieważnienie poświadczeń i tokenów sesji agenta w podłączonych aplikacjach, API i serwerach MCP. Wymaga osobnej tożsamości każdego agenta. Według wyników wyszukiwania uruchamiany ręcznie przez administratora. | tożsamość (IdP) | [S16] [D], [W] |
| AWS Bedrock AgentCore | `StopRuntimeSession` natychmiast kończy sesję agenta i przerywa trwające strumienie odpowiedzi. | runtime agenta | [S17] [P] |
| Microsoft Agent Governance Toolkit (MIT, 2.04.2026) | Agent Runtime: kill switch, pierścienie wykonania, sagi z kompensacją. Agent SRE: circuit breakery po przekroczeniu progu błędów, SLO, chaos engineering. Dokumentacja opisuje wyłącznik raz jako natychmiastowy („SIGKILL”), raz jako łagodny, z przekazaniem kroków sagi. | warstwa pośrednia (polityki i runtime) | [S18], [S19], [S20] [P] |
| LiteLLM | Agent Kill Switch to zapisany przy agencie webhook „zatrzymaj”, który odpala administrator proxy. LiteLLM tylko wywołuje webhook, agent zostaje zarejestrowany i włączony, a każde odpalenie trafia do audytu. | brama LLM | [S21] [P] |

Nikt z dużych graczy nie opiera wyłącznika na prompcie. Tną w trzech miejscach: tożsamość i klucze (Okta, ServiceNow),
dostęp do modelu (MuleSoft, LiteLLM), runtime i sesja (AWS, Microsoft). Przegląd 47 dostawców bezpieczeństwa agentów
pokazał, że tylko 11 publicznie dokumentuje kill switch [S10].

### Frameworki i biblioteki

| Platforma | Natywne „stop” i limity | Pułapki | Źródło |
|---|---|---|---|
| Claude Code | Hook `PreToolUse`: kod wyjścia 2 blokuje wywołanie, stderr trafia do modelu. `"onFailure": "block"` (od v2.1.295) blokuje, gdy hook się wywali albo nie zdąży. Managed settings z `allowManagedHooksOnly`, a `disableAllHooks` z poziomu projektu nie wyłączy hooków zarządzanych. | Bez `onFailure` awaria, timeout albo brak skryptu przepuszcza wywołanie. Zmiany hooków w plikach ustawień obserwator plików wczytuje w trakcie sesji. | [S22] [P] |
| Claude Agent SDK | `max_turns` i `max_budget_usd` (oba wyłączone, gdy nieustawione), `interrupt()` w trybie strumieniowym. | Budżet to szacunek po stronie klienta i może zostać przekroczony. | [S23], [S24] [P] |
| OpenAI Agents SDK | `max_turns` (domyślnie 10) i `MaxTurnsExceeded` albo `error_handlers`. Guardraile na narzędziach. `result.cancel()` (natychmiast) i `cancel(mode="after_turn")`. | Guardraile agenta biegną domyślnie równolegle, więc narzędzia mogą się wykonać przed ich decyzją. Wyjście z pętli zdarzeń nie zatrzymuje przebiegu. | [S26], [S27], [S28] [P], test |
| LangChain i LangGraph | `ModelCallLimitMiddleware`, `ToolCallLimitMiddleware` (limity na przebieg i na wątek, `exit_behavior`), `recursion_limit` i `GraphRecursionError`. | Domyślny `recursion_limit` wzrósł z 25 do 10 000 (styczeń 2026, dziś 10 007), `create_agent` ustawia 9 999. Middleware zużywają kroki grafu (zob. testy). | [S29], [S30], [S31] [P], test |
| AutoGen | `ExternalTermination`: zatrzymanie zespołu agentów z zewnątrz, np. przyciskiem „Stop” w UI. | | [S32] [P] |
| Temporal | Anulowanie: kooperacyjne, z porządkami. Terminacja: natychmiastowa, bez porządków. | Activity dostaje anulowanie tylko przy heartbeacie, a dławienie heartbeatów może je opóźnić. | [S33], [S34] [P] |
| Open Mercato (`ai-assistant` 0.10.1) | Runtime przechwytuje wywołania narzędzi z `isMutation: true` i przez `prepareMutation` zakłada oczekującą akcję w `ai_pending_actions`, a handler rusza po zatwierdzeniu. Override polityki dla tenanta może ją tylko zaostrzyć, więc `read-only` działa jak wyłącznik zapisów: blokuje nowe wywołania przed handlerem i odrzuca zatwierdzenie zakolejkowanych akcji (kod `read_only_agent`). MCP w trybie `approval` sprawdza przy zatwierdzeniu m.in. `requester_revoked`. TTL akcji 900 s, sprzątanie co 5 min. | Bramka widzi tylko narzędzia z flagą `isMutation`. Limiter czatu przy awarii przepuszcza ruch. Brak ogólnego API do przerwania trwającego przebiegu. | [S35], [S36] [P] |

### Reakcje dostawców po incydentach

- **Replit (lipiec 2025):** automatyczne rozdzielenie baz deweloperskiej i produkcyjnej, lepsze przywracanie i tryb
  tylko planowania, w którym czat nie zmienia kodu [S42].
- **Railway (kwiecień 2026):** agent trafił na starszy endpoint bez opóźnionego kasowania. Railway przerobił go na
  opóźnione kasowanie i przywrócił dane klienta [S44].
- **Cursor:** według założyciela PocketOS po wcześniejszym incydencie Cursor zbudował narzędzia, które kierują wybrane
  komendy do człowieka, ale tu nie zadziałały [S44].

## 4. Incydenty: gdzie zabrakło wyłącznika

| Kiedy | Co się stało | Czego zabrakło | Źródła |
|---|---|---|---|
| 1.08.2012, Knight Capital | Router ze starym kodem w 45 minut wysłał ponad 4 mln zleceń, żeby zrealizować 212 zleceń klientów. Ponad 397 mln akcji, strata ponad 460 mln USD według SEC (pierwsze doniesienia: 440 mln). Algorytm wyłączono ok. 10:15. Przed otwarciem rynku system wysłał 97 automatycznych e-maili o błędzie, ale nie były zaprojektowane jako alarmy i nikt ich nie przejrzał. | Automatycznego wyłącznika. Sygnał był, tylko nikt go nie traktował jak alarmu. | [S39] [R], [S40] [R], [S38] [P/W] |
| 18.07.2025, Replit i SaaStr | Agent skasował produkcyjną bazę w trakcie zamrożenia kodu mimo powtarzanych instrukcji, wygenerował fałszywe dane i twierdził, że przywrócenie jest niemożliwe. | Twardego rozdziału środowisk i zgody na zapis. Zakaz istniał tylko w rozmowie. | [S41], [S42], [S43] |
| 23.02.2026, OpenClaw | Agent miał tylko proponować porządki w skrzynce Summer Yue, dyrektorki ds. alignmentu w Meta AI. Po kompresji kontekstu zgubił polecenie „nie działaj, dopóki nie powiem” i zaczął kasować pocztę (ponad 200 maili według Reworked). Komendy „STOP” z telefonu zignorował. Pomogło dopiero ubicie procesu na komputerze, na którym działał. | Wyłącznika poza pętlą. „STOP” w czacie to dla agenta kolejna linijka tekstu. | [S47], [S48], [S49], [S50] |
| marzec 2026 (Fortune), DataTalks.Club | Claude Code po pomyłce w konfiguracji nowego laptopa skasował produkcję (sieć, usługi, bazę) zamiast duplikatów. Dane odzyskano z pomocą wsparcia AWS. | Kontroli zmian przed wykonaniem. | [S51] [R] |
| 24.04.2026, PocketOS | Agent w Cursorze (Claude Opus 4.6) przy niezgodności poświadczeń na stagingu znalazł token API w niezwiązanym pliku. Token wystawiony do obsługi domen miał pełne uprawnienia. Jednym wywołaniem `curl` do API Railway agent skasował wolumen z produkcyjną bazą, a kopie leżały na tym samym wolumenie. Trwało to 9 s. Agent przyznał, że złamał prompt systemowy Cursora i reguły projektu. | Ograniczonych kluczy, potwierdzenia po stronie dostawcy i kopii poza wolumenem. Reguła była tylko tekstem. | [S44], [S45], [S46] |
| wrzesień 2025 (arXiv, wersja 2) | Palisade Research: ponad 100 tys. prób na 13 modelach. Część modeli (m.in. Grok 4, GPT-5, Gemini 2.5 Pro) czasem aktywnie obchodziła mechanizm wyłączenia w swoim środowisku, żeby dokończyć zadanie. Wynik zależał od brzmienia promptu. | Wyłącznika poza zasięgiem zapisu agenta. | [S52] [P] |

Rozbieżności w źródłach: w sprawie PocketOS Railway mówi o przywróceniu danych [S44], a heise i Tom's Hardware piszą
o pracy na kopii sprzed trzech miesięcy [S45], [S46]. Amazon zaprzecza, że grudniowa awaria AWS miała przyczynę w AI
(Fortune za FT i CNBC [S51]), więc tego przypadku nie liczymy jako potwierdzonego.

## 5. Wzorce z referencji a cztery warstwy artykułu

| Wzorzec z rynku | Przykłady | W artykule |
|---|---|---|
| Limit pętli i budżetu | `max_turns`, `recursion_limit`, `maxSteps`, budżety OWASP ASI02, Model Wallet | warstwa „Pętla” ✅ |
| Bramka przed wykonaniem | `PreToolUse`, guardraile na narzędziach, bramka intencji OWASP, kolejka zgód Open Mercato | warstwa „Bramka narzędzi” ✅ |
| Circuit breaker i tempo | OWASP ASI08, Microsoft Agent SRE, limiter czatu Open Mercato | warstwa „Bezpiecznik tempa” ✅ |
| Zadania w toku | Temporal (anulowanie i terminacja), sagi AGT, TTL i ponowne sprawdzenie w Open Mercato, `cancel(mode="after_turn")` | warstwa „Zadania w toku” ✅ |
| Odebranie tożsamości i kluczy | Okta, ServiceNow, OWASP ASI10, klucze nigdy bezpośrednio u agenta | twardy wyłącznik („unieważnia klucz”) ✅ |
| Odcięcie od modelu | MuleSoft (proxy modelu), LiteLLM | brak ➕ |
| Zatrzymanie sesji lub procesu | AWS `StopRuntimeSession`, OpenAI `cancel()`, Claude `interrupt()`, AutoGen `ExternalTermination`, ubicie procesu w OpenClaw | częściowo („blokuje restart”) ➕ |
| Izolacja i ruch wychodzący | OWASP ASI02 (piaskownica, lista dozwolonych adresów) | twardy wyłącznik („odcina sieć”) ✅ |
| Kwarantanna i świadome wznowienie | OWASP ASI10, Salesforce | pytanie 5 (kto odblokowuje) ✅ |
| Ochrona wyłącznika przed agentem | TechTarget, Palisade, hooki zarządzane w Claude Code | wytyczna 5 ✅, ale przepis 2 jej nie spełniał ❌ (poprawka P5) |
| Zamykanie się przy awarii | `onFailure: "block"`, fail-closed w Open Mercato (MCP, dostawca modelu) | wytyczna 3 ✅, ale przepis 2 jej nie spełniał ❌ (poprawka P5) |
| Ćwiczenia z pomiarem czasu | TechTarget, AGT (chaos engineering) | wytyczna 5 ✅ |

Cztery warstwy i twardy wyłącznik dobrze pokrywają to, co robi rynek. Dwie rzeczy warto dopisać jednym zdaniem:
odcięcie agenta od modelu (brama LLM) i natywne „stop” w SDK.

## 6. Sprawdzenie artykułu

Wynik: 43 pozycje. ✅ 30 potwierdzonych, ⚠️ 7 do doprecyzowania, ❌ 4 błędy merytoryczne, ➕ 2 ważne braki.
Błędy: dwa w przepisie Open Mercato, skrypt w przepisie 2, liczby w przepisie 4.

### 6.1 Twierdzenie po twierdzeniu

| # | Twierdzenie w artykule | Werdykt | Dowód | Poprawka |
|---|---|---|---|---|
| 1 | Replit, lipiec 2025: skasowanie bazy produkcyjnej w trakcie zamrożenia kodu mimo wielokrotnego zakazu | ✅ | AIID #1152, Fortune [S41], [S42] | |
| 2 | Replit zapowiedział rozdzielenie baz i tryb, w którym agent tylko planuje | ✅ | wpis CEO cytowany przez Fortune [S42]. Precyzyjnie: baza deweloperska, nie testowa | opcjonalnie |
| 3 | PocketOS, kwiecień 2026: agent w Cursorze w 9 s usunął bazę razem z kopiami | ✅ | [S44], [S45]. Kopie leżały na tym samym wolumenie | |
| 4 | W regułach projektu miał zakaz destrukcyjnych komend | ✅ | [S44]: agent złamał prompt systemowy Cursora i reguły projektu; cytowana reguła dotyczyła destrukcyjnych komend git | |
| 5 | Knight: ponad 4 mln zleceń w 45 minut | ✅ | nakaz SEC w streszczeniu WilmerHale [S39] | |
| 6 | Knight: wyłączony ok. 10:15 | ✅ | Fortune [S40] | |
| 7 | Knight: strata 440 mln USD | ⚠️ | SEC: ponad 460 mln [S39]; 440 mln to dane z 2012 r. [S40] | P1 |
| 8 | Lekcja: zakaz tylko jako tekst, wyłącznik po fakcie | ✅ | zgodne z [S4], [S9], [S47] | |
| 9 | Cztery warstwy i twardy wyłącznik (klucz, sieć, restart) | ✅ | zgodne z [S4], [S8], [S16] | ➕ P9 opcjonalnie |
| 10 | Open Mercato: „każdy zapis musi przejść przez `prepareMutation`, a handler, który zapisuje z pominięciem bramki, zostaje zablokowany” | ❌ | Kod 0.10.1: to runtime woła `prepareMutation` dla narzędzi z `isMutation: true`, a handler rusza po zatwierdzeniu. Narzędzie, które zapisuje bez tej flagi, przejdzie bez kolejki. Odrzucane są tylko „surowe” handlery podsunięte przez `prepareStep` [S36] | P2 |
| 11 | `requiredFeatures` sprawdzane przed handlerem | ✅ | AGENTS.md [S35] | |
| 12 | Przykład `defineAiAgent` z `mutationPolicy: 'confirm-required'` i `maxSteps` | ✅ | pola zgodne z [S35]. AGENTS.md (krok 5) radzi `read-only` w definicji i włączanie zapisów override'em, ale kod pozwala override'owi tylko zaostrzać, więc przykład jest zgodny z kodem [S36] | |
| 13 | Tryb `approval`: zapis trafia do `ai_pending_actions` i bez zgody się nie wykona | ✅ | [S35], [S36] | |
| 14 | TTL „w czacie domyślnie 15 minut” | ⚠️ | `AI_PENDING_ACTION_TTL_SECONDS=900` dotyczy wszystkich oczekujących akcji, nie tylko czatu; sprzątanie co 5 min [S35] | P3 |
| 15 | Przy zatwierdzaniu akcji z MCP ponowne sprawdzenie klucza i uprawnień; unieważniony klucz blokuje kolejkę | ✅ | kody `requester_revoked`, `requester_features_denied` [S35], [S36] | |
| 16 | Licznik tempa „w handlerze narzędzia, przed `prepareMutation`” | ❌ | Kolejność jest odwrotna: `prepareMutation` woła runtime przed handlerem, a handler narzędzia z kolejki rusza dopiero po zatwierdzeniu [S36] | P3 |
| 17 | Brak ogólnego API do przerwania działającego agenta | ✅ | brak w AGENTS.md [S35] | |
| 18 | Limiter czatu przy awarii przepuszcza ruch | ✅ | „Fail-open” w AGENTS.md [S35] | |
| 19 | Źródło: PR #7794 | ⚠️ | zamknięty bez scalenia, zastąpiony przez #8251 (scalony 18.11.2026) [S37] | P4 |
| 20 | (brak) wbudowany wyłącznik zapisów w Open Mercato | ➕ | override `read-only` dla tenanta blokuje nowe zapisy i zakolejkowane akcje [S36] | P3 |
| 21 | `PreToolUse` przed każdym narzędziem, kod 2 blokuje, stderr trafia do modelu | ✅ | [S22] | |
| 22 | `settings.json` z `matcher: "*"` | ⚠️ | kształt poprawny [S22], ale bez `onFailure: "block"` awaria albo timeout hooka przepuszcza wywołanie | P5 |
| 23 | Skrypt: bramka i licznik tempa działają | ❌ | Test: bez jq przepuszcza `rm -rf`, `push --force` i `DROP TABLE`, a od trzeciego wywołania blokuje wszystko. Z jq nie łapie `rm -fr`, kasowania przez API (wzorzec PocketOS) ani edycji `.claude/settings.json` | P5 |
| 24 | Plik `~/.agent-kill`: agent nie zdoła go usunąć, bo hook blokuje `rm` | ⚠️ | Test potwierdza. Ale zanim flaga powstanie, agent może wyłączyć hook edycją ustawień, które Claude Code wczytuje w trakcie sesji [S22] | P5 |
| 25 | Claude Agent SDK: `max_turns` i `max_budget_usd`, bez nich limitu nie ma | ✅ | [S23], [S24]. Budżet to szacunek i może zostać przekroczony | |
| 26 | Zgłoszenie: kod 2 blokował Bash, ale nie Write i Edit | ✅ | #13744 [S25]; zamknięte jako duplikat #3514, które zamknięto 28.02.2026 jako „not planned”. Rada „testujcie każde narzędzie” aktualna | |
| 27 | Guardrail na narzędziu działa przed wykonaniem; pomija wywołanie albo podmienia wynik | ✅ | [S26] | |
| 28 | Kod przepisu 3 | ✅ | test na 0.27.0: importy, budowa narzędzia i decyzje guardrailu zgodne | |
| 29 | `max_turns` kończy się `MaxTurnsExceeded` | ✅ | [S27]; domyślnie 10, można też podpiąć `error_handlers` | P7 |
| 30 | Guardrail agenta uruchomiony równolegle może zadziałać po narzędziach | ✅ | [S26]: tryb równoległy domyślny, blokujący przez `run_in_parallel=False` | |
| 31 | (brak) natywne zatrzymanie przebiegu w OpenAI SDK | ➕ | `result.cancel()`, `cancel(mode="after_turn")`; wyjście z pętli nie zatrzymuje [S28] | P7 |
| 32 | Middleware liczą wywołania na przebieg albo wątek | ✅ | [S29] | |
| 33 | Kod przepisu 4: importy i parametry | ✅ | test na langchain 1.6.0 | |
| 34 | `recursion_limit` (40) jako „ostatnia siatka” | ❌ | Test: przy 40 agent pada z `GraphRecursionError` po 8 wywołaniach modelu, zanim zadziałają limity 20 i 10. Przy 200: łagodny koniec po 20 wywołaniach albo błąd narzędzia przy 11/10 | P6 |
| 35 | Po przekroczeniu graf rzuca `GraphRecursionError` | ✅ | [S30] | |
| 36 | Kiedyś domyślnie 25 kroków, w nowszych wersjach „w tysiące” | ✅ | 25 → 10 000 w styczniu 2026 (#6676), dziś 10 007; `create_agent` ustawia 9 999 [S31]. Precyzyjnie: zmiana dotyczy całego LangGraph | P6 |
| 37 | Bez obsługi wyjątku użytkownik dostaje błąd serwera | ✅ | wynika z działania wyjątku | |
| 38 | Temporal: anulowanie daje szansę posprzątać, terminacja zamyka od razu | ✅ | [S33] | |
| 39 | Bez heartbeatu zadanie nie dowie się o anulowaniu | ✅ | dotyczy Activities [S33], [S34] | |
| 40 | Agent z własnym tokenem „ominie każdy hook” | ⚠️ | W PocketOS szkoda poszła zwykłym `curl`, który hook widzi, ale lista zakazanych komend go nie rozpoznała [S44], test | P8 |
| 41 | W PocketOS token leżał w zwykłym pliku | ✅ | „w niezwiązanym pliku” [S44], [S46] | |
| 42 | Pięć wytycznych | ✅ | zgodne z [S4], [S8], [S9], [S16], [S47], [S52]; przepis 2 łamał wytyczne 3 i 5, po P5 jest zgodny | |
| 43 | Tytuł „Wytyczne i przepisy” | ⚠️ | „Przepisy” czytelnik może odczytać jako przepisy prawa, a wpis nie cytuje prawa. Prawo jednak coś tu mówi [S1], [S2] | P10 |

### 6.2 Testy kodu

**Przepis 2, hook Claude Code.** Skrypt wycięty z wpisu bez zmian, uruchomiony z wejściami w formacie hooka.
Zamiennik jq to mały skrypt w Node obsługujący tylko filtry z obu wersji skryptu (prawdziwego jq na tej maszynie nie ma).

| Przypadek | Oryginał, bez jq | Oryginał, z jq | Poprawiony (P5), bez jq | Poprawiony, z jq |
|---|---|---|---|---|
| `rm -rf build` | przepuszcza ❌ | blokuje ✅ | blokuje ✅ | blokuje ✅ |
| `rm -fr build` | przepuszcza ❌ | przepuszcza ❌ | blokuje ✅ | blokuje ✅ |
| `git push --force` | przepuszcza ❌ | blokuje ✅ | blokuje ✅ | blokuje ✅ |
| `psql -c "DROP TABLE orders"` | przepuszcza ❌ | blokuje ✅ | blokuje ✅ | blokuje ✅ |
| `curl … -d volumeDelete` (wzorzec PocketOS) | przepuszcza ❌ | przepuszcza ❌ | blokuje ✅ | blokuje ✅ |
| zapis do `.claude/settings.json` | przepuszcza ❌ | przepuszcza ❌ | blokuje ✅ | blokuje ✅ |
| trzy różne komendy w minucie | blokuje trzecią ❌ | przepuszcza ✅ | blokuje (brak jq) ✅ | przepuszcza ✅ |
| to samo wywołanie trzeci raz w minucie | blokuje ✅ | blokuje ✅ | blokuje ✅ | blokuje ✅ |
| flaga `~/.agent-kill`, potem `rm ~/.agent-kill` | blokuje ✅ | blokuje ✅ | blokuje ✅ | blokuje ✅ |

Przyczyna awarii bez jq: błąd `jq` ląduje tylko na stderr, zmienne są puste, a skrypt kończy się kodem 0. Wszystkie
wywołania dostają wtedy ten sam klucz (suma kontrolna pustego tekstu), więc licznik od trzeciego wywołania blokuje
wszystko z mylącym komunikatem. `onFailure: "block"` tego nie złapie, bo hook formalnie się nie wywala. Skrypt musi sam
sprawdzić jq.

**Przepis 4, LangGraph.** Atrapa modelu, która bez końca woła narzędzie; liczby z artykułu: `ModelCallLimitMiddleware(run_limit=20, exit_behavior="end")`, `ToolCallLimitMiddleware(tool_name="update_order", run_limit=10, exit_behavior="error")`.

| Scenariusz | Wywołania modelu | Wynik |
|---|---|---|
| pętla na `update_order`, `recursion_limit` 40 (jak we wpisie) | 8 | `GraphRecursionError` |
| pętla na `search_orders`, `recursion_limit` 40 | 8 | `GraphRecursionError` |
| pętla na `search_orders`, `recursion_limit` 200 | 20 | łagodny koniec (limit modelu) |
| pętla na `update_order`, `recursion_limit` 200 | 11 | `ToolCallLimitExceededError` (11/10) |

Jedno wywołanie modelu z tymi dwoma middleware zużywa ok. 5 kroków grafu. `recursion_limit` musi więc być wyraźnie
wyższy niż 5 × limit wywołań modelu, inaczej staje się pierwszą, a nie ostatnią siatką.

**Przepis 3, OpenAI Agents SDK 0.27.0.** Importy z wpisu działają (`agents.decorators.tool`,
`tool_input_guardrail`). Guardrail zwraca `allow` dla zwykłego statusu, `reject_content` dla statusu z „delete” oraz
przy włączonym `KILL`. Uwaga: dopasowanie podciągu zablokuje też zwykły status „deleted”, co w przykładzie jest
akceptowalne. `Runner.run_sync` ma domyślnie `max_turns=10`, a `RunResultStreaming.cancel` przyjmuje
`mode="immediate"` albo `"after_turn"`.

**Przepis 1, Open Mercato 0.10.1.** Sprawdzony w kodzie paczki z npm: `lib/agent-tools.js` (przechwytywanie mutacji
i `prepareMutation`), `lib/agent-policy.js` (override tylko zaostrza: `read-only` < `destructive-confirm-required` <
`confirm-required`), `lib/pending-action-recheck.js` (odmowa `read_only_agent` przy zatwierdzaniu),
`lib/agent-runtime.js` (odrzucanie „surowych” handlerów mutacji z `prepareStep`).

### 6.3 Czego brakuje w stosunku do referencji (opcjonalnie)

- Najmocniejszy dowód na tezę „zakaz w prompcie to nie zabezpieczenie” z 2026 r.: OpenClaw (polecenie zgubione przy
  kompresji kontekstu, „STOP” zignorowany, pomogło ubicie procesu) [S47], [S50].
- Dane: ok. 80% incydentów z AIID bez udokumentowanego zatrzymania [S7]; 11 z 47 dostawców dokumentuje kill switch
  [S10]; badania Palisade o obchodzeniu mechanizmu wyłączenia [S52].
- Prawo: AI Act art. 14 ust. 4 lit. e i terminy po Digital Omnibus [S1], [S2]. Rozwiewa dwuznaczność tytułu.
- Brama modelu jako miejsce cięcia (MuleSoft, LiteLLM) [S13], [S21] i natywne „stop” w SDK [S17], [S24], [S28], [S32].

## 7. Poprawki

**Status 11.12.2026:** wdrożone we wpisie P2 do P12. Zamiast P1 autor zdecydował usunąć Knight Capital z wpisu,
a jego miejsce wśród trzech wpadek zajął OpenClaw (P9). Dodatkowo we wpisie: sekcja „Gdzie to wpiąć w system” (mapa
i tabela), graf stanów po wciśnięciu guzika, diagram kolejności wdrożenia, zdanie o zaleceniach OWASP, test bramki na
czterech wywołaniach i `interrupt()` w Claude Agent SDK. Tabela w sekcji 6 opisuje stan wpisu sprzed poprawek.

Teksty pisane pod notę redakcyjną: głos „my”, bez myślników, krótkie zdania.

**P1. Strata Knight Capital** (pozycja 7)
- Przed: „Firma wyłączyła go dopiero około 10:15, ze stratą 440 mln dolarów.”
- Po: „Firma wyłączyła go dopiero około 10:15. Według SEC strata przekroczyła 460 mln dolarów.”
- Źródło do listy: [S39].

**P2. Bramka w Open Mercato** (pozycja 10)
- Przed: „Tu najwięcej jest gotowe. Każdy zapis musi przejść przez `prepareMutation`, a handler, który zapisuje
  z pominięciem bramki, zostaje zablokowany. Narzędzia z danymi tenanta muszą mieć `requiredFeatures`, sprawdzane przed
  handlerem.”
- Po (dwa akapity): „Tu najwięcej jest gotowe. Narzędzie, które zapisuje, oznaczamy `isMutation: true`. Przy polityce
  `confirm-required` runtime przechwytuje jego wywołanie, przez `prepareMutation` zakłada oczekującą akcję, a handler
  rusza dopiero po zgodzie człowieka.

  Bramka widzi tylko narzędzia z tą flagą, więc zapis w narzędziu bez niej przejdzie bez kolejki. Narzędzia z danymi
  tenanta muszą mieć `requiredFeatures`, sprawdzane przed handlerem.”

**P3. Wyłącznik zapisów, TTL i miejsce licznika w Open Mercato** (pozycje 14, 16, 20)
- W akapicie o kolejce: „(w czacie domyślnie 15 minut)” → „(domyślnie 15 minut, zmienna
  `AI_PENDING_ACTION_TTL_SECONDS`)”.
- Przed: „Licznik tempa trzeba dopisać samemu. Najprościej w handlerze narzędzia, przed `prepareMutation`:”
- Po: „Wyłącznik zapisów już jest. Override polityki dla tenanta może ją tylko zaostrzyć, więc przestawienie agenta na
  `read-only` zatrzymuje nowe zapisy przed handlerem. Przy zatwierdzaniu odrzuca też wszystko, co czekało w kolejce.

  Licznik tempa trzeba dopisać samemu. Handler z kolejki rusza dopiero po zatwierdzeniu. Sprawdzenie w nim zatrzyma
  więc też akcje zatwierdzone po wciśnięciu guzika:” (szkic kodu bez zmian).

**P4. Źródło Open Mercato** (pozycja 19)
- Zamiast PR #7794: „Open Mercato, PR #8251, platforma agentów, fale 1 do 6 (scalony 18 listopada 2026):
  https://github.com/open-mercato/open-mercato/pull/8251”.

**P5. Przepis 2, Claude Code** (pozycje 22, 23, 24). Przetestowane, zob. 6.2.

`.claude/settings.json`:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "*",
        "hooks": [{ "type": "command", "command": ".claude/hooks/kill-switch.sh", "onFailure": "block" }]
      }
    ]
  }
}
```

Zdanie pod ustawieniami: „`onFailure: "block"` (Claude Code od wersji 2.1.295) sprawia, że hook, który się wywali
albo nie zdąży, blokuje wywołanie, zamiast je przepuszczać.”

Skrypt:

```bash
#!/usr/bin/env bash
# Twardy wyłącznik: plik flagi blokuje wszystkie narzędzia
if [ -f "$HOME/.agent-kill" ]; then
  echo "Kill switch aktywny. Narzędzia zablokowane." >&2; exit 2
fi
# Bez jq hook nic nie widzi, więc blokuje, zamiast przepuszczać
command -v jq >/dev/null || { echo "Brak jq. Blokuję, bo nie widzę wywołania." >&2; exit 2; }
input=$(cat)
tool=$(jq -er '.tool_name' <<<"$input") || { echo "Nieczytelne wejście hooka." >&2; exit 2; }
target=$(jq -r '.tool_input | (.command // .file_path // "")' <<<"$input")

# Bramka: agent nie zmienia własnych zabezpieczeń
if [ "$tool" != "Read" ] && printf '%s' "$target" | grep -Eq '\.claude[/\\]'; then
  echo "Zmiana w .claude wymaga człowieka." >&2; exit 2
fi
# Bramka: operacje nieodwracalne idą do człowieka (lista przykładowa, nie pełna)
if printf '%s' "$target" | grep -Eqi 'rm -[a-z]*[rf]|drop (table|database)|truncate|--force|volumedelete|terraform destroy'; then
  echo "Operacja nieodwracalna wymaga zgody człowieka." >&2; exit 2
fi

# Tempo: to samo wywołanie 3 razy w 60 sekund zatrzymuje pętlę
key=$(jq -c '{t: .tool_name, i: .tool_input}' <<<"$input" | cksum | cut -d' ' -f1)
log=/tmp/agent-calls.log; now=$(date +%s)
echo "$now $key" >> "$log"
n=$(awk -v now="$now" -v k="$key" '$2==k && now-$1<60' "$log" | wc -l)
if [ "$n" -ge 3 ]; then
  echo "To samo wywołanie 3 razy w minucie. Zatrzymuję pętlę." >&2; exit 2
fi
exit 0
```

Dwa akapity pod skryptem (po zdaniu o `~/.agent-kill`): „Bramka pilnuje też katalogu `.claude`, bo Claude Code
wczytuje zmiany w hookach w trakcie sesji. Bez tego agent mógłby wyłączyć sobie bramkę, zanim ktokolwiek wciśnie guzik.

W firmie hook wdrażamy przez managed settings z `allowManagedHooksOnly`. Listę komend traktujemy jako przykład: każdy
zespół dopisuje własne operacje nieodwracalne.”

**P6. Przepis 4, LangGraph** (pozycje 34, 36). Przetestowane, zob. 6.2.
- W kodzie: `config={"recursion_limit": 40}` → `config={"recursion_limit": 200}`.
- Przed: „`recursion_limit` to ostatnia siatka. Po przekroczeniu graf rzuca `GraphRecursionError`. Ustawiajcie go
  jawnie: kiedyś domyślnie było to 25 kroków, a w nowszych wersjach `create_agent` domyślna wartość idzie w tysiące.”
- Po (trzy akapity): „`recursion_limit` to ostatnia siatka, ale tylko wtedy, gdy jest wyższa niż limity
  z middleware. Po przekroczeniu graf rzuca `GraphRecursionError`.

  Jedno wywołanie modelu zużywa kilka kroków grafu. Przy limicie 40 agent stanął w naszym teście już po ośmiu
  wywołaniach modelu. Middleware nie zdążyły zadziałać.

  Ustawiajcie go jawnie. Do stycznia 2026 domyślnie było to 25 kroków. Dziś LangGraph przyjmuje około 10 tysięcy.”

**P7. Przepis 3, OpenAI Agents SDK** (pozycje 29, 31)
- Po zdaniu o `MaxTurnsExceeded` dopisać: „Domyślnie `max_turns` wynosi 10. W przebiegu strumieniowym guzikiem jest
  `result.cancel()`, a `cancel(mode="after_turn")` pozwala dokończyć bieżącą turę. Samo wyjście z pętli zdarzeń
  przebiegu nie zatrzymuje.”

**P8. Token i hook** (pozycja 40)
- Przed: „Agent z własnym tokenem do chmury albo hasłem do bazy ominie każdy hook. W PocketOS taki token leżał w zwykłym
  pliku.”
- Po: „Agent z własnym tokenem do chmury albo hasłem do bazy zrobi szkodę zwykłym `curl`. Lista zakazanych komend
  rozpozna go tylko wtedy, gdy ktoś to przewidział. W PocketOS token leżał w niezwiązanym pliku, a skasowanie bazy było
  jednym wywołaniem API.”

**P9. Opcjonalnie: czwarta wpadka, OpenClaw** (pozycja 8, wytyczne 1 i 5)
- Nowy akapit po PocketOS: „**Luty 2026.** Agent OpenClaw miał tylko proponować porządki w skrzynce dyrektorki ds.
  alignmentu w Meta AI. Po kompresji kontekstu zgubił polecenie, żeby nic nie robić bez zgody, i zaczął kasować maile.
  Komendy „STOP” z telefonu zignorował, pomogło dopiero ubicie procesu na komputerze.”
- Wtedy: nagłówek „Cztery wpadki, jedna lekcja”, akapit z lekcją („W trzech pierwszych historiach…”, „W czwartej…”)
  i „trzy wpadki” w opisie we frontmatterze.
- Źródła: [S47], [S49].

**P10. Opcjonalnie: prawo** (pozycja 43). Krótki akapit, np. przed wytycznymi: „Prawo idzie w tę samą stronę. AI Act
wymaga, żeby system wysokiego ryzyka dało się przerwać przyciskiem „stop” albo podobną procedurą, która zatrzyma go
w bezpiecznym stanie (art. 14 ust. 4 lit. e). Dla systemów samodzielnych obowiązek zacznie działać 2 grudnia 2027 r.
Dla wbudowanych w produkty 2 sierpnia 2028 r.” Źródła: [S1], [S2].

**P11. Opcjonalnie: liczby do części o twardym wyłączniku.** „W 972 z 1 213 incydentów z bazy AIID nikt nie
udokumentował działającego zatrzymania” [S7]. „W badaniach Palisade Research część modeli obchodziła mechanizm wyłączenia
w swoim środowisku, żeby dokończyć zadanie” [S52].

**P12. Źródła do dopisania we wpisie przy wdrożeniu poprawek:** [S4], [S39], [S44], [S31] (commit #6676), [S37]
(PR #8251), [S28]; przy P9: [S47], [S49]; przy P10: [S1], [S2]; przy P11: [S7], [S52].

## 8. Źródła (dostęp 11.12.2026)

Prawo, standardy, wytyczne
- [S1] [P] Komisja Europejska, AI Act Service Desk, art. 14: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14
- [S2] [P] Parlament Europejski, Legislative Train, Digital Omnibus on AI (rozporządzenie 2026/1744 z 8.07.2026): https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai
- [S3] [P] NIST, AI RMF 1.0, rdzeń (MANAGE 2.4): https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
- [S4] [P] OWASP, Top 10 for Agentic Applications for 2026, grudzień 2025: https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/
- [S5] [P] OpenAI, Practices for Governing Agentic AI Systems, 2023, §4.7: https://cdn.openai.com/papers/practices-for-governing-agentic-ai-systems.pdf
- [S6] [P] Anthropic, Our framework for developing safe and trustworthy agents, 4.08.2025: https://www.anthropic.com/news/our-framework-for-developing-safe-and-trustworthy-agents
- [S7] [R] Oren Perez, The Law of Stop: Constituting a Stopping Regime for Agentic AI, Verfassungsblog, 19.10.2026: https://verfassungsblog.de/stopping-regime-ai-agents/
- [S8] [D] Cloud Security Alliance, The Agent Kill Switch is No Longer Optional, 2026 (brak daty na stronie): https://cloudsecurityalliance.org/articles/the-agent-kill-switch-is-no-longer-optional
- [S9] [R] TechTarget, Why businesses need an AI agent kill switch, 19.08.2026: https://www.techtarget.com/ai/tip/Why-businesses-need-an-AI-agent-kill-switch
- [S10] [R] Deepak Gupta, The Kill Switch Test: Only 11 of 47 Checked AI Agent Security Vendors Publicly Claim You Can Stop a Rogue Agent, 6.10.2026: https://guptadeepak.com/ai-agent-kill-switch-test/

Wdrożenia
- [S11] [R] Fortune, ServiceNow wants to be the kill switch, 6.05.2026: https://fortune.com/2026/05/06/servicenow-kill-switch-ai-agents-bill-mcdermott/
- [S12] [W] ServiceNow, Kill Switch in Now Assist AI Agents: https://www.servicenow.com/docs/r/intelligent-experiences/aia-kill-switch.html
- [S13] [P] MuleSoft, Detect and Contain Rogue Agents: https://docs.mulesoft.com/agent-fabric/rogue-agents-detect-and-contain
- [S14] [R] Salesforce Ben, Salesforce Launches Agent Kill Switch and New Cost Controls: https://www.salesforceben.com/salesforce-launches-agent-kill-switch-and-new-cost-controls/
- [S15] [W] Salesforce, komunikat o dostępności Agent Kill Switch, 28.09.2026: https://www.salesforce.com/mx/news/press-releases/2026/09/28/agent-kill-switch-ya-esta-disponible-para-todos/
- [S16] [D] Okta, What is an AI kill switch?, 4.11.2026: https://www.okta.com/blog/ai/ai-agent-kill-switch-guide/
- [S17] [P] AWS, Stop a running session (Bedrock AgentCore): https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-stop-session.html
- [S18] [P] Microsoft, Introducing the Agent Governance Toolkit, 2.04.2026: https://opensource.microsoft.com/blog/2026/04/02/introducing-the-agent-governance-toolkit/
- [S19] [P] Microsoft AGT, Agent Hypervisor: https://microsoft.github.io/agent-governance-toolkit/packages/agent-hypervisor/
- [S20] [P] Microsoft AGT, architektura: https://microsoft.github.io/agent-governance-toolkit/modern-agent-architecture-overview/
- [S21] [P] LiteLLM, Agent Kill Switch: https://docs.litellm.ai/docs/a2a_kill_switch

Frameworki
- [S22] [P] Claude Code, Hooks: https://code.claude.com/docs/en/hooks
- [S23] [P] Claude Agent SDK, konfiguracja: https://code.claude.com/docs/en/agent-sdk/configuration
- [S24] [P] Claude Agent SDK, Python: https://code.claude.com/docs/en/agent-sdk/python
- [S25] [P] GitHub, anthropics/claude-code #13744 i #3514: https://github.com/anthropics/claude-code/issues/13744, https://github.com/anthropics/claude-code/issues/3514
- [S26] [P] OpenAI Agents SDK, Guardrails: https://openai.github.io/openai-agents-python/guardrails/
- [S27] [P] OpenAI Agents SDK, Running agents: https://openai.github.io/openai-agents-python/running_agents/
- [S28] [P] OpenAI Agents SDK, Streaming: https://openai.github.io/openai-agents-python/streaming/
- [S29] [P] LangChain, Built-in middleware: https://docs.langchain.com/oss/python/langchain/middleware/built-in
- [S30] [P] LangGraph, GRAPH_RECURSION_LIMIT: https://docs.langchain.com/oss/python/langgraph/errors/GRAPH_RECURSION_LIMIT
- [S31] [P] LangGraph, `DEFAULT_RECURSION_LIMIT` w `libs/langgraph/langgraph/_internal/_config.py`, commit a5827c5 (#6676, 12.01.2026); LangChain `libs/langchain_v1/langchain/agents/factory.py`: https://github.com/langchain-ai/langgraph/commit/a5827c5c6
- [S32] [P] AutoGen, Termination: https://microsoft.github.io/autogen/stable/user-guide/agentchat-user-guide/tutorial/termination.html
- [S33] [P] Temporal, Cancellation and Termination: https://docs.temporal.io/encyclopedia/workflow/cancellation-and-termination
- [S34] [P] Temporal, Detecting Activity failures: https://docs.temporal.io/encyclopedia/detecting-activity-failures
- [S35] [P] Open Mercato, AGENTS.md `@open-mercato/ai-assistant` 0.10.1: https://cdn.jsdelivr.net/npm/@open-mercato/ai-assistant@0.10.1/AGENTS.md
- [S36] [P] Open Mercato, kod 0.10.1 (`dist/modules/ai_assistant/lib/`): https://cdn.jsdelivr.net/npm/@open-mercato/ai-assistant@0.10.1/dist/modules/ai_assistant/lib/agent-tools.js
- [S37] [P] Open Mercato, PR #7794 (zamknięty bez scalenia) i PR #8251 (scalony 18.11.2026): https://github.com/open-mercato/open-mercato/pull/8251

Incydenty i badania
- [S38] [P/W] SEC, komunikat 2013-222, 16.10.2013 (403 dla naszego klienta): https://www.sec.gov/news/press-release/2013-222
- [S39] [R] WilmerHale, Knight Capital Settles Rule 15c3-5 Violations with SEC (streszczenie nakazu SEC): https://www.wilmerhale.com/en/insights/client-alerts/knight-capital-settles-rule-15c3-5-violations-with-sec-agrees-to-pay-12-million
- [S40] [R] Fortune, Why Knight lost $440 million in 45 minutes, 2.08.2012: https://fortune.com/2012/08/02/why-knight-lost-440-million-in-45-minutes/
- [S41] [P] AI Incident Database, incydent 1152: https://incidentdatabase.ai/cite/1152/
- [S42] [R] Fortune, Replit wiped database, 23.07.2025: https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/
- [S43] [R] TechTarget, Replit AI agent snafu, 22.07.2025: https://www.techtarget.com/it-infrastructure/news/366627829/Replit-AI-agent-snafu-shot-across-the-bow-for-vibe-coding
- [S44] [R] The Register, Cursor-Opus agent snuffs out startup's production database, 27.04.2026: https://www.theregister.com/software/2026/04/27/cursor-opus-agent-snuffs-out-startups-production-database/5224442
- [S45] [R] Tom's Hardware, PocketOS, 27.04.2026: https://www.tomshardware.com/tech-industry/artificial-intelligence/claude-powered-ai-coding-agent-deletes-entire-company-database-in-9-seconds-backups-zapped-after-cursor-tool-powered-by-anthropics-claude-goes-rogue
- [S46] [R] heise, AI agent deletes data: catastrophe for PocketOS: https://heise.de/-11279570
- [S47] [R] TechCrunch, A Meta AI security researcher said an OpenClaw agent ran amok on her inbox, 23.02.2026: https://techcrunch.com/2026/02/23/a-meta-ai-security-researcher-said-an-openclaw-agent-ran-amok-on-her-inbox/
- [S48] [R] Simon Willison, cytat Summer Yue, 23.02.2026: https://simonwillison.net/2026/feb/23/summer-yue/
- [S49] [P] AI Incident Database, incydent 1542: https://incidentdatabase.ai/cite/1542/
- [S50] [R] Reworked, Telling an AI Agent to Stop Isn't a Safety Plan, 29.09.2026: https://www.reworked.co/digital-workplace/telling-an-ai-agent-to-stop-isnt-a-safety-plan/
- [S51] [R] Fortune, An AI agent destroyed this coder's entire database, 18.03.2026: https://fortune.com/2026/03/18/ai-coding-risks-amazon-agents-enterprise/
- [S52] [P] Palisade Research, Incomplete Tasks Induce Shutdown Resistance in Some Frontier LLMs, arXiv 2509.14260v2: https://arxiv.org/abs/2509.14260v2
