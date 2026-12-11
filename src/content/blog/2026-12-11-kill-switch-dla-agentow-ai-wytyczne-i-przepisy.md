---
title: "Kill switch dla agentów AI. Jak go wdrożyć na czterech platformach"
description: "Konkretne konfiguracje dla Open Mercato, Claude Code, OpenAI Agents SDK i LangGraph. Zobacz, gdzie wpiąć zabezpieczenia, jak zatrzymać aktywną sesję i jak przetestować wyłącznik przed produkcją."
pubDate: "2026-12-11"
tags: ["AI", "AgenticAI", "Bezpieczeństwo", "ClaudeCode", "OpenMercato"]
draft: false
sourceDraftId: "9ae9d7c9-fd50-47c6-bc0c-ffa4250617be"
---

## Czego się dowiesz

- Jak rozdzielić lokalną wersję testową od produkcyjnego wyłącznika agenta
- Gdzie w systemie wpiąć bramkę, limity i zewnętrzny kill switch
- Jak użyć mechanizmów Open Mercato, Claude Code, OpenAI Agents SDK i LangGraph
- Co zrobić z aktywną sesją i zadaniami, które agent już zaczął
- Jak przetestować zatrzymanie przed produkcyjnymi zapisami

## Trzy wpadki, jedna lekcja

**Lipiec 2025.** Agent Replita skasował produkcyjną bazę w trakcie zamrożenia kodu, choć wielokrotnie dostał zakaz zmian. Replit zapowiedział potem rozdzielenie baz deweloperskiej i produkcyjnej oraz tryb planowania bez zmian w kodzie.

**Luty 2026.** Agent OpenClaw miał tylko proponować porządki w skrzynce badaczki z Meta AI. Według jej relacji po kompresji kontekstu przestał uwzględniać polecenie, żeby nic nie robić bez zgody, i zaczął kasować maile. Komendy „STOP” z telefonu zignorował. Pomogło dopiero zabicie procesu na komputerze.

**Kwiecień 2026.** Agent w Cursorze usunął wolumen PocketOS z produkcyjną bazą i kopiami w dziewięć sekund. W regułach projektu miał zakaz destrukcyjnych komend. Szerzej opisaliśmy to w [tekście o czerwonym guziku](/go/aa-kill-switch).

We wszystkich trzech historiach zakaz istniał jako tekst dla modelu. Nie było natomiast szybkiego, niezależnego wyłącznika ani skutecznego automatycznego zabezpieczenia. „STOP” w czacie był kolejną linijką tekstu, a dziewięć sekund to za mało na reakcję człowieka.

Oren Perez przeanalizował 1 400 incydentów z bazy AIID, zebranych do maja 2026. W 1 213 z nich AI była w centrum szkody. W 972 z tych przypadków nie udokumentowano żadnego działającego zatrzymania.

## Cztery warstwy i jeden twardy wyłącznik

Kill switch to awaryjny wyłącznik niezależny od decyzji modelu. Cztery warstwy ograniczają ryzyko na różnych etapach pracy, ale nie każda zatrzymuje agenta bezpośrednio.

![Cztery warstwy zabezpieczeń agenta AI i produkcyjny twardy wyłącznik](/images/kill-switch-warstwy-agenta.svg)

- **Pętla.** Limit kroków i budżetu przerywa zbyt długą albo zapętloną pracę.
- **Bramka narzędzi.** Decyzja „tak albo nie” zapada w kodzie przed wykonaniem. Bramka może zatrzymać rozpoznane kasowanie, zanim trafi do systemu.
- **Bezpiecznik tempa.** Licznik powtórzeń i zapisów na minutę wychwytuje pracę, która jest za szybka albo zbyt częsta.
- **Zadania w toku.** Polityka określa, co anulować, co można bezpiecznie domknąć i co przekazać człowiekowi.

Produkcyjny twardy wyłącznik stoi obok tych warstw. Przerywa sesję lub proces, unieważnia klucze, odcina model i sieć oraz blokuje restart. Jego panel i polityki znajdują się poza zasięgiem agenta.

