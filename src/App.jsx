import { useState, useEffect, use } from 'react';
import { supabase } from './supabase';
import './App.css';

export default function App() {
    
    const [hp, setHp] = useState(1);
    const [sta, setSta] = useState(1);
    const [man, setMan] = useState(1);
    const [hpMax, setHpMax] = useState(1);
    const [staMax, setStaMax] = useState(1);
    const [manMax, setManMax] = useState(1);
    const [name, setName] = useState('a');
    const [forca, setForca] = useState(4);
    const [resistencia, setResistencia] = useState(4);
    const [conjuracao, setConjuracao] = useState(4);
    const [carisma, setCarisma] = useState(4);
    const [intelecto, setIntelecto] = useState(4);
    const [destreza, setDestreza] = useState(4);
    const [resultado, setResultado] = useState(1);

    
    useEffect(() => {
    async function buscar() {
    const { data, error } = await supabase.from('personagens').select('*');
    console.log(data, error);
    if (error) return;

        setHpMax(data[0].hp);
        setStaMax(data[0].stamina);
        setManMax(data[0].mana);
        setHp(data[0].hp);
        setSta(data[0].stamina);
        setMan(data[0].mana);
        setName(data[0].nome);
        setForca(data[0].forca);
        setResistencia(data[0].resistencia);
        setConjuracao(data[0].conjuracao);
        setCarisma(data[0].carisma);
        setIntelecto(data[0].intelecto);
        setDestreza(data[0].destreza);



    }
    buscar();
    }, []);

// rolagem
//     const caixa = new Uint32Array(1); // uma caixinha que guarda 1 número
// crypto.getRandomValues(caixa);    // coloca um número sorteado nela
// console.log(caixa[0]);            // algo entre 0 e 4294967295
// const d6 = (caixa[0] % 6) + 1;

// function rolarDado(lados) {
//   const caixa = new Uint32Array(1);
//   const total = 4294967296;               // quantos números existem
//   const limite = total - (total % lados); // até aqui divide certinho

//   do {                                    // "faça..."
//     crypto.getRandomValues(caixa);
//   } while (caixa[0] >= limite);           // "...e repita se cair na sobra"

//   return (caixa[0] % lados) + 1;
// }
    
    // function rolarD20(){
    //     setResultado( Math.floor(Math.random() * 20) + 1);
    // }
    
    function alterarStatus(quantia, what){
    if(what === 'hp'){
      let porcentagem = (hp / hpMax * 100);
      setHp(hp + quantia);
      let novoHp = hp + quantia;
      
        if(novoHp > hpMax){
          setHp(hpMax);
        }
        if(novoHp < 0){
          setHp(0);
        }
        if(novoHp >= 0){
          barrinhaHp.style.width = porcentagem + '%';
        }
    }

    if(what === 'sta'){
      let porcentagem = (sta / staMax * 100);
      setSta(sta + quantia);
      let novoSta = sta + quantia;
      
        if(novoSta > staMax){
          setSta(staMax);
        }
        if(novoSta < 0){
          setSta(0);
        }
        if(novoSta >= 0){
          barrinhaSta.style.width = porcentagem + '%';
        }
      }

    if(what === 'man'){
      let porcentagem = (man / manMax * 100);
      setMan(man + quantia);
      let novoMan = man + quantia;

        if(novoMan > manMax){
          setMan(manMax);
        }
        if(novoMan < 0){
            setMan(0);
        }
        if(novoMan >= 0){
            barrinhaMan.style.width = porcentagem + '%';
        }
        
        
    }
}

  

  function diminuirMaisVida(){
    alterarStatus(-5, 'hp');
  }

  function diminuirVida(){
    alterarStatus(-1, 'hp');
  }

  function aumentarMaisVida(){
    alterarStatus(+5, 'hp');
  }
  
  function aumentarVida(){
    alterarStatus(+1, 'hp');
  }

  
  function aumentarMaisStamina(){
    alterarStatus(+5, 'sta');
  }
  function aumentarStamina(){
    alterarStatus(+1, 'sta');
  }
  function diminuirMaisStamina(){
    alterarStatus(-5, 'sta');
  }
  function diminuirStamina(){
    alterarStatus(-1, 'sta');
  }


  function aumentarMaisMana(){
    alterarStatus(+5, 'man');
  }
  function aumentarMana(){
    alterarStatus(+1, 'man');
  }
  function diminuirMaisMana(){
    alterarStatus(-5, 'man');
  }
  function diminuirMana(){
    alterarStatus(-1, 'man');
  }


  return (
    <section className="todaTela">

    <section className="up">
        <div className="esquerda">
            <a href="">  Voltar </a>
            <h3>{name}</h3>
        </div>

        <div className="direita">
            <a href="">sla</a>
        </div>

    </section>

    <section className="down">
        <div className="down1">

            {/* <div className="title">
                <h1 className="recursos">Informações</h1>
            </div> */}

            <section className="Personagem">
                <div className="ImagemPersonagem">
                    <img className="imagemPerso" src="https://i.pinimg.com/736x/e4/6a/d0/e46ad092ee6a67ec364d5cb76a6aa394.jpg" alt="" />
                </div>

                <div className="InformacoesPersonagem">
                    <div className="informacoesUm">
                        <h5>Personagem</h5>
                        <h5>Humano</h5>
                        <h5>Exorcista</h5>
                    </div>

                    <div className="informacoesDois">
                        <h2>{name}</h2>
                    </div>

                    <div className="linha">
                    
                    </div>

                </div>
            </section>

            <div className="title2">
                <h1 className="recursos">Recursos</h1>
            </div>

            <div className="titulo">
                <h3>VIDA</h3>    
            </div>

        
            <section className="Barra">
                
                <div className="hp1">
                    <button className="botoes" onClick={diminuirMaisVida}> ⟪ </button>
                    <button className="botoes" onClick={diminuirVida}> ⟨ </button>
                </div>

                <div className="hp2"> 
                    <h1 id="vida">{hp + '/' + hpMax}</h1>
                    <div id="barrinhaHp" className="barrinhaHp">
                    </div>
                </div>

                <div className="hp3">
                    <button className="botoes" onClick={aumentarVida}> ⟩ </button>
                    <button className="botoes" onClick={aumentarMaisVida}> ⟫ </button>

                </div>
            </section>
            
            <div className="titulo">
                <h3>STAMINA</h3>
            </div>
            <section className="Barra">
                <div className="hp1">
                    <button className="botoes" onClick={diminuirMaisStamina}> ⟪ </button>
                    <button className="botoes" onClick={diminuirStamina}> ⟨ </button>
                </div>

                <div className="hp2"> 
                    <h1 id="stamina"> {sta + '/' + staMax} </h1>
                    <div id="barrinhaSta" className="barrinhaSta">
                    </div>
                </div>

                <div className="hp3">
                    <button className="botoes" onClick={aumentarStamina}> ⟩ </button>
                    <button className="botoes" onClick={aumentarMaisStamina}> ⟫ </button>

                </div>
            </section>
            

                <div className="titulo">
                    <h3>MANA</h3>
                </div>
            <section className="Barra">
                <div className="hp1">
                    <button className="botoes" onClick={diminuirMaisMana}> ⟪ </button>
                    <button className="botoes" onClick={diminuirMana}> ⟨ </button>
                </div>

                <div className="hp2"> 
                    <h1 id="mana"> {man + '/' + manMax} </h1>
                    <div id="barrinhaMan" className="barrinhaMan">
                    </div>
                </div>

                <div className="hp3">
                    <button className="botoes" onClick={aumentarMana}> ⟩ </button>
                    <button className="botoes" onClick={aumentarMaisMana}> ⟫ </button>

                </div>
            </section>

            
            
            
            
            
        </div>
        
        <div className="down2">
            <div className="title">
                <h1 className="recursos">Perícias</h1>
            </div>

            <div className="la">
            <div className="linha2"></div>
            </div>

             <section className="pericia">
                 <div className="dado">
                    <div className="dado1">
                        <button className="rolarDado"></button>
                        <h4 className="pericias">Força</h4>
                    </div>
                    <div className="dado2">
                        <h4>FOR</h4>
                        <h4>bonus</h4>
                    </div>
                 </div>
                 <div className="dado">
                    <div className="dado1">
                        <button className="rolarDado"></button>
                        <h4 className="pericias">Magia</h4>
                    </div>
                    <div className="dado2">
                        <h4>CON</h4>
                        <h4>bonus</h4>
                    </div>
                 </div>
                 <div className="dado">
                    <div className="dado1">
                        <button className="rolarDado"></button>
                        <h4 className="pericias">Defesa</h4>
                    </div>
                    <div className="dado2">
                        <h4>RES</h4>
                        <h4>bonus</h4>
                    </div>
                 </div>
                 <div className="dado">
                    <div className="dado1">
                        <button className="rolarDado"></button>
                        <h4 className="pericias">Espírito</h4>
                    </div>
                    <div className="dado2">
                        <h4>RES</h4>
                        <h4>bonus</h4>
                    </div>
                 </div>
                 <div className="dado">
                    <div className="dado1">
                        <button className="rolarDado"></button>
                        <h4 className="pericias">Precisão</h4>
                    </div>
                    <div className="dado2">
                        <h4>DES</h4>
                        <h4>bonus</h4>
                    </div>
                 </div>
                 <div className="dado">
                    <div className="dado1">
                        <button className="rolarDado"></button>
                        <h4 className="pericias">Velocidade</h4>
                    </div>
                    <div className="dado2">
                        <h4>DES</h4>
                        <h4>bonus</h4>
                    </div>
                 </div>
                 <div className="dado">
                    <div className="dado1">
                        <button className="rolarDado"></button>
                        <h4 className="pericias">Sabedoria</h4>
                    </div>
                    <div className="dado2">
                        <h4>INT</h4>
                        <h4>bonus</h4>
                    </div>
                 </div>
                 <div className="dado">
                    <div className="dado1">
                        <button className="rolarDado"></button>
                        <h4 className="pericias">Reação</h4>
                    </div>
                    <div className="dado2">
                        <h4>DES</h4>
                        <h4>bonus</h4>
                    </div>
                 </div>
                 <div className="dado">
                    <div className="dado1">
                        <button className="rolarDado"></button>
                        <h4 className="pericias">Intimidação</h4>
                    </div>
                    <div className="dado2">
                        <h4>CAR</h4>
                        <h4>bonus</h4>
                    </div>
                 </div>
                 <div className="dado">
                    <div className="dado1">
                        <button className="rolarDado"></button>
                        <h4 className="pericias">Intuição</h4>
                    </div>
                    <div className="dado2">
                        <h4>INT</h4>
                        <h4>bonus</h4>
                    </div>
                 </div>
                 <div className="dado">
                    <div className="dado1">
                        <button className="rolarDado"></button>
                        <h4 className="pericias">Furtividade</h4>
                    </div>
                    <div className="dado2">
                        <h4>DES</h4>
                        <h4>bonus</h4>
                    </div>
                 </div>
                 <div className="dado">
                    <div className="dado1">
                        <button className="rolarDado"></button>
                        <h4 className="pericias">Enganação</h4>
                    </div>
                    <div className="dado2">
                        <h4>CAR</h4>
                        <h4>bonus</h4>
                    </div>
                 </div>
                 <div className="dado">
                    <div className="dado1">
                        <button className="rolarDado"></button>
                        <h4 className="pericias">Sorte</h4>
                    </div>
                    <div className="dado2">
                        <h4>CAR</h4>
                        <h4>bonus</h4>
                    </div>
                 </div>
                 <div className="dado">
                    <div className="dado1">
                        <button className="rolarDado"></button>
                        <h4 className="pericias">Força</h4>
                    </div>
                    <div className="dado2">
                        <h4>FOR</h4>
                        <h4>bonus</h4>
                    </div>
                 </div>

                 
             </section>

        </div>
        
        <div className="down3">
            <div className="title">
                <h1 className="recursos">Atributos</h1>

            </div>
            
            <section className="Atributo">
    
                <div className="atributo1">
                    <div className="atributos">
                        <h1>{forca}</h1>
                        <h5>força</h5>
                        <h2>FOR</h2>
                        
                    </div>
                    <div className="atributos">
                        <h1>{destreza}</h1>
                        <h5>destreza</h5>
                        <h2>DES</h2>
                    </div>
                </div>
                
                <div className="atributo2">
                    <div className="atributos">
                        <h1>{resistencia}</h1>
                        <h5>resistência</h5>
                        <h2>RES</h2>
                    </div>
                    <div className="atributos">
                        <h1>{intelecto}</h1>
                        <h5>intelecto</h5>
                        <h2>INT</h2>
                    </div>
                </div>
                
                <div className="atributo3">
                    <div className="atributos">
                        <h1>{conjuracao}</h1>
                        <h5>conjuração</h5>
                        <h2>CON</h2>
                    </div>
                    <div className="atributos">
                        <h1>{carisma}</h1>
                        <h5>carisma</h5>
                        <h2>CAR</h2>
                    </div>
                </div>
                
                <div className="circulo">
                    <div className="circulo2">
                        <h3 className="textinho">Atributos</h3>
                    </div>
                </div>


            </section>
            
            {/* <div className='teste3'>
            <button className='teste3' onClick={rolarD20}></button>            
            <h3 className='teste3'>{resultado}</h3>
            </div> */}
        </div>
    </section>
</section>


)
}

