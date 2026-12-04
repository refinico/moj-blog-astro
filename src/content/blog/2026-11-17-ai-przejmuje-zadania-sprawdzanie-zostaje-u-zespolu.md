---
title: "AI przejmuje zadania. Sprawdzanie zostaje u nas"
description: "Perplexity rośnie, bo zamiast odpowiedzi sprzedaje wykonane zadania. Tylko że budowanie przyspiesza, a testy nie nadążają. Co z tym zrobić w zespole."
pubDate: "2026-11-17"
tags: ["AI", "AgenciAI", "Produktywność", "Dostępność", "Perplexity"]
draft: false
sourceDraftId: "40c2741f-ab8d-4f0a-af89-7623b898ac44"
heroImage: "../../assets/40c2741f-ab8d-4f0a-af89-7623b898ac44.jpg"
---

## Czego się dowiesz

- Dlaczego Perplexity urosło cztery razy w niecały rok
- Co znaczy „kupujemy zadanie, nie odpowiedź”
- Gdzie AI przyspiesza, a gdzie zostaje dziura (61% kontra 30%)
- Dlaczego błędów dostępności przybywa
- Jeden krok, który możesz zrobić w zespole jutro

## Od odpowiedzi do zadania

17 listopada Aravind Srinivas ogłosił, że Perplexity ma roczne tempo przychodów na poziomie 1 mld dolarów. Na początku roku było to poniżej 250 mln. W sierpniu już ponad 750 mln.

Cztery razy w niecały rok.

Jedna uwaga: tempo roczne to dynamika, a nie wynik za cały rok. Mówi, jak szybko firma jedzie, a nie jak stabilnie.

Co za tym stoi? Funkcje, które zmieniają sposób pracy:

- **Automations** (wrzesień) wznawiają cykliczne zadania,
- **Teammates** (listopad) przesuwają produkt w stronę pracy w tle,
- **Monitor API** wysyła webhook, gdy zmieni się obserwowany temat,
- **Computer** działa w pełni lokalnie na obsługiwanych Macach, więc zadania korzystają z plików bez wysyłania ich do chmury.

Jeszcze niedawno szukaliśmy odpowiedzi w kartach przeglądarki. Teraz narzędzie pilnuje tematu w tle, a my robimy coś innego.

**Nie kupujemy już odpowiedzi. Kupujemy wykonane zadanie.**

## Budujemy szybciej. Sprawdzamy tak samo

I tu zaczyna się problem.

Raport Level Access za 2026 rok pokazuje, gdzie AI pomaga w pracy nad produktem:

- planowanie: 58% zadań,
- design: 61%,
- development: 51%,
- testy: tylko 30%.

61% w designie i 30% w testach. W tej luce rośnie dług jakościowy.

Widać go już w liczbach. WebAIM zanotował wzrost błędów dostępności o 10,1%, ze średnio 51 do 56,1 na stronę. Jako jedną z przyczyn wskazano kodowanie wspomagane przez AI.

Więcej błędów to więcej pracy dla utrzymania i większe ryzyko dla użytkowników.

> **„Kiedy AI pracuje już na początku procesu, test na końcu przychodzi za późno.”**

## Wszystko się rusza szybciej niż sprint

Rynek też nie stoi w miejscu.

5 listopada Cat Wu przeszła z zespołu Claude Code w Anthropic do OpenAI. Sharon Zhou przeszła z AMD do Anthropic. Factory przejęło HumanLayer, a Meta kupiła Conductor.

Ludzie i narzędzia przepływają szybciej niż plany sprintów. Dlatego konfiguracja i procesy muszą dać się przenieść do innego dostawcy.

Ale są rzeczy, których nie oddajemy nikomu: historia decyzji, relacja z klientem i sposób zgłaszania problemów. Konfigurację da się przenieść. Zaufania klienta już nie.

## Co z tym robimy

1. **Dostępność przenosimy na początek.** Do planowania i designu, bo tam AI już pracuje.
2. **Zlecamy zadania i sprawdzamy efekt.** W logach, rozmowach i kodzie. Na tym polega dziś praca z AI: co zlecić, na jakich danych i jak to sprawdzić.
3. **Funkcje wybieramy po trzech kryteriach:** dotkliwość, częstotliwość, frustracja. Lepiej mówią, czy coś wejdzie w codzienny rytm zespołu, niż nowoczesny wygląd.
4. **Uważamy na hasło „AI first”.** Ładnie brzmi na slajdach. W praktyce często oznacza budowanie, zanim ustalimy cel.
5. **Mierzymy, ile pracy zamyka jedno polecenie.** METR i brytyjski AI Security Institute badają to dla programistów. Tę samą miarę da się przenieść na inne role.

## Na jutro

Wybierz jeden powtarzalny temat w zespole. Wskaż właściciela, ustaw webhook albo cykliczne zadanie i dopisz jedno sprawdzenie jakości, zanim wpuścisz to do sprintu.

A u Was? Gdzie AI przyspieszyło najbardziej, a gdzie sprawdzanie nie nadąża?

## One shot, jednym strzałem

- AI przejmuje wykonanie, więc przewagą zespołu staje się sprawdzanie i historia decyzji, której nie oddajemy dostawcy.
