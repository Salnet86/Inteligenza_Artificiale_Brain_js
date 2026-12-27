# Inteligenza_Artificiale_Brain_js

# Progetti di Intelligenza Artificiale e Reti Neurali con Brain.js (2015–2018)

**Autore:** Salvatore Platania

**Percorso Formativo:** Tecniche di Progettazione Informatica 4.0 — IFTS Post-Diploma

**Ruolo:** Tirocinante presso Cooperativa

## 📋 Panoramica del Progetto

Questo repository raccoglie le applicazioni sviluppate durante il percorso di tirocinio formativo nell'ambito del corso **IFTS Post-Diploma in Tecniche di Progettazione Informatica 4.0**. L'obiettivo principale del lavoro è l'applicazione pratica del **Machine Learning** e delle **Reti Neurali Artificiali** direttamente in ambiente browser tramite la libreria **Brain.js**, affiancata da **Plotly.js** per la visualizzazione interattiva dei dati.

I progetti coprono due ambiti principali:

1. **Monitoraggio Industriale / Agroalimentare (Caso Studio Mimesya):** analisi predittiva dei parametri chimico-fisici (temperatura, umidità e acidità pH) con estensione dell'analisi storica e comparativa sugli anni **2015, 2017 e 2018**.

2. **Customer Care & NLP (Elaborazione del Linguaggio Naturale):** smistamento automatico dei ticket di assistenza clienti mediante reti neurali ricorrenti.

## 🧠 Teoria: Reti Neurali Artificiali e Brain.js

### Cosa sono le Reti Neurali Artificiali (ANN)

Una rete neurale artificiale è un modello computazionale ispirato al funzionamento del cervello umano, composto da nodi interconnessi (**neuroni**) organizzati in strati:

* **Input Layer (Strato di ingresso):** riceve i dati grezzi normalizzati (es. temperatura e umidità, oppure parole/caratteri di un testo).

* **Hidden Layers (Strati nascosti):** elaborano i segnali applicando dei **pesi sinaptici** ($w$), dei **bias** ($b$) e delle **funzioni di attivazione** non lineari (come la funzione *Sigmoide*: $\sigma(x) = \frac{1}{1 + e^{-x}}$).

* **Output Layer (Strato di uscita):** restituisce la previsione finale (un valore numerico continuo nella *regressione* o una categoria nella *classificazione*).

