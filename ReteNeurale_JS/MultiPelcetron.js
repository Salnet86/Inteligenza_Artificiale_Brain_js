let liquido = [];
let Temperature = [];


const Neuroni = 10;
const lr = 0.001;


// Pesi e Bias
let pesi_H1 = [], bias_H1 = [];
let pesi_H2 = [], bias_H2 = [];
let pesi_Out = [], bias_Out = Math.random();


for (let i = 0; i < Neuroni; i++) {
    pesi_H1[i] = Math.random() * 0.1;
    bias_H1[i] = Math.random();
    
    pesi_H2[i] = [];
    for (let j = 0; j < Neuroni; j++) {
        pesi_H2[i][j] = Math.random() * 0.1;
    }
    bias_H2[i] = Math.random();
    
    pesi_Out[i] = Math.random() * 0.1;
}


function Relu(x) {
    return x > 0 ? x : 0;
}


function dRelu(x) {
    return x > 0 ? 1 : 0;
}


function Hede_uno_Layer(x) {
    let z = [], a = [];
    for (let i = 0; i < Neuroni; i++) {
        z[i] = x * pesi_H1[i] + bias_H1[i];
        a[i] = Relu(z[i]);
    }
    return { z, a };
}


function Hede_due_Layer(input_H1) {
    let z = [], a = [];
    for (let i = 0; i < Neuroni; i++) {
        let somma = bias_H2[i];
        for (let j = 0; j < Neuroni; j++) {
            somma += input_H1[j] * pesi_H2[i][j];
        }
        z[i] = somma;
        a[i] = Relu(somma);
    }
    return { z, a };
}


function Output_Layer(input_H2) {
    let out = bias_Out;
    for (let i = 0; i < Neuroni; i++) {
        out += input_H2[i] * pesi_Out[i];
    }
    return out;
}


function training() {
    let epoche = 100;


    for (let e = 0; e < epoche; e++) {
        for (let d = 0; d < liquido.length; d++) {
            let x = liquido[d];
            let target = Temperature[d];


            // Forward
            let h1 = Hede_uno_Layer(x);
            let h2 = Hede_due_Layer(h1.a);
            let pred = Output_Layer(h2.a);


            // Gradienti (Delta)
            let d_Out = target - pred;
            
            let d_H2 = [];
            for (let i = 0; i < Neuroni; i++) {
                d_H2[i] = (d_Out * pesi_Out[i]) * dRelu(h2.z[i]);
            }


            let d_H1 = [];
            for (let j = 0; j < Neuroni; j++) {
                let err = 0;
                for (let i = 0; i < Neuroni; i++) {
                    err += d_H2[i] * pesi_H2[i][j];
                }
                d_H1[j] = err * dRelu(h1.z[j]);
            }


            // Aggiornamento pesi e bias
            bias_Out += lr * d_Out;
            for (let i = 0; i < Neuroni; i++) {
                pesi_Out[i] += lr * d_Out * h2.a[i];
                bias_H2[i] += lr * d_H2[i];
                for (let j = 0; j < Neuroni; j++) {
                    pesi_H2[i][j] += lr * d_H2[i] * h1.a[j];
                }
                bias_H1[i] += lr * d_H1[i];
                pesi_H1[i] += lr * d_H1[i] * x;
            }
        }
    }
}

