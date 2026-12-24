let vida = document.getElementById("vida");
let stamina = document.getElementById("stamina");
let mana = document.getElementById("mana");


const diminuirMaisVida = document.getElementById("diminuirMaisVida");
const diminuirVida = document.getElementById("diminuirVida");
const aumentarVida = document.getElementById("aumentarVida");
const aumentarMaisVida = document.getElementById("aumentarMaisVida");

const diminuirMaisStamina = document.getElementById("diminuirMaisStamina");
const diminuirStamina = document.getElementById("diminuirStamina");
const aumentarStamina = document.getElementById("aumentarStamina");
const aumentarMaisStamina = document.getElementById("aumentarMaisStamina");

const diminuirMaisMana = document.getElementById("diminuirMaisMana");
const diminuirMana = document.getElementById("diminuirMana");
const aumentarMana = document.getElementById("aumentarMana");
const aumentarMaisMana = document.getElementById("aumentarMaisMana");

let barrinhaHp = document.getElementById("barrinhaHp");
let barrinhaSta = document.getElementById("barrinhaSta");
let barrinhaMan = document.getElementById("barrinhaMan");

let pontosDeVida = 70;
let pvMaximo = 70;
vida.textContent = pontosDeVida + ' / ' + pvMaximo;


function alterarHp(quantia){
    pontosDeVida = pontosDeVida + quantia;
    
    let porcentagem = (pontosDeVida / pvMaximo * 100);
    
    
    if(pontosDeVida >= 0){
        vida.textContent = pontosDeVida + ' / ' + pvMaximo;
        barrinhaHp.style.width = porcentagem + '%';
    }
    if(pontosDeVida >= pvMaximo){
        vida.textContent = pvMaximo + ' / ' + pvMaximo;
        barrinhaHp.style.width = "100%";
        pontosDeVida = pvMaximo;
    }
    

    if(pontosDeVida < 0){
        barrinhaHp.style.width = "0%"
        pontosDeVida = 0;
        vida.textContent = pontosDeVida + ' / ' + pvMaximo;
    }
        }

    
let pontosDeStamina = 100;
let staminaMaximo = 100;
stamina.textContent = pontosDeStamina + ' / ' + staminaMaximo;


function alterarSta(quantiaSta){
    pontosDeStamina = pontosDeStamina + quantiaSta;
    
    let porcentagem = (pontosDeStamina / staminaMaximo * 100);
    
    
    if(pontosDeStamina >= 0){
        stamina.textContent = pontosDeStamina + ' / ' + staminaMaximo;
        barrinhaSta.style.width = porcentagem + '%';
    }
    if(pontosDeStamina >= staminaMaximo){
        stamina.textContent = staminaMaximo + ' / ' + staminaMaximo;
        barrinhaSta.style.width = "100%";
        pontosDeStamina = staminaMaximo;
    }
    

    if(pontosDeStamina < 0){
        barrinhaSta.style.width = "0%"
        pontosDeStamina = 0;
        stamina.textContent = pontosDeStamina + ' / ' + staminaMaximo;
    }
        }
    

        let pontosDeMana = 100;
        let manaMaximo = 100;
mana.textContent = pontosDeMana + ' / ' + staminaMaximo;


function alterarMan(quantiaSta){
    pontosDeMana = pontosDeMana + quantiaSta;
    
    let porcentagem = (pontosDeMana / staminaMaximo * 100);
    
    
    if(pontosDeMana >= 0){
        mana.textContent = pontosDeMana + ' / ' + manaMaximo;
        barrinhaMan.style.width = porcentagem + '%';
    }
    if(pontosDeMana >= manaMaximo){
        mana.textContent = manaMaximo + ' / ' + manaMaximo;
        barrinhaMan.style.width = "100%";
        pontosDeStamina = manaMaximo;
    }
    

    if(pontosDeMana < 0){
        barrinhaMan.style.width = "0%"
        pontosDeMana = 0;
        mana.textContent = pontosDeMana + ' / ' + manaMaximo;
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




aumentarStamina.addEventListener("click", function(){
    alterarSta(+1);
    
})

aumentarMaisStamina.addEventListener("click", function(){
    alterarSta(+5);
})

diminuirStamina.addEventListener("click", function(){
    alterarSta(-1);
})

diminuirMaisStamina.addEventListener("click", function(){
    alterarSta(-5);
})




aumentarMana.addEventListener("click", function(){
    alterarMan(+1);
    
})

aumentarMaisMana.addEventListener("click", function(){
    alterarMan(+5);
})

diminuirMana.addEventListener("click", function(){
    alterarMan(-1);
})

diminuirMaisMana.addEventListener("click", function(){
    alterarMan(-5);
})