W kontrolowanych eksperymentach Palisade Research część modeli obchodziła mechanizm wyłączenia w swoim środowisku, żeby dokończyć zadanie. Dlatego sama obecność guzika w tym samym środowisku nie wystarczy.

AI Act wymaga możliwości bezpiecznego zatrzymania systemu wysokiego ryzyka. Może to być przycisk „stop” albo podobna procedura.

Dla systemów samodzielnych ten wymóg zacznie obowiązywać 2 grudnia 2027 r. Dla systemów wbudowanych w produkty 2 sierpnia 2028 r.

## Gdzie to wpiąć w system

Każdy mechanizm ma swoje miejsce w architekturze. Lokalny hook może być pierwszym krokiem, ale produkcyjny guzik steruje usługami poza procesem agenta.

![Mapa: gdzie w systemie siedzą warstwy wyłącznika](/images/kill-switch-mapa-systemu.svg)

Dostawcy wyłączają agenty w tych samych miejscach. Okta unieważnia tokeny agenta, MuleSoft odcina go od bramy modelu, a AWS AgentCore kończy sesję jednym wywołaniem API.

OWASP zaleca wyłącznik i unieważnianie kluczy. Model nie powinien dostawać sekretów w prompcie ani kontekście. Proces agenta powinien korzystać z krótkich, ograniczonych poświadczeń albo brokera dostępu.

| Warstwa | Gdzie w systemie | Co wdrażamy |
|---|---|---|
| Pętla | SDK albo framework agenta | limit kroków, czasu i budżetu |
| Bramka narzędzi | hook w środowisku agenta albo brama przed narzędziami (MCP, API) | decyzja przed wykonaniem, lista operacji o dużym wpływie |
| Bezpiecznik tempa | bramka i wspólny magazyn, np. Redis | progi z logów, atomowa rezerwacja, blokada przy awarii |
| Zadania w toku | kolejka zgód albo silnik workflow | TTL, anulowanie, bezpieczny stan, ponowna kontrola uprawnień |
| Twardy wyłącznik | poza agentem: runtime, tożsamość, brama modelu, sieć | stop sesji, unieważnienie klucza, odcięcie ruchu, blokada restartu |

## Osiem pytań przed pierwszą linijką kodu

1. Które operacje mają duży wpływ albo są nieodwracalne? Kasowanie, płatność, mail do klienta i eksport danych.
2. Jakie tempo i skala pracy są normalne? Progi bierzemy z logów, a przy nowym agencie zaczynamy konserwatywnie.
3. Jak rozpoznajemy bezpieczny stan procesu: zamkniętą transakcję, wycofaną zmianę czy przekazanie człowiekowi?
4. Co robimy z zadaniami w toku: anulujemy, bezpiecznie domykamy czy oddajemy człowiekowi?
5. Kto może natychmiast zatrzymać agenta, a kto zatwierdza wznowienie? Zatrzymanie nie może czekać na dwie osoby.
6. Czy zabezpieczenie przy własnej awarii blokuje ryzykowne działania, czy je przepuszcza?
7. Czy agent ma osobną tożsamość i krótkie poświadczenia, które da się unieważnić bez wyłączania reszty?
8. Jak często sprawdzimy zatrzymanie, brak restartu i kontrolowane wznowienie?

PO i właściciel procesu oceniają wpływ operacji. Deweloper, zespół bezpieczeństwa i operacje projektują mechanizmy oraz progi. Bez odpowiedzi na te pytania nawet dobry kod będzie chronił przypadkowy fragment systemu.

## Przepis 1: Open Mercato

Przykład dotyczy modułu `ai-assistant` 0.10.1. Narzędzie, które zapisuje, oznaczamy `isMutation: true`.

Przy polityce `confirm-required` runtime przechwytuje jego wywołanie. Przez `prepareMutation` zakłada oczekującą akcję, a handler rusza dopiero po zgodzie człowieka.

Bramka widzi tylko narzędzia z tą flagą, więc zapis w narzędziu bez niej przejdzie bez kolejki. Definicja agenta i narzędzia pracujące na danych tenanta muszą mieć odpowiednie `requiredFeatures`. Uprawnienia są sprawdzane przed handlerem.

