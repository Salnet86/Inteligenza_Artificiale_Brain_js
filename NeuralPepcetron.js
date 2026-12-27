
//Tirocinio modello rete Neurale pelcetroni hide layer 

// 1. Funzioni di attivazione e relative derivate (necessarie per l'addestramento)
function Relu(x) {
    return Math.max(0, x);
}

function dRelu(x) {
    return x > 0 ? 1 : 0;
}

function sigmoideo(x) {
    return 1 / (1 + Math.exp(-x));
}

function dSigmoideo(y) {
    // y è già l'output della sigmoide
    return y * (1 - y);
}

// Configurazione della rete
const numInputs = 3;       // umidità, temperatura, tipo liquidi
const numHidden = 10;      // 1 layer nascosto con 10 neuroni
const target = 1;          // Target desiderato
const learningRate = 0.05; // Velocità di apprendimento

// Strutture per pesi e bias
let weightsInputHidden = [];
let biasHidden = [];
let weightsHiddenOutput = [];
let biasOutput = Math.random() * 2 - 1;

// 2. Primo ciclo FOR: inizializza i pesi con valori random tra -1 e 1
for (let i = 0; i < numHidden; i++) {
    weightsInputHidden[i] = [];
    for (let j = 0; j < numInputs; j++) {
        weightsInputHidden[i][j] = Math.random() * 2 - 1;
    }
    biasHidden[i] = Math.random() * 2 - 1;
    
    // Peso che collega ciascuno dei 10 neuroni nascosti al neurone di output
    weightsHiddenOutput[i] = Math.random() * 2 - 1;
}

// 3. Calcolo dello strato nascosto (10 neuroni con attivazione ReLU)
function NeuralHideLayer(inputs) {
    let hiddenOutputs = [];
    let hiddenZ = []; // Valori grezzi prima della ReLU (servono per la derivata)

    for (let i = 0; i < numHidden; i++) {
        let sum = biasHidden[i];
        for (let j = 0; j < numInputs; j++) {
            sum += inputs[j] * weightsInputHidden[i][j];
        }
        hiddenZ[i] = sum;
        hiddenOutputs[i] = Relu(sum);
    }

    return { hiddenOutputs, hiddenZ };
}

// Passaggio in avanti completo (Hidden Layer -> Output Sigmoideo)
function forwardPass(inputs) {
    const { hiddenOutputs, hiddenZ } = NeuralHideLayer(inputs);
    
    let outputSum = biasOutput;
    for (let i = 0; i < numHidden; i++) {
        outputSum += hiddenOutputs[i] * weightsHiddenOutput[i];
    }
    
    const prediction = sigmoideo(outputSum);
    return { prediction, hiddenOutputs, hiddenZ };
}

// 4. Funzione di addestramento (Forward + Backpropagation)
function train(inputs, targetValue, epochs) {
    for (let epoch = 0; epoch < epochs; epoch++) {
        // --- FORWARD PASS ---
        const { prediction, hiddenOutputs, hiddenZ } = forwardPass(inputs);

        // Calcolo dell'errore rispetto al target
        const error = targetValue - prediction;

        // --- BACKPROPAGATION ---
        // Gradiente dello strato di output (Sigmoide)
        const dOutput = error * dSigmoideo(prediction);

        // Gradienti dello strato nascosto (ReLU)
        let dHidden = [];
        for (let i = 0; i < numHidden; i++) {
            dHidden[i] = dOutput * weightsHiddenOutput[i] * dRelu(hiddenZ[i]);
        }

        // Aggiornamento pesi e bias: Hidden -> Output
        for (let i = 0; i < numHidden; i++) {
            weightsHiddenOutput[i] += learningRate * dOutput * hiddenOutputs[i];
        }
        biasOutput += learningRate * dOutput;

        // Aggiornamento pesi e bias: Input -> Hidden
        for (let i = 0; i < numHidden; i++) {
            for (let j = 0; j < numInputs; j++) {
                weightsInputHidden[i][j] += learningRate * dHidden[i] * inputs[j];
            }
            biasHidden[i] += learningRate * dHidden[i];
        }

        // Stampa ogni 200 epoche per monitorare la convergenza verso 1
        if (epoch % 200 === 0 || epoch === epochs - 1) {
            console.log(`Epoca ${epoch} | Output: ${prediction.toFixed(6)} | Errore: ${error.toFixed(6)}`);
        }
    }
}

// --- ESEMPIO DI UTILIZZO ---
// Input normalizzati (es. umidità: 0.75, temperatura: 0.42, tipo liquidi: 0.80)
const sensorInputs = [0.75, 0.42, 0.80];

console.log("Predizione iniziale (prima del training):", forwardPass(sensorInputs).prediction);
console.log("--- Inizio Addestramento ---");

train(sensorInputs, target, 1000);

console.log("--- Fine Addestramento ---");
console.log("Predizione finale:", forwardPass(sensorInputs).prediction);
