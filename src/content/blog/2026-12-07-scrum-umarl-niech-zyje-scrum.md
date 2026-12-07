---
title: "Scrum umarł. Niech żyje Scrum"
description: "Agenci AI zmniejszają zespoły do 2 lub 3 osób, a kod tanieje z miesiąca na miesiąc. Sprawdzamy ceremonia po ceremonii, co w Scrumie traci sens, co zyskuje i dlaczego najważniejsza zmiana to proporcje, a nie sam framework."
pubDate: "2026-12-07"
tags: ["AI", "Scrum", "Agile", "AgenticSDLC", "ProductOwner"]
draft: false
sourceDraftId: "bede219f-8bca-4465-af75-f4987ee92576"
heroImage: "../../assets/bede219f-8bca-4465-af75-f4987ee92576.jpg"
---

## Czego się dowiesz

- Dlaczego pytanie „czy Scrum ma jeszcze sens?” wywołało taką burzę
- Jak wygląda zespół, w którym agenci robią robotę wąskich specjalistów
- Która ceremonia traci sens, a która zyskuje (spoiler: Daily nigdy nie było o statusie)
- Dlaczego 17 razy więcej kodu nie daje 17 razy więcej wartości
- Co zmienić w zespole już w najbliższym Sprincie

## Prowokacja, która rozgrzała komentarze

Scrum powstał po to, żeby szybciej dostarczać wartość, zbierać feedback z rynku i organizować zespoły od 3 do 7 osób.

Dziś agenci AI przejmują pracę wąskich specjalistów: frontendu, backendu, QA, designu. Zespoły pracujące w agentowym SDLC kurczą się do 2 lub 3 osób, a koszt wytworzenia spada drastycznie.

Stąd pytanie, które wrzuciliśmy na LinkedIn: czy przy tak dużej zmianie Scrum ma jeszcze sens?

Słowo „umarł” było w cudzysłowie. I dobrze, bo dyskusja pokazała, że pogrzeb jest przedwczesny.

## Zespół z dwóch osób to już nie teoria

Kilka świeżych przykładów z ostatnich tygodni.

Hari Krishna Sunder z Yugabyte opisał w październiku na łamach SD Times trzy systemy budowane przez ten sam zespół w ciągu 18 miesięcy:

- pierwszy powstawał 7 miesięcy,
- drugi 4 miesiące,
- trzeci 5 tygodni, od pierwszej rozmowy do publicznego startu.

Trzeci zbudowało dwóch inżynierów. Przy podobnym projekcie wcześniej pracowało dwunastu przez rok.

Yuval Yeret pisze na blogu Scrum.org o kompresji pracy. Inicjatywy, które kiedyś dzieliliśmy na funkcje i historyjki na kilka dni, z agentami zajmują minuty albo godziny. Ale dodaje ważne zastrzeżenie: agenci robią ludzi szybszymi, a nie od razu bardziej samodzielnymi.

**Zespół się kurczy. Zależności zostają.**

## Ceremonia po ceremonii

W komentarzach najmocniej odpowiedział Wiktor Żołnowski. Jego uwagi warto przejść punkt po punkcie, bo prostują kilka popularnych mitów.

- **Backlog.** Nadal potrzebny, tylko aktualizowany na bieżąco.
- **Estymacja.** Skoro wykonanie jest tanie, liczenie punktów traci sens. Tu akurat nikt nie protestował.
- **Planowanie.** Wybór, co robić, jest dalej kluczowy. Za to błąd w tym miejscu kosztuje dużo mniej niż kiedyś.
- **Daily.** Pierwsza teza brzmiała: stan pracy widać automatycznie. Wiktor prostuje, że Daily Scrum nigdy nie było o statusie, tylko o realizacji Celu Sprintu. A same Cele Sprintu są dziś bardziej użyteczne niż kiedykolwiek.
- **Sprint.** Teza: wytwarzanie jest teraz ciągłe. Odpowiedź: zawsze było. Continuous Delivery to koncepcja sprzed ponad 25 lat. Sprint to rytm pracy, a nie kontener na zmiany z dwóch tygodni wrzucane naraz. Przy dzisiejszym tempie Wiktor poleca Sprinty tygodniowe.
- **Review.** Sprint Review nigdy nie było weryfikacją wykonanej pracy, tylko rozmową o wartości. Teraz trzeba się na tym skupić jeszcze mocniej.
- **Scrum Master.** Pytanie brzmi: rola czy stanowisko? Według Wiktora Scrum Master nigdy nie był etatem, tylko rolą w zespole. Przekonanie, że można dostać „pracę jako SM”, w dużej mierze zbudował rynek szkoleń certyfikacyjnych.
- **Product Owner.** Tu pełna zgoda. Wybór, co budować i jaki efekt biznesowy to przyniesie, staje się najważniejszą decyzją w zespole.

