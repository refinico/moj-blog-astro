---
title: "Ta sama cena, nowy mózg. Opus 5.6 i Sonnet 5.6 okiem PO"
description: "Nowe modele Anthropic kosztują tyle co poprzednie, a potrafią wyraźnie więcej. Sprawdzamy, gdzie widać skok, gdzie jest krok w tył i co przetestować, zanim przepniecie na nie zespół."
pubDate: "2026-12-22"
tags: ["AI", "Claude", "AgenticAI", "Koszty", "ProductOwner"]
draft: false
heroImage: "../../assets/opus-5-6-sonnet-5-6-nowy-mozg.jpg"
---

## Czego się dowiesz

- Co nowego potrafią Opus 5.6 i Sonnet 5.6, a co zostało po staremu
- Kiedy tańszy Sonnet wystarczy do roboty
- W czym nowy Opus wypada słabiej od starego (spoiler: praca biurowa)
- Dlaczego ten sam cennik może dać inną fakturę
- Pięć rzeczy do sprawdzenia przed zmianą modelu

## Cennik ani drgnął. Reszta owszem

21 grudnia Anthropic wypuścił dwa modele naraz: Claude Opus 5.6 i Claude Sonnet 5.6. Trzy dni przed Wigilią, kiedy połowa zespołów ma już zamrożone wdrożenia.

Ceny za milion tokenów są takie same jak w wersjach 5.5:

- **Opus 5.6:** 4 dolary za wejście i 20 za wyjście.
- **Sonnet 5.6:** 2 dolary za wejście i 10 za wyjście.

Oba modele trafiły do płatnych planów, API i trzech dużych chmur. Sonnet 5.6 jest też nowym domyślnym modelem dla osób na darmowym koncie.

**Nowość polega więc na tym, ile pracy dostajemy za te same pieniądze.**

## Największy skok nie jest tam, gdzie zwykle patrzymy

Zwykle porównujemy modele po kodowaniu. Tu postęp jest solidny, ale ciekawiej robi się obok.

| Test | Opus 5.5 | Opus 5.6 | Sonnet 5.5 | Sonnet 5.6 |
|---|---|---|---|---|
| Kodowanie (FrontierCode 2.0) | 47,3% | 57,6% | 42,2% | 52,1% |
| Procesy biznesowe (AutomationBench 1.5) | 27% | 63% | 35% | 50% |
| Rysunek techniczny (BenchCAD 2.1, z narzędziami) | 65,3% | 91,4% | 60,9% | 82,0% |
| Zadania naukowe (Terminal-Bench-Science 0.1) | 58,7% | 79,3% | 59,9% | 74,9% |

Dla PO najciekawszy jest drugi wiersz. To zadania z codziennego życia firmy, a Opus ponad dwukrotnie poprawił w nich wynik.

Liderem tej kategorii pozostaje jednak Gemini 4 Neon z wynikiem 71%. **Jeśli budujecie automatyzację procesów, w porównaniu powinny się znaleźć oba.**

## Sonnet, czyli cichy bohater premiery

Opus zbiera nagłówki, ale to Sonnet może zmienić więcej w zwykłym zespole. W kodowaniu wyprzedza Opusa 5.5, a za token płacimy połowę.

Anthropic opisuje też test bliższy naszej codzienności. Zewnętrzny tester dał modelowi 540 stron firmowych dokumentów z celowo ukrytymi błędami.

- Sonnet 5.5 znalazł 65% błędów.
- Sonnet 5.6 znalazł 94%.

Teraz podstawcie pod to swoje wymagania, umowy albo procedury. Żmudny przegląd dokumentów to dobry kandydat na pierwszy eksperyment.

> **„Nie pytaj, który model jest najlepszy. Pytaj, który wystarczy do tego zadania.”**

## Ale jest haczyk, i to niejeden

- **Praca biurowa poszła w dół.** W GDPval-AA, teście zadań z różnych zawodów, Opus 5.6 ma 1766 punktów. Starszy Opus 5.5 miał 1866.
- **Medycyna też.** W PhysicianBench Opus stracił 11 punktów procentowych, a Sonnet prawie 10.
- **Ten sam cennik to nie ta sama faktura.** Sonnet 5.6 na domyślnych ustawieniach w Claude Code kosztuje około 10% więcej, bo wczytuje więcej narzędzi do kontekstu.
- **Zabezpieczenia bywają nadgorliwe.** Część pytań, na przykład o cyberbezpieczeństwo lub biologię, trafia do starszego modelu. Anthropic przyznaje, że zdarzy się to także przy zwykłej pracy.
- **Większość liczb podał producent.** W niezależnym rankingu Vals Index Opus 5.6 jest trzeci na 39 modeli. To świetny wynik, ale nie pierwsze miejsce.

## Droższe zadanie, tańszy efekt

Jest w tej premierze liczba, którą warto pokazać każdemu, kto pilnuje budżetu. W teście kodowania na średnim poziomie wysiłku jedno zadanie Sonneta podrożało z 0,37 do 0,59 dolara.

Brzmi źle, dopóki nie spojrzymy na wynik. W tym samym ustawieniu wzrósł z 15% do 47%.

Policzyliśmy to na szybko: **koszt jednego punktu wyniku spadł mniej więcej o połowę.** Pojedyncze uruchomienie jest droższe, ale rzadziej trzeba je powtarzać.

## Co z tego wynika dla PO i PM

1. **Weźcie 20 zadań z własnego backlogu.** Puśćcie je przez stary i nowy model. Zapiszcie koszt, czas i liczbę poprawek po człowieku.
2. **Zacznijcie od Sonneta.** Opusa włączajcie tam, gdzie Sonnet się wykłada albo błąd dużo kosztuje.
3. **Ustawcie poziom wysiłku świadomie.** To pokrętło decyduje, jak długo model myśli i ile to kosztuje. Domyślnie stoi na średnim.
4. **Sprawdźcie integracje przed podmianą nazwy modelu.** Myślenia nie da się już wyłączyć, a zapytanie, które próbuje to zrobić, zwróci błąd.
5. **Zapytajcie o dane.** Przy samodzielnie założonym koncie API dane są przechowywane 30 dni. Zerową retencję mogą mieć klienci enterprise, więc temat powinien trafić do osoby od zgodności.

A u Was? Kto decyduje o zmianie modelu: zespół, architekt czy przypadek? I czy macie choć kilka własnych zadań, na których da się go uczciwie sprawdzić?

## One shot, jednym strzałem

- Cennik się nie zmienił, więc o przesiadce niech zdecyduje 20 zadań z Waszego backlogu, a nie tabelka producenta.

## Źródła i linki

- Anthropic, Introducing Claude Opus 5.6 and Claude Sonnet 5.6, 21 grudnia 2026: https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
- LLM Stats, Claude Opus 5.6 and Sonnet 5.6, porównanie z wersjami 5.5, 21 grudnia 2026: https://llm-stats.com/blog/research/claude-opus-5-6-sonnet-5-6-launch
- OfficeChai, Anthropic Launches Claude Opus 5.6 & Sonnet 5.6, wyniki GDPval-AA, 21 grudnia 2026: https://officechai.com/ai/claude-opus-5-6-benchmarks-sonnet-5-6-benchmarks/
- Vals AI, Claude Opus 5.6, niezależne testy, 21 grudnia 2026: https://www.vals.ai/models/anthropic_claude-opus-5-6
