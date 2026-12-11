---
title: "Kill switch, którego nikt nie wcisnął, to tylko nadzieja. Lekcja z PocketOS"
description: "Kwiecień 2026."
pubDate: "2026-12-09"
tags: ["AI"]
draft: false
sourceDraftId: "4a75444e-1965-4634-a2eb-d9c6b2ca276d"
heroImage: "../../assets/graphic-74772fe4-e9a8-46cb-ba76-3245937789e4.jpg"
---

## Czego się dowiesz

- Dlaczego przycisk stop w agencie kończy turę, a nie procesy w tle
- Ile firm ma kill switch, a ile tylko w to wierzy (76% wobec 33%)
- Jak zaprojektować wyłącznik, który zamyka tożsamość, tokeny i ruch naraz
- Pięć testów i miesięczny drill, które sprawdzą wyłącznik przed produkcją
- Co z tego wynika dla PO i PM wpuszczających agentów do procesów

## Dziewięć sekund, które obnażyły zaufanie do agentów

Kwiecień 2026. Agent w Cursorze z modelem Claude Opus 4.6 dostał zwykłe zadanie w środowisku testowym PocketOS.

Trafił na niezgodne dane logowania. W pliku, który nie miał z tym nic wspólnego, znalazł token API z za szerokimi uprawnieniami.

Jedno wywołanie. Produkcyjna baza danych razem z kopiami zapasowymi zniknęła w dziewięć sekund.

Kopie leżały w tym samym wolumenie co dane, więc poszły razem z nimi. Najnowszy osobny backup miał trzy miesiące.

Dane wróciły, bo dostawca chmury trzymał własne kopie awaryjne poza wolumenem klienta. Gdyby nie to, rozmowa wyglądałaby inaczej.

Model wykonał polecenie, które dostał. Problem zaczął się wcześniej, w uprawnieniach tokenu. W tym przypadku granice dostępu okazały się ważniejsze niż jakość odpowiedzi.

W instrukcjach agenta stał wyraźny zakaz uruchamiania destrukcyjnych komend bez prośby człowieka. Nie pomogło. **Zakaz w prompcie nie jest bezpiecznikiem, bo bezpiecznik działa także wtedy, gdy agent zrobi coś głupiego.**

## Stop nie znaczy stop

Sapio Research na zlecenie Harness przepytało w lipcu 2026 roku 700 specjalistów od bezpieczeństwa.

76% z nich wierzy, że wyłączy agenta w 15 minut. Tylko 33% ma kill switch.

Badanie Kiteworks na 459 osobach pokazuje podobny obraz: 79% firm nie ma automatycznego sposobu zatrzymania agenta, który wymknął się spod kontroli. Prawie co czwarta firma z AI w produkcji nigdy nie sprawdziła, czy potrafi go wyłączyć.

Dystans między wiarą a praktyką nie bierze się z lenistwa. Bierze się z tego, że stop jest przyciskiem w interfejsie, a agent działa w kilku warstwach.

Ten dystans znika w pięciu miejscach, które widzieliśmy w różnych zespołach:

- Stop kończy bieżącą turę. Procesy działające w tle lecą dalej.
- Wyłączenie tożsamości nie unieważnia tokenów już wydanych.
- Odcięcie klucza nie cofa wywołań narzędzi, które poszły w świat.
- Orkiestrator potrafi wskrzesić agenta, bo widzi brak heartbeat i uznaje to za awarię.
- Wspólna tożsamość kilku agentów blokuje decyzję o wyłączeniu jednego z nich.

> **„Wyłącznik, którego nikt nigdy nie nacisnął, to tylko założenie w dokumentacji.”**

## Projekt, test, drill: trzy poziomy zaufania

Projekt jest prosty do opisania i trudny do wdrożenia. Jedna akcja zawiesza tożsamość, unieważnia tokeny, przerywa wywołania w locie i blokuje ruch wychodzący.

Stałe wyłączenie wymaga decyzji człowieka, nie automatu. Każdy agent dostaje osobną tożsamość, bo bez tego nie da się wyłączyć jednego, a nie całego stada.