I najciekawsza obserwacja z całej dyskusji: zmieniają się proporcje. Backlog Refinement to już nie 10 do 20% czasu w Sprincie, tylko raczej 50 do 60%.

## Ale jest haczyk: kod to jeszcze nie wartość

Alex Ballarin Latre na blogu Scrum.org przywołuje badanie NBER z 2026 roku. Jego autorzy przeanalizowali setki tysięcy programistów na GitHubie, którzy pracują z AI, od podpowiedzi po agentów.

Wynik?

- liczba linii kodu wzrosła 17,3 razy,
- liczba wydań wzrosła tylko 1,3 razy.

Dużo kodu ląduje w koszu albo jest przepisywane. Wolne są części ludzkie: przegląd, decyzja, co wchodzi, walidacja z użytkownikami, wydanie.

Ballarin podsumowuje to tak, że AI nie zabiło Scruma. Zabiło Scrum, który tylko rozdzielał zadania.

> **„Agent przyspiesza pisanie kodu. Nie przyspiesza decyzji, co jest warte napisania.”**

## Organizacje nie nadążają

W dyskusji padły też trzeźwiące głosy z praktyki.

Ktoś zauważył, że pierwszy raz od dawna Scrum ma szansę na zmartwychwstanie. Prototypowanie to dziś hiperiteracje, ale wdrożenie nadal wymaga szybkiego, interdyscyplinarnego zespołu.

I tu zonk: mało kto tak pracuje, a otwartość na innowacje w wielu firmach jest archaicznie wolna.

Inny praktyk dodał, że zespół z agentami dostarcza po prostu więcej w każdym Sprincie. Jeden tester łatwo staje się wtedy wąskim gardłem. Jego rada: wywalić ciężką Jirę i dać coś lekkiego.

U naszych klientów widać to samo. Dobry proces wytwarzania, AI i spec driven development, czyli praca na precyzyjnych specyfikacjach, to ogromne przyspieszenie. Zespoły, które próbują budować automaty bez procesu, szybko wpadają w kłopoty i muszą wracać do punktu wyjścia. Kontrola jest tu najwyższą formą zaufania.

## Co robimy w praktyce

1. **Skracamy Sprint do tygodnia.** Rytm zostaje, tylko dopasowany do tempa agentów.
2. **Cel Sprintu piszemy jako hipotezę.** Co chcemy zmienić albo czego się dowiedzieć, a nie tylko co dostarczymy.
3. **Refinement traktujemy jak główną pracę.** Połowa czasu idzie na precyzyjne specyfikacje, bo to z nich pracują agenci.
4. **Na Review pokazujemy dane, a nie demo.** Użycie, feedback, efekt biznesowy.
5. **Testy planujemy jako wąskie gardło.** Więcej dostarczonego kodu to więcej do sprawdzenia, więc weryfikację automatyzujemy od pierwszego dnia.

A u Was? Które ceremonie w Waszym zespole nadal dają wartość, a które robicie już tylko z przyzwyczajenia?

## One shot, jednym strzałem

- Scrum, który tylko rozdzielał zadania, umarł, a Scrum, który pilnuje celu, rytmu i wartości, z agentami ma się lepiej niż kiedykolwiek.

## Źródła i linki

- Hari Krishna Sunder, SD Times, „ADLC: Why Judgment Must Move Upstream”, 16.10.2026: https://sdtimes.com/agentic-development-life-cycle/adlc-why-judgment-must-move-upstream/
- Yuval Yeret, Scrum.org, „Tiny Teams, Same Dependencies: Can AI Flatten Your Organization?”, 29.10.2026: https://www.scrum.org/resources/blog/tiny-teams-same-dependencies-can-ai-flatten-your-organization
- Alex Ballarin Latre, Scrum.org, „AI has not killed Scrum”, 30.11.2026: https://www.scrum.org/resources/blog/ai-has-not-killed-scrum-read
- „I Will Believe That AI Killed Agile, Scrum, XP, or Kanban When...”, 3.11.2026: https://a4al6a.substack.com/p/i-will-believe-that-ai-killed-agile
- Głos przeciwny: „Scrum is finally dead and we have to thank Coding Agents for that”, 16.09.2026: https://wpnews.pro/news/scrum-is-finally-dead-and-we-have-to-thank-coding-agents-for-that
