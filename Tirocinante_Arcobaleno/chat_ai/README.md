Cartesio AI — Assistenza Personale Interna
Progetto di tirocinio formativo sulle reti neurali sviluppato presso Cooperativa Arcobaleno, con interfaccia in stile web app anni 2017–2018 e motore locale basato su Brain.js (brain.recurrent.LSTM) e Plotly.js (nelle analisi/moduli correlati).

Team di sviluppo (2017–2018)
Salvatore — ITIS Grassi (informatica)

Marziella — Avogadro (informatica)

Maurizio — Peano (Elettronica)

Contesto del tirocinio
Il progetto nasce durante il percorso di tirocinio presso Cooperativa Arcobaleno (biennio 2017–2018) con l'obiettivo di sperimentare in locale un assistente conversazionale interno per il supporto operativo del personale (procedure, ticket IT, orari, badge, comunicazioni di servizio) senza dipendere da servizi cloud esterni.

chat_ai/
├── index.html   # Interfaccia a due colonne (sidebar + area chat)
├── style.css    # Stile flat/Material anni 2017–2018
├── app.js       # Caricamento dati, LSTM Brain.js, cache localStorage e UI
└── data.json    # Dataset di addestramento (coppie input/output)

Come funziona il progetto
Interfaccia (index.html + style.css): riproduce una dashboard intranet anni 2017–2018 con barra laterale scura, indicatori di stato dell'addestramento, domande rapide e bolle di conversazione.

Dataset (data.json): raccoglie le coppie input / output usate per istruire l'assistente sulle richieste interne più frequenti.

Rete neurale (app.js + Brain.js):

Istanzia una rete ricorrente brain.recurrent.LSTM con i parametri di data.json.

Esegue l'addestramento sul browser e salva i pesi in localStorage (cartesio_lstm_model_v1) per velocizzare i riavvii.

Genera le risposte in locale tramite net.run(), con un messaggio di fallback quando la rete non ha una risposta utile.

## Note sul restauro e compatibilità (2018 → Oggi)

Questo progetto è stato ** restaurato** a partire da un lavoro sviluppato originariamente nel 2018. 
Per renderlo nuovamente eseguibile sui browser moderni, sono stati necessari alcuni interventi di adeguamento tecnico rispetto alla versione dell'epoca:

* **Aggiornamento di Brain.js**: Nel codice originale del 2018 il collegamento `<script src="https://unpkg.com"></script>` caricava la vecchia release `1.x` (non più supportata e oggi sostituita automaticamente dalla `2.x` su unpkg). La rete neurale (`brain.NeuralNetwork`) è stata verificata e adattata per girare stabilmente sull'attuale versione `2.x`.
  