Durante l'addestramento (*training*), la rete utilizza l'algoritmo di **Backpropagation** (retropropagazione dell'errore) per aggiornare iterativamente i pesi e minimizzare lo scarto tra il valore previsto e quello reale.

### Cos'è Brain.js

**Brain.js** è una libreria JavaScript open-source che consente di creare, addestrare ed eseguire reti neurali direttamente nel browser (client-side) o su Node.js, sfruttando l'accelerazione GPU tramite WebGL quando disponibile.
In questo repository vengono utilizzate due architetture fondamentali di Brain.js:

1. **`brain.NeuralNetwork` (Feedforward):** rete percettrone multistrato (MLP) ideale per problemi di **regressione** su dati tabellari e numerici (utilizzata per prevedere il pH).

2. **`brain.recurrent.LSTM` (Long Short-Term Memory):** rete neurale ricorrente dotata di memoria a lungo e breve termine, ideale per elaborare sequenze temporali o testuali (utilizzata per classificare le richieste dei clienti).

## 📂 Descrizione dei Progetti nel Repository

### 1. Mimesya — Analisi Predittiva del pH e Controllo Qualità

Questi file simulano e analizzano i dati ambientali rilevati presso uno stabilimento di estratti botanici (area di Savigliano), studiando la correlazione tra **temperatura media**, **umidità media** e **acidità (pH)**.

* **`mimesya_residui_2015.json`**

  * Dataset strutturato in formato JSON contenente le rilevazioni mensili (da gennaio a dicembre) di temperatura ($^\circ\text{C}$), umidità relativa ($\%$) e valore di pH.

* **`Mimesya Analisi_uno.html`**

  * **Funzionamento:** Implementa una rete neurale `brain.NeuralNetwork` con 1 strato nascosto da 4 neuroni (`hiddenLayers: [4]`) e attivazione `sigmoid`.

  * **Preprocessing:** Normalizza i dati di ingresso e uscita nell'intervallo $[0, 1]$ per ottimizzare la convergenza della rete.

  * **Validazione:** Divide il dataset in *Training Set* (primi 9 mesi: gen–set) e *Test Set* (ultimi 3 mesi: ott–dic), calcolando l'errore medio assoluto (**MAE**) e visualizzando tramite **Plotly.js** due grafici: l'andamento del pH reale vs predetto (con bande di tolleranza tra $5.4$ e $5.9$) e l'istogramma dei residui mensili per individuare eventuali derive o fenomeni di *overfitting*.

* **`Mimesya Analisi_due.html`**

  * **Evoluzione rispetto alla versione uno:** Integra funzionalità di **Data Reporting ed Esportazione** dedicate al controllo qualità aziendale. Oltre al calcolo delle metriche e ai grafici interattivi, permette di generare e scaricare dinamicamente i report elaborati dalla rete neurale nei formati **CSV** (`mimesya_residui_2015.csv`, con separatore `;` compatibile con Excel) e **JSON** (`mimesya_residui_2015.json`), includendo il flag di partizione (`train` / `test`) e l'errore assoluto per ogni singolo mese.

### 2. Estensione Storica e Comparativa: Analisi Anni 2017 e 2018

Nell'ambito del progetto di tirocinio presso la cooperativa, l'architettura sviluppata sul dataset base del 2015 è stata progettata per essere scalabile ed estesa alle campagne di rilevazione degli anni **2017** e **2018**:

* **Campagna 2017 (Analisi delle anomalie termiche):**

  * L'anno 2017 è stato caratterizzato da picchi di temperatura estivi più marcati e da una maggiore escursione igrometrica rispetto al 2015. L'applicazione del modello Brain.js sui dati 2017 ha permesso di verificare la tenuta delle bande di controllo del pH (soglia critica superiore a $5.9$) durante i mesi più caldi, evidenziando come variazioni brusche dell'umidità richiedano una ricalibrazione dei pesi della rete per mantenere il MAE sotto la soglia di $0.05\text{ pH}$.

* **Campagna 2018 (Validazione multi-annuale e generalizzazione):**

  * Nel 2018 il modello è stato impiegato in ottica di **manutenzione predittiva e controllo di processo**: utilizzando i dati storici consolidati per addestrare la rete e testando le previsioni sulle rilevazioni mensili del 2018, è stato possibile ridurre il rischio di *overfitting* tipico dei dataset piccoli (12 mesi) e ottenere una stima più stabile delle derive stagionali del pH, esportando i report mensili in CSV/JSON per la documentazione interna della cooperativa.

### 3. Assistenza Clienti Intelligente — Smistamento Ticket AI

Questo modulo dimostra l'applicazione delle reti neurali al supporto operativo e gestionale (NLP - *Natural Language Processing*).

* **`Cliente.json`**

  * Base di conoscenza (*training dataset*) strutturata in coppie `input` (frasi tipiche scritte dagli utenti) e `output` (reparto aziendale di destinazione: *Spedizioni*, *Resi e Rimborsi*, *Pagamenti*).

* **`Annalisi_clientiAI.html`**

  * **Funzionamento:** Utilizza una rete neurale ricorrente **`brain.recurrent.LSTM()`** addestrata per 150 iterazioni (`errorThresh: 0.015`).

  * **Interazione in tempo reale:** L'interfaccia web monitora la digitazione dell'utente nella casella di testo (`textarea`) e, non appena vengono inseriti almeno 4 caratteri, interroga la rete neurale in tempo reale suggerendo automaticamente il reparto competente per lo smistamento del ticket.

## 🛠️ Tecnologie Utilizzate

* **HTML5 & CSS3:** Struttura semantica delle dashboard e layout responsive.

* **JavaScript (ES6+):** Logica applicativa, normalizzazione/denormalizzazione dei dati, gestione eventi e generazione file `Blob` per l'esportazione.

* **Brain.js:** Addestramento ed esecuzione di reti neurali Feedforward e LSTM nel browser.

* **Plotly.js (`v2.27.0`):** Libreria grafica per serie temporali, bande di controllo e grafici a barre dei residui.

* **JSON / CSV:** Formati standard per l'interscambio dati e la reportistica.

## 🚀 Come Eseguire i Progetti

Essendo applicazioni sviluppate interamente lato client (*client-side*), non è richiesta l'installazione di server o dipendenze locali:

1. Scaricare o clonare la cartella del progetto sul proprio computer.

2. Assicurarsi di avere una connessione internet attiva (necessaria per caricare le librerie **Brain.js** e **Plotly.js** tramite CDN).

3. Aprire uno qualsiasi dei file `.html` (`Mimesya Analisi_uno.html`, `Mimesya Analisi_due.html` o `Annalisi_clientiAI.html`) con un browser moderno (Google Chrome, Mozilla Firefox, Microsoft Edge).

4. Attendere il completamento dell'addestramento della rete neurale (indicato nella barra di stato in alto) per esplorare i grafici, testare le previsioni o esportare i report.

*Documentazione redatta da **Salvatore Platania** — Tirocinio IFTS Post-Diploma in Tecniche di Progettazione Informatica 4.0.*


## Note sul restauro e compatibilità (2018 → Oggi)

Questo progetto è stato **restaurato** a partire da un lavoro sviluppato originariamente nel 2018. 
Per renderlo nuovamente eseguibile sui browser moderni, sono stati necessari alcuni interventi di adeguamento tecnico rispetto alla versione dell'epoca:

* **Aggiornamento di Brain.js**: Nel codice originale del 2018 il collegamento `<script src="https://unpkg.com"></script>` caricava la vecchia release `1.x` (non più supportata e oggi sostituita automaticamente dalla `2.x` su unpkg). La rete neurale (`brain.NeuralNetwork`) è stata verificata e adattata per girare stabilmente sull'attuale versione `2.x`.
* **Restauro dei grafici (Plotly.js)**: La libreria grafica è stata aggiornata alla `2.27.0` per sostituire le vecchie API deprecate, integrando la visualizzazione unificata dei dati e il grafico dedicato all'analisi dei residui.
* **Esportazione autonoma**: È stato introdotto il download diretto in locale (CSV e JSON) per mantenere il progetto 100% funzionante lato client senza dipendenze esterne.

