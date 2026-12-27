<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <title>Smistamento Ticket AI - Brain.js</title>
   <script src="https://unpkg.com/brain.js"></script>
  <style>
    body { font-family: Arial, sans-serif; max-width: 500px; margin: 50px auto; padding: 20px; }
    textarea { width: 100%; height: 100px; padding: 10px; margin-bottom: 15px; font-size: 16px; }
    .box { padding: 15px; background: #f4f4f9; border-radius: 8px; border-left: 5px solid #4a90e2; }
    #stato { font-size: 14px; color: #666; margin-bottom: 10px; }
  </style>
</head>
<body>

  <h2>Assistenza Clienti Intelligente</h2>
  <div id="stato">Addestramento rete neurale in corso...</div>

  <textarea id="messaggio" placeholder="Scrivi qui il tuo problema (es. 'il mio pacco non arriva' oppure 'voglio indietro i soldi')..."></textarea>

  <div class="box">
    <strong>Reparto suggerito:</strong> <span id="risultato">In attesa di testo...</span>
  </div>

  <script>
    const net = new brain.recurrent.LSTM();

    const datiAddestramento = [
      { input: "dove si trova il mio pacco", output: "Spedizioni" },
      { input: "la consegna è in ritardo", output: "Spedizioni" },
      { input: "corriere non è passato", output: "Spedizioni" },
      { input: "codice tracciamento bloccato", output: "Spedizioni" },
      { input: "voglio fare il reso", output: "Resi e Rimborsi" },
      { input: "prodotto rotto voglio i soldi indietro", output: "Resi e Rimborsi" },
      { input: "come restituisco l articolo", output: "Resi e Rimborsi" },
      { input: "rimborso non ancora ricevuto", output: "Resi e Rimborsi" },
      { input: "non riesco a pagare con la carta", output: "Pagamenti" },
      { input: "scaricare la fattura dell ordine", output: "Pagamenti" },
      { input: "pagamento rifiutato al checkout", output: "Pagamenti" },
      { input: "problema con addebito", output: "Pagamenti" }
    ];

    setTimeout(() => {
      net.train(datiAddestramento, {
        iterations: 150,
        errorThresh: 0.015
      });

      document.getElementById('stato').innerText = "✅ AI pronta! Inizia a scrivere qui sotto.";
    }, 100);

    const textarea = document.getElementById('messaggio');
    const risultatoSpan = document.getElementById('risultato');

    textarea.addEventListener('input', () => {
      const testo = textarea.value.toLowerCase().trim();
      
      if (testo.length < 4) {
        risultatoSpan.innerText = "Continua a scrivere...";
        return;
      }

      const previsione = net.run(testo);
      risultatoSpan.innerText = previsione || "Generico";
    });
  </script>

</body>
</html>
