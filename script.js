let cards = [
    //   img  / id  / id par   imagem guarda o caminho da imagem o id e o id do par
    ["hornet.png", 0 , 1 ]
    ["hornet.png", 1 , 0 ]
    ["lace.png",   2 , 3 ]
    ["lace.png",   3 , 2 ]
    ["shakra.png", 4 , 5 ]
    ["shakra.png", 5 , 4 ]
    ["sherma.png", 6 , 7 ]
    ["sherma.png", 7 , 6 ]
    ["trobio.png", 8 , 9 ]
    ["trobio.png", 9 , 8 ]
    ["grindle.png",10, 11]
    ["grindle.png",11, 10]
];

function embaralhar(array) { 
    return [...array].sort(() => Math.random() - 0.5);
}

function jogo(){

}

 function comecarjogo(){
    document.getElementById("menu").style.display = "none"
    document.getElementById("jogo").style.display = "flex"

    
    
 }

 


 function irmenu(){
    document.getElementById("jogo").style.display = "none"
    document.getElementById("menu").style.display = "flex"
 }

 /**
 * NOTAS DE DESENVOLVIMENTO: JOGO DA MEMÓRIA (ESTRUTURAÇÃO E LÓGICA)
 * * Objetivo: Mapear a matriz de dados [imagem, posicao, posicaoPar] para os 
 * elementos visuais (HTML) e garantir o comportamento dinâmico do tabuleiro.
 */

// =========================================================================
// 1. O ELO ENTRE OS DADOS E A TELA (DVs vs. ARRAYS)
// =========================================================================

/* Para que a tela saiba quem é quem sem expor as respostas diretamente no HTML:
   
   - Elemento HTML como "Espelho": Cada DIV precisa carregar uma identidade única 
     que corresponda ao índice ou à posição do seu array de dados.
     *Dica:* Explore as propriedades 'data-*' do HTML5 (ex: data-index). Elas 
     são perfeitas para guardar essa coordenada oculta na DIV.

   - Renderização Dinâmica: Em vez de criar as DIVs manualmente no HTML, 
     use o JavaScript para percorrer a sua lista de cartas principais.
     Para cada item da lista, gere uma DIV, injete o identificador dela e 
     adicione-a ao container do tabuleiro.

   - O Gatilho do Clique: Ao clicar em uma DIV, o evento ('click') deve ler 
     esse identificador oculto. Com esse número em mãos, você faz a busca 
     no seu array original para saber qual imagem revelar e qual é o par correspondente.
*/

// =========================================================================
// 2. EMBARALHAMENTO (DEIXAR AS POSIÇÕES ALEATÓRIAS)
// =========================================================================

/* Para que o jogo mude a cada partida, o segredo é mexer na ordem dos dados 
   ANTES de renderizá-los na tela.
   
   - A Armadilha do 'sort()': Evite usar `array.sort(() => Math.random() - 0.5)`. 
     Embora pareça simples, esse método não distribui as cartas de forma 
     verdadeiramente aleatória (algumas posições ficam viciadas).

   - O Caminho Elegante (Fisher-Yates): O algoritmo ideal funciona de trás para frente. 
     Você começa do último elemento do array, escolhe um índice aleatório anterior 
     a ele, e troca os dois de lugar. Depois, avança para o penúltimo elemento 
     e repete o processo até chegar ao início.

   - Ajuste de Posição pós-embaralhamento: Como suas cartas têm um valor de 
     "posição" estático dentro do array de 3 elementos, lembre-se de decidir se:
     1. A "posição" guardada será o índice real da carta após o embaralhamento.
     2. Ou se o embaralhamento apenas dita a ordem visual, enquanto o ID lógico 
        da carta permanece intacto para a validação do par.
*/

// =========================================================================
// 3. FLUXO LOGÍSTICO DE COMPARAÇÃO (INSIGHTS)
// =========================================================================

/*
   - Estado do Jogo: Mantenha um array temporário para guardar o rastro das 
     cartas viradas na rodada atual (máximo 2).
   
   - A Validação: Quando a segunda carta for virada, compare o identificador 
     dela com o 'posicaoPar' da primeira (ou vice-versa). Se baterem, ponto para 
     o jogador. Se não, use um breve 'setTimeout' para esconder as imagens 
     novamente, dando tempo para o jogador memorizar antes do próximo movimento.
*/




//Lógica formatação de tempo ===================================================================================
// let tempoSegundos = 0;
//     function formatarTempo(tempo) {
//     let horas = Math.floor(tempo / 3600);
//     let minutos = Math.floor((tempo % 3600) / 60);
//     let segundos = tempo % 60;

//     return `${String(horas).padStart(2, '0')}:${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`;
// }

//     intervalo = setInterval(() => {
//         tempoSegundos++;

//         document.getElementById("tempo").innerText = 
//         formatarTempo(tempoSegundos);
//         if (tempoSegundos >= 10) {
//             clearInterval(intervalo);
//             alert("Tempo esgotado!");
//             sessionStorage.clear();
//             window.location.href = "resultado.html"
//         }  
//     }, 1000);