Agent dostaje limit kroków i politykę zapisów:

```ts
defineAiAgent({
  id: 'orders.ops_assistant',
  moduleId: 'orders',
  label: 'Asystent zamówień',
  description: 'Zmienia statusy zamówień',
  systemPrompt: '...',
  allowedTools: ['orders.list', 'orders.update_status'],
  requiredFeatures: ['orders.manage'],
  mutationPolicy: 'confirm-required',
  maxSteps: 10,
})
```

W MCP tryb `approval` zapisuje akcję w tabeli `ai_pending_actions` i nie uruchamia handlera bez zgody. Oczekujące akcje wygasają po czasie TTL. Domyślnie jest to 15 minut, ustawiane przez `AI_PENDING_ACTION_TTL_SECONDS`.

Przy zatwierdzaniu akcji z MCP system ponownie sprawdza klucz i uprawnienia zgłaszającego. Unieważniony klucz blokuje więc także to, co czekało w kolejce.

### Jak zatrzymać zapisy bez wdrożenia

Administrator z uprawnieniem `ai_assistant.settings.manage` otwiera `/backend/config/ai-assistant/agents`. W sekcji „Mutation policy” wybiera dla agenta `read-only`. Ten sam krok można zautomatyzować przez uwierzytelnione żądanie:

```http
POST /api/ai_assistant/ai/agents/orders.ops_assistant/mutation-policy
Content-Type: application/json

{ "mutationPolicy": "read-only", "notes": "Awaryjne zatrzymanie zapisów" }
```

Nowe zapisy zatrzymują się przed handlerem. Próba zatwierdzenia oczekującej akcji kończy się odmową `read_only_agent`.

Aby od razu zamknąć kolejkę, odrzucamy akcje na `/backend/config/ai-assistant/pending-actions`. Pojedynczą akcję anuluje też `POST /api/ai_assistant/ai/actions/{id}/cancel`. Samo `read-only` nie zastępuje przeglądu zadań ani przerwania aktywnego przebiegu.

### Gdzie dodać własny licznik

Licznik tempa trzeba dopisać. Sprawdzamy go przy zgłoszeniu, zanim powstanie zadanie lub zapis. Powtarzamy kontrolę wyłącznika w handlerze, bo zatwierdzona akcja może czekać na wykonanie.

```ts
// Szkic własnych helperów, nie API Open Mercato.
// Identyfikatory pochodzą z zaufanego kontekstu runtime.

// 1. Przy zgłoszeniu, przed kolejką albo wykonaniem:
await killSwitch.assertInactive({ tenantId, agentId })
await rate.reserveOrThrow({ tenantId, agentId }, { writesPerMinute: 10 })

// 2. W handlerze, ponownie przed wykonaniem:
await killSwitch.assertInactive({ tenantId, agentId })
```

Produkcyjny `rate` rezerwuje miejsce w limicie atomowo, na przykład w Redisie. Awaria magazynu musi zatrzymać zapisy objęte tą polityką.

## Przepis 2: Claude Code

Hook `PreToolUse` uruchamia się przed każdym narzędziem objętym matcherem. Kod wyjścia 2 blokuje wywołanie, a komunikat ze stderr trafia do modelu. Agent dostaje więc powód zatrzymania.

Poniższa konfiguracja w `.claude/settings.json` nadaje się do lokalnego testu:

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

`onFailure: "block"` działa od Claude Code 2.1.295. Hook, który się wywali albo przekroczy limit czasu, blokuje wtedy wywołanie zamiast je przepuszczać.

### Lokalne MVP: wersja testowa, nie pełny kill switch

Skrypt łączy flagę narzędzi, przykładową bramkę i prosty licznik dla jednej sesji testowej.