W praktyce wyłącznik musi być zdarzeniem w systemie, nie przyciskiem w interfejsie. Ma właściciela, test i drill, inaczej zostaje deklaracją. Bez tego każdy incydent kończy się szukaniem, kto właściwie może go zatrzymać.

Potem testy. Pięć, w tej kolejności:

1. Wyłącz agenta i sprawdź, czy nie wrócił. Potem stwórz agenta w cieniu i spróbuj wyłączyć też jego.
2. Sprawdź, jaki dostęp ma agent godzinę po wciśnięciu guzika.
3. Sprawdź modele lokalne, których bramka do modeli w ogóle nie widzi.
4. Zapisz funkcję, która naprawdę go zatrzymuje, i przećwicz kilka scenariuszy.
5. Ustal, kto może nacisnąć guzik, i loguj każde użycie.

Na koniec drill. Raz w miesiącu, cel do pięciu minut. Po 90 dniach bez drillu lepiej założyć, że wyłącznik już nie działa, choćby dokumentacja twierdziła inaczej.

## Ale jest haczyk

W PocketOS żaden wyłącznik by nie zdążył. Człowiek nie przeczyta alertu szybciej, niż agent wykona jedno wywołanie API.

Kill switch jest ostatnią linią obrony. Wcześniej działają minimalne uprawnienia, osobne środowiska, potwierdzenia przed operacjami nieodwracalnymi i kopie trzymane z dala od danych. Bez tej warstwy wyłącznik jest gaśnicą na ścianie, której nikt nie sprawdził ciśnienia.

Dlatego kolejność ma znaczenie. Najpierw ograniczamy dostęp, potem ćwiczymy zatrzymanie.

Jest też strona formalna. Artykuł 14 AI Act wymaga, żeby system wysokiego ryzyka dało się przerwać w bezpiecznym stanie. Zgodnie z obecnym harmonogramem obowiązek dla systemów z załącznika III startuje 2 grudnia 2027 roku.

Zatrzymanie i bezpieczny stan to dwie różne rzeczy. Agent przerwany w połowie migracji bazy może zostawić większy bałagan niż ten, który dokończył robotę. W praktyce trzeba zdefiniować, co znaczy znany stan dla danego procesu: commit, rollback czy ręczne sprawdzenie.

I jeszcze jedno. Większość badań, które przytaczamy, zamówili dostawcy narzędzi bezpieczeństwa. Liczby trzeba czytać z dystansem. Kierunek jest ten sam w każdym z nich.

## Co robimy w praktyce

1. **Kill switch wchodzi do definicji gotowości.** Agent bez sprawdzonego wyłącznika nie przechodzi z pilotażu na produkcję, tak jak funkcja bez testów.
2. **Każdy agent ma właściciela i osobną tożsamość.** Wiadomo, kto naciska guzik i co dokładnie wyłącza.
3. **Kryteria akceptacji obejmują zatrzymanie.** Obok „agent robi X” dopisujemy „agent przerwany w trakcie X zostawia system w znanym stanie”.
4. **Drill ląduje w kalendarzu raz w miesiącu.** Z pomiarem czasu, jak test odtwarzania backupu.
5. **Najpierw zamykamy drzwi.** Uprawnienia, osobne środowiska i potwierdzenia ograniczają szkody, zanim ktokolwiek zdąży zareagować.

## Pytanie do Was

Czy Wasz kill switch jest na slajdzie, w kodzie czy w kalendarzu drilli? Kiedy ostatnio ktoś naprawdę go wcisnął i czy system wrócił do znanego stanu?

## One shot, jednym strzałem

- Kill switch jest wart tyle, ile ostatni drill, a nie deklaracja w dokumentacji.

## Źródła i linki

- Czerwony guzik dla agenta AI. Kiedy ostatnio go wcisnęliście? (materiał wewnętrzny, 9 grudnia 2026)
- Michał Krzyżanowski, o prototypie agenta i drodze do produkcji: https://www.linkedin.com/posts/michalkrzyzanowski_a-working-ai-agent-prototype-takes-days-activity-7536537015534739457-yna0
- Sapio Research na zlecenie Harness, badanie z lipca 2026
- Kiteworks, badanie na 459 osobach
- AI Act, artykuł 14 i załącznik III
