# EdgeTX Switcher — Manuale d'uso

Versione 0.7.5

> Questo manuale è stato tradotto con l’aiuto dell’IA e non è stato rivisto da un madrelingua. In caso di dubbio fanno fede i manuali in [inglese](../EN/MANUAL.md) e in [francese](../FR/MANUAL.md). I nomi dei menu di EdgeTX restano in inglese; nel capitolo sull'installazione sono nella lingua della radio, con l'inglese tra parentesi.

![I sei pulsanti della radio e la loro pagina sullo schermo](../img/radio.png)

**EdgeTX Switcher dà più vite ai sei pulsanti luminosi SW1–SW6 della vostra radio.** Ogni pagina dello schermo assegna loro una nuova serie di funzioni: modi di volo, limitatore del gas, LED del drone, bip… I LED dei pulsanti prendono i colori della pagina mostrata e una tabella in fondo allo schermo riassume lo stato del modello.

**Indice**

1. [In breve](#in-breve)
2. [Installazione sulla radio](#installazione-sulla-radio)
3. [Lo schermo](#lo-schermo)
4. [I pulsanti](#i-pulsanti)
5. [Cambiare pagina](#cambiare-pagina)
6. [Il menu Footer](#il-menu-footer)
7. [Blocco in volo](#blocco-in-volo)
8. [Conferma tramite telemetria](#conferma-tramite-telemetria)
9. [Modo tattile](#modo-tattile)
10. [Radio con selettore a 6 posizioni](#radio-con-selettore-a-6-posizioni)
11. [Configurazione](#configurazione)
12. [Riferimento del file di impostazioni](#riferimento-del-file-di-impostazioni)
13. [Messaggi e risoluzione dei problemi](#messaggi-e-risoluzione-dei-problemi)
14. [Sicurezza](#sicurezza)
15. [Radio compatibili](#radio-compatibili)
16. [Glossario](#glossario)
17. [Segnalare un problema](#segnalare-un-problema)
18. [Cronologia delle versioni](#cronologia-delle-versioni)
19. [Appendice: installazione a mano](#appendice-installazione-a-mano)

## In breve

| | |
| --- | --- |
| 📄 **Fino a 15 pagine** | Ogni pagina dà un nuovo ruolo ai sei pulsanti SW1–SW6. |
| 💡 **LED che parlano** | Ogni pulsante si accende del colore della sua funzione, pagina per pagina. |
| 🔊 **Annunci vocali** | La radio annuncia l'impostazione scelta e il numero di pagina. |
| 📊 **Una tabella di stato** | In fondo allo schermo compare in parole chiare lo stato dei canali importanti: armato, modo di volo, potenza video… |
| ⬅️➡️ **Il menu Footer** | Una riga di pulsanti in più, sempre la stessa, che compare tenendo un interruttore. Tra l'altro serve a cambiare pagina. |
| 🔒 **Blocco in volo** | Quando il drone è armato, i pulsanti e lo schermo tattile possono essere bloccati. |
| 👆 **Modo tattile** | A scelta, i pulsanti si toccano anche sullo schermo; la barra superiore e i trim vengono ridisegnati. |
| 🎛️ **Il selettore a 6 posizioni** | Su TX16S MK II, T16 e T18 le sue sei posizioni sostituiscono SW1–SW6. |
| ✏️ **Un editor visuale** | Tutto si imposta da un computer o da un telefono, vedendo lo schermo della radio. L'editor può anche installare lo script e completare il modello EdgeTX sulla scheda SD. |

EdgeTX Switcher è libero e open source. Funziona sulle radio con schermo a colori con EdgeTX 2.12 o successivo, dotate dei pulsanti funzione SW1–SW6 o di un selettore a 6 posizioni. È stato progettato su RadioMaster TX15 e TX15 MAX.

> **Che cosa non fa.** EdgeTX Switcher non pilota direttamente il drone: comanda interruttori logici e variabili globali del vostro modello. Il modello li usa poi nei suoi mix, modi di volo o funzioni speciali.

## Installazione sulla radio

L'editor fa tutta l'installazione: sulla radio non c'è nulla da impostare. L'installazione si fa una volta per modello.

> ⚠️ **Prima di iniziare**: fate una copia di sicurezza del modello, togliete le eliche per ogni prova e verificate che la radio abbia EdgeTX 2.12 o successivo.

1. Aprite **https://edgetx-switcher.github.io/** in Chrome o Edge, su un computer o un telefono Android, e [installate l'editor](EDITOR.md#installare-leditor).
2. Collegate la radio via USB (modo **Storage USB (SD)**), toccate **Nuovo progetto** e scegliete la radio: l'editor copia i suoi file sul vostro dispositivo.
3. Aprite il vostro progetto in EdgeTX Switcher Config, preparate i pulsanti, poi scegliete **Salva · Esporta > Salva**.
4. La prima volta, scegliete dove mettere EdgeTX Switcher **sulla radio** (vedere l'immagine), poi confermate.
5. Collegate la radio via USB (modo **Storage USB (SD)**), poi **Salva · Esporta > Esporta una copia in…** e scegliete la radio. L'editor legge prima le sue impostazioni: se qualcosa impedisce l'installazione, dice che cosa cambiare e non scrive nulla.
6. Alla fine della copia, l'editor dice su quale schermo della radio sono i vostri pulsanti. Espellete la radio, scollegatela, scorrete fino a quello schermo, poi passate a [Verificare](#-verificare).

L'editor copia i file, imposta i pulsanti SW1–SW6 e gli interruttori logici, avvia il motore, aggiunge lo schermo dei pulsanti e gli indicatori, e libera i trim usati.

![La parte «Sulla radio» della finestra: lo schermo dei pulsanti e la barra superiore](img/install_editor.png)

- **Schermo dei pulsanti**: toccate il numero che volete. Viene aggiunto dopo i vostri schermi, a meno che ne scegliate un altro. I vostri schermi mantengono il loro contenuto; quelli che seguono avanzano di un numero.
- **Barra superiore**: l'indicatore di pagina e l'indicatore AUDIO ON / OFF occupano un posto ciascuno. Se il posto non basta, la finestra dice quanti ne servono e quanti sono liberi: toccate nella barra un elemento per toglierlo, o deselezionate un indicatore.

Non volete usare l'editor? Vedere [Appendice: installazione a mano](#appendice-installazione-a-mano).

### ✅ Verificare

1. Riavviate la radio: compare la tabella e la barra superiore mostra «1/5» con l'esempio fornito.
2. Tenete SF e premete SW6: la pagina cambia, con i suoi testi e i suoi LED.
3. Premete ogni pulsante: la sua casella e il suo LED cambiano, e le uscite seguono.
4. Spegnete e riaccendete la radio: i pulsanti ritrovano il loro stato.

### Se compare un messaggio al posto dei pulsanti

Non c'è nulla di rotto: il messaggio dice che cosa resta da fare. Compare quando manca un passo in un'installazione a mano, quando in seguito è stata cambiata un'impostazione sulla radio, o quando la copia è stata interrotta. Con l'editor, esportate di nuovo sulla radio: rimette ciò che manca. Senza l'editor, seguite questa tabella.

![Due messaggi: lo schermo da impostare e il motore non avviato](img/install_check.png)

| Vedete | Perché | Fate |
| --- | --- | --- |
| «Questo schermo va impostato» | Il modo di volo, gli slider o i trim sono ancora visibili, o la disposizione ha più riquadri. | Passo ⑤, punti **5** e **6**. |
| «EdgeTX Switcher non è avviato», «-/-» o «AUDIO -» nella barra | La funzione speciale manca o non è attivata. È normale prima del passo ④. | Passo ④. Se è già fatto, riavviate la radio. |
| «EdgeTX Switcher è fermo» e «File mancante» | Il modello non ha ancora il suo file, o il file non porta il nome del modello. | Passo ①. |
| «EdgeTX Switcher è fermo» e un numero di riga, «ERR» nella barra | Una riga del file è sbagliata. | Correggete quella riga, o aprite il file nell'editor: la mostra. |
| Un avviso che cita SW1–SW6 all'avvio | La radio controlla ancora la posizione dei pulsanti. | Passo ②, **Controlli Prevolo**. |
| Nessun pulsante | Siete su un altro schermo. | Scorrete fino allo schermo dei pulsanti (o tasto PAGE). |

## Lo schermo

EdgeTX Switcher occupa un'intera schermata della radio. In alto i pulsanti della pagina, in basso la tabella di stato.

![La schermata di EdgeTX Switcher con gli elementi numerati](../img/screen.png)

| | Elemento | Che cosa mostra |
| --- | --- | --- |
| ① | **Indicatore di pagina** | La pagina mostrata e il numero di pagine: «3/5». Resta visibile nella barra superiore, in tutte le schermate della radio. |
| ② | **Indicatore di gruppo** | Il numero del pulsante attivo del gruppo, su uno sfondo del suo colore. |
| ③ | **Pulsante attivo** | La sua casella è incorniciata o riempita del suo colore. |
| ④ | **Gruppo su due righe** | Il bordo punteggiato indica che il gruppo continua nella riga seguente. |
| ⑤ | **Pulsante singolo** | Una casella arrotondata sui due lati, staccata dalle vicine. |
| ⑥ | **Tabella di stato** | Lo stato dei canali importanti, uguale in ogni pagina. Una cornice o uno sfondo colorato segnala uno stato da tenere d'occhio. A scelta, una spunta o una croce dice se il drone [conferma questo stato](#conferma-tramite-telemetria). |

Sulla radio i sei pulsanti sono numerati da 1 a 6: sono i pulsanti SW1–SW6 di EdgeTX.

Sullo schermo i pulsanti stanno su due righe: SW1–SW3 sopra, SW4–SW6 sotto. Ogni pagina può scegliere un'altra disposizione, fino a sei pulsanti su una sola riga.

**Leggere la forma delle caselle.** I pulsanti di un gruppo sono uniti: il gruppo comincia con un bordo arrotondato, i suoi pulsanti sono separati da linee punteggiate e finisce con un bordo arrotondato. Un pulsante singolo è arrotondato sui due lati.

## I pulsanti

### Tre modi di reagire

Ogni pulsante appartiene a un gruppo o sta da solo. Da questo dipende l'effetto di una pressione.

| Tipo | Una pressione | Un'altra pressione sul pulsante attivo |
| --- | --- | --- |
| 🔘 **Gruppo RADIO** | Il pulsante si accende, il precedente si spegne. Un pulsante è sempre acceso. | Non cambia nulla, l'annuncio viene ripetuto. |
| 🔲 **Gruppo EXCLUSIVE** | Il pulsante si accende, il precedente si spegne. | Il pulsante si spegne: nessun pulsante del gruppo è più acceso. |
| ⏻ **Pulsante singolo** | Il pulsante si accende. | Il pulsante si spegne. |

Un gruppo RADIO è adatto a un'impostazione con più posizioni, come un limitatore del gas al 20, 60 o 100 %. Un pulsante singolo è adatto a una funzione acceso/spento, come i bip del drone.

![Tre modi di dividere i sei pulsanti in gruppi](../EN/img/groups.png)

Un gruppo unisce da 2 a 6 pulsanti consecutivi. Uscite e LED reagiscono subito. Due pulsanti premuti insieme vengono considerati entrambi.

### I LED

I LED mostrano sempre la pagina visualizzata.

| Il pulsante è… | Il suo LED |
| --- | --- |
| acceso | prende il suo colore «ON» |
| spento | prende il suo colore «OFF» o il colore di riposo della radio |
| non usato in questa pagina | resta spento |

### Gli annunci

A ogni pressione la radio annuncia l'impostazione scelta dopo un breve ritardo. Se passate in fretta da un pulsante all'altro di un gruppo, viene annunciato solo l'ultimo. Un interruttore della radio può silenziare tutti gli annunci.

### Cambiare pagina non cambia nulla

Ogni pagina conserva le sue impostazioni, che sia visualizzata o no. Se il limitatore del gas è al 60 % nella pagina 1, andare alla pagina 4 per regolare il volume lo lascia al 60 %.

### All'accensione

I pulsanti riprendono lo stato che avevano allo spegnimento. Viene mostrata la pagina 1. Un pulsante senza memoria parte dal suo stato iniziale.

## Cambiare pagina

Il modo più semplice è usare le frecce del menu Footer:

1. **Tenete l'interruttore SF** premuto. Il menu Footer compare in fondo allo schermo.
2. **Premete SW6** ➡️ per la pagina seguente, o **SW1** ⬅️ per la precedente.
3. **Rilasciate SF.** I pulsanti comandano di nuovo la pagina mostrata.

Le pagine girano in tondo: dopo l'ultima viene la prima. L'indicatore di pagina segue, i LED prendono subito i colori della nuova pagina e la radio ne annuncia il numero.

> 💡 **Altri comandi possono cambiare pagina**, al posto delle frecce o in più: un trim, un interruttore momentaneo o un interruttore logico, fino a sei per ogni verso. Si scelgono con i parametri `PAGE_PREV` e `PAGE_NEXT` (vedere il riferimento). Si può cambiare pagina da qualsiasi schermata della radio. Nessun trim è usato se non viene scelto: un trim scelto qui non regola più il suo stick. Su un aereo, un aliante o un elicottero, tenete le frecce del menu Footer.

## Il menu Footer

Il menu Footer è una riga di pulsanti in più, la stessa in ogni pagina. Funziona come il tasto Maiusc di una tastiera: resta sullo schermo **finché tenete il suo interruttore** e scompare appena lo rilasciate.

![Il menu Footer in fondo allo schermo](../EN/img/footer.png)

Mentre è visualizzato:

- prende il posto della tabella di stato, in fondo allo schermo;
- i pulsanti della pagina restano visibili in alto, invariati;
- SW1–SW6 comandano i pulsanti del menu e i loro LED ne prendono i colori.

### Il menu fornito

| Pulsante | Pittogramma | Ruolo |
| --- | --- | --- |
| SW1 | ⬅️ | Pagina precedente. |
| SW4 | ⚙️ | Libero per le vostre impostazioni. |
| SW5 | 🔒 | Lucchetto del blocco in volo. |
| SW6 | ➡️ | Pagina seguente. |

Nel file fornito il menu compare tenendo l'interruttore **SF**, oppure i trim verticali T2 e T3 spinti in un verso qualsiasi. Potete scegliere altri comandi, fino a sei: devono tornare a riposo da soli quando li rilasciate (interruttore momentaneo, trim o interruttore logico).

### Due tipi di pulsanti

- **Pulsante MOMENTARY**: ogni pressione dà un breve impulso, poi il pulsante si rilascia da solo. A riposo la sua casella è punteggiata. Le frecce sono pulsanti MOMENTARY.
- **Pulsante singolo**: ogni pressione lo accende o lo spegne, e il suo stato resta quando il menu scompare. Il lucchetto è un pulsante singolo.

### Gli allarmi restano visibili

Una casella di stato che lampeggia, come «ARMED», resta visibile sopra il menu Footer, al suo solito posto. Nessun avviso va perso.

## Blocco in volo

In volo, una pressione accidentale può cambiare un'impostazione. Il blocco lo impedisce.

![La radio bloccata durante il volo](../EN/img/lock.png)

### Come funziona

La radio si blocca quando **il drone è armato** e **il lucchetto è chiuso** 🔒. Il lucchetto si chiude a ogni accensione.

Durante il blocco:

- SW1–SW6 non hanno effetto, né nelle pagine né nel menu Footer;
- lo schermo tattile è disattivato; in modo tattile il widget resta a schermo intero ma non reagisce più né ai tocchi né ai tasti;
- la parola **BLOCCATO** compare in rosso al centro dello schermo;
- i trim scelti in `PAGE_PREV`, `PAGE_NEXT` e per il menu Footer non hanno più effetto; gli altri trim, quelli usati per volare, restano a EdgeTX;
- gli altri comandi di `PAGE_PREV` e `PAGE_NEXT` (interruttore momentaneo, interruttore logico) cambiano ancora pagina, e l'interruttore del menu Footer lo mostra ancora.

**Disarmare sblocca sempre tutto.** Il lucchetto resta chiuso: bloccherà di nuovo al prossimo armamento.

### Volare senza blocco

Prima di armare, tenete SF e premete **SW5**: il lucchetto si apre 🔓. In volo non si può aprire, perché i pulsanti sono bloccati.

> ℹ️ EdgeTX Switcher non può bloccare i tasti SYS, MDL, TELE, PAGE e RTN né la rotella. EdgeTX ha un suo blocco: in **Radio Setup** attivate **Key lock (SYS+MDL hold)**, poi tenete insieme SYS e MDL per bloccare o sbloccare.

## Conferma tramite telemetria

La tabella di stato mostra ciò che la radio **chiede**. Con la telemetria può anche mostrare se il drone lo ha **fatto**: il controllore di volo può, per esempio, rifiutare l'armamento anche se l'interruttore della radio è in posizione.

![Due tabelle di stato: armamento confermato, armamento non confermato](../EN/img/telemetry.png)

| Segno | Significato | Suono |
| --- | --- | --- |
| Spunta verde | Il drone conferma lo stato richiesto. | Nessuno. |
| Croce rossa | Il drone non l'ha confermato entro il tempo previsto (3 secondi se non diversamente impostato). | Un annuncio, una sola volta: «Telemetry failure» in inglese, o il vostro. |
| Nessun segno | Non viene controllato nulla: attesa della risposta, drone spento o stato di cui il drone non dice nulla. | Nessuno. |

Si può controllare anche un canale senza casella nella tabella di stato: l'annuncio è allora l'unico segno.

### Che cosa può confermare il drone

La risposta arriva da un **sensore di telemetria** del modello. Il sensore `FM` (modo di volo), inviato da Betaflight e INAV tramite un ricevitore ELRS o Crossfire, basta per l'essenziale:

| Stato | Confermato da `FM` |
| --- | --- |
| Armamento | Sì. |
| Modi di volo Angle, Horizon e Acro | Sì. |
| Airmode | Solo in Acro: in Angle e Horizon il drone non ne dice nulla. |
| Modo tartaruga, buzzer, potenza, modo PIT | Non con Betaflight. |

### Che cosa serve

1. **Sul drone**: la telemetria attivata. In Betaflight è la funzione **Telemetry** della scheda Configuration.
2. **Sulla radio**: il sensore `FM` in **Modello > Telemetry**. L'editor lo aggiunge al modello; senza l'editor, avviate la ricerca dei sensori con il drone acceso.
3. **Con ELRS**: un valore di **Telem Ratio** sufficiente, per esempio 1:8 o 1:16. Più è basso, più la risposta tarda: allungate il tempo di conseguenza. Il valore **Race** ferma la telemetria una volta armato: l'armamento non potrebbe mai essere confermato.
4. **Nel file**: la sezione [`[TELEMETRY]`](#telemetry-conferma-tramite-telemetria), scritta dall'editor o a mano.

Il sensore ha almeno 10 secondi per dare il suo primo valore dopo l'aggancio del collegamento: accendere il drone non provoca alcun annuncio. La perdita del collegamento cancella i segni senza annuncio: EdgeTX la segnala già. Gli annunci di errore seguono l'interruttore `MUTE`.

> ⚠️ Una spunta verde dice che il controllore di volo dichiara questo stato. Non sostituisce il controllo prima del volo.

## Modo tattile

A scelta, i pulsanti della pagina si possono toccare anche sullo schermo. Il modo tattile si imposta per modello con `TOUCH = ON`. Richiede una radio con schermo tattile: TX15, TX16S, T18…

![Modo tattile: la schermata abituale, poi il tocco attivato](../EN/img/touch_normal.png)

### Come funziona

EdgeTX passa i tocchi a un widget solo quando questo riempie lo schermo in modo a schermo intero. EdgeTX Switcher usa quindi la disposizione **App mode** di EdgeTX: il widget è solo nella vista e disegna da sé la barra superiore e, se volete, i trim.

- **Senza alcun gesto**, lo schermo è come al solito e i pulsanti SW1–SW6 funzionano normalmente. Alla prima visualizzazione un messaggio ricorda che una pressione lunga attiva il tocco.
- **Una pressione lunga sullo schermo (circa 1 secondo)** attiva il tocco. Nella casella del numero di pagina compare un angolo piegato giallo.
- **Tenere RTN** disattiva il tocco. Anche SYS, MDL e TELE lo disattivano: la radio risponde dalla pressione seguente.

![Tocco attivato: angolo piegato giallo, casella toccata incorniciata](../EN/img/touch_active.png)

| Gesto o tasto | Effetto |
| --- | --- |
| Toccare una casella | Pressione di quel pulsante. La casella viene incorniciata al contatto; l'azione avviene al rilascio, con una breve vibrazione. |
| Far scorrere il dito a sinistra / a destra | Pagina seguente / pagina precedente. |
| PAGE >, PAGE <, rotella | Pagina seguente o precedente. |
| SYS, MDL, TELE, RTN tenuto | Esce dal modo tattile. |

Il gesto va ripetuto dopo ogni cambio di vista e ogni riavvio: EdgeTX non ricorda il modo a schermo intero.

**Durante il blocco in volo**, il widget resta a schermo intero ma non reagisce più a nulla: né tocchi né tasti. L'angolo giallo scompare.

### La barra superiore

EdgeTX Switcher disegna la barra superiore negli stessi punti e con le stesse dimensioni di EdgeTX. Il piccolo pulsante EdgeTX, in alto a sinistra, resta visibile. Le zone si scelgono nella sezione `[TOPBAR]` o nell'editor, che può riprendere la vera barra superiore del modello.

| Zona | Che cosa mostra |
| --- | --- |
| `PAGE` | Il numero di pagina, e l'angolo piegato quando il tocco è attivo. |
| `TIME` | L'ora e la data della radio. |
| `RADIO` | Le barre di ricezione e la batteria della radio. |
| `VALUE` | Un valore EdgeTX: tensione, telemetria (RSSI, LQ, RxBt…), canale. |
| `TIMER` | Un timer del modello, da 1 a 3. |
| `TEXT` | Un testo fisso, nel colore scelto. |
| `SWITCH` | Lo stato di un interruttore: un testo e un colore per ON, un testo e un colore per OFF. |

La larghezza di una zona si conta in unità della barra superiore di EdgeTX: la barra ne ha 6 su uno schermo largo 480 px, 5 su 320 px e 7 su 800 px.

### I trim

Con `TRIMS = ON`, i quattro trim vengono disegnati al loro posto abituale, secondo i valori del modello. Il contenuto è allora un po' più piccolo.

### Installare il modo tattile

Al posto del passo ⑤ dell'installazione:

1. Toccate il logo EdgeTX, poi **Settaggi Schermo** (UI Setup), la scheda **+** e **Agg. Schermo** (Add Screen).
2. **Layout**: scegliete **App mode**.
3. Mettete il widget **SwPage** nell'unica zona. I widget SwPgNum e SwAudio non servono: li sostituiscono le zone `PAGE` e `SWITCH`.
4. Nel file impostate `TOUCH = ON`, e `TRIMS = ON` per vedere i trim, poi riavviate la radio.

## Radio con selettore a 6 posizioni

> ⚠️ **Sperimentale**: questo modo non è ancora stato provato su una radio reale. Fate una prova completa a terra, senza eliche, prima di volare, e segnalate ciò che non va.

RadioMaster TX16S MK II e MK I, Jumper T16 e T18 non hanno i pulsanti SW1–SW6 ma un selettore a 6 posizioni: sei tasti luminosi, di cui uno solo premuto alla volta. Con `SIXPOS = 6POS`, le sue sei posizioni diventano i pulsanti.

- **Passare a una nuova posizione equivale a premere quel pulsante.** La posizione all'accensione non è una pressione: ogni pagina conserva il suo stato memorizzato.
- **Un solo gruppo RADIO per pagina**, che riunisce tutti i suoi pulsanti: una sola posizione è accesa alla volta. Nessun pulsante singolo, nessun gruppo EXCLUSIVE, nessun menu Footer, nessun lucchetto.
- **I LED sono gestiti dalla radio**: mostrano la posizione del selettore, non i colori delle pagine.
- **Le pagine si cambiano** con i comandi scelti in `PAGE_PREV` e `PAGE_NEXT`: un interruttore momentaneo (SH sulla TX16S) o dei trim.

**Dopo un cambio di pagina**, il selettore è già su una posizione. Per scegliere il pulsante di quella posizione, passate prima per un'altra, oppure usate uno di questi aiuti:

- un **segno giallo**, nell'angolo della casella, mostra la posizione del selettore quando non è il pulsante attivo;
- l'interruttore **`SIXPOS_APPLY`**, per esempio `SH_` (momentaneo sulla TX16S), applica la posizione attuale alla pagina;
- in **modo tattile**, toccare la casella sceglie direttamente il pulsante.

> ⚠️ Prima di volare, provate ogni posizione, pagina per pagina, con le eliche smontate.

## Configurazione

Tutte le impostazioni di un modello stanno in un solo file di testo, `/SCRIPTS/SWPAGE/<model name>.txt`. Due modi per modificarlo:

| | |
| --- | --- |
| ✏️ **L'editor EdgeTX Switcher Config** | Il modo consigliato. Vedete lo schermo della radio mentre configurate, e il file viene controllato esattamente come sulla radio. Funziona su computer e telefoni. Può anche installare lo script, completare il modello EdgeTX e copiare tutto sulla radio. Ha un suo manuale: [EdgeTX Switcher Config — Manuale dell'editor](EDITOR.md). |
| 📝 **Un editor di testo** | Il file resta testo semplice. La parte seguente descrive ogni riga. |

Dopo ogni modifica, copiate il file sulla scheda SD (può farlo l'editor) e **riavviate la radio**: il file viene letto all'accensione.

Conservate sempre una copia del file fuori dalla radio.

## Riferimento del file di impostazioni

Questa parte descrive ogni riga del file. Con l'editor non occorre leggerla: serve da riferimento.

### Regole di scrittura

- Un'istruzione per riga: `PARAMETER = value`.
- Tutto ciò che segue un `#` è un commento.
- Il file è diviso in sezioni, ognuna con un titolo tra parentesi quadre.
- Le parole chiave si scrivono in inglese, maiuscole o minuscole. I decimali usano il punto: `0.3`.
- Testo semplice, salvato in UTF-8 o ANSI.

| Sezione | Numero | Contenuto |
| --- | --- | --- |
| `[GENERAL]` | 1 | Impostazioni comuni a tutte le pagine. |
| `[PAGE]` | da 1 a 15 | Una sezione per pagina, nell'ordine di visualizzazione. |
| `[STATUS]` | 0 o 1 | La tabella di stato. |
| `[FOOTER_MENU]` | 0 o 1 | Il menu Footer. |
| `[TELEMETRY]` | 0 o 1 | Ciò che la telemetria deve confermare. |
| `[TOPBAR]` | 0 o 1 | La barra superiore del modo tattile. |

Il più piccolo file valido crea una pagina con un gruppo di tre pulsanti:

```
[GENERAL]
LANGUAGE = EN

[PAGE]
NAME  = MODES
GROUP = SW1 SW2 SW3 : RADIO
SW1 = angle,   ANGLE,   L10, GREEN, -
SW2 = horizon, HORIZON, L11, AMBER, -
SW3 = acro,    ACRO,    L12, RED,   -
```

### [GENERAL]

| Parametro | Valori | Predefinito | Ruolo |
| --- | --- | --- | --- |
| `LANGUAGE` | `EN FR ES DE IT PT NL PL RU JA KO ZH AR ID` | `EN` | Lingua dei messaggi e dei testi. |
| `PAGE_PREV` | da 1 a 6 interruttori, o `AUTO` | vuoto | Comandi che mostrano la pagina precedente. `AUTO`: trim orizzontale dello stick destro, verso sinistra. Vuoto: nessun comando (cambiano pagina le frecce del menu Footer). |
| `PAGE_NEXT` | da 1 a 6 interruttori, o `AUTO` | vuoto | Comandi che mostrano la pagina seguente. `AUTO`: lo stesso trim, verso destra. Vuoto: nessun comando. |
| `SOUND_DIR` | cartella | cartella della lingua | Cartella dei file audio, per esempio `/SOUNDS/en/`. |
| `MUTE` | interruttore | vuoto | Posizione di interruttore che silenzia gli annunci. |
| `ANNOUNCE_PAGE` | `YES`, `NO` | `YES` | Annuncia il numero di pagina. |
| `ANNOUNCE_DELAY` | da 0 a 5 s | 0.6 | Attesa prima dell'annuncio di un pulsante. |
| `ANNOUNCE_PAGE_DELAY` | da 0 a 5 s | 0.3 | Attesa prima dell'annuncio di una pagina. |
| `POPUP_TIME` | da 0.5 a 10 s | 3 | Durata delle finestre informative sullo schermo (opzione `POPUP=`). |
| `STARTUP` | `MEMORY`, `DEFAULT` | `MEMORY` | Stato dei pulsanti all'accensione: memorizzato o predefinito. |
| `LED_OFF` | colore | `RM_BLUE` | LED di un pulsante inattivo senza colore OFF. |
| `HIGHLIGHT` | `FILL`, `FRAME`, `NONE` | `FILL` | Pulsante attivo: casella riempita, casella incorniciata o nessuna evidenza. |
| `INDICATOR_STYLE` | `FILL`, `FRAME` | `FILL` | Aspetto degli indicatori di gruppo. |
| `GROUP_INDICATOR_MAIN` | `ON`, `OFF` | `ON` | Indicatori di gruppo delle pagine impostate su `MAIN`. |
| `SHADOW` | `YES`, `NO` | `YES` | Ombra sotto i testi, per leggerli su un'immagine di sfondo. |
| `EMPTY_TEXT` | 8 caratteri | `EMPTY` in inglese | Testo dei pulsanti non usati. Vuoto: casella vuota. |
| `LOCK_ARMED` | canale, `>` o `<`, soglia in % | assente | Condizione «drone armato», per esempio `CH5 > 50`. |
| `LOCK_TOUCH` | da `L1` a `L64` | assente | Interruttore logico che disattiva lo schermo tattile durante il blocco. |
| `LOCK_TEXT` | 16 caratteri, senza accenti | `LOCKED` in inglese | Testo mostrato durante il blocco. |
| `BUTTONS` | da `SW1` a `SW6`, `-` | i sei in ordine | Ordine dei pulsanti, `-` per un pulsante mancante (radio con quattro pulsanti). |
| `PAGE_COUNTER_GV` | da 1 a 15 | assente | Il firmware conta i cambi di pagina in questa variabile globale (con due funzioni speciali «Adjust»). |
| `TOUCH` | `ON`, `OFF` | `OFF` | Modo tattile: vista in disposizione App mode, barra superiore disegnata dal widget. |
| `TRIMS` | `ON`, `OFF` | `OFF` | Modo tattile: disegna i quattro trim. |
| `SIXPOS` | sorgente, per esempio `6POS` | assente | Radio con selettore a 6 posizioni: le sei posizioni sono i pulsanti. |
| `SIXPOS_APPLY` | interruttore | assente | Con `SIXPOS`: l'interruttore che applica la posizione attuale alla pagina. |

**Nomi degli interruttori.** Scriveteli come li mostra la radio.

| Interruttore | Scrittura | Esempio |
| --- | --- | --- |
| Interruttore fisico: su, centro, giù | `^`, `-`, `_` | `SA^`, `SC-`, `SF_` |
| Tutte le posizioni tranne una | `!` davanti | `!SA_` |
| Trim, secondo il posto: T1 orizzontale destro, T2 verticale destro, T3 verticale sinistro, T4 orizzontale sinistro | T, numero, `-` o `+` | `T3-`, `T2+` |
| Trim, secondo il suo stick | stick, `-` o `+` | `Ail-`, `Ail+` |
| Interruttore logico | `L` e il suo numero | `L25` |

### [PAGE]

| Riga | Predefinito | Ruolo |
| --- | --- | --- |
| `NAME = text` | vuoto | Nome della pagina, 50 caratteri al massimo. |
| `TITLE = YES` | `NO` | Mostra il nome tra i pulsanti e la tabella di stato. |
| `MAX_COLUMNS = n` | 3 | Pulsanti per riga, da 1 a 6, su due righe al massimo. |
| `GROUP_INDICATOR = ON`, `OFF` o `MAIN` | `MAIN` | Indicatori di gruppo della pagina. |
| `SOUND = file` | nessuno | Suono riprodotto quando la pagina compare, al posto del suo numero. |
| `GROUP = SW1 SW2 SW3 : RADIO` | nessuno | Crea un gruppo `RADIO` o `EXCLUSIVE` di pulsanti consecutivi. |
| `SWn = ...` | — | Descrive il pulsante n. Senza riga, o con `SWn = NONE`, il pulsante non è usato. |

Quando gli indicatori sono visibili, in ogni riga di pulsanti può iniziare un solo gruppo. Altrimenti nell'indicatore compare una **E** rossa: cambiate la suddivisione dei gruppi o il numero di colonne, oppure impostate `GROUP_INDICATOR = OFF`.

### La riga di un pulsante

```
SWn = announcement, text, outputs, ON colour, OFF colour, options
```

| Campo | Contenuto | Se vuoto |
| --- | --- | --- |
| annuncio | Nome del file audio, senza `.wav`. | Obbligatorio. |
| testo | Testo della casella, 8 caratteri al massimo, o un pittogramma. | Il nome dell'annuncio. |
| uscite | Ciò che il pulsante comanda, separato da spazi (16 al massimo). | Nessuna uscita. |
| colore ON | Colore del pulsante attivo. | `GREEN` |
| colore OFF | Colore del pulsante inattivo. | LED su `LED_OFF`, casella senza colore. |
| opzioni | Parole chiave separate da virgole. | Nessuna. |

Un trattino `-` significa «nulla».

| Uscita | Effetto | Per |
| --- | --- | --- |
| `L22` | L'interruttore logico 22 segue il pulsante. | Qualsiasi pulsante. |
| `GV3=100` | La variabile globale 3 vale 100 quando il pulsante è acceso. | Gruppo RADIO. |
| `GV3=100/0` | 100 quando il pulsante è acceso, 0 altrimenti. | Pulsante singolo, gruppo EXCLUSIVE. |
| `PAGE_PREV`, `PAGE_NEXT` | Cambia pagina a ogni pressione. | Pulsante MOMENTARY del menu Footer. |

Un'uscita appartiene a un solo pulsante. I pulsanti di uno stesso gruppo possono condividere una variabile globale.

**Pulsanti collegati.** Più pulsanti fuori da ogni gruppo (su pagine diverse, o su una pagina e nel menu Footer) possono avere esattamente le stesse uscite, per esempio `L30`. Condividono allora un unico stato: premerne uno agisce su tutti, e le loro caselle e i loro LED mostrano lo stesso stato. I pulsanti collegati sono tutti MOMENTARY, o nessuno; un pulsante di un gruppo non può condividere le sue uscite.

| Opzione | Effetto |
| --- | --- |
| `DEFAULT` | Pulsante acceso quando non c'è nulla in memoria. |
| `MUTE` | Nessun annuncio per questo pulsante. |
| `SOUND_OFF=file` | Suono riprodotto quando il pulsante si spegne. |
| `TEXT_OFF=text` | Testo del pulsante inattivo. Solo per i pulsanti singoli. |
| `BLINK=ACTIVE`, `BLINK=INACTIVE` | La casella lampeggia quando il pulsante è acceso, o spento. Ritmo regolabile: `BLINK=ACTIVE 0.7/0.3`. |
| `LOCK` | Fa del pulsante il lucchetto del blocco in volo. Uno per file, pulsante singolo, nessuna uscita. |
| `POPUP=text` | A ogni pressione, una finestra informativa mostra questo testo sopra a tutto per `POPUP_TIME` secondi, con il numero di versione di EdgeTX Switcher. Il pulsante agisce nello stesso momento. 60 caratteri al massimo, senza virgole. Per tutti i pulsanti, nelle pagine e nel menu Footer. |

Nel file fornito, l'ingranaggio del menu Footer (SW4) ha una finestra informativa: una pressione mostra anche la versione installata di EdgeTX Switcher.

### [FOOTER_MENU]

```
[FOOTER_MENU]
SWITCH         = SF_, T3-, T3+, T2-, T2+
MAX_COLUMNS    = 6
MOMENTARY_TIME = 0.3
GROUP = SW1 : MOMENTARY
GROUP = SW6 : MOMENTARY
SW1 = prev, £P£ARROW_L_ON£P£, PAGE_PREV, YELLOW, GREEN, TEXT_OFF=£P£ARROW_L_OFF£P£, MUTE
SW6 = next, £P£ARROW_R_ON£P£, PAGE_NEXT, YELLOW, GREEN, TEXT_OFF=£P£ARROW_R_OFF£P£, MUTE
```

| Parametro | Predefinito | Ruolo |
| --- | --- | --- |
| `SWITCH` | `SF_` | Da 1 a 6 comandi che mostrano il menu finché sono tenuti: interruttore momentaneo, trim o interruttore logico. Né un pulsante SW1–SW6, né un comando che già cambia pagina. |
| `MAX_COLUMNS` | 3 | Pulsanti per riga. Il menu non deve coprire i pulsanti delle pagine. |
| `MOMENTARY_TIME` | 0.3 | Durata dell'impulso di un pulsante MOMENTARY, da 0.1 a 5 s. |
| `GROUP = SWn : MOMENTARY` | — | Rende il pulsante MOMENTARY. Senza questa riga è un pulsante singolo. |

Il menu Footer non ha gruppi di più pulsanti.

### Pittogrammi

Il testo di un pulsante può essere un pittogramma, scritto da solo nel campo: `£P£NAME£P£` per la forma piena, `£P£NAME_OFF£P£` per il contorno.

![I pittogrammi disponibili](../img/pictograms.png)

### [STATUS]: la tabella di stato

Ogni casella osserva un canale e mostra un testo secondo il suo valore. Sceglie la riga il cui valore è più vicino a quello del canale.

```
[STATUS]
CELLS       = 6
MAX_COLUMNS = 3
S1 = CH5
S1 = 0,   disarm, DISARMED, NONE
S1 = 100, armed,  ARMED,    FRAME, RED, BLINK=YES
```

| Riga | Ruolo |
| --- | --- |
| `CELLS` | Numero di caselle, da 1 a 12 (6 predefinite). |
| `MAX_COLUMNS` | Caselle per riga (3 predefinite). |
| `Sn = CHn` | La casella n osserva il canale n (da CH1 a CH32). |
| `Sn = value, name, text, display, colour, BLINK=` | Una riga per valore: valore in % (da -150 a 150), nome, testo di 8 caratteri al massimo, `NONE`, `FRAME` o `FILL`, colore, lampeggio `BLINK=YES` o `BLINK=0.7/0.3`. |

Senza alcuna riga `Sn` non c'è tabella: i pulsanti occupano tutta l'altezza.

### [TELEMETRY]: conferma tramite telemetria

La sezione è facoltativa e richiede EdgeTX Switcher 0.7.3 o successivo: uno script più vecchio rifiuta un file che la contiene. Descrive fino a 12 canali; per ognuno, un sensore e ciò che deve dire per ogni valore del canale.

```
[TELEMETRY]
FAIL_DELAY = 3
CH5 = FM
CH5 = 0,    DISARMED
CH5 = 100,  ARMED
CH6 = FM, mode_fail, 5
CH6 = -100, IS ANGL STAB
CH6 = 0,    IS HOR
CH6 = 100,  IS ACRO AIR
```

| Riga | Ruolo |
| --- | --- |
| `FAIL_DELAY` | Tempo comune prima della croce e dell'annuncio, da 0.5 a 20 secondi (3 predefiniti). |
| `FAIL_SOUND` | Annuncio di errore comune, in `SOUND_DIR`. Senza questa riga: «Telemetry failure» in inglese, fornito in `/SCRIPTS/SWPAGE/LANG/`. |
| `CHn = sensor, announcement, delay` | Canale controllato e nome del sensore, come lo mostra la radio. L'annuncio e il tempo di questo canale sono facoltativi; `-` prende l'impostazione comune. |
| `CHn = value, check` | Una riga per valore del canale, come nella tabella di stato: valore in %, poi ciò che il sensore deve dire. |

| Controllo | Confermato quando |
| --- | --- |
| `ARMED`, `DISARMED` | Il drone è armato, disarmato (sensore `FM`). |
| `IS ANGL STAB` | Il testo del sensore è una di queste parole. |
| `NOT RTH` | Il testo del sensore non è nessuna di queste parole. |
| `> 50`, `< 50` | Il numero dato dal sensore è superiore, inferiore. |
| `-` | Mai controllato: nessun segno, nessun annuncio. |

Scrivete **ogni** valore del canale, con `-` per quelli non controllati: un valore mancante verrebbe letto come il più vicino. Il segno compare in ogni casella della tabella di stato che osserva il canale. Se non si trova alcun file audio, la radio emette due bip.

### Colori

| Nome | Codice | Nome | Codice |
| --- | --- | --- | --- |
| `RED` | FF0000 | `CYAN` | 00FFFF |
| `GREEN` | 00FF00 | `PURPLE` | 8000FF |
| `BLUE` | 0000FF | `MAGENTA` | FF00FF |
| `ORANGE` | FF8800 | `PINK` | FF4080 |
| `AMBER` | FFAA00 | `WHITE` | FFFFFF |
| `YELLOW` | FFFF00 | `BLACK`, `OFF` | 000000 (LED spento) |
| `RM_BLUE` | 105C98 | | |

Ogni altro colore si scrive con sei cifre esadecimali, senza `#`: `FF8800`.

> 🎨 **Consigli di leggibilità.** Riservate il rosso e il lampeggio agli stati pericolosi. Usate un solo colore per significato in tutte le pagine. Se tutto lampeggia, nulla risalta.

### [TOPBAR]: la barra superiore del modo tattile

Una riga `ZONE = …` per zona, da sinistra a destra, 8 zone al massimo. La larghezza va da 1 a 7 unità; il totale non supera la larghezza della barra (6 unità su 480 px). Senza sezione `[TOPBAR]`, la barra mostra lo stato della radio, la pagina e l'ora.

| Zona | Riga | Esempio |
| --- | --- | --- |
| `PAGE` | `ZONE = PAGE, width` | `ZONE = PAGE, 1` |
| `TIME` | `ZONE = TIME, width` | `ZONE = TIME, 1` |
| `RADIO` | `ZONE = RADIO, width` | `ZONE = RADIO, 1` |
| `VALUE` | `ZONE = VALUE, width, source, label` | `ZONE = VALUE, 1, tx-voltage, BAT` |
| `TIMER` | `ZONE = TIMER, width, number` | `ZONE = TIMER, 1, 1` |
| `TEXT` | `ZONE = TEXT, width, text, colour` | `ZONE = TEXT, 2, TINYWHOOP, WHITE` |
| `SWITCH` | `ZONE = SWITCH, width, switch, text ON, colour ON, text OFF, colour OFF` | `ZONE = SWITCH, 2, !SC-, AUDIO ON, 64D264, AUDIO OFF, FF6464` |

L'etichetta di `VALUE`, il numero di `TIMER` e il colore di `TEXT` sono facoltativi. I testi hanno 12 caratteri al massimo. Un colore è un nome o un valore `RRGGBB`; `-` mantiene il colore predefinito.

### Lingue

`LANGUAGE` sceglie la lingua dei messaggi: inglese, francese, spagnolo, tedesco, italiano, portoghese, olandese, polacco, russo, giapponese, coreano, cinese, arabo, indonesiano. Russo, giapponese, coreano e cinese richiedono un firmware EdgeTX nella stessa lingua. Poiché EdgeTX non ha caratteri arabi, con `AR` i messaggi restano in inglese. Le parole chiave e i testi dei pulsanti non vengono mai tradotti.

## Messaggi e risoluzione dei problemi

EdgeTX Switcher non resta mai in silenzio: ogni problema produce un messaggio.

### Dove leggere i messaggi

| Posto | Che cosa si legge |
| --- | --- |
| Schermo dei pulsanti | Il messaggio completo: un titolo, poi che cosa fare. Un errore nel file indica il numero della riga interessata. |
| Barra superiore | «-/-»: il motore non è in funzione. «ERR»: il file contiene un errore. «AUDIO -»: l'uno o l'altro. |
| Scheda SD | `/SCRIPTS/SWPAGE/error.log` contiene l'ultimo messaggio di errore. |

### Messaggi più comuni

| Messaggio | Che cosa fare |
| --- | --- |
| «EdgeTX Switcher non è avviato» | Create o riattivate la funzione speciale **Script Lua > swpage** (passo ④), poi riavviate la radio. |
| «File mancante» | Date al file il nome esatto del modello, in `/SCRIPTS/SWPAGE/`. |
| «library missing or unreadable» (libreria mancante o illeggibile) | Copiate di nuovo `swlib.lua` sulla scheda SD. |
| «EdgeTX 2.12 or newer is required» (serve EdgeTX 2.12 o successivo) | Aggiornate la radio. |
| «Questo schermo va impostato» | In Settaggi Schermo, scheda di quello schermo: Layout = Full screen, Barra sup. attiva, Modo di volo, Sliders e Trims disattivati (passo ⑤). In modo tattile: disposizione App mode. |
| «I pulsanti sono cambiati» | Riavviate la radio. |
| «il file non è testo semplice» | Salvate il file in UTF-8 o ANSI. |
| «[TOPBAR]: al massimo n unità su questo schermo» | Riducete la larghezza o il numero delle zone `[TOPBAR]`. |
| «SIXPOS: … unknown on this radio» (sconosciuto su questa radio) | Scrivete il nome della sorgente del selettore come lo mostra la radio, o togliete `SIXPOS` su una radio con pulsanti SW1–SW6. |
| Messaggio con un numero di riga | Correggete la riga indicata. L'editor mostra gli stessi messaggi e indica la riga. |

### Sintomi senza messaggio

| Sintomo | Causa probabile e rimedio |
| --- | --- |
| Le pagine non cambiano. | L'interruttore di `PAGE_PREV` o `PAGE_NEXT` è scritto male: scrivetelo come lo mostra la radio. |
| Cambiare pagina sposta uno stick. | Il trim usato regola ancora: disattivatelo nei modi di volo. |
| Un LED ha un colore sbagliato una volta su due. | Una casella «Allow Lua override» non è selezionata. |
| Una pressione agisce su più pulsanti. | I pulsanti sono in un gruppo EdgeTX: impostate «Group» su «---». |
| Un «!» rosso segna una casella. | L'interruttore logico non è Sticky, o V1 e V2 non sono su «----». |
| Una «E» rossa riempie un indicatore. | Due gruppi iniziano sulla stessa riga: rivedete la disposizione della pagina. |
| Lo stato non viene ripreso all'accensione. | Il pulsante non ha uscite, o l'interruttore logico non è «Persistent». |
| Un pulsante non viene annunciato. | Manca il file audio, o l'interruttore `MUTE` è in posizione. |
| L'indicatore di pagina o AUDIO non compare. | Mettete il widget SwPgNum o SwAudio nella barra superiore (passo ⑤, punti da **9** a **12**). |
| Una modifica non ha effetto. | Riavviate la radio. |
| Una croce rossa anche se il drone è armato. | La telemetria è spenta o troppo lenta (impostazione ELRS Telem Ratio, mai **Race**), o il tempo è troppo breve. |
| Né spunta né croce. | Nel modello manca il sensore `FM`, la telemetria è spenta sul drone, o questo stato non ha un controllo in `[TELEMETRY]`. |
| Un testo o una linea manca sullo schermo, o vi resta quando non dovrebbe. | Create un file vuoto `/WIDGETS/SwPage/classic.txt` sulla scheda SD e riavviate la radio: l'intera schermata viene allora ridisegnata ogni volta, come prima della versione 0.7.4. Segnalatelo anche, con una foto. |
| Toccare non fa nulla. | Fate una pressione lunga sullo schermo. Verificate `TOUCH = ON` e la disposizione App mode. Durante il blocco in volo il tocco è disattivato. |
| Selettore a 6 posizioni: una posizione non fa nulla. | È la posizione già inserita: passate per un'altra, o usate l'interruttore `SIXPOS_APPLY`. |

> 🧭 **Metodo.** Guardate la barra superiore, leggete il messaggio, correggete la riga indicata, poi riavviate la radio. In caso di dubbio, tornate all'ultima copia del file che funzionava: l'editor conserva una cronologia delle vostre versioni.

## Sicurezza

EdgeTX Switcher è progettato per non lasciare mai un'uscita in uno stato sconosciuto.

- **Il file viene controllato prima di ogni azione.** Al minimo errore, nessuna uscita cambia.
- **Solo i pulsanti SW1–SW6 attivano una funzione** (o le posizioni del selettore a 6 posizioni), oltre al tocco delle caselle in modo tattile, se lo attivate. Mai un interruttore.
- **Durante il blocco in volo** non agiscono né i pulsanti, né il tocco, né i tasti del widget.
- **Un gruppo RADIO ha sempre un'uscita attiva.** La nuova uscita si accende prima che la vecchia si spenga.
- **Lo schermo mostra lo stato reale.** Un'uscita cambiata altrove nel modello viene subito ripristinata.
- **La radio non si avvia mai bloccata**, e disarmare sblocca sempre, anche se lo script incontra un errore. Se in volo il canale di armamento non è leggibile per un momento, la radio resta bloccata.
- **Se la radio si riavvia da sola in volo** (mancanza di corrente o blocco), EdgeTX riparte senza eseguire gli script Lua. Gli interruttori logici Sticky conservano il loro stato: le vostre funzioni restano come prima, ma i pulsanti SW1–SW6 e la loro visualizzazione non agiscono più. Atterrate, poi spegnete e riaccendete la radio.

> ⚠️ **Precauzioni**
>
> - Togliete le eliche prima di provare impostazioni che riguardano il gas.
> - Tenete l'armamento su un interruttore fisico della radio.
> - Dopo ogni modifica, controllate ogni pulsante, pagina per pagina.
> - Conservate una copia del file fuori dalla radio.

### Il carico sulla radio

EdgeTX Switcher è fatto per restare leggero, anche sulle radio meno potenti:

- EdgeTX calcola e invia i canali in un compito prioritario; gli script Lua vengono sempre dopo. EdgeTX Switcher non può quindi ritardare i comandi di volo.
- Lo schermo viene ridisegnato solo dove qualcosa cambia. Venti volte al secondo, lo script usa circa 580 istruzioni Lua e la visualizzazione circa 300, su un limite di 20.000 fissato da EdgeTX. Premere un pulsante ne richiede circa 5.000, e cambiare pagina 14.000 al massimo. Con dodici canali controllati dalla telemetria, il massimo, lo script arriva a 3.000. Queste cifre sono misurate sul banco di prova, con il codice reale dello script.
- Con il firmware EdgeTX 2.12.5 compilato per computer, la visualizzazione della radio richiede circa metà del lavoro che richiedeva con la versione 0.7.3, per la stessa immagine.
- Il file di impostazioni viene letto a piccoli pezzi all'avvio, poi le parti usate solo per leggerlo vengono liberate dalla memoria.

Per vedere il carico reale sulla vostra radio, aprite la schermata **Statistics** del menu principale, pagina **DEBUG**: **Tmix max** è il calcolo più lungo dei canali e **Lua scripts** dà la durata più lunga degli script. Azzerate i valori in questa pagina, usate la radio a terra per qualche minuto cambiando pagina, poi rileggeteli.

## Radio compatibili

EdgeTX Switcher si adatta da solo alle dimensioni dello schermo, ai caratteri e ai LED della radio. Lo stesso file dà la stessa schermata su ogni radio.

![Le stesse impostazioni su quattro dimensioni di schermo](../img/radios.png)

| Radio | Schermo | Da fare | Stato |
| --- | --- | --- | --- |
| RadioMaster TX15 MAX | 480 × 320 | Nulla | ✅ Provata sulla radio |
| RadioMaster TX15, GX15 | 480 × 320 | Nulla | Prevista, non ancora provata |
| RadioMaster TX16S MK3 | 800 × 480 | Nulla | Prevista, non ancora provata |
| RadioMaster GX10 | 320 × 240 | Nulla (EdgeTX successivo a 2.12.5) | Prevista, non ancora provata |
| Jumper T15 Pro, T15-H7, T22 | 480 × 320 | Nulla | Prevista, non ancora provata |
| Jumper T18H7 | 480 × 272 | Nulla | Prevista, non ancora provata |
| HelloRadioSky V15 | 480 × 272 | Nulla | Prevista, non ancora provata |
| HelloRadioSky V12 | 320 × 240 | Nulla | Prevista, non ancora provata |
| FlySky ST16 | 480 × 320 | Nulla | Prevista, non ancora provata |
| Jumper T15 | 480 × 320 | Pulsanti su **Toggle**: i loro LED non si possono comandare. | Prevista, non ancora provata |
| FlySky PA01 | 320 × 240 | Quattro pulsanti: `BUTTONS = SW1 SW2 SW3 SW4 - -` | Prevista, non ancora provata |
| RadioMaster TX16S MK II e MK I, Jumper T16 e T18 | 480 × 272 | Selettore a 6 posizioni: `SIXPOS = 6POS` | ⚠️ Sperimentale: mai provato su una radio reale |

«Prevista, non ancora provata»: la radio è presa in considerazione (dimensioni dello schermo, caratteri, LED, pulsanti) e controllata sul banco di prova, ma nessuno l'ha ancora provata davvero. Fate una prova completa a terra, senza eliche, prima di volare.

| Non supportate | Motivo |
| --- | --- |
| Radio con schermo monocromatico (Boxer, Zorro, TX12, Pocket, MT12…) | Il widget richiede uno schermo a colori. |
| Radio a colori senza pulsanti funzione né selettore a 6 posizioni (FlySky NV14, EL18…) | Non ci sono pulsanti da trasformare in pagine di pulsanti. |

Il modo tattile richiede una radio con schermo tattile (TX15, TX16S, T18…). Su uno schermo largo 320 px, preferite al massimo tre colonne e testi brevi.

## Glossario

| Termine | Definizione |
| --- | --- |
| 2POS | Tipo di pulsante che cambia posizione a ogni pressione. |
| Selettore a 6 posizioni | Sei tasti luminosi, di cui uno solo premuto alla volta (TX16S MK II, T16, T18). |
| App mode | Disposizione di una vista EdgeTX: un solo widget su tutto lo schermo, senza la barra superiore di EdgeTX né i trim. |
| Schermo intero | Stato di un widget che riceve i tocchi e i tasti della radio. Si raggiunge con una pressione lunga. |
| Barra superiore | Fascia in alto sullo schermo: stato della radio, ora, widget della barra. |
| Modo tattile | Opzione di EdgeTX Switcher che permette di toccare le caselle sullo schermo. |
| Variabile globale | Numero del modello, da GV1 a GV15, letto dai mix. |
| Gruppo | Pulsanti consecutivi che formano una sola impostazione: solo uno è acceso alla volta. |
| Indicatore di gruppo | Casella quadrata a sinistra di una riga: numero del pulsante attivo del gruppo. |
| Interruttore logico | Interruttore virtuale del modello, da L01 a L64. |
| Canale | Segnale inviato al drone, da CH1 a CH32. |
| Motore | Lo script `swpage.lua`. Legge i pulsanti e comanda uscite, LED e annunci. |
| Menu Footer | Riga di pulsanti comune a tutte le pagine, mostrata finché si tiene il suo interruttore. |
| Pulsante MOMENTARY | Pulsante del menu Footer che dà un breve impulso a ogni pressione. |
| Uscita | Ciò che un pulsante comanda: un interruttore logico o una variabile globale. |
| Pagina | Una serie di funzioni per i sei pulsanti. |
| Sensore | Valore ricevuto dal drone tramite telemetria, elencato in **Modello > Telemetry**. `FM` è il modo di volo. |
| Pulsante singolo | Pulsante fuori da ogni gruppo: ogni pressione lo accende o lo spegne. |
| Funzione speciale | Riga del modello che attiva un'azione. Una di esse avvia il motore. |
| Tabella di stato | Le caselle in fondo allo schermo, che mostrano lo stato dei canali. |
| Sticky | Tipo di interruttore logico che conserva il suo stato. È l'unico che uno script può comandare. |
| SwPage, SwPgNum, SwAudio | Nomi tecnici dei widget: la tabella dei pulsanti, l'indicatore di pagina e l'indicatore AUDIO ON / OFF. |
| Telemetria | Informazioni inviate dal drone alla radio. |
| Toggle | Tipo di pulsante acceso solo mentre è premuto. |
| Widget | Piccolo programma di visualizzazione posto in una zona dello schermo. |

## Segnalare un problema

Problemi, domande e idee si scrivono sulla pagina del progetto, su GitHub: [github.com/edgetx-switcher/edgetx-switcher.github.io/issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues). Serve un account GitHub gratuito. Scrivete in **inglese o francese**.

Indicate la radio, la sua versione di EdgeTX, la versione di EdgeTX Switcher (la mostra l'ingranaggio del menu Footer nel file fornito), che cosa avete fatto, che cosa vi aspettavate e che cosa è successo. Il messaggio mostrato dalla radio, il vostro file di impostazioni (`/SCRIPTS/SWPAGE/<model>.txt`) e una foto dello schermo aiutano molto. Nell'editor, ⚙️ > **Segnala un problema** copia per voi le informazioni utili.

Le segnalazioni sono pubbliche: non inserite nulla di personale.

## Cronologia delle versioni

La cronologia è tenuta in inglese: [Version history](../EN/MANUAL.md#version-history).

## Appendice: installazione a mano

Questa appendice serve solo a chi non vuole usare l'editor: l'editor fa da solo tutto ciò che segue.

Le immagini vengono da una radio 480 x 320. Le parole tra parentesi sono quelle di una radio in inglese. Su una radio senza schermo tattile, la rotella e il tasto ENTER sostituiscono il tocco.

### ① Copiare i file sulla scheda SD

Scaricate `EdgeTX-Switcher_v<version>.zip` dalla [pagina di download](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest). Decomprimete il pacchetto e copiatene il contenuto nella radice della scheda SD: le cartelle `SCRIPTS` e `WIDGETS` vanno a posto da sole. Sulla scheda i file conservano i loro nomi tecnici.

| File | Cartella della scheda SD |
| --- | --- |
| `swpage.lua` (il motore) | `/SCRIPTS/FUNCTIONS/` |
| `swlib.lua` e la cartella `LANG` | `/SCRIPTS/SWPAGE/` |
| il vostro file di impostazioni | `/SCRIPTS/SWPAGE/` |
| widget **SwPage** (i pulsanti e la tabella) | `/WIDGETS/SwPage/` |
| widget **SwPgNum** (l'indicatore di pagina) | `/WIDGETS/SwPgNum/` |
| widget **SwAudio** (l'indicatore AUDIO ON / OFF) | `/WIDGETS/SwAudio/` |

**Il file di impostazioni ha esattamente il nome del modello.** Per il modello «TinyWhoop» si chiama `TinyWhoop.txt`. Un esempio commentato è fornito in ogni lingua: `LANG/EN/MODEL_EXAMPLE.txt`, `LANG/FR/MODEL_EXAMPLE.txt`…

I file audio degli annunci (`.wav`) vanno nella cartella dei suoni della vostra lingua, per esempio `/SOUNDS/en/`.

### ② Preparare i pulsanti da SW1 a SW6

Toccate il logo EdgeTX, poi **Settaggi Modello** (Model Settings), e scendete fino a **Switch personalizzabili** (Customizable Switches). Impostate i sei pulsanti così:

| Impostazione | Valore |
| --- | --- |
| Tipo (Type) | **2POS** |
| Gruppo (Group) | **---** (nessuno) |
| Consenti sovrascrittura Lua (Allow Lua override), sotto il colore OFF | **attivo** |
| Consenti sovrascrittura Lua (Allow Lua override), sotto il colore ON | **attivo** |

In **Controlli Prevolo** (Pre-start Checks), parte **Switch** (Switches), toccate SW1–SW6 finché diventano bianchi. Altrimenti la radio si ferma su un avviso a ogni avvio: è EdgeTX Switcher a ripristinare lo stato dei pulsanti.

Su una radio con selettore a 6 posizioni, questo passo non serve.

### ③ Preparare gli interruttori logici

Ogni interruttore logico comandato da un pulsante si imposta così: funzione **Stcky** (Sticky), V1 e V2 su **---**, **Persistente** (Persistent) **attivo**. Le variabili globali non richiedono impostazioni.

Per il blocco in volo, aggiungete:

- l'interruttore logico **L60**: Stcky, V1 e V2 su **---**, **Persistente disattivato**;
- una funzione speciale: interruttore **L60**, azione **Disab. touch** (No Touch), attivata.

### ④ Avviare il motore

In **Settaggi Modello** (Model Settings), scheda **Funzioni speciali** (Special Functions), toccate **+**, scegliete una riga libera e compilatela:

| Trigger | Funzione (Function) | Valore (Value) | Ripeti (Repeat) | Abilita (Enable) |
| --- | --- | --- | --- | --- |
| **ON** | **Script Lua** (Lua Script) | **swpage** | **On** | **attivo** |

![A sinistra, la funzione speciale; a destra, i sei pulsanti del passo ②](img/install_model.png)

### ⑤ Mettere i widget

Riservate uno schermo ai pulsanti: gli altri vostri schermi non cambiano.

![Il menu Settaggi Schermo, poi la scheda + e il pulsante Agg. Schermo](img/install_screen1.png)

- **1** e **2**: toccate il logo EdgeTX, in alto a sinistra, poi **Settaggi Schermo** (UI Setup).
- **3** e **4**: toccate la scheda **+**, poi **Agg. Schermo** (Add Screen). Si aprono le impostazioni del nuovo schermo.

![La disposizione Full screen, poi le tre impostazioni da spegnere](img/install_screen2.png)

- **5**: toccate il disegno accanto a **Layout** e scegliete **Full screen**.
- **6**: spegnete **Modo di volo** (Flight mode), **Sliders** e **Trims**. Lasciate **Barra sup.** (Top bar) attiva.
- **7**: toccate **Configura widget** (Setup widgets), poi il riquadro.

![Il widget SwPage, poi la scheda della barra superiore](img/install_screen3.png)

- **8**: scegliete **SwPage**. Toccate il logo EdgeTX per tornare alle impostazioni.
- **9** e **10**: toccate la prima scheda, **Interfaccia utente** (Top Bar), poi **Configura widget**.

![Una casella libera della barra, poi il widget SwPgNum](img/install_bar.png)

- **11**: toccate una casella libera. Se la radio propone «Rimuovi widget» (Remove widget), la casella è occupata, anche se sembra vuota: provate la successiva.
- **12**: scegliete **SwPgNum**, l'indicatore di pagina. Fate lo stesso con **SwAudio** in un'altra casella se il vostro file ha una riga `MUTE`: mostra quando gli annunci sono silenziati.

Tornate allo schermo principale e scorrete fino al nuovo schermo (o tasto PAGE).

![I pulsanti, con i due indicatori nella barra superiore](img/install_done.png)

### ⑥ Liberare i trim usati

Un trim che cambia pagina o mostra il menu Footer non deve più spostare il suo stick. Nei **modi di volo** del modello, disattivate ognuno di questi trim. EdgeTX Switcher potrà ancora usarli.

> ⚠️ Il trim disattivato non regola più il suo stick. Su un drone FPV (Betaflight, iNav) i trim non si usano in volo: non cambia nulla. Su un aereo, un aliante o un elicottero, non usate i trim degli stick per EdgeTX Switcher.
