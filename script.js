let vida = document.getElementById("vida");
const diminuirMaisVida = document.getElementById("diminuirMaisVida");
const diminuirVida = document.getElementById("diminuirVida");
const aumentarVida = document.getElementById("aumentarVida");
const aumentarMaisVida = document.getElementById("aumentarMaisVida");
let barrinha = document.getElementById("barrinha");

let pontosDeVida = 70;
let pvMaximo = 70;
vida.textContent = pontosDeVida + ' / ' + pvMaximo;


function alterarHp(quantia){
    pontosDeVida = pontosDeVida + quantia;
    
    let porcentagem = (pontosDeVida / pvMaximo * 100);
    
    
    if(pontosDeVida >= 0){
        vida.textContent = pontosDeVida + ' / ' + pvMaximo;
        barrinha.style.width = porcentagem + '%';
    }
    if(pontosDeVida >= pvMaximo){
        vida.textContent = pvMaximo + ' / ' + pvMaximo;
        barrinha.style.width = "100%";
        pontosDeVida = pvMaximo;
    }
    

    if(pontosDeVida < 0){
        barrinha.style.width = "0%"
        pontosDeVida = 0;
        vida.textContent = pontosDeVida + ' / ' + pvMaximo;
    }
        }



aumentarVida.addEventListener("click", function(){
    alterarHp(+1);
    
})

aumentarMaisVida.addEventListener("click", function(){
    alterarHp(+5);
})

diminuirVida.addEventListener("click", function(){
    alterarHp(-1);
})

diminuirMaisVida.addEventListener("click", function(){
    alterarHp(-5);
})