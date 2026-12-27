<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mimesya - Analisi pH 2015 (Brain.js + Plotly.js)</title>
  <script src="https://unpkg.com/brain.js"></script>
  <script src="https://cdn.plot.ly/plotly-2.27.0.min.js"></script>
  <style>
    body { font-family: system-ui, sans-serif; margin: 24px; background: #f5f7f6; color: #1f2937; }
    .wrap { max-width: 1100px; margin: auto; background: #fff; padding: 24px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,.06); }
    .grid { display: grid; grid-template-columns: 1fr; gap: 20px; margin-top: 20px; }
    .card { border: 1px solid #e5e7eb; border-radius: 8px; padding: 12px; }
    .meta { background: #f0fdf4; border-left: 4px solid #16a34a; padding: 12px 16px; border-radius: 6px; }
  </style>
</head>
<body>
  <div class="wrap">
    <h1>Mimesya — Dataset 2015 (Brain.js + Plotly.js)</h1>
    <div class="meta" id="metrics">Addestramento in corso...</div>
    <div class="grid">
      <div class="card" id="chart-serie"></div>
      <div class="card" id="chart-residui"></div>
    </div>
  </div>

  <script>
    const dataset2015 = {
      localita: "Mimesya - Stabilimento Estratti Botanici (es. Savigliano, IT)",
      anno: 2015,
      rilevazioni_mensili: [
        { mese: "2015-01", temperatura_media: 2.7, umidita_media: 80.5, acidita_ph: 5.5 },
        { mese: "2015-02", temperatura_media: 4.3, umidita_media: 77.0, acidita_ph: 5.6 },
        { mese: "2015-03", temperatura_media: 9.1, umidita_media: 73.5, acidita_ph: 5.6 },
        { mese: "2015-04", temperatura_media: 13.8, umidita_media: 69.0, acidita_ph: 5.7 },
        { mese: "2015-05", temperatura_media: 17.6, umidita_media: 70.5, acidita_ph: 5.7 },
        { mese: "2015-06", temperatura_media: 22.1, umidita_media: 67.0, acidita_ph: 5.8 },
        { mese: "2015-07", temperatura_media: 26.2, umidita_media: 62.5, acidita_ph: 5.9 },
        { mese: "2015-08", temperatura_media: 24.0, umidita_media: 66.0, acidita_ph: 5.8 },
        { mese: "2015-09", temperatura_media: 18.8, umidita_media: 72.5, acidita_ph: 5.6 },
        { mese: "2015-10", temperatura_media: 12.9, umidita_media: 81.0, acidita_ph: 5.5 },
        { mese: "2015-11", temperatura_media: 7.6, umidita_media: 83.0, acidita_ph: 5.5 },
        { mese: "2015-12", temperatura_media: 3.4, umidita_media: 85.0, acidita_ph: 5.4 }
      ]
    };

    const rows = dataset2015.rilevazioni_mensili;
    const normT = (t) => t / 35;
    const normU = (u) => u / 100;
    const normPh = (p) => (p - 5.0) / 1.5;
    const denormPh = (v) => v * 1.5 + 5.0;

    // Split semplice: 9 mesi train, 3 mesi test (ott-dic)
    const trainRows = rows.slice(0, 9);
    const testRows = rows.slice(9);

    const net = new brain.NeuralNetwork({ hiddenLayers: [4], activation: "sigmoid" });
    const stats = net.train(
      trainRows.map((d) => ({
        input: { t: normT(d.temperatura_media), u: normU(d.umidita_media) },
        output: { ph: normPh(d.acidita_ph) }
      })),
      { iterations: 4000, errorThresh: 0.002 }
    );

    const predAll = rows.map((d) =>
      Number(denormPh(net.run({ t: normT(d.temperatura_media), u: normU(d.umidita_media) }).ph).toFixed(2))
    );
    const realAll = rows.map((d) => d.acidita_ph);
    const residui = realAll.map((r, i) => Number((r - predAll[i]).toFixed(2)));

    const maeTest =
      testRows.reduce((acc, d) => {
        const idx = rows.indexOf(d);
        return acc + Math.abs(realAll[idx] - predAll[idx]);
      }, 0) / testRows.length;

    document.getElementById("metrics").innerHTML =
      `Epoche: <strong>${stats.iterations}</strong> | Errore train: <strong>${stats.error.toFixed(5)}</strong> | MAE test (ott-dic): <strong>${maeTest.toFixed(3)} pH</strong>`;

    const mesi = rows.map((d) => d.mese);

    Plotly.newPlot("chart-serie", [
      { x: mesi, y: realAll, name: "pH Reale", mode: "lines+markers", line: { color: "#15803d", width: 3 } },
      { x: mesi, y: predAll, name: "pH Brain.js", mode: "lines+markers", line: { color: "#7c3aed", dash: "dash" } },
      { x: mesi, y: mesi.map(() => 5.9), name: "Limite sup. (5.9)", mode: "lines", line: { color: "#dc2626", dash: "dot" } },
      { x: mesi, y: mesi.map(() => 5.4), name: "Limite inf. (5.4)", mode: "lines", line: { color: "#dc2626", dash: "dot" } }
    ], {
      title: "pH Reale vs Brain.js con bande di controllo (2015)",
      yaxis: { title: "pH", range: [5.2, 6.1] },
      hovermode: "x unified"
    });

    Plotly.newPlot("chart-residui", [
      {
        x: mesi,
        y: residui,
        type: "bar",
        name: "Residuo (Reale - Predetto)",
        marker: { color: residui.map((v) => (Math.abs(v) > 0.1 ? "#ea580c" : "#0284c7")) }
      }
    ], {
      title: "Residui mensili (controllo derive / overfitting su 12 mesi)",
      yaxis: { title: "Delta pH" }
    });
  </script>
</body>
</html>
