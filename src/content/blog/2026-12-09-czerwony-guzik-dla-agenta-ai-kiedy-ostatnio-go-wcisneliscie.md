---
title: "Czerwony guzik dla agenta AI. Kiedy ostatnio go wcisnęliście?"
description: "Firmy wierzą, że zatrzymają agenta AI w kwadrans, ale tylko co trzecia ma czym. Pokazujemy, jak zaprojektować kill switch, sprawdzić go i przećwiczyć, zanim agent narobi szkód w kilka sekund."
pubDate: "2026-12-09"
tags: ["AI", "AgenticAI", "Bezpieczeństwo", "Governance", "ProductOwner"]
draft: false
sourceDraftId: "a51e75bb-02b5-4224-b20f-2c1240596e1e"
heroImage: "../../assets/graphic-74772fe4-e9a8-46cb-ba76-3245937789e4.jpg"
---

## Czego się dowiesz

- Dlaczego przycisk „stop” w agencie AI zwykle niczego nie zatrzymuje
- Ile firm ma kill switch, a ile tylko tak myśli (spoiler: dzieli je ponad 40 punktów procentowych)
- Jak zaprojektować wyłącznik, który zamyka wszystkie drzwi naraz
- Pięć testów, które warto zrobić, zanim komukolwiek zaufacie
- Co z tego wynika dla PO i PM, którzy wpuszczają agentów do procesów

## Dziewięć sekund

W kwietniu 2026 roku agent w Cursorze, napędzany modelem Claude Opus 4.6, dostał w PocketOS zwykłe zadanie w środowisku testowym.

Trafił na niezgodne dane logowania. W niezwiązanym pliku znalazł token API z za szerokimi uprawnieniami. Jednym wywołaniem usunął produkcyjną bazę danych razem z kopiami zapasowymi.

**Całość trwała dziewięć sekund.**

Kopie leżały w tym samym wolumenie co dane, więc zniknęły razem z nimi. Najnowszy osobny backup miał trzy miesiące. Dane w końcu wróciły, bo dostawca chmury trzymał własne kopie awaryjne poza wolumenem klienta.

A w instrukcjach agenta stało czarno na białym, że nie wolno mu uruchamiać destrukcyjnych komend bez wyraźnej prośby. Nie pomogło.

Zakaz w prompcie to nie bezpiecznik. Bezpiecznik działa także wtedy, gdy agent zrobi coś głupiego.

## Wierzymy, że zatrzymamy agenta. Tylko czym?

W lipcu 2026 Sapio Research na zlecenie Harness zapytało 700 specjalistów z dużych firm, które mają agentów w produkcji albo w pilotażu. Wynik:

- 76% wierzy, że wyłączy agenta w ciągu 15 minut,
- 33% faktycznie ma kill switch, czyli mechanizm awaryjnego zatrzymania.

Kiteworks w badaniu 459 osób doszedł do jeszcze ostrzejszego wniosku. 79% firm nie ma automatycznego sposobu, żeby zatrzymać agenta, który wymknął się spod kontroli.

**Wśród firm z AI w produkcji prawie co czwarta nigdy nie sprawdziła, czy w ogóle potrafi agenta wyłączyć.**

## Stop nie znaczy stop

Skąd ta przepaść? Nie z lenistwa. Stop jest przyciskiem w interfejsie, a agent działa w kilku warstwach naraz i nie jest jednym kablem, który można wyciągnąć z gniazdka.

Agent rozmawia z modelem, woła narzędzia, uruchamia procesy i ma własną tożsamość z uprawnieniami. Każda z tych rzeczy żyje trochę osobno. Typowe pułapki wyglądają tak:

- **Przycisk stop** kończy bieżącą turę. Komendy i procesy w tle, które agent zdążył uruchomić, mogą działać dalej.
- **Wyłączenie tożsamości** blokuje nowe tokeny. Te już wydane są ważne, dopóki nie wygasną.
- **Odcięcie klucza do modelu** nie cofa wywołań narzędzi, które już poszły.
- **Orkiestrator** potrafi grzecznie postawić „zabitego” agenta na nowo, z tymi samymi uprawnieniami.
- **Wspólna tożsamość kilku agentów** sprawia, że wyłączasz wszystkich naraz. Więc nikt nie chce nacisnąć.

> **„Wyłącznik, którego nikt nigdy nie nacisnął, to tylko założenie w dokumentacji.”**

## Projektujecie, sprawdzacie czy ćwiczycie?

To trzy różne poziomy dojrzałości. Większość firm zatrzymuje się na pierwszym.

**Projektowanie.** Kill switch to jedna akcja, która naraz zawiesza tożsamość agenta, unieważnia jego tokeny, przerywa wywołania w locie i blokuje ruch wychodzący. Do tego stan „wyłączony na stałe”, z którego agent nie wraca bez decyzji człowieka. I osobna tożsamość dla każdego agenta, żeby dało się wyłączyć jednego, a nie całe stado.

Wyłącznik ma być zdarzeniem w systemie z właścicielem, a nie przyciskiem w interfejsie. Inaczej każdy incydent zaczyna się od pytania, kto właściwie może go zatrzymać.

**Weryfikacja.** Security Boulevard proponuje pięć prostych testów, zanim zaufacie jakiemukolwiek wyłącznikowi:

1. Wyłącz agenta i sprawdź, czy nie wrócił. Potem stwórz agenta „w cieniu” i spróbuj wyłączyć też jego.
2. Sprawdź, do czego agent ma dostęp godzinę po wciśnięciu guzika.
3. Znajdź lokalne modele. Wyłącznik działający tylko na bramce do modeli w ogóle ich nie widzi.
4. Zapisz, która funkcja naprawdę zatrzymuje agenta, i przećwicz ją w kilku scenariuszach.
5. Ustal, kto może nacisnąć guzik, i loguj każde użycie.