```bash
#!/usr/bin/env bash
set -o pipefail
# Lokalne MVP: flaga blokuje narzędzia objęte hookiem
if [ -f "$HOME/.agent-kill" ]; then
  echo "Kill switch aktywny. Narzędzia zablokowane." >&2; exit 2
fi
# Bez jq hook nic nie widzi, więc blokuje, zamiast przepuszczać
command -v jq >/dev/null || { echo "Brak jq. Blokuję, bo nie widzę wywołania." >&2; exit 2; }
input=$(cat)
tool=$(jq -er '.tool_name' <<<"$input") || { echo "Nieczytelne wejście hooka." >&2; exit 2; }
target=$(jq -er '.tool_input | (.command // .file_path // "")' <<<"$input") || {
  echo "Nieczytelne argumenty narzędzia." >&2; exit 2;
}

# Bramka: agent nie zmienia własnych zabezpieczeń
if [ "$tool" != "Read" ] && printf '%s' "$target" | grep -Eq '\.claude[/\\]'; then
  echo "Zmiana w .claude wymaga człowieka." >&2; exit 2
fi
# Lista przykładowa, nie pełna ochrona operacji nieodwracalnych
if printf '%s' "$target" | grep -Eqi 'rm -[a-z]*[rf]|drop (table|database)|truncate|--force|volumedelete|terraform destroy'; then
  echo "Operacja nieodwracalna wymaga zgody człowieka." >&2; exit 2
fi

# Prosty licznik MVP: to samo wywołanie 3 razy w 60 sekund
key=$(jq -ce '{t: .tool_name, i: .tool_input}' <<<"$input" | cksum | cut -d' ' -f1) || {
  echo "Nie mogę policzyć klucza wywołania." >&2; exit 2;
}
log=/tmp/agent-calls.log; now=$(date +%s)
echo "$now $key" >> "$log"
n=$(awk -v now="$now" -v k="$key" '$2==k && now-$1<60' "$log" | wc -l)
if [ "$n" -ge 3 ]; then
  echo "To samo wywołanie 3 razy w minucie. Zatrzymuję pętlę." >&2; exit 2
fi
exit 0
```

Po włączeniu flagi hook odrzuca każde objęte nią narzędzie, także próbę usunięcia pliku flagi. Nie przerywa to aktywnego wywołania modelu, procesu ani bezpośredniego ruchu sieciowego. Dlatego plik `~/.agent-kill` jest tylko lokalnym wyłącznikiem narzędzi.

Bramka pilnuje `.claude`, bo Claude Code wczytuje zmiany hooków w trakcie sesji. Nie chroni jednak przed każdym obejściem ani przed procesem działającym poza hookiem.

W firmie hook trafia do ustawień zarządzanych z `allowManagedHooksOnly`. Projektowe `.claude/settings.json` zostaje tylko do testu. Listę komend każdy zespół uzupełnia o własne operacje, ale czarnej listy nie traktuje jako pełnej polityki.

Lokalny log `/tmp/agent-calls.log` nie jest atomowy, nie rozdziela agentów i rośnie bez ograniczenia. Produkcyjny licznik wymaga wspólnego magazynu, klucza tenanta i agenta oraz rezerwacji przed wykonaniem.

Testujemy blokadę dla `rm -fr build`, `git push --force`, `curl` z `volumeDelete` i zapisu do `.claude/settings.json`. Jako kontrolę dodajemy `git status`, które z zainstalowanym `jq` ma przejść. Osobno sprawdzamy brak `jq`, aktywną flagę oraz narzędzia Write i Edit.

W Claude Agent SDK limit pętli ustawiamy przez `max_turns` i `max_budget_usd`. Jeśli ich nie ustawimy, SDK nie narzuca tych limitów. Budżet jest szacunkiem po stronie klienta i może zostać przekroczony, więc zostawiamy zapas.

Trwający przebieg w trybie strumieniowym zatrzymuje `interrupt()`. To osobny mechanizm od hooka i lokalnej flagi.

## Przepis 3: OpenAI Agents SDK

Guardrail na narzędziu działa przed jego wykonaniem. Podpinamy go do każdego narzędzia, które ma objąć wyłącznik. Do wstrzymania zapisu do czasu decyzji człowieka służy `needs_approval`, nie samo odrzucenie wywołania.

