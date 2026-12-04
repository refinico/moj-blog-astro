---
title: "Artefakt, który dostał własną ikonkę. Claude „Install as app” okiem PO i bezpieczeństwa"
description: "Claude pozwala zainstalować artefakt jak zwykły program na Macu i Windowsie. Okiem Product Ownera i bezpieczeństwa informacji: co to daje i gdzie trzeba uważać z uprawnieniami."
pubDate: "2026-12-04"
tags: ["AI", "Claude", "Artefakty", "Bezpieczeństwo", "Produktywność"]
draft: false
sourceDraftId: "fe69412d-12d2-448f-b5f6-74672f4dddcc"
heroImage: "../../assets/graphic-84239681-e904-4527-b007-26c5d74f7448.jpg"
---

## Czego się dowiesz

- Czym jest „Install as app” i jak z artefaktu zrobić program w kilka minut
- Co już da się tak zbudować (spoiler: edytor grafiki z warstwami)
- Trzy poziomy uprawnień i ten jeden, przy którym zapala się czerwona lampka
- Nasze zasady, zanim zainstalujemy cokolwiek z czatu
- Ograniczenia bety, które warto znać przed startem

## Zamykasz czat. Narzędzie zostaje

Do tej pory artefakt żył w bocznym panelu. Klikałeś, testowałeś, zamykałeś czat. Koniec.

Od 24 listopada już nie. Anthropic wypuścił „Install as app” i artefakt instalujesz jak normalny program.

Własna ikona. Własne okno. Powiadomienia.

Do tego miejsce w pasku menu na Macu albo w zasobniku na Windowsie.

Czyli to, co do wczoraj było fajnym demo w czacie, dziś siedzi na pulpicie obok Excela.

## Trzy kliknięcia od pomysłu do programu

Jak to działa? Śmiesznie prosto.

1. Opisujesz Claude'owi, czego potrzebujesz.
2. Testujesz artefakt w czacie.
3. W menu udostępniania wybierasz „Install as app”.

I tyle. Bez instalatora, bez podpisywania kodu, bez klucza API, bez osobnego logowania. Aplikacja działa na Twoim koncie Claude i korzysta z połączonych usług, na przykład poczty czy kalendarza.

Najlepsze? Poprawiasz artefakt w czacie, a program na pulpicie aktualizuje się sam. Możesz go też udostępnić koledze, prawie jak zwykły plik.

## Edytor grafiki z czatu. Serio

Ludzie z Anthropic pokazali, co zbudowali tą drogą:

- **Linnet**, pełny edytor grafiki z warstwami,
- **Sift**, który porządkuje pliki według reguł z pomocą Claude,
- **Vitals**, podgląd wydajności komputera w pasku menu.

Edytor grafiki z warstwami. Z artefaktu. Rok temu nikt by w to nie uwierzył.

Z perspektywy PO widać tu jedno: granica między „mam pomysł na narzędzie” a „mam narzędzie” właśnie zniknęła.

Raport, który co rano klikasz ręcznie. Przypomnienie przed callem z klientem. Lista rzeczy do wysyłki na dziś.

Każda z nich może być na pulpicie w kwadrans.

## A teraz włącza się audytor

Z perspektywy ISO 27001 pierwsze, na co patrzymy, to nie ikona. To uprawnienia.

Są trzy poziomy:

1. **Domyślny.** Aplikacja może tyle, co w przeglądarce.
2. **Uprawnienia aplikacji.** Okna zawsze na wierzchu, globalne skróty klawiszowe, powiadomienia.
3. **Pełny dostęp do komputera.** Aplikacja uruchamia programy oraz czyta, zmienia i usuwa Twoje pliki. Bez pytania za każdym razem.

Przy trzecim zapala się czerwona lampka.

Dobra wiadomość: zgoda dotyczy konkretnej wersji. Po każdej aktualizacji, nawet Twojej własnej, Claude pyta jeszcze raz.

Gorsza: Anthropic nie weryfikuje aplikacji przed instalacją. A elementy dociągane z zewnętrznych stron mogą się zmienić bez nowej zgody.

> **„Ikona na pulpicie to jeszcze nie certyfikat bezpieczeństwa.”**

## Co u nas działa

1. **Każda nowa aplikacja startuje na poziomie domyślnym.** Wyżej idzie dopiero wtedy, gdy wiemy, czego naprawdę potrzebuje.
2. **Pełny dostęp tylko dla tego, co zbudowaliśmy sami.** I tylko wtedy, gdy rozumiemy, co robi z naszymi plikami.
3. **Uważamy na treści z zewnątrz.** Jeśli aplikacja ciągnie coś z obcej strony, zakładamy, że jutro może to wyglądać inaczej.
4. **W firmie najpierw zasady, potem instalacje.** Inaczej za tydzień każdy dział ma swoje małe programy i nikt nie wie, co ma dostęp do czego.
5. **Pilnujemy limitów.** Każde zapytanie aplikacji do Claude schodzi z limitu planu, a ogłoszenie nie mówi, ile zużywa typowa aplikacja. Pierwsze dni sprawdzamy więc sami.

## Zanim zaczniesz

- To beta, dostępna na wszystkich planach, na Macu i Windowsie.
- Potrzebujesz aktualnej wersji Claude na komputerze.
- Aplikacja wymaga internetu i zalogowania do Claude.
- Nie zainstalujesz tak dokumentów, prezentacji ani arkuszy z Claude.
- W Team działa od razu, ale bez pełnego dostępu do komputera. W Enterprise włącza ją administrator.
- Nie skorzystają organizacje z wymogami HIPAA ani wdrożenia hybrydowe.

Dla nas to kolejny krok do świata, w którym PO nie pisze specyfikacji narzędzia. Po prostu je ma.

Pytanie tylko, kto będzie tego wszystkiego pilnował.

A u Was: jaki artefakt zainstalowalibyście jako pierwszy? I czy ktoś w firmie już myśli o zasadach, zanim wszyscy zaczną klikać „Install as app”?

## One shot, jednym strzałem

- Artefakt stał się programem w trzech kliknięciach, więc pytanie o uprawnienia musi paść jeszcze przed pierwszym.

## Źródła i linki

- Łukasz Hodorowicz, „Co to jest Claude Install as app? Artefakt jak program”: https://lukaszhodorowicz.pl/co-to-jest-claude-install-as-app/
