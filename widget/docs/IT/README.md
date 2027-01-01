# EdgeTX Switcher — Italiano

> Questa guida rapida è stata tradotta con l’aiuto dell’IA e non è stata rivista da un madrelingua. I manuali completi esistono anche in italiano ([uso](MANUAL.md), [editor](EDITOR.md)); in caso di dubbio fanno fede l’inglese e il francese.

Diverse pagine di funzioni per i sei pulsanti illuminati da SW1 a SW6 della vostra radio a colori EdgeTX, e un editor visuale (EdgeTX Switcher Config) per configurarle da computer, smartphone o tablet. Libero e open source (GPL-3.0). Provato davvero su una RadioMaster TX15 MAX (EdgeTX 2.12.5).

🔒 **I vostri file e le vostre impostazioni non lasciano mai il vostro dispositivo.** Non viene inviato nulla su Internet. L’indirizzo dell’editor serve una sola volta per scaricarlo; poi funziona senza connessione: https://edgetx-switcher.github.io/

## 1. Installare l’editor (una sola volta)

Aprite **https://edgetx-switcher.github.io/** e seguite i passi del vostro dispositivo:

- **Computer (Chrome o Edge)**: icona di installazione a destra della barra degli indirizzi, oppure menu del browser → «Installa pagina come app».
- **Android (Chrome)**: menu ⋮ → «Installa app».
- **iPhone e iPad (Safari)**: Condividi → «Aggiungi alla schermata Home». Limite di Apple: Safari non può scrivere sulla scheda SD. L’editor scarica allora i file; copiateli sulla scheda con l’app File o con un computer.
- **Mac (Safari 17 o successivo)**: menu File → «Aggiungi al Dock».
- Firefox non installa le pagine web: usate la versione offline (`EdgeTX-Switcher-Config-App_v<versione>.zip`) dalla [pagina di download](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest).

> ⚠️ **Avete aperto la pagina da Facebook, Messenger o un'altra app?** Da lì l'editor non può essere installato. Toccate **⋮**, poi **Apri in un browser esterno**, oppure copiate l'indirizzo in Chrome (Safari su iPhone).

## 2. Installare sulla radio

L'editor fa tutta l'installazione: sulla radio non c'è nulla da impostare. ([Installazione sulla radio](MANUAL.md#installazione-sulla-radio))

1. Collegate la radio via USB (modo **Storage USB (SD)**), toccate **Nuovo progetto** e scegliete la radio: l'editor copia i suoi file sul vostro dispositivo.
2. Aprite il vostro progetto in EdgeTX Switcher Config, preparate i pulsanti, poi scegliete **Salva · Esporta > Salva**.
3. La prima volta, scegliete dove mettere EdgeTX Switcher **sulla radio** (vedere l'immagine), poi confermate.
4. Collegate la radio via USB (modo **Storage USB (SD)**), poi **Salva · Esporta > Esporta una copia in…** e scegliete la radio. L'editor legge prima le sue impostazioni: se qualcosa impedisce l'installazione, dice che cosa cambiare e non scrive nulla.
5. Alla fine della copia, l'editor dice su quale schermo della radio sono i vostri pulsanti. Espellete la radio, scollegatela, scorrete fino a quello schermo, poi passate a [Verificare](MANUAL.md#-verificare).

Non volete usare l'editor? Vedere [Appendice: installazione a mano](MANUAL.md#appendice-installazione-a-mano).

## Prima di volare

⚠️ Provate sempre a terra, senza eliche. Mantenete l’armo su un interruttore fisico della radio. La modalità con selettore a 6 posizioni è sperimentale.

## Aiuto

- Manuali completi: [Manuale d’uso](MANUAL.md) · [Manuale dell’editor](EDITOR.md)
- Riferimento: [English — User manual](../EN/MANUAL.md) · [English — Editor manual](../EN/EDITOR.md) · [Français — Manuel d’utilisation](../FR/MANUAL.md) · [Français — Manuel de l’éditeur](../FR/EDITOR.md)
- Problemi, idee e rapporti su altre radio: pagina [Issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues/new/choose) (scrivete in inglese o in francese).