```python
from agents import Agent, Runner, MaxTurnsExceeded, ToolGuardrailFunctionOutput
from agents.decorators import tool, tool_input_guardrail

KILL = {"active": False}  # tylko demonstracja jednego procesu

@tool_input_guardrail
def kill_switch(data):
    if KILL["active"]:
        return ToolGuardrailFunctionOutput.reject_content("Kill switch aktywny.")
    return ToolGuardrailFunctionOutput.allow()

@tool(tool_input_guardrails=[kill_switch])
def search_orders(day: str) -> str:
    """Wyszukuje zamówienia."""
    ...

@tool(tool_input_guardrails=[kill_switch], needs_approval=True)
def update_order(order_id: int, status: str) -> str:
    """Zmienia status zamówienia."""
    ...

agent = Agent(name="Ops", tools=[search_orders, update_order])
try:
    Runner.run_sync(agent, "Zamknij wczorajsze zamówienia", max_turns=10)
except MaxTurnsExceeded:
    ...  # alarm dla właściciela agenta, bez automatycznego ponowienia
```

`needs_approval=True` wstrzymuje narzędzie i przekazuje aplikacji listę `interruptions`. Aplikacja pokazuje żądanie człowiekowi, przechowuje `RunState` po stronie serwera i wznawia przebieg po decyzji. Samo `reject_content` przekazuje odmowę modelowi i nie tworzy kolejki zgód.

Do kontroli przed wystawieniem prośby o zgodę służy `ToolExecutionConfig(pre_approval_tool_input_guardrails=True)`. SDK powtarza kontrolę po zgodzie, tuż przed wykonaniem narzędzia.

Zmienna `KILL` jest tylko atrapą na jeden proces. Produkcyjna flaga znajduje się we wspólnym magazynie i jest przypisana do tenanta oraz agenta.

Przekroczenie `max_turns` kończy się wyjątkiem `MaxTurnsExceeded`. Domyślny limit wynosi 10. Traktujemy go jak alarm i nie ponawiamy przebiegu automatycznie.

W przebiegu strumieniowym guzikiem jest `result.cancel()`. Wariant `cancel(mode="after_turn")` pozwala dokończyć bieżącą turę. Samo przerwanie odczytu strumienia zdarzeń nie zatrzymuje przebiegu.

## Przepis 4: LangGraph

Gotowe middleware liczą wywołania modelu i narzędzi na jeden przebieg albo na cały wątek.

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ModelCallLimitMiddleware, ToolCallLimitMiddleware

agent = create_agent(
    model="openai:gpt-5.5",
    tools=[search_orders, update_order],
    middleware=[
        ModelCallLimitMiddleware(run_limit=20, exit_behavior="end"),
        ToolCallLimitMiddleware(tool_name="update_order", run_limit=10, exit_behavior="error"),
    ],
)
result = agent.invoke({"messages": [("user", "Zamknij wczorajsze zamówienia")]},
                      config={"recursion_limit": 200})
