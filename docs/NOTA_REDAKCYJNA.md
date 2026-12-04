# Nota redakcyjna agentpmo.pl

Wersja 2.0 z 4 grudnia 2026. Obowiązuje wszystkie nowe wpisy na blogu i każdy wpis, który poprawiamy.
Wzorcowe wpisy: `2026-11-24-ludzie-umieja-pisac-prompty-nie-wiedza-po-co.md`,
`2026-12-03-forward-deployed-engineer-ktos-musi-usiasc-przy-biurku-klienta.md`,
`2026-10-26-claude-i-jezyk-polski-relacja-uzytkownika-dokumentacja-i-jed.md`.

Automatyczna kontrola: `npm run lint:content` (skrypt `scripts/lint-content.mjs`).

## 1. Dla kogo piszemy

Czytelnik to praktyk: PO, PM, BA, lider zespołu, konsultant IT. Ma mało czasu i dużo kart otwartych naraz.
Czyta na telefonie, skanuje nagłówki i pogrubienia, a dopiero potem decyduje, czy czytać dalej.

Każdy wpis odpowiada na pytanie: **co z tego wynika dla mnie i mojego zespołu?**

## 2. Głos

1. Piszemy jako **„my”** (zespół, konsultanci) albo z ogólnej perspektywy IT. Nie piszemy w pierwszej
   osobie liczby pojedynczej w imieniu autora („robiłem”, „widzę”, „moim zdaniem jako audytor”).
2. Do czytelnika mówimy wprost: „Ty”, „Wy”, „A u Was?”.
3. Ludzki, bezpośredni język z lekkim żartem. Zero korporacyjnego żargonu, zero patosu.
4. Nie polecamy płatnych produktów, kursów ani programów. Opisujemy trend, rynek i praktykę.

## 3. Twarde zakazy (wpis z którymkolwiek z nich nie wychodzi)

| Zakaz | Zamiast tego |
|---|---|
| Myślnik i półpauza jako znak interpunkcyjny (`—`, `–`) | kropka, przecinek, dwukropek albo nawias |
| Zakresy z półpauzą (`9–15`, `2–3`) | „od 9 do 15”, „2 do 3” |
| Kulisy redakcji: „wersja v1”, „v2”, „korekta”, „grill”, „weryfikacja potwierdziła”, „draft” | piszemy o temacie, nie o procesie pisania |
| Nagłówki-szablony: „Wstęp”, „Problem”, „Analiza”, „Wnioski”, „CTA”, „Podsumowanie” | nagłówek, który mówi coś sam z siebie („Budujemy szybciej. Sprawdzamy tak samo”) |
| Ten sam fakt powtórzony dwa razy | jeden raz, w najlepszym miejscu |
| Opis wpisu skopiowany z pierwszego zdania | opis obiecuje korzyść czytelnikowi |
| Zmyślone liczby, cytaty i linki | tylko to, co jest w źródłach |
| Otwarcia „Zanurzmy się”, „Szczerze?”, „Oto co warto wiedzieć” | fakt, liczba albo przewrotna teza |

## 4. Szkielet wpisu

```
---
title: krótko, z haczykiem, maks. ok. 70 znaków
description: korzyść dla czytelnika w 1 do 2 zdaniach (nie kopia pierwszego zdania)
pubDate, tags (5 tagów, pierwszy to kategoria, zwykle „AI”), draft, heroImage
---

## Czego się dowiesz
3 do 5 punktów. Obietnice, nie suche fakty. Może być „(spoiler: ...)”.

## [Hook: nagłówek z charakterem]
Fakt, liczba albo teza w pierwszym zdaniu. Akapity po 1 do 3 zdań.

## [2 do 4 sekcje z ludzkimi nagłówkami]
Jeden główny wątek. Każda sekcja dokłada coś nowego.
Liczby rozbite na listy, maks. jedna liczba na zdanie.

> **„Jedno zdanie do zapamiętania, w cudzysłowie”**

## Co robimy w praktyce   (albo: Co z tego wynika dla PO i PM / Co u nas działa)
Numerowana lista 3 do 5 punktów: **pogrubiony początek.** Jedno lub dwa zdania wyjaśnienia.

Pytanie do czytelników (1 do 2 pytań), tuż przed „One shot”.

## One shot, jednym strzałem
- Jedno zdanie, kwintesencja całego tekstu.

## Źródła i linki
- Wydawca lub autor, tytuł, data: URL
```

## 5. Rytm i czytelność (styl pod ADHD)

1. Akapit ma 1 do 3 zdań. Pusta linia między akapitami.
2. Średnio do 12 słów w zdaniu. Zdanie powyżej 25 słów dzielimy.
3. Co 2 lub 3 akapity coś dla oka: pogrubienie kluczowego zdania, lista albo cytat w ramce.
4. Pogrubiamy sens, nie dekorację. Maks. jedno pogrubione zdanie na sekcję plus pogrubione
   początki punktów w liście praktycznej.
5. Krótkie zdania łączymy w rytm. Nie piszemy samych zdań po 4 słowa jedno pod drugim.
6. Jedno zdanie z „ja” czytelnika jest OK w pytaniu („co AI zrobi za mnie w poniedziałek?”).

## 6. Polszczyzna

1. Polskie cudzysłowy „ ” i polskie znaki w treści. Nazwy plików bez polskich znaków.
2. Liczby: spacja w tysiącach (7 300), przecinek dziesiętny (81,3 mld), „proc.” albo „%” konsekwentnie.
3. Angielskie terminy tylko, gdy nie ma dobrego polskiego (prompt, discovery, webhook). Przy pierwszym
   użyciu krótko wyjaśniamy.
4. Zamiast „stanowi”, „posiada”, „oferuje” piszemy „jest”, „ma”.
5. Bez kalk: „na koniec dnia”, „adresować problem”, „robić sens”.

## 7. Fakty i źródła

1. Każda liczba, data i cytat musi mieć źródło na liście „Źródła i linki”.
2. Cytat max ok. 15 słów i tylko jeden z danego źródła. Resztę parafrazujemy.
3. Dane sprzedażowe i szacunki branżowe podajemy z zastrzeżeniem, skąd pochodzą.
4. Zawsze jeden kontrargument albo ograniczenie, ale opisany jako temat („Ale jest haczyk”),
   a nie jako korekta wcześniejszej wersji tekstu.

## 8. Checklista przed publikacją

- [ ] `npm run lint:content` bez błędów dla nowego pliku
- [ ] `npm run build` bez błędów
- [ ] Zero myślników i zero kulis redakcji
- [ ] Opis obiecuje korzyść
- [ ] Jeden wątek, żaden fakt się nie powtarza
- [ ] Akapity do 3 zdań, coś dla oka co 2 do 3 akapitów
- [ ] Głos „my” albo konsultanta, bez „ja” autora
- [ ] Sekcja praktyczna z numerowaną listą
- [ ] Pytanie do czytelników przed „One shot”
- [ ] Źródła z datą i linkiem
