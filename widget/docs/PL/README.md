# EdgeTX Switcher — Polski

> Ta krótka instrukcja została przetłumaczona z pomocą AI i nie była sprawdzona przez native speakera. Pełne instrukcje istnieją też po polsku ([użytkownika](MANUAL.md), [edytora](EDITOR.md)); w razie wątpliwości wiążące są wersje angielska i francuska.

Kilka stron funkcji dla sześciu podświetlanych przycisków SW1–SW6 kolorowej aparatury EdgeTX oraz graficzny edytor (EdgeTX Switcher Config) do ich ustawiania z komputera, telefonu lub tabletu. Wolne oprogramowanie o otwartym kodzie (GPL-3.0). Sprawdzone w praktyce na RadioMaster TX15 MAX (EdgeTX 2.12.5).

🔒 **Twoje pliki i ustawienia nigdy nie opuszczają Twojego urządzenia.** Nic nie jest wysyłane przez Internet. Adres edytora służy tylko raz, do jego pobrania; potem działa bez połączenia: https://edgetx-switcher.github.io/

## 1. Instalacja edytora (jednorazowo)

Otwórz **https://edgetx-switcher.github.io/** i wykonaj kroki dla swojego urządzenia:

- **Komputer (Chrome lub Edge)**: ikona instalacji po prawej stronie paska adresu albo menu przeglądarki → „Zainstaluj stronę jako aplikację”.
- **Android (Chrome)**: menu ⋮ → „Zainstaluj aplikację”.
- **iPhone i iPad (Safari)**: Udostępnij → „Dodaj do ekranu początkowego”. Ograniczenie Apple: Safari nie może zapisywać na karcie SD. Edytor pobiera wtedy pliki; skopiuj je na kartę aplikacją Pliki lub z komputera.
- **Mac (Safari 17 lub nowszy)**: menu Plik → „Dodaj do Docka”.
- Firefox nie instaluje stron internetowych: użyj wersji offline (`EdgeTX-Switcher-Config-App_v<wersja>.zip`) ze [stronie pobierania](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest).

> ⚠️ **Strona została otwarta z Facebooka, Messengera lub innej aplikacji?** Stamtąd nie można zainstalować edytora. Dotknij **⋮**, a potem **Otwórz w zewnętrznej przeglądarce**, albo skopiuj adres do Chrome (Safari na iPhonie).

## 2. Instalacja w aparaturze

Edytor sam wykonuje całą instalację: w aparaturze nie trzeba nic ustawiać. ([Instalacja na aparaturze](MANUAL.md#instalacja-na-aparaturze))

1. Podłącz aparaturę przez USB (tryb **USB Storage (SD)**), dotknij **Nowy projekt** i wybierz aparaturę: edytor skopiuje jej pliki na Twoje urządzenie.
2. Otwórz swój projekt w EdgeTX Switcher Config, przygotuj przyciski, a potem wybierz **Zapisz · Eksportuj > Zapisz**.
3. Za pierwszym razem wybierz, gdzie umieścić EdgeTX Switcher **w aparaturze** (zob. obraz), i potwierdź.
4. Podłącz aparaturę przez USB (tryb **USB Storage (SD)**), potem **Zapisz · Eksportuj > Eksportuj kopię do…** i wybierz aparaturę. Edytor najpierw odczytuje jej ustawienia: jeśli coś uniemożliwia instalację, mówi, co zmienić, i niczego nie zapisuje.
5. Na końcu kopiowania edytor mówi, na którym ekranie aparatury są Twoje przyciski. Wysuń aparaturę, odłącz ją, przesuń palcem do tego ekranu i przejdź do [Sprawdzenia](MANUAL.md#-sprawdź).

Nie chcesz używać edytora? Zobacz [Załącznik: instalacja ręczna](MANUAL.md#załącznik-instalacja-ręczna).

## Przed lotem

⚠️ Zawsze testuj na ziemi, bez śmigieł. Uzbrajanie zostaw na fizycznym przełączniku aparatury. Tryb przełącznika 6-pozycyjnego jest eksperymentalny.

## Pomoc

- Pełne instrukcje: [Instrukcja użytkownika](MANUAL.md) · [Instrukcja edytora](EDITOR.md)
- Wersje wiążące: [English — User manual](../EN/MANUAL.md) · [English — Editor manual](../EN/EDITOR.md) · [Français — Manuel d’utilisation](../FR/MANUAL.md) · [Français — Manuel de l’éditeur](../FR/EDITOR.md)
- Problemy, pomysły i raporty o innych aparaturach: strona [Issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues/new/choose) (pisz po angielsku lub francusku).
