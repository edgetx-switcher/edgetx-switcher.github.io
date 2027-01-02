# EdgeTX Switcher Config — Manuale dell'editor

Versione 0.26.2

> Questo manuale è stato tradotto con l’aiuto dell’IA e non è stato rivisto da un madrelingua. In caso di dubbio fanno fede i manuali in [inglese](../EN/EDITOR.md) e in [francese](../FR/EDITOR.md). I nomi dei menu di EdgeTX restano in inglese. Le immagini mostrano l’editor in inglese.

**Regolate EdgeTX Switcher vedendo lo schermo della vostra radio.** EdgeTX Switcher Config lavora su un progetto: una copia dei file della vostra radio, conservata sul vostro dispositivo. Modificate la configurazione, il modello EdgeTX e le impostazioni della radio con un clic; l'editor salva tutto insieme, poi lo scrive nella radio. Può anche installare lo script e completare il modello EdgeTX. Funziona su computer e su telefono, senza connessione a Internet.

**I vostri file e le vostre impostazioni non lasciano mai il vostro dispositivo. Nulla viene inviato su Internet.** L'editor funziona interamente senza connessione, anche in modalità aereo. Prima di scrivere legge solo il numero della sua ultima versione, per aggiornarsi se occorre.

**Indice**

1. [In breve](#in-breve)
2. [Installare l'editor](#installare-leditor)
3. [Primi passi](#primi-passi)
4. [Modo TEST](#modo-test)
5. [Modo EDIT](#modo-edit)
6. [Annunci](#annunci)
7. [Il modo tattile e la barra superiore](#il-modo-tattile-e-la-barra-superiore)
8. [Radio con selettore a 6 posizioni](#radio-con-selettore-a-6-posizioni)
9. [Controllare](#controllare)
10. [Il progetto](#il-progetto)
11. [Il menu Progetto](#il-menu-progetto)
12. [Salvare o esportare](#salvare-o-esportare)
13. [Il modello EdgeTX](#il-modello-edgetx)
14. [Collegare un comando a un bisogno](#collegare-un-comando-a-un-bisogno)
15. [Collegare i pulsanti ai canali](#collegare-i-pulsanti-ai-canali)
16. [Il controllo a terra](#il-controllo-a-terra)
17. [Leggere un modello EdgeTX completo](#leggere-un-modello-edgetx-completo)
18. [Profili pronti](#profili-pronti)
19. [Cronologie](#cronologie)
20. [Il registro](#il-registro)
21. [Uscire](#uscire)
22. [Impostazioni dello strumento](#impostazioni-dello-strumento)
23. [Scorciatoie da tastiera](#scorciatoie-da-tastiera)
24. [Aggiornare, disinstallare](#aggiornare-disinstallare)
25. [Domande frequenti](#domande-frequenti)
26. [Segnalare un problema](#segnalare-un-problema)
27. [Cronologia delle versioni](#cronologia-delle-versioni)

## In breve

| | |
| --- | --- |
| 👀 **Si vede il risultato** | L'anteprima riproduce lo schermo della radio pixel per pixel, con gli stessi caratteri e la stessa disposizione. |
| 🎮 **Si prova prima di volare** | In modo TEST, pulsanti, pagine, menu Footer, blocco e modo tattile reagiscono come sulla radio, annunci vocali compresi. |
| ✅ **Si salva senza errori** | Il file viene controllato esattamente come sulla radio, con gli stessi messaggi. Anche il modello EdgeTX viene controllato. |
| 💾 **Tutto va insieme** | L'editor lavora su un progetto, una copia dei file della radio: EdgeTX Switcher, la sua configurazione, il modello EdgeTX, le impostazioni della radio e i file usati vengono letti, salvati e copiati insieme, mai a metà. |
| 🧩 **L'installazione è fatta per voi** | Pulsanti SW1–SW6, interruttori logici, funzioni speciali, schermo dei pulsanti e barra superiore vengono impostati dall'editor, senza toccare ciò che avete impostato a mano. |
| 🔌 **Un comando, un bisogno** | Collegate un interruttore ad «Arm», «Modo di volo» o «Flap» con un cavo; l'editor scrive gli interruttori logici e i canali. |
| 🔗 **I pulsanti sono collegati ai canali** | L'editor dice che cosa invia ogni pulsante, scrive i mix per voi e dà gli intervalli da inserire nel controllore di volo. |
| 🛬 **Si controlla a terra con un foglio** | Tutto ciò che fa il modello, riga per riga, con i valori attesi e caselle da spuntare. |
| 🕒 **Non si perde nulla** | Ogni apertura e ogni salvataggio conserva una versione datata; un registro conserva ogni messaggio. |
| 📝 **Il file resta vostro** | Cambiano solo le righe modificate; i vostri commenti vengono conservati. |

L'editor è facoltativo: il file di impostazioni resta testo semplice, che qualsiasi editor di testo può modificare. Tutto funziona in locale, sul vostro dispositivo.

## Installare l'editor

> 🔒 **I vostri file e le vostre impostazioni non lasciano mai il vostro dispositivo. Nulla viene inviato su Internet.**
> L'editor si installa una volta, poi funziona senza connessione, anche in modalità aereo.

Quando il browser lo propone, la pagina iniziale mostra anche il pulsante **Installa l’app**.

Due modi di installarlo, a vostra scelta:

| | |
| --- | --- |
| 🌐 **Dalla pagina dell'editor** (il più semplice) | Un indirizzo Internet viene usato **una sola volta**, per ottenere l'editor, come un download. Poi si apre dalla sua icona, senza Internet. I vostri file non passano mai su Internet. |
| 📦 **Dal file zip** (100% offline) | Per non usare mai un indirizzo Internet: scaricate `EdgeTX-Switcher-Config-App.zip` una volta, e tutto il resto avviene sul vostro computer. |

**Indirizzo dell'editor:** [https://edgetx-switcher.github.io/](https://edgetx-switcher.github.io/)  
**Provare subito, senza installare nulla:** [https://edgetx-switcher.github.io/#demo](https://edgetx-switcher.github.io/#demo) apre l'esempio in TEST.  
Completamente offline: `EdgeTX-Switcher-Config-App.zip` nella [pagina di download](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest).

**Quale dispositivo avete?** Seguite la parte corrispondente, qui sotto.

| Dispositivo | Parte da seguire |
| --- | --- |
| 🤖 Telefono o tablet **Android** | «Telefono o tablet Android» |
| 📱 **iPhone** o **iPad** | «iPhone o iPad» |
| 🪟 Computer **Windows**, 🍎 **Mac** o 🐧 **Linux** | «Computer: dalla pagina dell'editor» o «Computer: 100% offline» |

Browser consigliato: **Google Chrome** o **Microsoft Edge**. Sono gli unici che scrivono direttamente sulla scheda SD della radio. Anche gli altri funzionano, ma non danno accesso alle cartelle (vedere [Senza accesso alle cartelle](#senza-accesso-alle-cartelle)).

I nomi dei menu possono variare leggermente secondo la versione del browser.

> ⚠️ **Avete aperto la pagina da Facebook, Messenger o un'altra app?** Da lì l'editor non può essere installato. Toccate **⋮**, poi **Apri in un browser esterno**, oppure copiate l'indirizzo in Chrome (Safari su iPhone).

### Telefono o tablet Android

1. Aprite **Chrome** e digitate l'indirizzo dell'editor.
   ➜ Compare l'editor.
2. Toccate il menu **⋮** (tre puntini, in alto a destra).
3. Toccate **Install app** (o **Add to Home screen**), poi **Install**.
   ➜ L'icona **Switcher Config** compare nella schermata Home.

![Installare l'editor su Android](../EN/img/install_android.jpg)

È tutto. D'ora in poi aprite l'editor toccando la sua icona: si apre a schermo intero e funziona senza Internet.

Sul telefono, le copie complete e le schede arrivano nella cartella **Download**.

**Senza indirizzo Internet:** copiate `index.html` sul telefono, per esempio in Downloads, poi apritelo con Chrome dal gestore dei file.

**Più spazio per lo schermo della radio:**
- il pulsante **⛶ Full screen**, nella barra superiore, nasconde la barra degli indirizzi del browser e la barra del telefono; lo stesso pulsante (o il gesto Indietro) ne esce;
- le schede **Globale · Footer · Stato** si vedono solo quando la pagina è in cima: scompaiono appena scorrete in giù di qualche pixel e tornano quando risalite in cima; la barra superiore resta sempre visibile;
- la barra tiene solo i pulsanti di azione, che se ne dividono la larghezza, anche con testo grande: il modello, la sua cartella e il suo stato (salvato o no) sono su una riga subito sotto la barra, lingua, documentazione, registro e impostazioni dello strumento sono dietro l'ingranaggio ⚙️; un punto arancione su **Salva · Esporta** indica modifiche non salvate;
- gli aiuti lunghi sono riassunti in poche parole seguite da un **?**: toccatelo per leggere tutto l'aiuto.

**Accesso al progetto su Android.** Chrome su Android richiede di nuovo l'accesso alla cartella del progetto a ogni apertura dell'editor: è una regola di sicurezza del browser, che l'editor non può togliere. Perciò, nella pagina iniziale, un tocco su **Riprendi** autorizza la cartella e riapre il vostro lavoro: il modello, la sua immagine di sfondo e le modifiche non ancora salvate.

Un dito sui tasti SW1–SW6 fa scorrere la pagina, come altrove. Una pressione lunga su un tasto lo copia comunque.

![L'editor su un telefono](../EN/img/editor_phone.jpg)

### iPhone o iPad

1. Aprite **Safari** e digitate l'indirizzo dell'editor.
   ➜ Compare l'editor.
2. Toccate il pulsante **Share** (un quadrato con una freccia verso l'alto).
3. Toccate **Add to Home Screen**, poi **Aggiungi**.
   ➜ L'icona **Switcher Config** compare nella schermata Home.

![Installare l'editor su iPhone o iPad](../EN/img/install_iphone.jpg)

È tutto. D'ora in poi aprite l'editor toccando la sua icona.

Su iPhone e iPad il browser non dà accesso alle cartelle: l'editor conserva i vostri progetti nell'applicazione. Per scrivere un progetto nella radio, fate una **Copia completa (.tar.gz)**, poi copiatene il contenuto sulla scheda SD con un computer (vedere [Senza accesso alle cartelle](#senza-accesso-alle-cartelle)).

Su iPhone e iPad funziona solo la pagina dell'editor: questi dispositivi non aprono l'editor da un file. Non è ancora stato provato su un iPhone o iPad reale; se qualcosa non funziona, segnalatelo.

### Computer: dalla pagina dell'editor

1. Aprite **Chrome** o **Edge** e digitate l'indirizzo dell'editor.
   ➜ Compare l'editor.
2. Fate clic su **Installa l’app**, in alto nell'editor, o sulla piccola icona di installazione a destra della barra degli indirizzi.
3. Confermate con **Install**.
   ➜ L'editor si apre in una sua finestra, e la sua icona compare nel menu Start, nel Dock o sul desktop.

![Installare l'editor su un computer](../EN/img/install_desktop.jpg)

È tutto. D'ora in poi aprite l'editor dalla sua icona, con o senza Internet. Ricorda le vostre impostazioni, la cartella della scheda SD e le vostre destinazioni.

Su un Mac può installarlo anche Safari (menu **File** > **Add to Dock**), ma solo Chrome ed Edge scrivono direttamente sulla scheda SD.

### Computer: 100% offline

1. **Estraete** `EdgeTX-Switcher-Config-App.zip`:
   - **Windows**: clic destro sul file zip > **Extract All…**, poi aprite la nuova cartella;
   - **Mac**: doppio clic sul file zip: accanto compare una cartella.
2. **Avviate l'editor:**
   - **Windows**: doppio clic su **Start EdgeTX Switcher Config (Windows).bat**.
     Se Windows mostra «Windows protected your PC» (PC protetto da Windows), fate clic su **More info**, poi su **Run anyway**. Questo messaggio compare perché il file è gratuito e non firmato da un'azienda; avvia soltanto l'editor su questo computer.
   - **Mac**: clic destro su **Start EdgeTX Switcher Config (Mac).command**, poi **Apri** (solo la prima volta). Se il Mac rifiuta ancora, aprite **System Settings** > **Privacy & Security**, poi fate clic su **Open Anyway**. Serve Python 3: se manca, la finestra lo dice; usate allora la pagina dell'editor.
   - **Linux**: eseguite `start-linux.sh` (serve Python 3).
   ➜ Si apre una piccola finestra nera: lasciatela aperta. L'editor si apre poi in Chrome o Edge.
3. Fate clic su **Installa l’app**, in alto nell'editor, poi su **Install**.
   ➜ L'editor si apre in una sua finestra, e la sua icona compare nel menu Start, nel Dock o sul desktop.

![L'avviso di Windows al primo avvio](../EN/img/install_smartscreen.jpg)

È tutto. D'ora in poi aprite l'editor dalla sua icona: la finestra nera non serve più. Il piccolo server del programma di avvio è raggiungibile solo da questo computer.

### Controllare che nulla passi su Internet

Dopo l'installazione, spegnete il Wi-Fi (o attivate la modalità aereo), poi aprite l'editor dalla sua icona: funziona normalmente. L'editor non usa alcun servizio online: niente statistiche, pubblicità o account. L'unica cosa che legge su Internet è il numero della sua ultima versione, prima di ogni scrittura, per restare aggiornato. Il sito che ospita la pagina dell'editor vede solo che la pagina è stata aperta, come qualsiasi pagina; non vede mai i vostri file. La pagina Annunci scarica anche il suo motore vocale, una sola volta e su vostra richiesta; i vostri annunci non vengono inviati.

### Senza installare nulla

Su un computer, un doppio clic su `index.html` apre l'editor nel browser. È comodo per una prova. In questo caso, il browser richiede ogni volta l'accesso alla cartella del progetto.

### Se l'installazione non funziona

- **Non vedo «Installa l’app».** Usate Chrome o Edge (Safari su iPhone e iPad). Su Android, guardate nel menu **⋮**. L'editor potrebbe essere già installato: cercate la sua icona.
- **Il file .bat dice di estrarre lo zip.** Lo zip non è stato estratto: clic destro sul file zip > **Extract All…**, poi avviate il file .bat dalla nuova cartella.
- **Ho chiuso la finestra nera.** L'app installata funziona senza. Prima dell'installazione, riavviate semplicemente il programma di avvio.
- **Il programma di avvio dice che la porta è già occupata.** Un altro programma usa la porta 8765. Chiudetelo, poi riavviate il programma di avvio.

## Primi passi

**Un progetto è una copia di lavoro dei file della vostra radio, conservata sul vostro dispositivo.** Riunisce tre cose che vanno sempre insieme: la struttura della scheda SD, il modello EdgeTX e la configurazione EdgeTX Switcher. Lavorate sul progetto, poi lo scrivete nella radio. L'editor non lavora mai direttamente nella radio.

La prima volta, toccate **Nuovo progetto**:

| Passo | |
| --- | --- |
| **1. Struttura di partenza** | La radio collegata via USB, una cartella del dispositivo (la struttura di Companion, una copia della scheda SD) o una copia completa. L'editor verifica che sia davvero la struttura di una radio. Non vi viene cambiato nulla. |
| **2. Modello e configurazione** | Il modello EdgeTX: viene proposto quello scelto sulla radio; **Nuovo modello…** ne crea uno. La sua configurazione: tenete quella della struttura, oppure sostituitela con un profilo (quad, tinywhoop, aereo, aliante, elicottero, auto…) o con impostazioni vuote. |
| **3. Cartella del progetto** | Una cartella vuota di questo dispositivo: potete crearne una nella finestra che si apre. Una cartella che contiene già dei file, o la radice di un disco o di una scheda, viene rifiutata. |

I passi si fanno uno dopo l'altro; **Cambia** torna a un passo già fatto. **Crea il progetto** copia poi i file, li rilegge e li confronta. Registri, schermate, firmware e voci delle altre lingue restano fuori.

Avete già la struttura di una radio in una cartella di questo dispositivo, per esempio quella di Companion? **Apri un progetto** la apre così com'è.

![La schermata iniziale dell'editor](../EN/img/editor_home.jpg)

![Nuovo progetto](../EN/img/editor_steps.jpg)

**Le volte successive.** Un grande pulsante **Riprendi** mostra il modello e la data: riapre tutto, comprese le modifiche non ancora salvate. Sotto, **Cartella del progetto** mostra dov'è il progetto, e **Cambia** ne apre un altro.

**Il percorso della cartella.** Un browser dà all'editor solo il nome di una cartella, mai il suo percorso. Su un computer, toccate la matita accanto alla cartella e incollate una volta il suo percorso completo: l'editor controlla che porti a quella cartella, lo conserva su questo dispositivo e lo mostra ovunque. Un simbolo distingue la radice di una scheda o di un disco da una semplice cartella.

![Riprendi](../EN/img/editor_resume.jpg)

**Su cosa state lavorando.** Il modello, il progetto e la scritta «salvato» o «non salvato» sono sempre visibili, nella pagina Pulsanti e nella pagina Modello: accanto al nome nella barra in alto, o su una riga subito sotto su un telefono e in una finestra stretta. Toccate questa riga per aprire il menu **Progetto**.

Più tardi, tutto si trova nei due menu della barra in alto, **Progetto** e **Salva · Esporta**, gli stessi nella pagina Pulsanti e nella pagina Modello. Una copia completa trascinata sulla pagina diventa il punto di partenza di un nuovo progetto; un file da solo non si apre, perché va con il suo modello e la sua struttura. Al primo avvio, una breve visita guidata presenta lo schermo; si può rivedere dalle impostazioni dello strumento.

Per raggiungere la scheda SD, collegate la radio via USB e scegliete sulla radio il modo **USB Storage**: la scheda appare come una chiavetta USB.

**Un progetto non è mai nella radice di una scheda o di un disco.** È una cartella del vostro dispositivo. Se scegliete la radio stessa, l'editor propone di farne un nuovo progetto. Controlla anche che la cartella scelta sia davvero la struttura di una radio (file `edgetx.sdcard.version`, cartelle `MODELS`, `SCRIPTS`…); altrimenti la rifiuta e lo dice. Vedere [Il progetto](#il-progetto).

**La schermata di lavoro** si legge da sinistra a destra:

- a sinistra, le **pagine** in miniatura;
- al centro, i **tasti** della radio e lo **schermo** della radio;
- a destra, le schede **Globale**, **Footer**, **Stato** (e **Barra** in modo tattile), poi le **impostazioni** dell'elemento scelto.

Su un telefono o in una finestra stretta, queste schede (**Globale**, **Footer**, **Stato**, **Barra**) stanno sopra le pagine.

La **radio** è riconosciuta da sola quando aprite un progetto. Per sceglierne un'altra, fate clic sul suo nome, sotto il nome del file (o ⚙️ > 🔧 > **Radio e dimensioni di schermo**): ogni radio ha la sua riga, anche quando due radio hanno lo stesso schermo. L'anteprima prende le dimensioni del suo schermo, e i tasti prendono la forma dei suoi pulsanti quando è nota ([dettagli](#impostazioni-dello-strumento)).

Ogni impostazione ha un aiuto di una frase dietro un piccolo **?**, con un collegamento alla parte del manuale. **Testo grande** (testo grande) e l'aiuto sempre visibile si attivano nelle impostazioni dello strumento.

## Modo TEST

Il file si apre in modo **TEST** (in verde). Nell'anteprima, un distintivo verde **T** in alto a sinistra nella barra superiore, al posto del logo EdgeTX della radio, ricorda il modo; in EDIT lampeggia una **E** rossa. Il resto della barra resta visibile. Lo schermo reagisce come quello della radio: provate le vostre impostazioni prima di copiarle.

![Modo TEST](../EN/img/editor_simulation.jpg)

| Per… | Fate… |
| --- | --- |
| Premere un pulsante | Clic sul suo tasto o sulla sua casella, oppure premete da 1 a 6 sulla tastiera. |
| Cambiare pagina | Clic sulle frecce sotto lo schermo, oppure usate ← e → sulla tastiera. |
| Mostrare il menu Footer | Attivate l'interruttore **Footer** (il nome di ogni interruttore è scritto appena sopra). |
| Sentire gli annunci | Attivate l'interruttore **Audio**. Gli annunci sono quelli dei pulsanti e delle pagine; i nomi della tabella di stato sono testi, sulla radio come qui, e non vengono pronunciati. Quelli delle funzioni Play track e degli [script Lua del modello](#gli-script-lua-del-modello) si sentono sempre: anche sulla radio l'interruttore `MUTE` non li toglie. |
| Sentire e vedere i bip | Guardate l'altoparlante **Bip**, a destra di **Armato**: si accende a ogni bip della radio (vedere [sotto](#i-bip)). |
| Guidare la prova con la radio vera | Collegatela via USB, in modo Joystick (vedere [sotto](#la-radio-vera)). |
| Provare il blocco in volo | Attivate l'interruttore **Armato**. Se il lucchetto è chiuso, compare LOCKED e i pulsanti sono bloccati; se solo i trim cambiano pagina, le frecce non la cambiano più. |
| Cambiare la tabella di stato | Trascinate gli intervalli dei canali sotto lo schermo (o ← e → quando un intervallo è selezionato). |
| Muovere uno stick | Trascinate il suo disegno sotto lo schermo, se la radio ha LED intorno agli stick (vedere [sotto](#gli-stick-e-i-loro-led)), o usate la parte **TEST** della pagina **Modello**. |
| Simulare la risposta del drone | In **Telemetria simulata** (con la [conferma tramite telemetria](#conferma-tramite-telemetria) attiva), toccate un canale perché il drone non lo confermi più. |
| Tornare allo stato iniziale | Clic su **Azzera**. |

Sotto ogni tasto è mostrato il testo della sua casella, come sulla radio.

**Si prova una sola radio.** Quando l'insieme ha un modello EdgeTX, questo modo e la parte **TEST** della pagina **Modello** mostrano la stessa radio: armamento, canali, menu Footer, suono, pagina corrente, pulsanti premuti e trim sono uguali dalle due parti. I canali sono calcolati dal modello come sarà dopo il salvataggio.

- **Armato** e gli intervalli dei canali muovono i comandi del modello: per armare un modello che richiede SE in basso, SF premuto e gas a zero, l'editor fa questi movimenti, e la pagina Modello mostra SE in basso.
- Quando un canale è comandato da un pulsante di EdgeTX Switcher, il suo intervallo preme quel pulsante.
- Quando nessun comando può dare il valore richiesto, il canale viene **forzato**: è scritto sotto l'intervallo e nella pagina Modello, finché il modello non lo cambia o fino a **Azzera**.

Senza modello EdgeTX, l'interruttore **Armato** e gli intervalli agiscono solo sullo schermo.

Fate clic su **EDIT** per cambiare le impostazioni.

### Gli stick e i loro LED

Alcune radio hanno un anello di LED intorno a ogni stick. EdgeTX li accende con script Lua salvati in `/SCRIPTS/RGBLED/`, avviati dalle funzioni speciali **RGB leds** del modello o della radio: colore fisso, arcobaleno, punto in movimento, luce che segue lo stick…

![TEST: gli stick e i loro LED, ai due lati di Reset](../EN/img/editor_leds.jpg)

- **Pagina Pulsanti**: se la radio ha questi LED e il modello li usa, uno stick è disegnato a ogni lato di **Azzera**.
- **Pagina Modello**, parte **TEST**: i due stick sono sempre disegnati, con i loro trim; l'anello si accende se la radio ne ha uno.
- **Girano gli script veri**, quelli del progetto, 20 volte al secondo come sulla radio. Quando un pulsante attiva un'altra funzione speciale, la luce cambia subito. Se il progetto non ha questa cartella, l'editor usa gli script forniti con EdgeTX.
- **Muovere uno stick**: trascinate il suo disegno; al bordo dell'anello è a fine corsa. Doppio clic o doppio tocco: ritorno al centro. I cursori della pagina Modello e i canali seguono.
- Uno script che non è sulla scheda SD, o che si ferma per un errore, è indicato sotto gli stick.

Radio per cui EdgeTX dà la posizione dei LED: RadioMaster TX15, TX15 MAX, GX15, GX10, TX16S MK3, FlySky ST16. Su Jumper T15 Pro, T18-H7 e T22, EdgeTX comanda un solo colore per tutto: l'anello è uniforme. Gli anelli sono a volte opzionali: l'editor mostra ciò che chiede il modello, non ciò che è montato sulla vostra radio. I colori sono stati confrontati con quelli del firmware EdgeTX 2.12.5 compilato dai suoi sorgenti, su oltre 6000 cicli, con i 21 script di EdgeTX.

### I bip

L'altoparlante **Bip**, a destra dell'interruttore **Armato** nelle pagine Pulsanti e Modello, è grigio a riposo. Si accende una volta per bip: due lampi rapidi per un bip doppio, tre per uno triplo. Il bip si sente nello stesso momento, con il tono e la durata della radio.

| Che cosa fa bip | Dettagli |
| --- | --- |
| **Mix warning** (Warning 1, 2 o 3 di una riga di mix) | 1, 2 o 3 bip ogni 4 secondi finché la riga agisce |
| Funzioni **Play sound** | I 16 suoni di EdgeTX, con la loro ripetizione |
| **Trim** | A ogni passo, al centro e alla fine; un trim disattivato non fa bip |
| **Stick e potenziometri al centro** | Se sono scelti in **Center beep**, nelle impostazioni del modello sulla radio |
| **Timer** | Conto alla rovescia e fine; i timer corrono in TEST, e una zona **Timer** della barra superiore ne mostra il valore |

- **Perché questo bip?** Passate sopra l'altoparlante o toccatelo: viene spiegato l'ultimo bip, per esempio «mix warning, CH8 BUZZER (1 beep)».
- Quando il progetto ha un file vocale per un evento (`SYSTEM/midtrim.wav`, `mixwarn1.wav`, `timovr1.wav`…), la radio lo riproduce al posto del bip: anche l'editor.
- **Altoparlante barrato**: l'impostazione **Bip** della radio è su «nessuno» o su «solo avvisi» (parte **Impostazioni della radio**).
- Il suono si spegne nelle impostazioni dello strumento; l'altoparlante si accende comunque.
- Non simulati: gli avvisi della radio (batteria, telemetria persa, controlli all'accensione), il bip dei tasti e dello schermo, e le vibrazioni.

I bip e i timer sono stati confrontati con il firmware EdgeTX 2.12.5 compilato dai suoi sorgenti: oltre 340.000 bip identici, nello stesso istante.

### La radio vera

> ⚠️ **Sperimentale**: questo modo è recente. È stato provato con una RadioMaster TX15 MAX.

Collegata via USB, la vostra radio può guidare la prova: muovete i suoi stick e interruttori, e le pagine Pulsanti e Modello seguono. Non c'è nulla da installare.

1. Aprite il vostro modello nell'editor e scegliete **TEST**.
2. Collegate la radio, accesa, via USB. Sulla radio scegliete **USB Joystick (HID)**. Una radio ha un solo modo per collegamento: dopo il modo Storage, scollegatela e ricollegatela.
3. Sulla radio scegliete lo stesso modello, poi muovete uno stick. L'interruttore **Radio**, a destra di **Bip**, si attiva da solo e una riga verde indica la radio.

> ⚠️ **La radio continua a trasmettere.** Lasciate spento il drone o l'aereo, o togliete le eliche.

![TEST: guida la radio vera; un pulsante che la radio non segnala ha il numero punteggiato](../EN/img/editor_usb.jpg)

In questo modo una radio EdgeTX invia solo i suoi canali. Dal modello, l'editor trova i comandi che li producono:

| La radio invia | L'editor trova |
| --- | --- |
| **Da CH1 a CH8**: il loro valore, da −100 a +100 % | La posizione di stick e potenziometri, gli interruttori e i pulsanti che danno questo valore |
| **Da CH9 a CH32**: solo «sopra zero» o no | L'interruttore o il pulsante che porta il canale da un lato all'altro |
| Nient'altro: né la pagina mostrata, né la pressione di SW1–SW6, né i trim | Un pulsante o un interruttore si trova dal canale che cambia; se non ne cambia nessuno, si fa clic nell'editor |

- **Numero punteggiato** sotto un tasto: la radio non segnala questo pulsante, perché nessun valore ricevuto cambia quando viene premuto. Fate clic su di esso nell'editor.
- **Che cosa dice la radio di ogni comando**: è scritto sotto i potenziometri e gli interruttori della pagina **Modello**, e riassunto dietro **Dettagli**. Esempi: «reported only when it passes −90 % (CH12)» per un potenziometro usato solo come soglia, la cui posizione la radio non invia; «reported only with SF» per una combinazione; «non segnalato dalla radio» per un comando da cui non dipende alcun canale.
- **Menu Footer**: si apre anche nell'editor se il suo interruttore cambia un canale da solo. Altrimenti usate l'interruttore **Footer** dell'editor. I suoi pulsanti ◀ ▶ non cambiano alcun canale: la radio non li segnala.
- **Ultimo gesto ricevuto**: la riga verde dice che cosa l'editor ha appena trovato, per esempio «SE↓ + SF (CH5)». Quando più comandi danno lo stesso valore, sceglie il gesto più semplice.
- **Non ancora ricevuto**: su alcuni dispositivi un canale arriva solo dopo essersi mosso. Muovete una volta ogni stick e ogni interruttore.
- **Valore forzato**: nessun comando del modello dà il valore ricevuto. Verificate che la radio sia sullo stesso modello, con le stesse impostazioni.
- **Suoni**: la radio riproduce i suoi annunci e bip, e l'editor i suoi. Quando la radio è collegata, non viene riprodotto nulla per i comandi già mossi su di essa. Per silenziare l'editor, disattivate **Riproduci annunci e bip anche nell’editor** in **Dettagli**; l'altoparlante **Bip** si accende comunque.
- **Pagine**: un trim o un tasto che cambia pagina sulla radio non la cambia nell'editor, perché la radio non lo invia. Cambiatela nell'editor, con le frecce o i trim della pagina Modello. Quando l'editor riconosce un pulsante premuto sulla radio, mostra la pagina di questo pulsante.
- **Riprendere il comando**: disattivate l'interruttore **Radio**. Finché è attivo, un comando tenuto dalla radio non si può muovere nell'editor.

Serve Chrome o Edge su un computer, o Chrome 156 (o successivo) su Android. Su iPhone e iPad un browser non riceve la radio. Il joystick USB del modello deve essere in modo **Classic**, l'impostazione iniziale di EdgeTX.

Controllato con i rapporti USB calcolati dal firmware EdgeTX 2.12.5 compilato dai suoi sorgenti, letti come fanno Chrome su Windows e Chrome su Android: 216 gesti su un quad, un tiny whoop, un'ala volante, un aliante e un elicottero, tutti trovati.

## Modo EDIT

In modo **EDIT** (in rosso), fate clic su ciò che volete cambiare: le sue impostazioni si aprono a destra. L'anteprima segue ogni modifica. Sopra lo schermo e i tasti, il puntatore del mouse è una matita in EDIT e una mano in TEST. Questo interruttore è nella barra in alto, nello stesso posto di Scrittura / Lettura nella pagina Modello; su un telefono è **E** / **T**.

![Modo EDIT: impostazioni del pulsante SW2](../EN/img/editor_edit.jpg)

### Pagine

Fate clic su una pagina nella colonna di sinistra. A destra si impostano nome, titolo, numero di pulsanti per riga, indicatori di gruppo e suono. I pulsanti **Prima**, **Dopo**, **Duplica** e **Elimina** spostano, copiano o eliminano la pagina.

Quando aggiungete una seconda pagina e ancora nulla cambia pagina, l'editor aggiunge le due frecce al menu Footer (tenere SF, poi SW1 o SW6) e lo dice. Nessun trim viene mai usato senza che lo scegliate voi.

**Con il mouse o un dito**, trascinate una miniatura (con il dito: pressione lunga, poi trascinate):

- su un'altra pagina: le due pagine sono incorniciate in rosso, unite da una freccia ⇄; al rilascio l'editor propone di **scambiarle**, di **spostare soltanto** la pagina o di **duplicarla** dopo la pagina di destinazione;
- su **Aggiungi una pagina**: compare un **+** con «Duplica alla fine»; al rilascio la pagina viene copiata alla fine, senza domande;
- con **Ctrl** (Option su un Mac) compare un **+**: al rilascio l'editor propone subito di **duplicare** la pagina dopo quella di destinazione.

Quando il dito o il mouse si avvicina a un'estremità dell'elenco delle pagine, l'elenco scorre da solo, più in fretta vicino al bordo; si ferma appena vi allontanate. L'elenco resta dov'è quando cambiate qualcosa o si apre un'altra pagina.

La copia di una pagina non prende le uscite dei pulsanti (interruttori logici, variabili globali), che agirebbero due volte: impostatele sulla copia.

**Prendi pagine da…**, sotto l'elenco, copia pagine di un'altra configurazione (un file del progetto o un altro file). Spuntate le pagine: vengono dopo le vostre. Un'opzione prende anche le sue impostazioni generali, il suo menu Footer e la sua tabella di stato. Le uscite prendono numeri liberi qui e nel modello EdgeTX; i numeri cambiati vengono mostrati.

### Pulsanti

Fate clic su un tasto o su una casella dello schermo. Si impostano:

- il **testo mostrato** o un **pittogramma**;
- l'**annuncio**, da ascoltare con ▶ (vedere [Annunci](#annunci));
- **ciò che il pulsante comanda**: un interruttore logico o una variabile globale. Il numero proposto è libero nelle impostazioni e nel modello EdgeTX. Appena sotto, la riga **Canale** dice quale canale del modello comanda e il valore inviato, con un pulsante per sceglierlo o cambiarlo (vedere [Collegare i pulsanti ai canali](#collegare-i-pulsanti-ai-canali));
- i **colori** quando è acceso e quando è spento;
- il **lampeggio**, il testo quando è spento e lo stato all'accensione;
- una **finestra informativa**: un testo mostrato sopra a tutto a ogni pressione, mentre il pulsante agisce, con il numero di versione di EdgeTX Switcher in piccolo. La sua durata è nelle impostazioni generali (3 s predefiniti). In TEST compare come sulla radio. Nel file fornito l'ingranaggio del menu Footer ne ha una: è il modo semplice di vedere sulla radio la versione installata.

Per comandare la stessa funzione da due posti (due pagine, o una pagina e il menu Footer), date a due pulsanti fuori da ogni gruppo esattamente le stesse uscite: diventano **pulsanti collegati** e condividono un unico stato, in TEST come sulla radio.

### Gruppi

Sopra lo schermo, i tasti di uno stesso gruppo sono riuniti in una **bolla**. Due modi di fare un gruppo:

- **le maniglie**: quando il puntatore è sulla riga, o quando la bolla è scelta (toccate uno dei suoi tasti), compare una maniglia sottile a ogni estremità, bordo della riga compreso. Tiratela verso l'esterno per aggiungere un pulsante vicino, verso l'interno per toglierne uno (per esempio, la maniglia destra di un gruppo SW4–SW6 portata su SW5 lascia SW6 da solo). Su un telefono le maniglie stanno sotto la riga, unite al bordo della bolla da una sottile linea punteggiata;
- **una pressione lunga** su un tasto: attorno si riempie un anello. Una volta chiuso, toccate i tasti vicini per aggiungerli al gruppo o toglierli. Una **spunta verde** segna il tasto di partenza: toccatela, o premete Invio, per confermare. Esc annulla l'intero raggruppamento in corso.

Il tipo del gruppo, RADIO o EXCLUSIVE, si sceglie nelle sue impostazioni.

**L'impostazione appartiene al gruppo, il valore al pulsante.** Con il modello aperto, ciò che il gruppo comanda è scritto sulla sua bolla e il valore di ogni pulsante è scritto sotto di esso (60 %, 80 %, PIDMIN…). Toccate un valore per cambiarlo con un cursore; lo stesso cursore si trova nella parte dei collegamenti del modello. Quando il gruppo è una scelta (per esempio un profilo di regolazioni), non c'è cursore: la finestra propone i nomi, e il pulsante che aveva il nome scelto riceve l'altro; il nome si cambia nello stesso punto e il valore esatto è nelle impostazioni avanzate. Bastano i gesti sulla bolla:

- un pulsante **aggiunto** a un gruppo ne prende l'impostazione, con un valore proposto tra quelli già presenti;
- un pulsante **tolto** da un gruppo non comanda più nulla: la sua bolla è punteggiata, è pronto per essere collegato. Rimesso nel gruppo ritrova il suo valore, anche dopo la chiusura dell'editor: è conservato su questo dispositivo, non nel file;
- un pulsante **passato** da un gruppo a un altro lascia la vecchia impostazione e prende la nuova;
- i pulsanti singoli **riuniti** conservano ciò che comandavano; uno solo è attivo alla volta.

Un messaggio dice che cosa è cambiato; **Annulla** disfa il gesto in una volta, pulsanti e modello insieme. Un'impostazione fatta a mano in modo troppo particolare non viene modificata: il pulsante aggiunto resta libero, e viene detto.

### Menu Footer, tabella di stato e impostazioni generali

Le schede in cima alla colonna di destra aprono:

- **Footer** (menu Footer): i suoi pulsanti, i comandi che lo mostrano e la durata degli impulsi;
- **Stato** (tabella di stato): le sue caselle, i canali osservati, il testo di ogni valore e la conferma tramite telemetria;
- **Globale** (impostazioni generali): la lingua, i comandi che cambiano pagina, gli annunci, i colori, il blocco in volo, il modo tattile e il selettore a 6 posizioni.

Nelle impostazioni generali e nella tabella di stato, i tasti della pagina corrente restano visibili con le loro bolle, come per il menu Footer. Toccatene uno per modificarlo: si apre la sua pagina, con quel tasto scelto. Solo l'interruttore **Footer**, sopra i tasti (o il comando che lo mostra), mostra o nasconde questo menu nell'anteprima: cambiare scheda o pagina non lo cambia.

Un collegamento **Valore predefinito** riporta un'impostazione al suo valore originale.

### Conferma tramite telemetria

Il drone può confermare che lo stato richiesto è davvero il suo: compare una piccola spunta verde nella casella della tabella di stato, o una piccola croce rossa con un annuncio se non lo conferma. Il principio, ciò che il drone può confermare e ciò che serve sul drone e per ELRS sono descritti nel manuale dello script, parte [Conferma tramite telemetria](MANUAL.md#conferma-tramite-telemetria).

![Scheda Status: conferma tramite telemetria](../EN/img/editor_telemetry.jpg)

Nella scheda **Stato** attivate **Controlla lo stato reale del drone**. L'editor riconosce l'armamento e il modo di volo dalle vostre caselle e dal blocco, e ne prepara il controllo. Poi impostate, se occorre:

- l'**annuncio di errore comune**: «Telemetry failure» in inglese, fornito, o uno vostro;
- il **tempo comune**: il tempo dato al drone per rispondere, da 0.5 a 20 secondi (5 secondi all'inizio);
- per **ogni canale controllato**: la risposta attesa per ogni valore (Armed, Disarmed, modo Angle…), un annuncio e un tempo propri, e il sensore da leggere. `FM` dà il modo di volo; un altro sensore del drone dà un numero. I sensori del **collegamento radio** (`RQly`, `TPWR`, `1RSS`…) sono a parte nell'elenco: non dicono nulla del drone;
- **Aggiungi un canale…**: si può controllare anche un canale senza casella; l'annuncio è allora l'unico segno.

Le stesse impostazioni sono anche in ogni casella, sotto i suoi valori. Quando cambia un valore o il canale della casella, il controllo segue. Se non si può controllare nulla (modo tartaruga, buzzer, potenza video o modo PIT con Betaflight), l'editor lo dice.

Perché il modo di volo arrivi più spesso con Betaflight, disattivate le misure che non usate. Nella sua CLI: `set telemetry_disabled_pitch = ON`, `set telemetry_disabled_roll = ON`, `set telemetry_disabled_heading = ON`, `set telemetry_disabled_altitude = ON`, poi `save`.

Quando nel modello EdgeTX manca il sensore `FM`, viene aggiunto al salvataggio, come le altre impostazioni di cui EdgeTX Switcher ha bisogno.

**In TEST** un drone è simulato sotto lo schermo e nella parte TEST della pagina Modello: acceso o spento, e per ogni canale controllato conferma o non conferma. Tempo, croce e annuncio sono quelli della radio.

### Copiare un pulsante o una casella

Un pulsante si può copiare su un altro tasto, nella stessa pagina, in un'altra pagina o nel menu Footer. Una casella della tabella di stato si può copiare in un'altra casella.

1. **Pressione lunga** sul tasto, o sul pulsante o sulla casella dello schermo: si riempie un anello rosso.
2. **Trascinate** senza alzare il dito: l'origine è incorniciata in rosso e una freccia rossa segue il gesto. La destinazione è incorniciata con trattini rossi, con il suo nome.
3. Per un'altra pagina, restate un momento sulla sua miniatura: si apre (vicino a un'estremità, l'elenco delle pagine scorre da solo). Per il menu Footer, restate un momento sul suo pulsante in cima alla colonna.
4. **Rilasciate** sulla destinazione: la copia viene mostrata con i suoi valori (testo, annuncio, colori), che potete cambiare. La destinazione può essere vuota o già occupata: valgono i nuovi valori.
5. **Enter** o **Copia** conferma; **Esc** o **Annulla** rinuncia.

Nella finestra di copia non si scrive nulla in codice:
- **il testo** si digita, o si sostituisce con un pittogramma con **Pittogramma…**;
- **i colori** si scelgono nella tavolozza;
- **ciò che il pulsante comanda** parte vuoto. Aggiungete uscite con **+ Interruttore logico** o **+ Variabile globale** (viene proposto un numero libero), o fate clic su **Prendi quelle del pulsante copiato**. Senza uscite, il pulsante non comanda nulla.

La copia conserva il tipo del pulsante copiato per quanto possibile:
- nel menu Footer il tasto di destinazione **prende il tipo del pulsante copiato**: momentaneo (MOMENTARY) o no;
- una pagina non ha pulsanti momentanei: un pulsante momentaneo copiato su una pagina vi diventa un pulsante normale;
- un'opzione che lì non può valere viene tralasciata, e la finestra lo dice (per esempio TEXT_OFF su un tasto di un gruppo);
- il **lucchetto** (opzione LOCK) passa al tasto di destinazione quando questo può averlo (pulsante singolo): viene tolto dal pulsante originale, perché c'è un solo lucchetto. Altrimenti resta sul pulsante originale.

**Copia** è in grigio solo per una copia che davvero non può funzionare, per esempio due pulsanti dello stesso gruppo con le stesse uscite. Il problema è mostrato in rosso.

Su un tasto di una pagina, rilasciare senza trascinare dopo l'anello avvia il raggruppamento (vedere «Gruppi»).

### Annullare una modifica

I pulsanti **Annulla** e **Ripeti**, in alto, tornano indietro o vanno avanti, modifica per modifica. Sono gli stessi nella pagina Pulsanti e nella pagina Modello, nell'ordine in cui avete lavorato: ogni passo apre la pagina e la parte in cui è stata fatta la modifica, e la indica. Funzionano anche dopo un salvataggio: l'insieme va allora salvato di nuovo. Aprire un altro progetto o un altro modello svuota questo elenco; le versioni precedenti restano in **Cronologia**.

## Annunci

Sotto il campo **Annuncio** di un pulsante, l'editor mostra lo stato del file audio nel progetto:

- ✓ e il suo formato, quando la radio lo legge;
- ⚠ quando manca nel progetto;
- ⚠ quando la radio non legge il suo formato, con un collegamento **Converti…**.

La radio legge file WAV in mono, PCM a 16 bit a 8, 16 o 32 kHz, oppure A-law o µ-law a 8 kHz.

**Scegli un suono…** apre un file del computer: WAV, MP3, M4A o qualsiasi formato che il browser sa leggere.

1. Se la radio non legge questo formato, il suono viene convertito in WAV mono a 16 bit a 32 kHz. Ascoltate il risultato prima di copiarlo.
2. Il nome proposto viene ripulito: lettere senza accenti, cifre, `_` e `-`. Il percorso completo ha al massimo 42 caratteri.
3. **Copia in /SOUNDS/…** scrive il file nella cartella degli annunci della struttura, poi lo rilegge. Un file esistente non viene mai sostituito senza il vostro consenso.

Se il browser non può scrivere nel progetto, il suono viene scaricato: copiatelo voi.

### Creare annunci

La pagina **Annunci** (pagina Modello, gruppo Impostazioni) crea un annuncio da un testo, con la voce di una cartella di annunci.

1. **Scegliere la cartella…**: una cartella del vostro dispositivo con gli annunci di una sola voce, una decina se possibile. Deve essere fuori dal progetto e dalla radio. Senza una voce vostra, usate **La voce libera fornita**.
2. **Analizzare la voce**: la prima volta viene scaricato il motore vocale della lingua (da 86 a 200 MB), che resta sul vostro dispositivo. Premete di nuovo quando cambia il contenuto della cartella.
3. Scrivete **Nome dell’annuncio** (8 caratteri al massimo), poi, in **Si pronuncia**, ciò che deve dire. Premete **Creare 3 prove**. Ascoltatele; **Creare 3 nuove prove** ne dà altre. Regolate se serve pause, tono, velocità e volume.
4. **Tenere la prova** salva il file nella cartella. Le prove non tenute non vengono scritte da nessuna parte.

- «/» o una virgola segna una pausa; una parola in MAIUSCOLO viene detta con insistenza;
- ciò che scrivete in **Si pronuncia** viene detto tale e quale: scrivete i numeri e le sigle come si sentono. **Automatico** propone un testo a partire dal nome;
- **Copiare parte di un annuncio** conserva una parte di un annuncio esistente, perché «OSD 2» e «OSD 3» comincino esattamente come «OSD 1». Scegliete l'annuncio nella cartella: la prima volta l'editor chiede che cosa dice. Scrivete tutte le parole che sentite, così taglia nel punto giusto. Il testo appare in **Si pronuncia**, tutto selezionato: riducete la selezione con le due maniglie e cambiate il resto. La parte selezionata è ripresa tale e quale. Se la giunzione si sente, regolate **Inizio della parte tenuta** e **Fine della parte tenuta**, con il passo che preferite.

Per dare l'annuncio a un pulsante: **I miei annunci…**. Solo l'annuncio scelto viene copiato nel progetto.

> ⚠️ Usate solo la vostra voce, una voce libera o quella di una persona che è d'accordo, e non diffondete annunci senza questo diritto.

Disponibile in francese, inglese, italiano, portoghese, spagnolo e tedesco. Serve l'applicazione installata o la pagina ufficiale. Su iPhone, iPad e Firefox gli annunci restano nell'applicazione: **Aggiungere annunci…** e **Esportare (zip)** sostituiscono la cartella.

## Il modo tattile e la barra superiore

In **Impostazioni generali > Modo tattile**, attivate il tocco delle caselle (`TOUCH = ON`) e, se volete, i trim disegnati dal widget (`TRIMS = ON`). Il modo tattile è proposto per le radio con schermo tattile.

La scheda **Barra** (barra superiore) è sempre presente. Il suo interruttore **Modo tattile (TOUCH)**, in alto, attiva o disattiva il modo tattile; quando è disattivato, la scheda spiega che la barra virtuale non viene usata. Con il modo tattile attivo si impostano:

- un indicatore mostra lo spazio usato nella larghezza della barra;
- ogni zona ha la sua larghezza (− e +), il suo posto (← e →) e le sue impostazioni;
- **Aggiungi una zona** ne mette una nuova: pagina, ora, stato della radio, valore, timer, testo, stato di un interruttore;
- **Importa dal modello (.yml)** riprende la vera barra superiore di un modello EdgeTX (`.yml`). I widget che la barra non può riprodurre diventano zone di testo, segnalate.

In TEST l'anteprima mostra la vista del modo tattile; un clic su una zona «state of a switch» ne cambia lo stato, un clic sulla zona della pagina cambia pagina.

## Radio con selettore a 6 posizioni

> ⚠️ **Sperimentale**: questo modo non è ancora stato provato su una radio reale.

Per TX16S MK II e MK I, T16 e T18, scegliete la vostra radio nell'elenco. In **Impostazioni generali > Selettore a 6 posizioni**, attivate **Le 6 posizioni sono i pulsanti**:

- la sorgente del selettore è di solito `6POS`;
- l'interruttore «applica la posizione» è facoltativo, per esempio `SH_`;
- ogni pagina ha un solo gruppo RADIO, senza menu Footer né lucchetto; l'editor segnala ogni differenza.

In TEST i tasti rappresentano le sei posizioni. Scegliere la posizione già inserita non fa nulla, come sulla radio. Il LED della posizione è acceso in bianco, un segno giallo mostra la posizione quando non è il pulsante attivo, e il pulsante **Applica la posizione** simula l'interruttore `SIXPOS_APPLY`.

I profili tengono conto di questo selettore: un gruppo di scelte per pagina, nessun pulsante singolo.

## Controllare

In alto, l'indicatore ✅ conferma che la radio accetterà il file. Altrimenti mostra il numero di errori: fate clic per vederli. I messaggi sono quelli della radio, nella lingua del file. I punti «to check» non impediscono di salvare.

Il numero è quello dell'intero insieme, uguale nella pagina Pulsanti e nella pagina Modello. Il riquadro dettaglia la pagina mostrata; una riga («Pagina Modello: …» o «Pagina Pulsanti: …») porta ai punti dell'altra.

Quando l'insieme ha un modello EdgeTX, il riquadro ne mostra anche lo stato:

- pronto, o il numero di impostazioni che verranno completate al salvataggio;
- le impostazioni fatte a mano che ostacolano, sul pulsante interessato, per esempio un interruttore logico impostato su AND;
- le risorse del modello: interruttori logici usati su 64, variabili globali usate, con un avviso vicino ai limiti.

## Il progetto

L'editor lavora sempre su **un progetto**, con tutto ciò che va insieme per un modello:

| Parte | File sulla scheda |
| --- | --- |
| EdgeTX Switcher (script e widget) | `/SCRIPTS/SWPAGE/`, `/SCRIPTS/FUNCTIONS/swpage.lua`, `/WIDGETS/SwPage/`, `/WIDGETS/SwPgNum/`, `/WIDGETS/SwAudio/` |
| La configurazione EdgeTX Switcher | `/SCRIPTS/SWPAGE/<modello>.txt` |
| Il modello EdgeTX | `/MODELS/<file>.yml`, quello che ha il nome del modello |
| Le impostazioni della radio | `/RADIO/radio.yml` |
| I file usati | l'immagine del modello (`/IMAGES/`), gli annunci dei pulsanti e delle funzioni speciali (`/SOUNDS/`), gli script delle funzioni speciali, dei LED e dei mix con i suoni che nominano e i file che aprono, i widget Lua delle schermate |

Il progetto è ricordato in alto nei due menu, con lo stato «tutto è salvato» o «modifiche non salvate».

Tre regole semplici:

- **Salva** scrive tutto nel progetto;
- **Esporta una copia in…** scrive tutto altrove, per esempio nella radio: il progetto non cambia;
- **Aggiorna dalla radio** prende l'insieme della radio e lo scrive subito nel progetto: dopo non resta nulla da salvare.

Così nulla viene mai copiato a metà: dopo una copia, la radio ha esattamente ciò che mostra l'editor.

**Se manca una parte.** Un progetto non si apre mai a metà. Se il modello non ha ancora una configurazione, o se la struttura non ha un modello EdgeTX, l'editor propone di creare ciò che manca (vedere [Nuovo modello](#nuovo-modello)), o di uscire.

**Più modelli.** Si apre il modello scelto sulla radio. Nel menu **Progetto**, **Cambia modello** ne apre un altro dello stesso progetto e **Nuovo modello** ne aggiunge uno.

**Durante la lettura o la scrittura**, una finestra resta in primo piano:
- in lettura, dice che non viene scritto nulla;
- in scrittura, una fascia rossa ricorda **«Non scollegate la radio e non chiudete questa pagina.»** (non scollegate la radio e non chiudete questa pagina); sono mostrati il file in corso e il suo numero, con una barra di avanzamento; il resto dello strumento è bloccato;
- alla fine, il risultato resta fino a **OK** (o Invio): numero di file scritti e riletti, cartella dei backup e il promemoria di espellere la radio prima di scollegarla. In caso di errore, la stessa finestra dice esattamente come stanno i file: non è stato scritto nulla, tutto è stato rimesso com'era o, se la radio è stata scollegata, quali restano da ripristinare (vedere [Se una scrittura viene interrotta](#se-una-scrittura-viene-interrotta)).

![La finestra di scrittura sulla radio](../EN/img/editor_busy.jpg)

### Senza accesso alle cartelle

Safari e Firefox non danno accesso alle cartelle del dispositivo. L'editor legge allora i file che gli mostrate, una cartella o una copia completa, e conserva il progetto nell'applicazione. **Salva** scrive in questo progetto. Per estrarne i file, fate una **Copia completa (.tar.gz)**.

> ⚠️ Cancellare i dati del browser cancella anche questi progetti: fate delle copie complete. Questo modo di lavorare non è mai stato provato su un vero iPhone o iPad; se qualcosa non funziona, segnalatelo.

## Il menu Progetto

Il pulsante **Progetto** della barra in alto:

![Il menu Progetto](../EN/img/editor_open.jpg)

| Scelta | Effetto |
| --- | --- |
| **Cambia modello** | Apre un altro modello del progetto. Questa scelta appare solo se il progetto ha più modelli EdgeTX. |
| **Nuovo modello** | Aggiunge un modello al progetto, con la sua configurazione (vedere [sotto](#nuovo-modello)). |
| **Cambia progetto** | Apre un progetto che l'editor conosce già, o un'altra cartella. |
| **Nuovo progetto** | Crea un progetto dalla radio, da una cartella o da una copia di sicurezza (vedere [Primi passi](#primi-passi)). |
| **Aggiorna dalla radio** | Riprende l'insieme così com'è nella radio collegata via USB. |
| **Cronologia** | Torna a una versione precedente della configurazione, del modello o dei file del progetto (vedere [Le cronologie](#cronologie)). |

Se ci sono modifiche non salvate, l'editor chiede prima che cosa farne.

**Prima di un aggiornamento dalla radio**, l'editor mostra ciò che cambia, riga per riga: configurazione, modello (con le parti che cambiano), impostazioni della radio (ogni impostazione che cambia, in chiaro: valore attuale → nuovo valore), file usati. Una parte assente dalla radio viene mantenuta. L'insieme viene poi scritto subito nel progetto, come con **Salva**: copia di ciò che è sostituito, rilettura, e la versione precedente resta nella cronologia. Se la radio non ha un modello con questo nome, nulla viene mescolato: l'editor propone di creare un nuovo progetto.

### Nuovo modello

Date un nome al modello, poi scegliete il punto di partenza:

| Punto di partenza | Risultato |
| --- | --- |
| **Copia un modello** | Lo stesso modello EdgeTX e la stessa configurazione con un altro nome: un secondo drone con le stesse impostazioni, per esempio. L'originale non cambia. |
| Un profilo | Pagine di pulsanti pronte da collegare ai canali. Le miscelazioni di un'ala, di un aereo o di un VTOL restano da fare. |
| **Vuoto** | Quattro stick su quattro canali, pulsanti da definire. |

Il modulo RF di un modello del progetto viene ripreso. Il numero del ricevitore si imposta sulla radio: con «Model Match» di ELRS, datene uno diverso a ogni velivolo.

**Rinominare un modello.** Toccate la matita accanto al suo nome. Il modello EdgeTX e la sua configurazione cambiano nome insieme; le vostre modifiche vengono prima salvate.

## Salvare o esportare

Il pulsante **Salva · Esporta** offre tre scelte. Un punto arancione su questo pulsante indica modifiche non ancora salvate, nei pulsanti come nel modello.

![Il menu Salva · Esporta](../EN/img/editor_export.jpg)

| Scelta | Effetto |
| --- | --- |
| **Salva** (Ctrl+S) | Scrive tutto l'insieme nel progetto. |
| **Esporta una copia in…** (Ctrl+Maiusc+S) | Scrive tutto l'insieme nella radio collegata via USB, o in un'altra cartella. Vengono proposti i luoghi recenti; la matita li rinomina, la croce li dimentica. Il progetto non cambia. |
| **Copia completa (.tar.gz)** | Crea un solo file con tutta la struttura del progetto: tutti i modelli, i suoni, le immagini e gli script. Per ripristinarla: **Progetto > Nuovo progetto > Copia completa…**. Una copia di una versione più vecchia, o una copia `.etx` di Companion, non contiene tutta la struttura: l'editor chiede allora la radio o la cartella che la completa. |

**Prima di scrivere**, l'editor:

1. **controlla su Internet di essere aggiornato.** Se esiste una versione più recente, propone di aggiornarsi prima: la pagina si ricarica e il vostro lavoro torna com'era, modifiche comprese. Senza connessione scrive comunque e lo dice («version not checked»);
2. **confronta ogni parte** con la destinazione e mostra una riga per parte: EdgeTX Switcher (già aggiornato, installato o aggiornato da una versione all'altra), configurazione, modello (con le parti che cambiano e ciò che EdgeTX Switcher vi completa), impostazioni della radio, file usati (nuovi, sostituiti, uguali). Se tutto è già uguale, non viene scritto nulla, e viene detto.
3. **legge le impostazioni della radio** scelta e verifica che EdgeTX Switcher potrà funzionarci (vedere [Installare EdgeTX Switcher sulla radio](#installare-edgetx-switcher-sulla-radio)).

**Regole di scrittura:**

- il modello della destinazione è quello con lo stesso nome. Se non c'è, l'editor chiede se **aggiungerlo** (i modelli già presenti non cambiano) o **sostituire** un modello scelto da voi: il modello precedente e la sua configurazione restano nella copia automatica;
- le impostazioni della radio non vengono mai copiate su una radio di altro tipo (per esempio quelle di una TX15 su una TX16S): viene detto, e restano quelle della destinazione;
- **ciò che appartiene a una radio vi resta sempre**: calibrazione degli stick, tensione della batteria, modulo interno e modello selezionato non vengono mai sostituiti con quelli di un'altra radio. Se la destinazione non ha ancora `radio.yml`, viene scritta la calibrazione dell'editor: viene detto, e va controllata sulla radio;
- **le impostazioni da cui dipende il volo sono segnalate** quando cambiano: armamento (e tutto ciò che lo comanda), gas, stick, trim, modulo radio, funzioni speciali che agiscono sui canali, avvisi all'avvio. Controllatele a terra, senza eliche;
- EdgeTX Switcher richiede EdgeTX 2.12 o più recente: su una radio più vecchia non viene scritto nulla, e viene detto;
- un file usato ma non trovato (suono, immagine, script, tema) viene indicato prima di scrivere;
- le impostazioni della radio sono confrontate una per una. Quando sono uguali e solo il file è scritto in altro modo (per esempio da Companion), non viene scritto nulla. Quando la destinazione ha impostazioni che l'editor non conosce (uno sfondo, un annuncio di avvio cambiato sulla radio), ognuna è mostrata a parole, e voi scegliete: **Sostituisci con le impostazioni dell’editor** o **Mantieni le impostazioni di «…»**. Nulla è scelto in anticipo: la scrittura attende la vostra scelta. Le modifiche fatte nell'editor stesso (parte Impostazioni della radio) vengono scritte senza domande;
- prima di scrivere, i file sostituiti vanno in un archivio `.zip` di `/SCRIPTS/SWPAGE/BACKUP/` nella destinazione (si conservano gli ultimi 5);
- un file cambiato da quando è stato mostrato l'elenco (dalla radio o da Companion) non viene mai sovrascritto: non viene scritto nulla, e il salvataggio va ricominciato;
- ogni file viene riletto dopo la scrittura; in caso di errore, ogni file viene rimesso com'era;
- una cartella non riconosciuta come scheda EdgeTX si può usare comunque: viene presa come radice.

![La conferma di una copia sulla radio](../EN/img/editor_copy.jpg)

Poi espellete la scheda e **riavviate la radio** o riselezionate il modello.

### Installare EdgeTX Switcher sulla radio

L'editor fa tutta l'installazione: sulla radio non c'è nulla da impostare. La prima volta, la finestra di conferma ha una parte **Sulla radio**:

![La parte «Sulla radio»: lo schermo dei pulsanti e la barra superiore](img/install_editor.png)

- **Schermo dei pulsanti**: viene aggiunto uno schermo per i pulsanti, dopo i vostri. Toccate un altro numero per metterlo altrove: i vostri schermi mantengono il loro contenuto e quelli che seguono avanzano di un numero.
- **Barra superiore**: l'indicatore di pagina e l'indicatore AUDIO ON / OFF, già selezionati, occupano un posto ciascuno. Se il posto non basta, la finestra dice quanti ne servono e quanti sono liberi: toccate nella barra un elemento per toglierlo, o deselezionate un indicatore. L'elemento tolto è annotato sotto la barra; toccatelo per rimetterlo.

**Che cosa l'editor corregge da solo**, dicendolo: uno schermo dei pulsanti impostato male, una funzione speciale disattivata, funzioni speciali spente sulla radio, gli avvisi di avvio per SW1–SW6.

**Che cosa impedisce l'installazione** compare sotto **Da correggere prima dell’installazione**, e sulla radio non viene scritto nulla:

- la radio è più vecchia di EdgeTX 2.12, o sconosciuta a EdgeTX Switcher;
- il modello ha già 10 schermi, o nessuna funzione speciale libera;
- un interruttore logico richiesto da un pulsante è impostato a mano in altro modo.

In questi casi potete comunque salvare nel progetto.

**Alla fine della copia**, l'editor dice quale modello scegliere sulla radio e su quale schermo sono i vostri pulsanti.

### Se una scrittura viene interrotta

Cavo staccato, batteria scarica, applicazione chiusa: se una scrittura si ferma a metà, l'editor se ne accorge alla prossima apertura di questo progetto, o quando questa radio viene scelta di nuovo. Indica i file interessati e propone **Rimetti com’era**, dalla copia automatica. Non volate con questa radio finché non è fatto.

**Senza accesso alle cartelle** (iPhone, iPad, Firefox): l'editor non può scrivere nella radio. Usate **Copia completa (.tar.gz)**, poi copiatene il contenuto sulla scheda SD.

> ⚠️ Dopo ogni modifica, provate ogni pulsante sulla radio, senza eliche.

## Il modello EdgeTX

Il file del modello (`/MODELS/*.yml`) contiene impostazioni di cui EdgeTX Switcher ha bisogno. L'editor le completa, nei modelli che portano il nome del file:

| Impostazione | Che cosa viene scritto |
| --- | --- |
| Pulsanti SW1–SW6 | 2POS, nessun gruppo, colori comandati dallo script (Allow Lua override). |
| Interruttori logici delle uscite | Creati se mancano: Sticky, Persistent. |
| Interruttore logico del blocco (`LOCK_TOUCH`) | Creato se manca: Sticky, non persistente. |
| Funzioni speciali | «Run the script swpage» e «No Touch» durante il blocco, se mancano; riattivate se sono disattivate. |
| Sensore `FM` (modo di volo) | Aggiunto se manca, quando la conferma tramite telemetria lo legge e il modulo è ELRS o Crossfire. |
| Trim nominati nel file (`PAGE_PREV`, `PAGE_NEXT`, `SWITCH` del menu Footer) | Disattivati nei modi di volo, perché non spostino più lo stick a ogni pressione. La conferma lo segnala in arancione, con il nome del trim. Su un aereo, un aliante o un elicottero, scegliete piuttosto le frecce del menu Footer. **Un trim che nessuna riga nomina non viene mai toccato**: resta per volare. |
| Schermo dei pulsanti | Aggiunto se manca, poi impostato: Full screen con la sola barra superiore, o App mode in modo tattile. |
| Barra superiore | Gli indicatori che avete selezionato all'installazione. |
| Avvisi di avvio | Per SW1–SW6 non è più attesa alcuna posizione: è EdgeTX Switcher a ripristinare lo stato dei pulsanti. |

**Regole:**

- cambiano solo queste impostazioni; il resto del file resta esattamente com'è;
- un'impostazione fatta a mano non viene mai cambiata: un interruttore logico usato diversamente, per esempio, viene segnalato e lasciato com'è;
- il file viene riletto dopo la modifica; al minimo dubbio non viene scritto;
- vengono scritti solo i modelli delle versioni EdgeTX da 2.10 a 2.12; gli altri restano come sono, con un messaggio.

Queste impostazioni vengono fatte a ogni salvataggio e a ogni copia, nel modello dell'insieme.

I file scritti da Companion (testi senza virgolette, impostazioni di un'altra radio) vengono letti, modificati e scritti normalmente: la radio li legge senza problemi.

> ⚠️ **Con EdgeTX Companion**: scrivere una vecchia copia del modello sulla radio cancella queste impostazioni. Leggete prima la radio in Companion, o importatela nell'editor.

## Collegare un comando a un bisogno

La parte **Collega** della pagina Modello mostra la radio, ciò che fa ogni comando e i cavi tra i due. Vi evita di creare voi stessi interruttori logici: scegliete un comando, poi ciò che deve fare; l'editor scrive gli interruttori logici, i mix, gli ingressi, le funzioni speciali o il timer necessari. Sono normali impostazioni EdgeTX, leggibili sulla radio e in Companion.

![Collega: la radio, le impostazioni del modello e i cavi tra loro](../EN/img/editor_wire.jpg)

### Che cosa viene mostrato

**Le pagine.** La pagina **0** contiene i comandi della radio: interruttori, pulsanti momentanei, potenziometri, cursori, selettore a 6 posizioni, trim e LED degli stick. Le pagine seguenti sono quelle dei vostri pulsanti: l'immagine si avvicina ai tasti e allo schermo, e si vedono solo le impostazioni di quella pagina. La radio disegnata è quella scelta nell'editor; i suoi comandi sono al loro posto e si muovono con la prova. Quando la radio ha comandi dietro (TX16S MK3, GX15, GX10, T22, V12, PA01, ST16), una **vista posteriore** più piccola li mostra sotto la radio: lì destra e sinistra sono scambiate, come quando si gira la radio.

**I cavi.** Ogni impostazione del modello ha un colore. Il cavo del suo comando principale è spesso; quelli degli altri comandi necessari, dei bip e dei LED sono più sottili, ognuno con il suo tratteggio. Toccate un'impostazione o un comando: restano solo i cavi interessati. **Tutti i collegamenti** li mostra tutti.

**Le posizioni.** Sotto ogni nome, dei segni dicono in quale posizione devono essere i comandi: `SB↓ + SF↓` per il modo tartaruga, `S1 < −90 %` per un potenziometro. **OFF:** davanti alle posizioni indica un comando che spegne invece di accendere: `OFF: SB− + SF↓` spegne un airmode acceso il resto del tempo. Quando un'impostazione è scelta, queste posizioni compaiono anche sulla radio, accanto al nome di ogni comando.

**I valori.** Quando un'impostazione è scelta, **Che cosa dà ogni posizione** mostra il valore inviato in µs, il testo della casella della tabella di stato e gli annunci, con un pulsante per ascoltarli. Quando è scelto un comando, **Ruolo di ogni posizione** dice che cosa fa ogni sua posizione, per tutte le impostazioni che lo usano. I valori sono calcolati dal mixer del modello, con i limiti e il verso dell'uscita: nessuno è indovinato da un nome.

**Silenziare gli annunci.** L'interruttore `MUTE` della configurazione ha una scheda propria. Le parole «tranne SC−», dopo un annuncio o un bip, dicono in quale posizione non si sente. Un cavo sottile lo unisce a ogni impostazione che silenzia, e **Prova** lo propone con gli altri comandi: il risultato dice se gli annunci sono permessi o silenziati.

**Questo canale serve per.** Il nome di un canale può adattarsi a più funzioni: un canale chiamato `OSD` può scegliere un profilo OSD o nascondere l'OSD. Se invia tre valori, sceglie un profilo. Se ne invia solo due, l'editor mostra i valori e vi chiede che cosa fa; **Questo canale serve per** cambia la risposta. Questa risposta è conservata su questo dispositivo, per questo modello.

**Lettura** mostra tutto e non cambia nulla. **Scrittura** permette di collegare e impostare.

### Collegare

**Prima di iniziare**, dite che mezzo è (drone, aereo, aliante, elicottero, auto, barca) e qual è il controllore di volo (Betaflight, INAV, ArduPilot, Rotorflight o nessuno): il pulsante a destra di **Fogli da stampare…** lo cambia. L'elenco dei bisogni e i testi seguono. Questa scelta è conservata su questo dispositivo, per ogni modello. Il file `RADIO/radio.yml` è necessario: dà il tipo di ogni interruttore.

Tre modi di collegare:

- toccate un comando, poi **Collega … a…**, e scegliete che cosa deve fare;
- oppure **Un altro bisogno…**, poi toccate uno dei comandi evidenziati, quelli adatti; **Scegli da un elenco…** dà gli stessi, pagina per pagina;
- oppure trascinate il cavo da un comando a un'impostazione.

Un bisogno aggiunto con **Un altro bisogno…** resta visibile in modo Scrittura fino alla chiusura dell'editor. Viene scritto nel modello solo quando è collegato; altrimenti torna nell'elenco. Gli ultimi dell'elenco, in **Vostri**, portano il nome che date loro.

Un comando rilasciato su un'impostazione che ne ha già uno non viene mai preso senza una domanda: **Entrambi insieme** (servono tutti e due), oppure uno **al posto** dell'altro.

**Pulsanti delle pagine.** Nella loro pagina, un gruppo di pulsanti si collega come un interruttore. Si può scegliere anche un tasto libero: l'editor crea il pulsante, o il gruppo di pulsanti per una scelta con più posizioni, poi lo collega. I pulsanti che non comandano ancora nulla hanno un contorno tratteggiato. **Annulla** toglie in un colpo il pulsante e il suo collegamento.

**Trim.** Ogni lato di un trim è un pulsante momentaneo. Un trim che regola ancora il neutro del suo stick lo dice: **Disattiva la sua regolazione del centro** lo rende disponibile.

### Impostare

Sotto la radio, una frase dice che cosa fa il collegamento. **Questo comando dà:** dice se accende o spegne, e lo inverte. L'editor lo riconosce dai testi e dagli annunci della tabella di stato, dal nome del pulsante o delle righe («OFF», «CUT»…), poi dal valore inviato. Secondo il comando, si sceglie la posizione che agisce, l'opzione di ogni posizione o il modo di premere (tenere, una pressione, tenere un secondo, pressione lunga). Per un potenziometro, scegliete il lato che agisce, **Girando verso l’alto** o **Girando verso il basso**, poi il limite; la zona attiva è disegnata.

**Sicurezze.** Un collegamento può agire solo a certe condizioni: gas basso o al neutro, mentre si tiene un pulsante momentaneo, mezzo armato o disarmato, collegamento radio attivo, un altro interruttore in una posizione, o un valore di telemetria sopra o sotto una cifra. Le condizioni più utili a ogni bisogno sono proposte per prime.

**Suoni, vibrazione e LED.** Per ogni stato dell'impostazione: 1, 2 o 3 bip ripetuti, un annuncio della scheda SD, un suono della radio, una vibrazione o un colore dei LED. Seguono l'impostazione: quando il suo comando cambia, cambiano con esso; quando il collegamento viene tolto, spariscono.

**Prova.** Il riquadro **Prova** contiene i comandi necessari all'impostazione. Mostra il risultato e, quando non succede nulla, il motivo («Rifiutato: il gas non è al minimo»). Per un limite del gas o un taglio motore, mostra il gas realmente inviato accanto alla posizione dello stick: stick al 100 %, 80 % inviato. È la stessa prova di TEST e della pagina Pulsanti.

**Nel controllore di volo.** Una riga dà ciò che resta da impostare: il modo e l'intervallo di Betaflight, INAV o Rotorflight («ARM on AUX 1, from 1500 to 2100»), o i parametri di ArduPilot (`RC7_OPTION`, `FLTMODE1`…).

**Cambia comando** mantiene il canale, le opzioni, le condizioni e i suoni. **Scollega** toglie ciò che il collegamento aveva scritto. **Annulla** torna indietro di una modifica alla volta. Nulla viene scritto sulla radio prima di **Salva**.

### L'armamento

Il collegamento **Armare** (o **Abilitare il motore** per un mezzo senza controllore di volo) segue quattro regole:

- arma quando si muove l'interruttore, se in quel momento tutte le condizioni sono soddisfatte;
- non arma mai da solo quando si abbassa il gas;
- non arma se la radio viene accesa con l'interruttore già in posizione di armamento;
- riportare indietro l'interruttore disarma sempre, subito, senza alcuna condizione.

Queste regole sono state controllate con il firmware EdgeTX 2.12.5. Il controllore di volo conserva le proprie sicurezze.

### Le impostazioni già presenti nel modello

Un canale impostato a mano, sulla radio o in Companion, si imposta qui come gli altri: comando, posizione, limite, condizioni, valore inviato, nome, bip, suoni e LED. **Viene modificato solo ciò che cambiate**, dove è scritto; tutto il resto del modello resta com'è. Un interruttore logico usato anche altrove non viene toccato: l'editor ne fa una copia.

Per un armamento fatto a mano, l'editor lo prova e segnala i casi in cui armerebbe senza il gesto atteso. **Correggi questi punti…** lo scrive secondo le quattro regole sopra, con gli stessi valori, lo stesso nome, gli stessi bip e gli stessi ritardi, dopo aver mostrato il prima e il dopo. **Dai un nome a ogni posizione…** fa lo stesso per un interruttore inviato direttamente a un canale, come i modi di volo.

I pulsanti che impostano una variabile globale, per esempio un limite del gas, mostrano il valore dato da ognuno, modificabile sul posto. Mix delle ali, curve e modi di volo restano nelle altre parti della pagina Modello. **Vedi che cosa scrive l’editor**, o **Vedi le righe di questa impostazione**, porta a ogni impostazione.

### Gli script Lua del modello

Un modello può eseguire altri script Lua oltre a quello di EdgeTX Switcher, scritti da voi o da altri: da una funzione speciale **Lua script** (`/SCRIPTS/FUNCTIONS/`) o come script di mix (`/SCRIPTS/MIXES/`). L'editor legge i loro file nell'insieme o nel progetto e li prova in secondo piano: ogni comando della radio viene mosso, da solo e poi con un altro, e l'editor annota ciò che lo script dice o fa.

- **Sulla scheda di un'impostazione**, una riga dà gli annunci di ogni posizione: `annonc: ↑ osd1 · − osd2 · ↓ osd3, except SC−`. La tabella **Che cosa dà ogni posizione** permette di ascoltarli.
- **Su un comando**, **Ruolo di ogni posizione** nomina gli script che lo usano, ciò che dicono e ciò che questo comando impedisce loro di dire.
- **Script Lua del modello**, più in basso, elenca gli script con la loro funzione speciale e ciò che non va: file mancante, errore e numero di riga, script che non finisce mai, o uno script di troppo (la radio ne esegue al massimo nove, compresi quelli dei mix e dei LED).
- Ciò che uno script fa con una misura di telemetria, l'ora o un valore calcolato non è dettagliato: vengono dati i nomi di ciò che legge.

Questi script fanno parte dell'insieme: vengono salvati e copiati con il modello, come i suoni che nominano e i file che aprono. Nella parte **TEST** girano e i loro annunci si sentono.

I widget e gli strumenti (menu **SYS**) non comandano nulla nel modello: qui non sono mostrati. Uno script fornito solo in forma compilata (`.luac`) non si può leggere.

### I fogli da stampare

**Fogli da stampare…** mette tutti i collegamenti su uno o più fogli A4 orizzontali, senza la radio: una fila di comandi, ciò che fanno, i valori inviati, i bip e i suoni; poi ogni pagina di pulsanti con il testo dei suoi tasti. Ogni collegamento ha un numero, alle due estremità.

![Un foglio a colori: i comandi al centro, ciò che fanno sopra e sotto](../EN/img/editor_wire_print.jpg)

Scegliete le pagine, poi **Colore** o **Scala di grigi**. In grigio, i collegamenti si distinguono per tonalità, spessore, tratteggio e una linea cava. **Stampa** apre la stampa del dispositivo; **Salva in PDF** mette tutti i fogli in un solo PDF vettoriale: nitido a ogni dimensione, con testi che si possono cercare e copiare.

### Impostare il flight controller

La parte **Flight controller** della pagina Modello dà le impostazioni da inserire in Betaflight, INAV, ArduPilot o Rotorflight: il ricevitore e l'ordine dei canali, ogni modo con il suo canale (CH e AUX) e il suo intervallo, i profili, poi ciò che si imposta solo nella radio. Tutto è letto nel modello.

![Flight controller: i modi di Betaflight, i loro canali e i loro intervalli](../EN/img/editor_fc.jpg)

Su ogni barra, la zona colorata è l'intervallo da inserire e il tratto nero è il valore inviato dalla radio. **Da controllare** segnala ciò che darebbe problemi: due valori troppo vicini, un modo comandato da due canali, una posizione che non corrisponde ad alcun modo noto.

Questa pagina si legge soltanto: non cambia nulla. **Cambia** sceglie il velivolo e il flight controller; **Schede da stampare…** mette queste impostazioni su fogli A4.

## Collegare i pulsanti ai canali

Un pulsante comanda un interruttore logico o una variabile globale; per agire sul drone, questa uscita deve andare su un **canale**. L'editor mostra questi collegamenti e li scrive, senza passare da Companion.

**Sul pulsante.** In EDIT, sotto «Che cosa comanda il pulsante», la riga **Canale** dà il canale comandato e il valore inviato (per esempio «CH9: 1500 µs»), oppure «Non agisce su nulla nel modello» in arancione. **Collega…** sceglie il canale e il valore di ogni stato; **Cambia…** li cambia o li toglie (**Scollega**).

**Tutto in una volta.** **Collega automaticamente…** propone un canale libero per ogni comando che non agisce ancora su nulla. Cambiate un canale o scegliete «non collegare», poi confermate. Questo pulsante è proposto dopo la creazione di un profilo, nel riquadro di controllo della pagina Pulsanti e nella parte **Pulsanti e canali** del modello (in Scrittura).

- I canali proposti sono liberi e inviati dal modulo, da CH6 in su. **CH5 (AUX1) non viene mai proposto**: è il canale di armamento con ELRS e la maggior parte dei controllori di volo.
- Un gruppo di scelte occupa un solo canale, con un valore per pulsante: −100, 0 e 100 % per tre pulsanti.
- Il trim dello stick non agisce su questi canali.
- Un canale impostato a mano in altro modo (un limitatore del gas, per esempio) viene descritto, mai cambiato: **Vedi il canale** vi porta lì.
- Il collegamento attende nell'editor; **Salva** lo scrive con tutto l'insieme.

La parte **Pulsanti e canali** del modello elenca ogni comando, pagina per pagina, con i suoi canali, i suoi valori in µs e i suoi altri effetti (funzioni speciali, modi di volo). I valori sono calcolati con il mixer della radio, stick in basso, al centro e in alto.

**Intervalli per il controllore di volo.** In fondo a questa parte, una tabella dà, per ogni canale da AUX1 in su, l'intervallo da inserire per ogni stato nella scheda Modes di Betaflight o INAV. Segnala due stati troppo vicini e i limiti di ELRS: CH5 invia 2 posizioni; da CH6 a CH11 ne inviano 6 in modo Hybrid e 64 o più in modo Wide.

![Pulsanti e canali: ogni comando, il suo canale e gli intervalli](../EN/img/editor_links.jpg)

## Il controllo a terra

La parte **Controllo a terra** del modello è un foglio da spuntare, fatto a partire dal modello stesso: stick e trim, armamento (come armare, che cosa disarma, se è possibile armare con il gas alzato), interruttori e potenziometri, ogni pulsante di EdgeTX Switcher, altri canali, perdita del segnale. Ogni riga dà il valore atteso in µs.

1. Togliete le eliche e aprite il monitor dei canali della radio, o la scheda **Receiver** di Betaflight.
2. Fate ciò che dice la riga e confrontate; spuntatela se corrisponde.
3. **Stampa** dà il foglio su carta.

Le spunte sono conservate per questo modello, su questo dispositivo. **Quando un'impostazione cambia, vanno rifatte solo le righe interessate**: perdono la spunta e diventano arancioni. Il riquadro di controllo ricorda a che punto siete. Se alcune modifiche non sono ancora salvate, il foglio lo dice: la radio non ha ancora queste impostazioni.

> ⚠️ Il foglio aiuta a non dimenticare nulla; non sostituisce la prova reale sulla radio e sul drone.

![Il foglio di controllo a terra](../EN/img/editor_ground.jpg)

## Leggere un modello EdgeTX completo

Il pulsante **Modello** della barra superiore apre la pagina **Modello**: tutte le impostazioni di un modello EdgeTX, in parole semplici, e le impostazioni della radio. In questa pagina, lo stesso pulsante si chiama **Pulsanti**: riporta la configurazione dei pulsanti com'era (anche Esc); il modello aperto e le sue modifiche in attesa restano lì.

![Pagina Modello: il canale CH5 e ciò che lo comanda](../EN/img/editor_model.jpg)

**Il modello mostrato** è quello dell'insieme: il modello EdgeTX che ha il nome della configurazione, nel progetto. Il suo nome e il suo file sono nella barra superiore (su un computer) e nel riquadro di controllo. È mostrato **come lo scriverà il salvataggio**: ciò che EdgeTX Switcher aggiunge per i vostri pulsanti (interruttori logici, script, schermata del widget…) c'è già, con il segno «EdgeTX Switcher». Il file `RADIO/radio.yml` dell'insieme dà il tipo di ogni interruttore (2 o 3 posizioni, momentaneo) e il nome dei potenziometri. Per aprire un altro modello, o importare quello della radio, usate **Progetto** della barra superiore: è lo stesso menu della pagina Pulsanti.

**I pulsanti della barra superiore**, visibili anche in fondo alla pagina:

- **Scrittura / Lettura**, subito dopo il nome del modello, un pulsante a due lati; gli altri pulsanti sono nello stesso ordine della pagina Pulsanti. Il modo in vigore è ridotto all'iniziale: **R** su verde in Lettura, **W** lampeggiante in rosso in Scrittura. L'altro lato porta il nome completo del modo scelto con un clic. Su un telefono si vedono solo le due iniziali. In **Lettura** non si può cambiare nulla; **Scrittura** permette di cambiare interruttori logici, mix, ingressi, uscite, curve, modi di volo, variabili globali, funzioni speciali, schermate, timer, impostazioni del modello, moduli, sensori e le impostazioni della radio (vedere più avanti);
- **Annulla** e **Ripeti**: gli stessi della pagina Pulsanti (vedere [Annullare una modifica](#annullare-una-modifica));
- **il controllo**: un segno di spunta verde quando tutto è in ordine, altrimenti il numero di punti da controllare. Il suggerimento riassume; un clic apre i dettagli: punti da controllare (ognuno porta alla sua parte), file e progetto, modifiche in attesa, **impostazioni da cui dipende il volo** (modo degli stick, gas, armamento, modulo, failsafe, avviso del gas), spazio usato e risultato del controllo del formato.

**Le parti**, a sinistra, sono ordinate per tema, ognuna con il suo pittogramma; la parte mostrata è su sfondo arancione. Su un telefono o in una finestra stretta formano una fascia di pittogrammi da scorrere, in cui solo la parte mostrata porta il nome.

| Tema | Parte | Contenuto |
| --- | --- | --- |
| Provare | TEST | Il modello calcolato come fa la radio, dal vivo (vedere più avanti). |
| | Ground check | Il foglio da spuntare prima di volare (vedere [sopra](#il-controllo-a-terra)). |
| Comandi | Collega | Un comando della radio collegato a un bisogno, senza interruttori logici da gestire (vedere [sopra](#collegare-un-comando-a-un-bisogno)). |
| | Pulsanti e canali | Ciò che invia ogni pulsante di EdgeTX Switcher e gli intervalli per il controllore di volo (vedere [sopra](#collegare-i-pulsanti-ai-canali)). |
| | Physical switches | Tipo e posizione di avvio di ogni interruttore; ogni potenziometro con il nome della radio (S1 e S2 sulla TX15), il suo tipo e ciò che lo usa; ogni trim e la sua impostazione in ogni modo di volo. |
| | Interruttori logici | Ognuno in una frase, con le sue condizioni (AND, durata, ritardo, persistente) e l'elenco di ciò che lo usa. |
| Miscelazione | Inputs | Da dove viene ogni ingresso. |
| | Channels | Ogni canale con le sue righe di mix nell'ordine della radio. Sotto ogni riga, ciò che la comanda: interruttori logici, ingressi, variabili globali, fino agli interruttori fisici. Esempio: CH5 ARM ← L9 (Sticky) ← L8 (SE↓ AND SF↓) ← L16 (Thr < −95). |
| | Outputs | Limiti, centro e inversione di ogni canale. |
| In volo | Flight modes | Interruttore di ogni modo e impostazione di ogni trim (spento, proprio o di un altro modo, valore). |
| | Variables (GV) | Valore di ogni variabile globale in ogni modo di volo. |
| | Functions (SF) | Che cosa fa ogni funzione speciale e che cosa la attiva. |
| Impostazioni | Screens | Le viste principali del modello: disposizione, widget e ciò che EdgeTX mostra intorno (barra superiore, modo di volo, cursori S1 / S2, trim). |
| | Impostazioni del modello | Timer, curve, moduli, sensori e impostazioni del modello. |
| | Impostazioni della radio | Le impostazioni comuni a tutti i modelli, con il tema dello schermo. |
| File | Whole file | Il contenuto completo del file, com'è scritto, con un filtro. |
| | File check | Il risultato dei controlli. |

I numeri sono quelli della radio e di Companion: L1 è il primo interruttore logico, CH1 il primo canale, GV1 la prima variabile globale, SF1 la prima funzione speciale, I1 il primo ingresso, FM0 il modo di volo predefinito. Un riferimento in blu (per esempio **L9**) porta all'elemento.

**Una modifica alla volta.** Un modulo aperto (un mix, un tema, un timer…) termina con **Conferma** o **Annulla**. Fino ad allora le altre parti sono attenuate e non si può fare altro: se fate clic altrove, un messaggio in cima alla pagina nomina ciò che si sta cambiando e propone **Conferma** e **Annulla**. Quando un valore va corretto, lo dice.

![Un modulo aperto: il messaggio che chiede di confermare o annullare](../EN/img/editor_model_wait.jpg)

### TEST

La parte **TEST** calcola il modello come fa la radio, ogni 10 ms: muovete gli stick (con il cursore o trascinando il disegno: uno segue l'altro) e i potenziometri S1 e S2 (doppio clic per centrare), gli interruttori (da SA a SF secondo il tipo, SF momentaneo) e i trim. Vedete dal vivo ogni canale (in % e µs), lo schermo di EdgeTX Switcher, il modo di volo, gli interruttori logici accesi e le variabili globali.

**La stessa radio della pagina Pulsanti.** Gli interruttori **Footer**, **Audio**, **Armato** e **[Radio](#la-radio-vera)** e l'altoparlante **[Bip](#i-bip)** sono gli stessi della pagina Pulsanti, e tutto ciò che fate in una pagina si vede nell'altra, annunci compresi. Un'impostazione cambiata da un lato agisce subito dall'altro, senza interrompere la prova. **Tutto al centro** riporta gli stick al centro; **Azzera** ricomincia come all'accensione del modello (interruttori logici persistenti nello stato salvato, pulsanti nello stato di avvio), nelle due pagine.

**Interruttori momentanei e trim.** SF e i due pulsanti di ogni trim (− e +) agiscono mentre premete. Il **lucchetto** accanto li tiene premuti, per provare più comandi insieme; **Rilascia tutto** li libera tutti. Mostrare il menu Footer chiude il lucchetto dell'interruttore che lo richiama. I trim sono indicati dal loro posto sulla radio (T1 orizzontale destro, T2 verticale destro, T3 verticale sinistro, T4 orizzontale sinistro) e dal loro stick. Sono disegnati al loro posto: T3 e T2 tra i due stick, T4 e T1 sotto. Il loro valore, o «off», compare tra i due pulsanti; un pulsante tenuto si ripete come sulla radio, e un trim scelto in `PAGE_PREV` / `PAGE_NEXT` cambia pagina.

**I pulsanti SW1–SW6** agiscono attraverso le pagine di EdgeTX Switcher, come sulla radio. Il riquadro **EdgeTX Switcher** mostra la pagina attuale (◀ ▶ per cambiare pagina) e i suoi sei pulsanti; una pressione fa ciò che fa lo script: gruppi RADIO o EXCLUSIVE, pulsanti momentanei, interruttori logici Sticky commutati, variabili globali scritte (valore attivo o inattivo), pagina cambiata dalla variabile contatore, pulsanti bloccati mentre la radio è armata (blocco). Questo comportamento è stato controllato con il firmware compilato dai suoi sorgenti (3360 stati con le chiamate dello script). Senza la configurazione di questo modello, SW1–SW6 vengono mossi direttamente, e lo strumento lo dice.

**Gli script Lua** del modello e della radio girano 20 volte al secondo, come sulla radio: quelli dei [LED degli stick](#gli-stick-e-i-loro-led), delle funzioni speciali e dei mix. I loro annunci si sentono, e ciò che cambiano (interruttori logici, variabili globali, uscite dei mix) agisce nella prova. Uno script mancante o difettoso è indicato sotto i comandi.

![TEST: modello armato, canali, schermo e interruttori logici dal vivo](../EN/img/editor_model_test.jpg)

Questo calcolo è quello del firmware EdgeTX 2.12: è stato confrontato, stato per stato, con il firmware compilato dai suoi sorgenti, su modelli di prova che usano ogni funzione (interruttori logici, modi di volo con dissolvenze, variabili globali, ingressi, curve, righe di mix, ritardi e rallentamenti, uscite, funzioni Override e Adjust GV, timer, bip, gruppi di pulsanti, piatto ciclico dell'elicottero). Ciò che uno script Lua riceve dalla radio è stato confrontato allo stesso modo: ogni sorgente, ogni posizione, l'intera descrizione di due modelli, 209 chiamate e 69 annunci. Telemetria e trainer non sono simulati (valore 0, interruttore spento), salvo ciò che chiedete in **Telemetria simulata**; lo strumento lo dice quando il modello li usa. Prima di volare, controllate sempre a terra, senza eliche, sulla radio stessa.

### Modificare gli interruttori logici

In modo **Scrittura** (pulsante della barra superiore) potete cambiare, aggiungere o eliminare gli interruttori logici del modello. Nulla viene scritto finché non confermate il salvataggio.

![Modo Scrittura: L16 modificato e in attesa, L9 in modifica](../EN/img/editor_model_edit.jpg)

- **Modifica** apre l'interruttore logico in parole semplici: il tipo (valore confrontato con una soglia, due valori confrontati, due condizioni combinate, memoria Sticky, impulso Edge, lampeggio Timer, variazione di un valore), poi le sue parti con le parole della radio (sorgente, confronto, valore, interruttore, tempi), «e solo se», il ritardo, la durata e, per una memoria, Persistent. La frase risultante compare mentre scrivete. **Conferma** è possibile solo quando tutto è completo e negli intervalli della radio (una soglia va da −100 a 100 %, da −150 a 150 % per un canale; i tempi proposti sono quelli che la radio può memorizzare: 0.1 s fino a 2 s, poi 0.5 s fino a 60 s, poi 1 s fino a 175 s).
- **Elimina** toglie l'interruttore logico; se è usato altrove (canale, altro interruttore logico, funzione speciale), questi usi sono indicati prima della conferma.
- **+ Aggiungi un interruttore logico** ne crea uno su un numero libero.
- Una modifica confermata è **in attesa**: l'interruttore logico porta il segno «modificato», «new» o «eliminato», e ogni parte (Channels, TEST…) lo usa già, come la pagina Pulsanti. **Torna all’originale** riporta un interruttore logico a com'è nel file; **Abbandona tutte** toglie ogni modifica in attesa del modello e della radio (**Annulla**, in alto, le riporta).
- Gli interruttori logici comandati da EdgeTX Switcher (memoria senza attivatore) portano il segno **Lua**: cambiarli cambia il funzionamento dei vostri pulsanti. Quelli che usano la telemetria per ora si cambiano in Companion o sulla radio.

Le modifiche attendono nell'editor, con il promemoria «non ancora salvata/e». **Vedi** mostra ognuna prima e dopo, in frasi, con ciò che la usa. **Salva** (o Ctrl+S, o il menu **Salva · Esporta**) le scrive con tutto l'insieme, come per i pulsanti; **Esporta una copia in…** le scrive con l'insieme sulla radio o in un'altra copia. Le versioni del modello, prima e dopo ogni scrittura, sono conservate su questo dispositivo: menu **Progetto**, **Cronologia**.

Prima di salvare qualsiasi cosa, il file modificato viene controllato: formato EdgeTX della radio rispettato, file riletto identico, ogni interruttore logico cambiato riletto come richiesto, nessun'altra impostazione cambiata. Questa scrittura è stata controllata con il firmware EdgeTX 2.12.5 compilato dai suoi sorgenti: 2850 modifiche (interruttori logici, mix, ingressi, uscite, curve, modi di volo, variabili globali, funzioni speciali) che coprono ogni scelta proposta, ciascuna letta e riscritta dal firmware identica al byte. Prima di volare, controllate a terra sulla radio, senza eliche.

### Modificare i mix, gli ingressi, le uscite e le curve

In modo **Scrittura** (modelli EdgeTX 2.12):

![Modifica di una riga di mix di CH1](../EN/img/editor_model_mix.jpg)

- **Canali**: ogni riga di mix ha **Modifica**, **Elimina**, **↑** e **↓** (ordine nel canale); ogni canale ha **+ Aggiungi un mix**, e **+ Aggiungi un mix** in alto aggiunge una riga sul canale che scegliete. Il modulo riprende le impostazioni della radio: canale, operazione (sommare, moltiplicare, sostituire), sorgente (con inversione), peso e offset (valore o variabile globale), curva (differenziale, expo, funzione o curva), interruttore, modi attivi, trim, ritardi, rallentamento, avviso e nome;
- **Ingressi**: gli stessi pulsanti per le righe di ogni ingresso, **+ Nuovo ingresso**; il modulo aggiunge il nome dell'ingresso, il lato (entrambi, positivo o negativo) e il trim (nessuno, quello dello stick o un altro);
- **Uscite**: **Modifica** su ogni canale, o **Imposta un altro canale…**: nome, minimo, massimo, subtrim, centro PPM (µs), subtrim simmetrico, invertito. I limiti seguono l'impostazione «Limiti estesi» del modello (100 % o 150 %);
- **Impostazioni del modello**: **Modifica** su ogni curva, o **+ Nuova curva** (all'inizio una retta di 5 punti): nome, punti equidistanti o liberi, numero di punti (da 2 a 17), levigata, valore di ogni punto e, per i punti liberi, la loro posizione. La curva si disegna mentre scrivete. Tutte le curve condividono al massimo 512 punti, come sulla radio.

Sono accettati solo valori completi e negli intervalli della radio (altrimenti «Da completare: …»). Un canale, un ingresso, un'uscita o una curva modificati portano il segno «modificato»; **Torna all’originale** li riporta a come sono nel file. Le modifiche attendono a parte, come per gli interruttori logici: il TEST le usa subito, e **Vedi** le mostra prima e dopo.

I mix, gli ingressi, le uscite e le curve di un modello EdgeTX 2.10 o 2.11 restano di sola lettura (viene detto).

### Modificare i modi di volo e le variabili globali

In modo **Scrittura** (modelli EdgeTX 2.12):

- **Modi di volo**: **Modifica** su ogni modo, **Elimina** (tranne FM0), o **+ Aggiungi un modo di volo**. Il modulo segue le impostazioni della radio: nome, interruttore (FM0, il modo predefinito, non ne ha; senza interruttore, un altro modo non è mai attivo), dissolvenza in entrata e in uscita (da 0 a 25 s), e per ogni trim: spento, usato come interruttore a 3 posizioni, trim proprio del modo (con il suo valore), o il trim di un altro modo, con o senza un proprio scostamento. Eliminare un modo cancella anche i suoi valori delle variabili globali;
- **Variabili globali**: **Modifica** su ogni variabile, o **Imposta un’altra variabile…**: nome (3 caratteri), unità (nessuna o %), precisione (1 o 0.1), minimo, massimo, valore mostrato sulla radio quando cambia, e il valore in ogni modo di volo: un valore proprio, tra il minimo e il massimo, o «= FMn», il valore di un altro modo.

Come per le altre parti, una modifica attende a parte, il TEST la usa subito e **Vedi** la mostra prima e dopo.

### Modificare le funzioni speciali

In modo **Scrittura** (modelli EdgeTX 2.12), la parte **Funzioni (SF)** offre **Modifica** e **Elimina** su ogni funzione, e **+ Aggiungi una funzione speciale** (sul primo numero libero). Il modulo segue le impostazioni della radio:

- l'**attivatore** (interruttore, interruttore logico, modo di volo, ON, One; con inversione). La radio non conserva una funzione senza attivatore, quindi è obbligatorio;
- la **funzione**: tutte quelle che la radio offre in un modello (Override, Trainer, Instant trim, Reset, Set timer, Adjust GV, Volume, Set failsafe, Play sound, Play track, Play value, Lua script, BG music, Vario, Haptic, SD logs, Backlight, Screenshot, Racing mode, No touch, Set main screen, Audio amp off, RGB leds, Push CS), con una frase che dice che cosa fa;
- i suoi **parametri**, con gli intervalli della radio: canale e valore, timer e durata, variabile globale con il suo modo (valore fisso, valore di una sorgente, valore grezzo, altra variabile, aumentare / diminuire), sorgente, suono, file o script (da 1 a 8 caratteri), modulo, interruttore funzione e durata, schermata, intervallo;
- la **ripetizione** per le funzioni che ne hanno una (una volta, una volta tranne all'avvio, ogni 1–60 s; di continuo o una volta per uno script);
- **Enabled**: senza spunta, la funzione resta nel modello senza agire.

Le funzioni che EdgeTX Switcher gestisce da sé (il suo script delle pagine e il blocco del tocco) non si cambiano qui: si impostano dalla pagina Pulsanti. Una funzione Adjust GV o Override modificata agisce subito nel TEST. La scrittura delle funzioni speciali è stata controllata con il firmware EdgeTX 2.12.5 compilato dai suoi sorgenti: 400 modifiche, ogni tipo e ogni parametro ai suoi limiti, lette e riscritte identiche dal firmware.

### Interruttori e potenziometri: avvio e nomi

In **Scrittura**, la parte **Interruttori fisici** permette di scegliere, per ogni interruttore non momentaneo, la **posizione attesa all'avvio**: la radio avvisa quando l'interruttore non è lì all'accensione. Permette anche di dare un **nome** di 3 caratteri a ogni interruttore e potenziometro; la radio lo mostra ovunque, per tutti i modelli. Il tipo di un interruttore (2 o 3 posizioni, momentaneo) si imposta sulla radio, perché dipende dal pezzo montato.

### Schermate: il posto del widget EdgeTX Switcher

Il widget EdgeTX Switcher ha bisogno di tutto lo schermo: la disposizione **Full screen** (`1 x 1`) con la sola barra superiore, o **App mode** (modo tattile). Se sulla sua schermata sono mostrati il modo di volo, i cursori S1 / S2 o i trim, la zona è più piccola e la radio mostra «Questo schermo va impostato».

- A ogni salvataggio e a ogni copia, l'editor corregge questa schermata: App mode se il modo tattile è attivo (`TOUCH = ON`), altrimenti Full screen con la sola barra superiore; una schermata già in App mode viene mantenuta. Se il modello non ha uno schermo per i pulsanti, viene aggiunto (vedere [Installare EdgeTX Switcher sulla radio](#installare-edgetx-switcher-sulla-radio)). Il firmware riscrive questo risultato identico.
- Nella parte **Schermi**, ogni schermata mostra le sue impostazioni. La schermata del widget vi appare come la scriverà il salvataggio; in modo **Scrittura**, **Attiva il modo touch (App mode)** e **Esci dal modo touch (1 x 1)** cambiano insieme la schermata del modello e l'impostazione `TOUCH` dei pulsanti. Per le altre schermate, spuntate o togliete la barra superiore, il modo di volo, i cursori S1 / S2, i trim e lo specchio: si impostano schermata per schermata, come in Companion.

### Modificare i timer, le impostazioni del modello, i moduli e i sensori

La parte **Impostazioni del modello** mostra, in modo **Scrittura**, un pulsante **Modifica** su ogni scheda:

| Scheda | Che cosa si imposta |
| --- | --- |
| **Immagine del modello** | un'immagine di `/IMAGES`, o una foto del dispositivo, ritagliata a 192 × 114 punti e salvata con l'insieme. La radio la mostra nell'elenco dei modelli. |
| **Timer 1–3** | modo (in corsa, gas sopra il minimo, proporzionale al gas, parte alla prima attivazione…), interruttore, durata (`m:ss`; `0:00` = cronometro), verso mostrato, bip ogni minuto, conto alla rovescia (silenzioso, bip, voce, con vibrazione) e il suo inizio (da 5 a 30 s), mantenimento, nome. **Elimina** ferma un timer. |
| **Impostazioni del modello** | limiti e trim estesi, visualizzazione e passo dei trim, trim del gas solo al minimo, gas invertito, avviso del gas (e la sua posizione), avviso di telemetria, avviso dei potenziometri, filtro dei tremolii. |
| **Trainer (modello)** | modo (maestro, allievo, presa trainer, Bluetooth, modulo esterno…), primo canale, numero di canali. |
| **Avvisi di segnale debole** | livelli di allarme basso e critico (quello critico deve essere più basso). |
| **Modulo interno / Modulo esterno** | primo canale, numero di canali (mai oltre CH32), armamento con il canale 5 (CH5) o con un interruttore per un modulo CRSF / ELRS. **Failsafe**: proposto solo per i moduli il cui failsafe è inviato dalla radio (FrSky, FlySky, modulo multiprotocollo), con una riga per canale per le posizioni scelte. **Con ELRS o Crossfire, il failsafe non si imposta nella radio**: si imposta nel ricevitore e nel controllore di volo (Betaflight). Il tipo di modulo si sceglie sulla radio. |
| **Sensori di telemetria** | nome (4 caratteri), decimali, registrato nei log, valore mantenuto allo spegnimento, filtro, offset automatico, solo valori positivi. **Elimina** toglie un sensore che non esiste più; la radio lo ritrova alla prossima ricerca se esiste ancora. |

Sono accettati solo i valori che la radio può memorizzare; un valore impossibile è indicato e **Conferma** resta grigio. Come le altre modifiche, attendono nell'editor, il TEST le usa, **Vedi** le mostra prima e dopo (solo i valori che cambiano) e **Salva** le scrive con l'insieme. Nel file cambiano solo le righe dei valori modificati.

> ⚠️ Dopo una modifica dell'armamento o del failsafe, fate un controllo a terra, senza eliche.

### Le impostazioni della radio

La parte **Impostazioni della radio** mostra le impostazioni della radio stessa (`RADIO/radio.yml`), comuni a tutti i modelli, e la radio (tipo, versione di EdgeTX, modo degli stick, tema, modello selezionato). In modo **Scrittura**:

- **Tema dello schermo**: i colori e l'immagine di sfondo della radio. Scegliete un tema del progetto (cartella `THEMES`), o **Crea un tema da una foto…**: un file del dispositivo o un'immagine del progetto, da posizionare e ingrandire alla dimensione dello schermo, con un nome e i colori di un tema esistente. Il nuovo tema viene scritto con l'insieme;
- **Impostazioni generali della radio**: suono (bip, volume principale, volumi dei bip, degli annunci, del variometro e della musica, durata dei bip), vibrazione (modo, forza, durata), avvio e lingua (nessun annuncio all'avvio, nessuna vibrazione all'accensione e allo spegnimento, lingua degli annunci), schermo (retroilluminazione, schermo spento dopo alcuni secondi), allarmi e batteria (livello della batteria, allarme di inattività, «suono spento», allarmi di segnale e di trainer allo spegnimento, pila dell'orologio), altro (fuso orario, unità imperiali, identificativo del proprietario);
- **Trainer (radio)**: per ogni stick del maestro, il canale dell'allievo che lo comanda, la sua azione (spento, somma, sostituisce) e il suo peso.

![Scegliere o creare il tema dello schermo](../EN/img/editor_theme.jpg)

Il modo degli stick e la calibrazione si impostano sulla radio. La calibrazione di una radio non viene mai sostituita. Le impostazioni cambiate vengono scritte con l'insieme, in `RADIO/radio.yml`, con la somma di controllo ricalcolata: la radio accetta il file all'avvio.

**Controllato con il firmware.** 2300 modifiche di queste impostazioni, comprese le posizioni di avvio, i nomi e l'immagine (timer, impostazioni del modello, trainer, allarmi, moduli, failsafe, sensori, impostazioni e trainer della radio, ogni valore ai suoi limiti), sono state lette e riscritte da EdgeTX 2.12.5 compilato dai suoi sorgenti: i file sono identici al byte.

**Controlli:**

- il file viene confrontato, impostazione per impostazione, con il formato EdgeTX della radio (versioni 2.10, 2.11 e 2.12, ogni radio); il risultato compare nel riquadro del pulsante di controllo;
- il file viene letto e poi riscritto con le regole della radio: il risultato deve essere identico al byte;
- la somma di controllo di `RADIO/radio.yml` viene ricalcolata;
- compaiono osservazioni utili: interruttore logico usato ma mancante, interruttore logico che ne usa uno calcolato dopo di lui (il suo effetto arriva un ciclo più tardi, alcuni millisecondi).

Per un'altra versione di EdgeTX, il contenuto è mostrato senza controllo del formato, e viene detto.

## Profili pronti

I profili sono proposti in **Nuovo progetto**, in **Nuovo modello** e quando un modello non ha ancora una configurazione. Sono 15: quad Betaflight, tinywhoop, cinewhoop, lungo raggio GPS, aereo e ala volante INAV, drone ArduPilot (6 modi di volo), aereo RC classico, aliante, elicottero, auto, barca, crawler, drone da ripresa e un profilo vuoto.

![I profili](../EN/img/editor_profiles.jpg)

Segue una domanda: il canale di armamento per il blocco, e il suo verso. Poi vengono create le pagine e i pulsanti:

- ogni **gruppo di scelte** (per esempio ANGLE, HORIZON, ACRO) comanda una **variabile globale**, con un valore per pulsante;
- ogni **pulsante singolo** (per esempio BEEPER) comanda un **interruttore logico**;
- i numeri evitano quelli già usati dal modello della scheda.

Un riepilogo elenca le uscite da collegare. Se il modello EdgeTX è nel progetto, **Collega automaticamente…** le invia ai canali liberi (vedere [Collegare i pulsanti ai canali](#collegare-i-pulsanti-ai-canali)). Altrimenti, in EdgeTX: un mix con sorgente MAX e peso GVn per una variabile globale, un mix MAX attivato da Ln per un interruttore logico. Poi impostate gli intervalli in Betaflight, INAV o ArduPilot.

> Fino alla versione 0.12.0, questa pagina consigliava un mix con *sorgente* GVn al 100 %. Quell'impostazione invia solo circa il 10 % del valore: se l'avete usata, sostituitela con un mix con sorgente MAX e peso GVn.

Nessun profilo mette l'armamento o il taglio motore su un pulsante dello schermo: restano su interruttori fisici.

## Cronologie

Il menu **Progetto** ha una scelta **Cronologia**, con tre modi di tornare indietro:

| | |
| --- | --- |
| **Configurazione EdgeTX Switcher** | Una versione datata della configurazione a ogni apertura, ogni salvataggio e ogni aggiornamento dalla radio. |
| **Modello EdgeTX** | Il modello prima e dopo ogni scrittura. **Riprendi** lo rimette nell'editor (nulla viene scritto prima di **Salva**); **Scarica** lo scarica come file. |
| **Copie automatiche** | I file sostituiti dalle ultime 5 scritture nel progetto, compresi il modello e le impostazioni della radio. Scegliete una data: compare l'elenco dei file, poi **Rimetti questi file** li scrive. La calibrazione attuale della radio viene mantenuta. |

Per la configurazione:

![La cronologia di un file](../EN/img/editor_history.jpg)

- Si conservano fino a **100 versioni** per file, e nessuna viene eliminata prima di un anno.
- **Carica** riapre una versione; **Scarica** la scarica come file.
- Il lavoro non salvato è conservato come bozza, compresi il modello e le impostazioni della radio, anche se il telefono chiude l'app: viene proposto alla prossima apertura.

La cronologia è conservata sul dispositivo, nel browser o nell'app che usate.

### Cambiare dispositivo

Ogni dispositivo, e ogni modo di aprire l'editor, conserva le proprie impostazioni e la propria cronologia. Per spostarle:

1. sul vecchio dispositivo: **Progetto > Cronologia > Configurazione EdgeTX Switcher > Esporta la cronologia**, e **Impostazioni dello strumento > Esporta**;
2. sul nuovo: importate questi due file.

I vostri progetti si trasportano con una **Copia completa (.tar.gz)**: sul nuovo dispositivo è il punto di partenza di un nuovo progetto.

## Il registro

L'ingranaggio ⚙️, all'estrema destra della barra superiore, apre un pannello su tutta la pagina; diventa allora una croce, che lo richiude. In alto: la **lingua** dell'editor, il libro 📖 (i manuali in linea, in questa lingua) e la chiave 🔧 (le impostazioni dello strumento). In basso a sinistra: la versione dell'editor.

Al centro, il **registro**: ogni messaggio dell'editor, ogni domanda con la risposta scelta e i file aperti, con data e in sola lettura, i più recenti in basso. Gli errori sono colorati. Le ultime 1.000 righe sono conservate sul dispositivo; **Copia** le mette negli appunti, **Svuota il diario** le cancella dopo conferma.

![Il registro](../EN/img/editor_journal.jpg)

## Uscire

La **✕** della barra superiore, nella pagina Pulsanti e nella pagina Modello, chiude l'insieme aperto e torna alla schermata iniziale.

Su un computer, il piccolo pittogramma di uscita, all'estrema destra della barra superiore, chiude l'editor. Non c'è su un telefono o un tablet: Android e iOS tengono l'app in memoria, e il loro gesto di chiusura funziona meglio.

L'editor chiede sempre prima di chiudere un insieme o di uscire, anche quando tutto è salvato. Chiedono anche il tasto Indietro di un telefono e la croce della finestra. Se qualcosa non è salvato, la domanda è **Abbandonare le modifiche?**: **Resta** (la scelta proposta) vi lascia sulla pagina per salvare; **Esci senza salvare** chiude l'editor, e queste modifiche vanno perse. Se il browser non permette alla pagina di chiudersi da sola (una scheda normale), un messaggio lo dice: chiudete la scheda. Quando chiudete la finestra con la sua croce, la domanda è quella del browser, il cui testo non si può cambiare.

## Impostazioni dello strumento

L'ingranaggio ⚙️, all'estrema destra della barra superiore, poi la chiave 🔧 aprono le impostazioni dell'editor. Non cambiano nulla nel file della radio. L'aiuto di ogni parte è dietro il **?** accanto al titolo. In fondo sono indicate la versione dell'editor e la versione di EdgeTX Switcher che installa; lo stesso testo compare passando sul nome dello strumento, in alto a sinistra, e nel registro. Sotto: l'indirizzo della pagina ufficiale e **Segnala un problema** (vedere [Segnalare un problema](#segnalare-un-problema)).

Le impostazioni sono raggruppate per tema. Toccate una riga per aprirla; ciò che è scelto è scritto alla fine. La croce in alto a destra chiude la finestra delle impostazioni, come ogni altra finestra.

- **Visualizzazione**: lingua, impostazioni mostrate, testo grande, aiuto, sfondo dell'anteprima;
- **Radio e dimensioni di schermo**: la radio dell'anteprima, la forma dei suoi tasti, l'anteprima su tutte le dimensioni di schermo;
- **Annunci vocali**;
- **Progetto e file**: cartella del progetto, testo del file, copia di queste impostazioni;
- **Aiuto e documentazione**: manuali, visita guidata, scorciatoie da tastiera, registro, segnalazione di un problema;
- **Versione dello strumento**.

| Impostazione | Ruolo |
| --- | --- |
| 🌐 **Lingua dello strumento** | Lingua dell'editor: 14 lingue, le stesse dello script della radio e dei manuali (anche dall'elenco in alto a destra). Al primo avvio è quella del dispositivo. L'arabo si scrive da destra a sinistra. La lingua dei messaggi della radio si imposta nelle impostazioni generali del file. |
| 🧩 **Impostazioni mostrate** | **Completo**: tutte le impostazioni. **Semplificato**: vedere [più avanti](#vista-semplificata). |
| 👓 **Testo grande**, **Aiuto sempre visibile** | Due interruttori, per tutto l'editor. La visita guidata e l'elenco delle scorciatoie da tastiera sono in **Aiuto e documentazione**. |
| 🔘 **Forma dei tasti sotto lo schermo** | Ogni forma è mostrata dal suo disegno: tonda, quadrata, rettangoli, rettangoli verticali, frecce o forcelle. L'opzione **Spazio al centro** lascia un piccolo spazio tra le due metà della fila (3 e 3 pulsanti, o 2 e 2 su una radio con 4 pulsanti), per ogni forma. L'esempio mostra il risultato. Scegliere una radio imposta la forma e lo spazio come sui suoi pulsanti, quando sono noti; potete cambiarli dopo. |
| 💾 **Cartella del progetto** | Dov'è il progetto aperto, e **Cambia** per aprirne un altro. Serve anche per gli annunci e gli sfondi. |
| 🔊 **Annunci vocali** | Attiva gli annunci in TEST e ne regola il volume. |
| 🖼️ **Sfondo dell’anteprima** | All'inizio, lo sfondo del tema scelto nella radio (`RADIO/radio.yml`), letto nella cartella `THEMES` del progetto; se quel tema non c'è, l'immagine di EdgeTX, come sulla radio. Una riga dice quale è mostrata. Potete scegliere un'altra immagine, o nessuna, per giudicare la leggibilità dei testi. Le immagini della scheda SD vengono lette dopo l'apertura delle impostazioni, poi conservate: su un telefono, la prima volta l'elenco può impiegare qualche secondo a riempirsi. |
| 📐 **Radio e dimensioni di schermo** | La radio dell'anteprima: 20 radio, una per riga, ordinate per marca. Quando si apre un progetto, è riconosciuta dalle sue impostazioni (`radio.yml`); lì una TX15 e una TX15 MAX sono uguali, la vostra scelta viene mantenuta. Potete scegliere una radio diversa da quella dei file aperti, per vedere come appare la pagina: viene disegnata subito, anche nella pagina Modello, resta scelta la volta successiva, e una riga permette di tornare indietro. Gli interruttori che i file aperti non hanno sono disegnati e nominati in grigio. **Vedi l’anteprima su tutte le dimensioni di schermo** mostra la pagina nelle quattro dimensioni di schermo di EdgeTX (disegnate solo quando l'aprite). |
| 📤 **Copia di queste impostazioni** | Esporta o importa le impostazioni dello strumento, per un altro dispositivo. |
| 🔄 **Versione dello strumento** | **Cerca un aggiornamento**: solo quando premete questo pulsante, l'editor chiede alla sua pagina ufficiale il numero dell'ultima versione; non viene inviato altro. Se esiste una versione più recente, **Aggiorna ora** la installa e riavvia l'editor (il lavoro in corso è conservato). Una copia offline (zip) rimanda alla pagina di download. |

### Vista semplificata

La vista **Semplificato** mostra le impostazioni comuni e ripiega le altre. Si sceglie nelle impostazioni dello strumento, e resta scelta su questo dispositivo.

- **Pagina Pulsanti**: in ogni riquadro, le impostazioni meno comuni sono sotto una sola riga, **Opzioni avanzate**. La riga nomina quelle usate dal vostro file; un clic le apre.
- **Pagina Modello**: sono mostrate dieci parti. **Altre parti** apre le altre (interruttori logici, ingressi, mix, uscite, modi di volo, variabili, funzioni speciali, file completo). Una parte con una modifica in attesa resta visibile.

Nulla viene tolto o cambiato nei vostri file, e un punto da controllare in un'impostazione ripiegata la apre.

## Scorciatoie da tastiera

| Tasto | Azione |
| --- | --- |
| Ctrl+S | Salvare |
| Ctrl+Shift+S | Esportare una copia in… |
| Ctrl+O | Menu Progetto |
| Ctrl+Z / Ctrl+Y | Annullare / ripetere (pagine Pulsanti e Modello) |
| Ctrl+, | Impostazioni dello strumento |
| E / T | Modo EDIT / TEST |
| PageUp / PageDown | Pagina precedente / seguente |
| 1 … 6 | EDIT: scegliere SW1–SW6; TEST: premere |
| ← → | TEST: pagina precedente / seguente; su un intervallo selezionato: valore precedente / seguente |
| F | TEST: mostrare il menu Footer |
| V | Aprire il controllo |
| H | Cronologia |
| Enter | Confermare il raggruppamento in corso |
| Esc | Chiudere, deselezionare, annullare il raggruppamento in corso |
| ? | Elenco delle scorciatoie |

Su un Mac, Ctrl è il tasto ⌘.

## Aggiornare, disinstallare

**Aggiornare l'app.** Installata dalla pagina dell'editor, si aggiorna da sola quando viene aperta con Internet. Prima di ogni scrittura (Salva, Esporta, Copia completa), controlla anche di essere l'ultima versione, e propone l'aggiornamento se serve, senza perdere il vostro lavoro. Per controllare subito, usate **Cerca un aggiornamento** nelle impostazioni dello strumento. Le nuove versioni sono sulla [pagina di download](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest). Installata dal file zip: sostituite `index.html` nella cartella dell'app con la nuova versione, avviate una volta il lanciatore, poi aprite l'app. Le impostazioni e la cronologia sono conservate.

**Disinstallare.** Nell'app, aprite il menu ⋮ poi **Uninstall** (su un telefono: pressione lunga sull'icona, poi **Uninstall** o **Togli**). Se avete usato il file zip, eliminate anche la sua cartella. I vostri file dei modelli sulla radio non vengono toccati.

## Domande frequenti

**Serve una connessione a Internet?** Non per lavorare: l'editor funziona interamente sul vostro dispositivo, e lo script EdgeTX Switcher che installa è quello che porta con sé. Prima di scrivere, legge su Internet solo il numero della sua ultima versione, per aggiornarsi se serve; non viene inviato nulla. Senza connessione, scrive comunque e lo dice. La pagina Annunci scarica anche il suo motore vocale, una sola volta e su vostra richiesta; i vostri annunci non vengono inviati.


**Il mio file non compare sulla radio.** Controllate che sia in `/SCRIPTS/SWPAGE/`, che abbia esattamente il nome del modello, poi riavviate la radio.

**«Salva» è in grigio.** Nessun progetto è aperto: createne uno, o apritene uno.

**Il modello della radio non è quello dell'editor.** Usate **Progetto > Aggiorna dalla radio**: l'insieme della radio viene scritto subito nel progetto, che diventa uguale alla radio.

**La copia sulla radio mostra una differenza su `radio.yml`.** L'editor mostra ogni impostazione diversa. Quando la radio ha impostazioni più recenti (sfondo, annuncio di avvio…), scegliete **Keep the settings of the destination**, o importate prima dalla radio. Quando cambia solo il modo in cui il file è scritto, viene detto e non viene scritto nulla.

**La mia cartella non è riconosciuta.** Scegliete la radice della scheda, quella che contiene `MODELS` e `SCRIPTS`. Sulla radio collegata via USB, è l'unità stessa. Un progetto richiede una struttura di radio riconosciuta; per una copia, si può usare comunque un'altra cartella.

**Dove sono le vecchie versioni sostituite sulla radio?** In `/SCRIPTS/SWPAGE/BACKUP/` sulla scheda, come archivi `.zip` (gli ultimi 5). Per rimetterle: **Progetto > Cronologia > Copie automatiche**.

**L'editor dice che una scrittura non è terminata.** La radio è stata scollegata o l'app chiusa durante una scrittura. Scegliete **Rimetti com’era**, poi salvate di nuovo.

**I miei trim servono per volare: l'editor può disattivarli?** No, tranne quelli che il vostro file nomina per cambiare pagina o mostrare il menu Footer, e la conferma lo dice. Fino alla versione 0.12.0, un file senza riga `PAGE_PREV` / `PAGE_NEXT` disattivava anche il trim degli alettoni al salvataggio. Per ripristinarlo: parte **Modi di volo** del modello, in Scrittura, **Modifica** sul modo, poi scegliete «own» per questo trim.

**La cronologia è sparita.** Appartiene a ogni browser e a ogni modo di aprire l'editor. Aprite l'editor come al solito, o importate una cronologia esportata.

**Posso ancora modificare il file a mano?** Sì. L'editor conserva i vostri commenti e riscrive solo le righe cambiate. Il [manuale utente](MANUAL.md) descrive ogni riga del file.

## Segnalare un problema

Problemi, domande e idee si scrivono sulla pagina del progetto, su GitHub: [github.com/edgetx-switcher/edgetx-switcher.github.io/issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues). Serve un account GitHub gratuito. Scrivete in **inglese o francese**.

1. Nell'editor, aprite l'ingranaggio ⚙️ > 🔧, poi **Segnala un problema**.
2. Premete **Copia le informazioni**: vengono copiati i numeri di versione, il browser e il registro. Contengono i nomi dei vostri file e modelli, nient'altro.
3. Premete **Apri GitHub**, scegliete il tipo di segnalazione, descrivete ciò che avete fatto, ciò che vi aspettavate e ciò che è successo, poi incollate le informazioni.

L'editor stesso non invia mai nulla: siete voi a scegliere che cosa pubblicare. Le segnalazioni sono pubbliche, quindi non inserite nulla di personale. Aggiungere il vostro file delle impostazioni (`/SCRIPTS/SWPAGE/<model>.txt`) o una foto dello schermo spesso aiuta.

## Cronologia delle versioni

La cronologia è tenuta in inglese: [Version history](../EN/EDITOR.md#version-history).
