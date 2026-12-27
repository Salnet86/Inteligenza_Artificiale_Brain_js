const chatMessages = document.getElementById("chat-messages");
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const statusDot = document.getElementById("status-dot");
const statusText = document.getElementById("status-text");
const trainMetrics = document.getElementById("train-metrics");
const appVersion = document.getElementById("app-version");
const btnClear = document.getElementById("btn-clear");

const STORAGE_KEY = "cartesio_lstm_model_v1";
let net = null;

function getTime() {
  return new Date().toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" });
}

function appendMessage(text, sender = "bot") {
  const wrapper = document.createElement("div");
  wrapper.className = `message ${sender}`;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = sender === "bot" ? "C" : "TU";

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;

  const time = document.createElement("span");
  time.className = "time";
  time.textContent = getTime();

  bubble.appendChild(time);
  wrapper.appendChild(avatar);
  wrapper.appendChild(bubble);
  chatMessages.appendChild(wrapper);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function enableChat(readyMessage) {
  statusDot.classList.add("ready");
  statusText.textContent = "Rete Neurale Online";
  userInput.disabled = false;
  sendBtn.disabled = false;
  userInput.focus();
  chatMessages.innerHTML = "";
  appendMessage(readyMessage, "bot");
}

async function initCartesio() {
  try {
    const response = await fetch("data.json");
    if (!response.ok) throw new Error("Impossibile leggere data.json");
    const data = await response.json();

    appVersion.textContent = `${data.botName} ${data.version}`;
    net = new brain.recurrent.LSTM({
      hiddenLayers: data.config.hiddenLayers || [24]
    });

    const cachedModel = localStorage.getItem(STORAGE_KEY);
    if (cachedModel) {
      net.fromJSON(JSON.parse(cachedModel));
      trainMetrics.textContent = "Modello caricato da cache locale";
      enableChat("Bentornato! Cartesio e pronto. Come posso assisterti?");
      return;
    }

    statusText.textContent = "Addestramento LSTM...";
    setTimeout(() => {
      const formattedData = data.trainingData.map((item) => ({
        input: item.input.toLowerCase(),
        output: item.output
      }));

      const stats = net.train(formattedData, {
        iterations: data.config.iterations || 350,
        errorThresh: data.config.errorThresh || 0.015
      });

      localStorage.setItem(STORAGE_KEY, JSON.stringify(net.toJSON()));
      trainMetrics.textContent = `Epoche: ${stats.iterations} | Errore: ${stats.error.toFixed(4)}`;
      enableChat("Addestramento completato! Sono Cartesio, chiedimi pure informazioni interne.");
    }, 50);
  } catch (err) {
    statusText.textContent = "Errore avvio server";
    appendMessage("Errore: avvia i file tramite un server locale (es. Live Server) per caricare data.json.", "bot");
    console.error(err);
  }
}

function handleUserQuery(query) {
  const cleanQuery = query.trim();
  if (!cleanQuery || !net) return;

  appendMessage(cleanQuery, "user");
  userInput.value = "";

  setTimeout(() => {
    const reply = net.run(cleanQuery.toLowerCase());
    const finalReply =
      reply && reply.trim().length > 2
        ? reply
        : "Non ho ancora istruzioni precise su questo punto. Prova a riformulare o contatta l'interno 402.";
    appendMessage(finalReply, "bot");
  }, 180);
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  handleUserQuery(userInput.value);
});

document.querySelectorAll(".chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!userInput.disabled) {
      handleUserQuery(btn.dataset.msg);
    }
  });
});

btnClear.addEventListener("click", () => {
  chatMessages.innerHTML = "";
  appendMessage("Cronologia pulita. Sono a tua disposizione!", "bot");
});

initCartesio();
