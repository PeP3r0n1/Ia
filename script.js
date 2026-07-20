// ======================================
// PERSONAGEM
// ======================================

// Pegando os elementos da página

const personagem = document.getElementById("personagem");
const escudo = document.getElementById("escudo");
const explosao = document.getElementById("explosao");


// ======================================
// FUNÇÕES DO PERSONAGEM
// ======================================

// Faz o personagem pular

function pular(){

    personagem.style.top = "180px";

    setTimeout(function(){

        personagem.style.top = "250px";

    },400);

}



// Ataque

function atacar(){

    explosao.style.display = "block";

    setTimeout(function(){

        explosao.style.display = "none";

    },300);

}



// Escudo

function defender(){

    escudo.style.display = "block";

    setTimeout(function(){

        escudo.style.display = "none";

    },500);

}



// ======================================
// TEACHABLE MACHINE
// ======================================


// COLE AQUI O LINK DO SEU MODELO

const URL = "https://teachablemachine.withgoogle.com/models/aJka4VK0E/";



let model;
let webcam;
let labelContainer;
let maxPredictions;



// Carrega o modelo

async function init() {

    model = await tmImage.load(
        URL + "model.json",
        URL + "metadata.json"
    );

    maxPredictions = model.getTotalClasses();

    webcam = new tmImage.Webcam(250,250,true);

    await webcam.setup();

    await webcam.play();

    window.requestAnimationFrame(loop);

    document
        .getElementById("webcam-container")
        .appendChild(webcam.canvas);

}



// Atualiza continuamente

async function loop(){

    webcam.update();

    await predict();

    window.requestAnimationFrame(loop);

}



// Faz a previsão

async function predict(){

    const prediction = await model.predict(webcam.canvas);

    let maior = 0;

    let gesto = "";



    for(let i=0;i<prediction.length;i++){

        if(prediction[i].probability > maior){

            maior = prediction[i].probability;

            gesto = prediction[i].className;

        }

    }



    document.getElementById("classe").innerHTML = gesto;

    document.getElementById("confianca").innerHTML =
        Math.round(maior*100)+"%";



    // Só aceita acima de 90%

    if(maior < 0.90){

        return;

    }



    // ==========================================
    // DESAFIO - fazer a IA reconhecer os gestos
    // ==========================================

    if (gesto=="joinha"){
        pular();
    }

    if(gesto=="maoFechada"){
        defender();
    }

    if(gesto=="maoAberta"){
        atacar();
    }
}



// Inicia tudo

init();