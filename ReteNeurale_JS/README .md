Tirocinante presso arcobaleno IFTS Tecniche di applicazione informatiche iot supervisione reti Neurali anno 2017 e 2018 analisi dati JSON previsioni statistiche machine learing Autore Salvatore professione intelligenza artificiale 


# Percettrone Multistrato (MLP) in JavaScript Puro per Statistiche Chimico-Fisiche

## Contesto e Origine del Progetto
Questo progetto nasce dalla ricostruzione di un modello sviluppato durante un'esperienza da **tirocinante sull'Intelligenza Artificiale applicata in ambito aziendale**. 

In contesti industriali e di laboratorio (come macchinari di linea, pannelli operatore HMI o interfacce web locali), spesso non è possibile installare ambienti Python o pesanti librerie esterne. La soluzione adottata consiste nell'implementare direttamente le **funzioni matematiche alla base del Machine Learning in JavaScript puro**, creando un modello leggero, trasparente e privo di dipendenze per stimare grandezze chimico-fisiche (nel caso specifico, la relazione tra la quantità/proprietà di un **liquido** e la sua **temperatura**).

---

## Architettura del Modello
Il codice implementa da zero un **Percettrone Multistrato (Multilayer Perceptron - MLP)** strutturato per risolvere problemi di regressione non lineare:

* **Input Layer (1 ingresso):** Riceve la misura fisica in ingresso (`liquido`).
* **Primo Hidden Layer (`Hede_uno_Layer`):** 10 neuroni completamente connessi, ciascuno dotato di peso, bias e funzione di attivazione **ReLU**.
* **Secondo Hidden Layer (`Hede_due_Layer`):** 10 neuroni collegati tramite una matrice di pesi $10 \times 10$ al primo strato nascosto, anch'essi attivati tramite **ReLU**.
* **Output Layer (`Output_Layer`):** 1 neurone lineare di uscita che restituisce la stima continua della grandezza target (`Temperature`).

---

## Funzionamento Matematico
Senza l'ausilio di framework esterni, il motore di calcolo esegue esplicitamente le tre fasi dell'apprendimento supervisionato:

1. **Forward Pass:** Propaga il dato d'ingresso attraverso le somme pesate e le attivazioni non lineari $\text{ReLU}(x) = \max(0, x)$ fino a generare una previsione.
2. **Calcolo dell'Errore e Backpropagation:** Confronta il valore stimato con il dato sperimentale reale ($\text{errore} = \text{target} - \text{predizione}$) e propaga il gradiente a ritroso lungo gli strati sfruttando la derivata della ReLU.
3. **Discesa del Gradiente (Gradient Descent):** Aggiorna iterativamente pesi e bias ad ogni epoca in base al *learning rate* (`lr`), riducendo progressivamente lo scarto tra modello e comportamento fisico reale.

---

## Come Utilizzarlo
1. Popolare gli array `liquido` (variabile indipendente) e `Temperature` (variabile target) con le rilevazioni sperimentali.
2. Calibrare eventualmente il numero di `epoche` e il *learning rate* (`lr`) in base alla scala dei dati inseriti (è consigliabile normalizzare valori molto grandi per evitare l'esplosione dei gradienti).
3. Eseguire la funzione `training()` per addestrare i pesi della rete e utilizzare i layer in sequenza (`Hede_uno_Layer` $\rightarrow$ `Hede_due_Layer` $\rightarrow$ `Output_Layer`) per effettuare nuove previsioni.
