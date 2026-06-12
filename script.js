// CORREÇÃO: Nome alterado para listaCartasOriginais para bater com a função de renderização
const listaCartasOriginais = [
    { img: "hornet.png", character: "hornet" },
    { img: "hornet.png", character: "hornet" },
    { img: "lace.png", character: "lace" },
    { img: "lace.png", character: "lace" },
    { img: "shakra.png", character: "shakra" },
    { img: "shakra.png", character: "shakra" },
    { img: "sherma.png", character: "sherma" },
    { img: "sherma.png", character: "sherma" },
    { img: "trobio.png", character: "trobio" },
    { img: "trobio.png", character: "trobio" },
    { img: "garmond.png", character: "garmond" },
    { img: "garmond.png", character: "garmond" }
];

// Configurações de tempo por dificuldade (em segundos)
const temposDificuldade = {
    facil: 60,
    normal: 40,
    dificil: 20
};

let dificuldadeSelecionada = 'normal'; // Padrão
let tempoRestante = 0;
let intervaloCronometro = null;

let primeiraCarta = null;
let segundaCarta = null;
let travarTabuleiro = false;
let paresEncontrados = 0;

// Altera a dificuldade ativa no menu
function selecionarDificuldade(dificuldade, botao) {
    dificuldadeSelecionada = dificuldade;
    
    // Remove a classe de seleção de todos os botões e adiciona no atual
    document.querySelectorAll('.botoes .buttom').forEach(btn => {
        btn.classList.remove('selecionado');
    });
    botao.classList.add('selecionado');
}

// Algoritmo Fisher-Yates para embaralhamento real
function embaralhar(array) {
    let m = array.length, t, i;
    while (m) {
        i = Math.floor(Math.random() * m--);
        t = array[m];
        array[m] = array[i];
        array[i] = t;
    }
    return array;
}

// Monta as linhas e os cards dinamicamente na tela
function gerarTabuleiro() {
    const tabuleiro = document.getElementById("tabuleiro");
    tabuleiro.innerHTML = ""; // Limpa jogos anteriores

    // Agora a referência casa perfeitamente com a constante global
    const cartasEmbaralhadas = embaralhar([...listaCartasOriginais]);
    
    // Criando uma estrutura de grade: 3 linhas com 4 cartas cada
    const totalColunas = 4;
    let linhaAtual;

    cartasEmbaralhadas.forEach((carta, index) => {
        if (index % totalColunas === 0) {
            linhaAtual = document.createElement("div");
            linhaAtual.classList.add("linha");
            tabuleiro.appendChild(linhaAtual);
        }

        const cardElement = document.createElement("div");
        cardElement.classList.add("card");
        cardElement.dataset.character = carta.character;
        cardElement.addEventListener("click", virarCarta);

        cardElement.innerHTML = `
            <div class="face frente"><img src="cards/${carta.img}" alt="${carta.character}"></div>
            <div class="face verso"><img src="cards/fundo.png" alt="Verso"></div>
        `;

        linhaAtual.appendChild(cardElement);
    });
}

// Controla as regras de clique e virada de cartas
function virarCarta() {
    if (travarTabuleiro) return;
    if (this === primeiraCarta) return; // Evita clicar duas vezes no mesmo card

    this.classList.add("virada");

    if (!primeiraCarta) {
        primeiraCarta = this;
        return;
    }

    segundaCarta = this;
    verificarPar();
}

// Verifica se os atributos data-character combinam
function verificarPar() {
    let ePar = primeiraCarta.dataset.character === segundaCarta.dataset.character;
    ePar ? desabilitarCartas() : desvirarCartas();
}

function desabilitarCartas() {
    primeiraCarta.removeEventListener("click", virarCarta);
    segundaCarta.removeEventListener("click", virarCarta);
    
    paresEncontrados++;
    resetarTurno();

    // Condição de Vitória
    if (paresEncontrados === listaCartasOriginais.length / 2) {
        clearInterval(intervaloCronometro);
        setTimeout(() => {
            alert("Parabéns! Você venceu o jogo antes do tempo acabar!");
            irmenu();
        }, 500);
    }
}

function desvirarCartas() {
    travarTabuleiro = true;

    setTimeout(() => {
        primeiraCarta.classList.remove("virada");
        segundaCarta.classList.remove("virada");
        resetarTurno();
    }, 1000); // Dá 1 segundo para memorizar
}

function resetarTurno() {
    [primeiraCarta, segundaCarta] = [null, null];
    travarTabuleiro = false;
}

// Formata segundos em string estruturada MM:SS
function formatarTempo(tempo) {
    let minutos = Math.floor(tempo / 60);
    let segundos = tempo % 60;
    return `${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`;
}

// Inicia a partida e dispara o cronômetro regressivo
function comecarjogo() {
    document.getElementById("menu").style.display = "none";
    document.getElementById("jogo").style.display = "flex";

    // Reseta status lógico do jogo
    paresEncontrados = 0;
    resetarTurno();
    
    // Configura e renderiza tabuleiro
    gerarTabuleiro();

    // Define o tempo baseado na dificuldade escolhida
    tempoRestante = temposDificuldade[dificuldadeSelecionada];
    document.getElementById("tempoExibido").innerText = formatarTempo(tempoRestante);

    // Inicia contagem regressiva
    clearInterval(intervaloCronometro);
    intervaloCronometro = setInterval(() => {
        tempoRestante--;
        document.getElementById("tempoExibido").innerText = formatarTempo(tempoRestante);

        if (tempoRestante <= 0) {
            clearInterval(intervaloCronometro);
            alert("O tempo acabou! Fim de Jogo.");
            irmenu();
        }
    }, 1000);
}

// Retorna para a tela de menu limpando processos
function irmenu() {
    clearInterval(intervaloCronometro);
    document.getElementById("jogo").style.display = "none";
    document.getElementById("menu").style.display = "flex";
}

// Marca o botão normal como selecionado visualmente na inicialização do script
document.addEventListener("DOMContentLoaded", () => {
    const btnNormal = document.getElementById("btn2");
    if(btnNormal) btnNormal.classList.add("selecionado");
});