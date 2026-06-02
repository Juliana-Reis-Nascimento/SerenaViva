// =================================================
// ANIMAÇÃO DE ELEMENTOS AO ROLAR A PÁGINA
// =================================================

// Seleciona todos os elementos que possuem a classe "animar"
const elementos = document.querySelectorAll('.animar');

// Função responsável por verificar se os elementos
// estão visíveis na área da tela do usuário
function mostrarElementos() {

  // Percorre todos os elementos encontrados
  elementos.forEach((elemento) => {

    // Obtém a posição do topo do elemento em relação à janela visível
    const posicao = elemento.getBoundingClientRect().top;

    // Obtém a altura atual da janela do navegador
    const alturaTela = window.innerHeight;

    // Verifica se o elemento entrou na área visível da tela
    // O valor 100 cria uma pequena antecipação da animação
    if (posicao < alturaTela - 100) {

      // Adiciona a classe "mostrar"
      // Essa classe ativa a animação definida no CSS
      elemento.classList.add('mostrar');
    }

  });

}

// Executa a função assim que a página é carregada
// para verificar elementos já visíveis
mostrarElementos();

// Executa a função sempre que o usuário rolar a página
// permitindo que novos elementos apareçam com animação
window.addEventListener('scroll', mostrarElementos);