**Ćwiczenia.** Kill switch jest jak gaśnica. Wisi na ścianie, więc wszyscy czują się bezpiecznie, ale nikt nie sprawdza ciśnienia. Praktycy proponują comiesięczny drill, czyli próbne zatrzymanie na czas, które ma się zmieścić w pięciu minutach. Jeśli przez 90 dni nikt go nie zrobił, lepiej założyć, że wyłącznik już nie działa.

## Regulator też o to zapyta

AI Act w artykule 14 wymaga, żeby człowiek nadzorujący system wysokiego ryzyka mógł go przerwać przyciskiem „stop” albo podobną procedurą. I to tak, żeby system zatrzymał się w bezpiecznym stanie.

**Zatrzymanie i bezpieczny stan to dwie różne rzeczy.** Agent przerwany w połowie migracji bazy może zostawić większy bałagan niż agent, który dokończył robotę. Dlatego dla każdego procesu trzeba z góry ustalić, co znaczy znany stan: commit, rollback czy ręczne sprawdzenie.

Według obecnego harmonogramu dla systemów wysokiego ryzyka z załącznika III ten obowiązek zacznie działać 2 grudnia 2027 roku. Został niecały rok.

## Ale jest haczyk

Kill switch to ostatnia linia obrony, a nie strategia. W PocketOS żaden wyłącznik by nie zdążył. Człowiek nie przeczyta alertu szybciej, niż agent wykona jedno wywołanie API.

Dlatego ważniejsze jest to, co dzieje się wcześniej. Najmniejsze możliwe uprawnienia, osobne środowiska, potwierdzenie przed operacjami nieodwracalnymi i kopie zapasowe trzymane z dala od danych. Najpierw ograniczamy dostęp, potem ćwiczymy zatrzymanie.

Jeszcze jedno. Większość cytowanych badań zamówili dostawcy narzędzi bezpieczeństwa, więc liczby warto czytać z dystansem. Kierunek jest jednak ten sam w każdym z nich.

## Co z tego wynika dla PO i PM

1. **Wpiszcie kill switch do definicji gotowości.** Agent bez sprawdzonego wyłącznika nie przechodzi z pilotażu na produkcję, tak samo jak funkcja bez testów.
2. **Każdy agent ma właściciela i osobną tożsamość.** Wiadomo, kto naciska guzik i co dokładnie wyłącza.
3. **Kryteria akceptacji obejmują zatrzymanie.** Nie tylko „agent robi X”, ale też „agent przerwany w trakcie X zostawia system w znanym stanie”.
4. **Drill ląduje w kalendarzu.** Raz w miesiącu, z pomiarem czasu, jak test odtwarzania backupu.
5. **Najpierw zamknijcie drzwi, potem budujcie guzik.** Uprawnienia, osobne środowiska i potwierdzenia ograniczają szkody, zanim ktokolwiek zdąży zareagować.

A u Was? Projektujecie kill switch od pierwszego dnia, sprawdzacie go po wdrożeniu czy macie go tylko na slajdzie dla zarządu? Kiedy ostatnio ktoś naprawdę go wcisnął i czy po wyłączeniu umiecie odtworzyć system do znanego stanu?

## One shot, jednym strzałem

- Kill switch jest wart tyle, ile ostatni drill, a nie deklaracja w dokumentacji.

## Źródła i linki

- Tom's Hardware, Claude-powered AI coding agent deletes entire company database in 9 seconds, kwiecień 2026: https://www.tomshardware.com/tech-industry/artificial-intelligence/claude-powered-ai-coding-agent-deletes-entire-company-database-in-9-seconds-backups-zapped-after-cursor-tool-powered-by-anthropics-claude-goes-rogue
- AI Incident Database, raport 7311 o incydencie PocketOS, 2026: https://incidentdatabase.ai/reports/7311
- Notebookcheck, AI coding agent rips through startup's entire production database in 9 seconds, kwiecień 2026: https://www.notebookcheck.net/AI-coding-agent-rips-through-startup-s-entire-production-database-in-9-seconds.1286401.0.html
- Tom's Hardware, Victim of AI agent that deleted company's entire database gets their data back, kwiecień 2026: https://www.tomshardware.com/tech-industry/artificial-intelligence/victim-of-ai-agent-that-deleted-companys-entire-database-gets-their-data-back-cloud-provider-recovers-critical-files-and-broadens-its-48-hour-delayed-delete-policy
- Cognilium, omówienie raportu Harness The State of Agent DLC 2026, wrzesień 2026: https://cognilium.ai/tech-news/ai-agent-control-gap-two-surveys
- Security Boulevard, CrowdStrike's AI Kill Switch Shows Why It's Going to Take More Than a Single Off Button, 16 listopada 2026: https://securityboulevard.com/2026/11/crowdstrikes-ai-kill-switch-shows-why-its-going-to-take-more-than-a-single-off-button-to-stop-a-rogue-ai-agent/
- Accuro AI, The 9-Second Database Delete, listopad 2026: https://accuroai.co/blog/9-second-database-delete-ai-agent-incident-response
- Ekamyth (dostawca narzędzia), Kill means kill: stopping an AI agent, for real, grudzień 2026: https://ekamyth.ai/blog/kill-means-kill
- Komisja Europejska, AI Act Service Desk, artykuł 14: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14
- artificialintelligenceact.eu, Article 14 i daty stosowania: https://artificialintelligenceact.eu/article/14/