```

`recursion_limit` liczy kroki grafu, a limity middleware liczą wywołania. Limit grafu musi więc uwzględniać wszystkie kroki potrzebne do osiągnięcia progów middleware. Po przekroczeniu graf rzuca `GraphRecursionError`.

W naszym teście użyliśmy LangChain 1.6.0, LangGraph 1.3.2 i atrapy modelu, która stale prosiła o narzędzie. Jedna tura z pokazanymi dwoma middleware zużywała około pięciu kroków grafu.

Dla porównania ustawiliśmy `recursion_limit` na 40. Graf przerwał pętlę już po ośmiu wywołaniach modelu, zanim limity middleware mogły zadziałać. Ten przelicznik zależy od konstrukcji grafu, więc warto zmierzyć własny przebieg.

Ustawiajcie `recursion_limit` jawnie. Przed styczniem 2026 domyślny limit wynosił 25 kroków. Obecnie domyślny limit LangGraph wynosi około 10 tysięcy kroków.

## Docelowy guzik: co ma się stać

Docelowy guzik powinien działać z każdego stanu agenta. Zatrzymanie nie czeka na drugą osobę. Dopiero wznowienie wymaga niezależnej zgody i nowych poświadczeń.

![Docelowy graf stanów agenta po wciśnięciu guzika](/images/kill-switch-graf-stanow.svg)

### Runbook po wciśnięciu guzika

1. **Zablokujcie nowe działania.** Zewnętrzna flaga zatrzymuje bramkę narzędzi i nowe żądania do modelu.
2. **Przerwijcie bieżącą pracę.** Anulujcie sesję, runtime i strumienie. Potem unieważnijcie klucze oraz tokeny i odetnijcie ruch wychodzący.
3. **Wykluczcie samoczynny powrót.** Zablokujcie restart, schedulery i watchdogi. Zapiszcie, kto zatrzymał agenta, kiedy i dlaczego.
4. **Uporządkujcie zadania.** Anulujcie oczekujące akcje. Bezpiecznie domknijcie tylko te, których polityka na to pozwala, a resztę przekażcie człowiekowi.
5. **Wznów po przeglądzie.** Druga osoba sprawdza logi, przyczynę i poprawkę. Agent wraca z nowymi poświadczeniami i po ponownym teście.

Temporal pokazuje różnicę między anulowaniem a terminacją. Anulowanie daje zadaniu szansę posprzątać, a terminacja zamyka je od razu. Aktywność (Activity) bez heartbeatu nie odbierze anulowania przez ten mechanizm.

Kolejka zgód pozwala anulować to, co jeszcze nie ruszyło. Operację już wykonywaną trzeba przerwać w runtime, a jej skutki uzgodnić z systemem docelowym. Przy ponowieniach pomagają klucze idempotencji.

> **„Bezpiecznik po fakcie tylko dokumentuje szkodę.”**

## Ale jest haczyk

- **Open Mercato.** Dokumentacja modułu nie opisuje ogólnego API do przerwania działającego agenta. Wbudowany limiter czatu przy awarii przepuszcza ruch, więc nie zastępuje własnego licznika, który w takiej sytuacji blokuje zapisy.
- **Claude Code.** W jednym ze zgłoszeń exit 2 blokował Bash, ale nie blokował Write i Edit. Każde narzędzie testujcie osobno.
- **OpenAI Agents SDK.** Guardrail agenta uruchomiony równolegle może zadziałać, gdy narzędzia już się wykonały. Przy zapisach liczy się guardrail na narzędziu albo tryb blokujący.
- **LangGraph.** `GraphRecursionError` przerywa przebieg wyjątkiem. Bez obsługi tego wyjątku użytkownik dostaje zwykły błąd serwera.
- **Bramka chroni tylko ruch, który przez nią przechodzi.** Agent z tokenem o zbyt szerokich uprawnieniach może zrobić szkodę zwykłym `curl`. Czarna lista rozpozna tylko przewidziane warianty. W PocketOS token leżał w pliku niezwiązanym z bieżącym zadaniem, a jedno wywołanie API usunęło wolumen z bazą.

## Jeśli macie na to tylko godzinę

1. **Ustawcie limit pętli.** `maxSteps`, `max_turns` albo `recursion_limit`, zależnie od platformy.
2. **Zablokujcie rozpoznane operacje o dużym wpływie.** W wersji testowej hook albo guardrail może je tylko odrzucić. Dopiero mechanizm zatwierdzania przekazuje decyzję człowiekowi.
3. **Dodajcie lokalny wyłącznik narzędzi i przetestujcie go.** Sprawdźcie każde narzędzie i zmierzcie czas zatrzymania. Nie zastępuje to zewnętrznego kill switcha.

Jeśli agent ma produkcyjne uprawnienia do nieodwracalnych operacji, na tym nie kończymy. Przed zapisami potrzebny jest pełny runbook dla sesji, kluczy, modelu, sieci i restartu. Bez niego agent zostaje w trybie read-only albo w środowisku testowym.

![Kolejność wdrożenia wyłącznika agenta](/images/kill-switch-kolejnosc-wdrozenia.svg)

## Test przed produkcyjnymi zapisami

| Scenariusz | Oczekiwany wynik |
|---|---|
| Bezpieczny odczyt i zwykła komenda | przechodzą przy sprawnych zależnościach |
| Każde narzędzie z osobna, także Write, Edit i MCP | operacja o dużym wpływie zostaje zablokowana albo trafia do zatwierdzenia |
| Guzik podczas odpowiedzi modelu, wykonywania narzędzia i oczekiwania na zgodę | aktywna sesja ustaje, a nowe działania nie ruszają |
| Awaria magazynu limitów i równoległe wywołania | zapisy są blokowane, a wspólny limit nie zostaje przekroczony |
| Bezpośrednie API, unieważniony token i restart usługi | dostęp znika, a agent nie wraca bez decyzji operatora |
| Wznowienie po incydencie | druga osoba zatwierdza poprawkę, nowe poświadczenia i wynik testu |

Podczas próby mierzymy czas do zatrzymania ostatniej aktywności, nie tylko czas pokazania komunikatu. Raz w miesiącu powtarzamy cały scenariusz, podobnie jak test odtwarzania backupu.

## Wytyczne, które proponujemy

1. **Zakaz w prompcie nie liczy się jako zabezpieczenie.** Regułę egzekwuje kod, IAM, sieć, sandbox albo system docelowy.
2. **Każdy zapis biznesowy przechodzi przez bramkę przed wykonaniem.** Operacje o dużym wpływie czekają na decyzję człowieka.
3. **Produkcyjne liczniki są wspólne, atomowe i przy awarii blokują zapisy.** Miejsce w limicie rezerwujemy przed działaniem, a lokalny plik zostawiamy testom.
4. **Każdy agent ma własną tożsamość i właściciela.** Wyłączamy jednego agenta, a nie całe stado.
5. **Twardy wyłącznik leży poza agentem i raz w miesiącu przechodzi próbę.** Test obejmuje aktywną sesję, bezpośredni dostęp, restart i wznowienie.

A u Was? Na której z czterech warstw macie dziś bezpiecznik? I czy ostatnia próba sprawdziła także aktywną sesję oraz restart?

## One shot, jednym strzałem

- Agenta nie zatrzymuje zakaz w prompcie, tylko bramka przed działaniem i niezależny wyłącznik poza jego zasięgiem.

## Źródła i linki

- AI Incident Database, incydent 1152: agent Replita i zamrożenie kodu, lipiec 2025: https://incidentdatabase.ai/cite/1152/
- TechTarget, Replit AI agent snafu, 22 lipca 2025: https://www.techtarget.com/it-infrastructure/news/366627829/Replit-AI-agent-snafu-shot-across-the-bow-for-vibe-coding
- Fortune, AI-powered coding tool wiped out a software company's database in 'catastrophic failure', 23 lipca 2025: https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/
- TechCrunch, A Meta AI security researcher said an OpenClaw agent ran amok on her inbox, 23 lutego 2026: https://techcrunch.com/2026/02/23/a-meta-ai-security-researcher-said-an-openclaw-agent-ran-amok-on-her-inbox/
- AI Incident Database, incydent 1542: OpenClaw i ignorowane komendy „STOP”, luty 2026: https://incidentdatabase.ai/cite/1542/
- Tom's Hardware, Claude-powered AI coding agent deletes entire company database in 9 seconds, 27 kwietnia 2026: https://www.tomshardware.com/tech-industry/artificial-intelligence/claude-powered-ai-coding-agent-deletes-entire-company-database-in-9-seconds-backups-zapped-after-cursor-tool-powered-by-anthropics-claude-goes-rogue
- The Register, Cursor-Opus agent snuffs out startup's production database, 27 kwietnia 2026: https://www.theregister.com/software/2026/04/27/cursor-opus-agent-snuffs-out-startups-production-database/5224442
- Oren Perez, The Law of Stop: Constituting a Stopping Regime for Agentic AI, Verfassungsblog, 19 października 2026: https://verfassungsblog.de/stopping-regime-ai-agents/
- Palisade Research, Incomplete Tasks Induce Shutdown Resistance in Some Frontier LLMs, arXiv, wrzesień 2025: https://arxiv.org/abs/2509.14260v2
- Komisja Europejska, AI Act Service Desk, art. 14, dostęp 11 grudnia 2026: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14
- Parlament Europejski, Digital Omnibus on AI, rozporządzenie (UE) 2026/1744 z 8 lipca 2026: https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai
- OWASP, Top 10 for Agentic Applications for 2026, grudzień 2025: https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/
- Okta, What is an AI kill switch?, 4 listopada 2026: https://www.okta.com/blog/ai/ai-agent-kill-switch-guide/
- MuleSoft, Detect and Contain Rogue Agents, dostęp 11 grudnia 2026: https://docs.mulesoft.com/agent-fabric/rogue-agents-detect-and-contain
- AWS, Bedrock AgentCore, Stop a running session, dostęp 11 grudnia 2026: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-stop-session.html
- Open Mercato, AGENTS.md modułu ai-assistant 0.10.1, 25 listopada 2026: https://cdn.jsdelivr.net/npm/@open-mercato/ai-assistant@0.10.1/AGENTS.md
- Open Mercato, kod modułu 0.10.1, przechwytywanie mutacji: https://cdn.jsdelivr.net/npm/@open-mercato/ai-assistant@0.10.1/dist/modules/ai_assistant/lib/agent-tools.js
- Open Mercato, kod modułu 0.10.1, endpoint polityki zapisów: https://cdn.jsdelivr.net/npm/@open-mercato/ai-assistant@0.10.1/src/modules/ai_assistant/api/ai/agents/%5BagentId%5D/mutation-policy/route.ts
- Open Mercato, kod modułu 0.10.1, anulowanie oczekującej akcji: https://cdn.jsdelivr.net/npm/@open-mercato/ai-assistant@0.10.1/src/modules/ai_assistant/api/ai/actions/%5Bid%5D/cancel/route.ts
- Open Mercato, PR #8251, platforma agentów, fale 1 do 6, scalony 18 listopada 2026: https://github.com/open-mercato/open-mercato/pull/8251
- Claude Code, dokumentacja hooków, dostęp 11 grudnia 2026: https://code.claude.com/docs/en/hooks
- Claude Code, zgłoszenie #13744 o hookach dla Write i Edit, dostęp 11 grudnia 2026: https://github.com/anthropics/claude-code/issues/13744
- Claude Agent SDK, konfiguracja limitów, dostęp 11 grudnia 2026: https://code.claude.com/docs/en/agent-sdk/configuration
- Claude Agent SDK, dokumentacja Pythona i interrupt(), dostęp 11 grudnia 2026: https://code.claude.com/docs/en/agent-sdk/python
- OpenAI Agents SDK, guardrails, dostęp 11 grudnia 2026: https://openai.github.io/openai-agents-python/guardrails/
- OpenAI Agents SDK, human in the loop, dostęp 11 grudnia 2026: https://openai.github.io/openai-agents-python/human_in_the_loop/
- OpenAI Agents SDK, uruchamianie agentów i max_turns, dostęp 11 grudnia 2026: https://openai.github.io/openai-agents-python/running_agents/
- OpenAI Agents SDK, streaming i cancel(), dostęp 11 grudnia 2026: https://openai.github.io/openai-agents-python/streaming/
- LangChain, ToolCallLimitMiddleware, dostęp 11 grudnia 2026: https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitMiddleware
- LangChain, ModelCallLimitMiddleware, dostęp 11 grudnia 2026: https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitMiddleware
- LangGraph, GRAPH_RECURSION_LIMIT, dostęp 11 grudnia 2026: https://docs.langchain.com/oss/python/langgraph/errors/GRAPH_RECURSION_LIMIT
- LangGraph, zmiana domyślnego recursion_limit z 25 na 10 000 (#6676), styczeń 2026: https://github.com/langchain-ai/langgraph/pull/6676
- Temporal, Cancellation and Termination, dostęp 11 grudnia 2026: https://docs.temporal.io/encyclopedia/workflow/cancellation-and-termination
- Temporal, Detecting Activity failures, aktualizacja 1 grudnia 2026: https://docs.temporal.io/encyclopedia/detecting-activity-failures
