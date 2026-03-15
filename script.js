// Elementos do DOM
const btnSortear = document.getElementById('btnSortear');
const quantidade = document.getElementById('quantidade');
const minimo = document.getElementById('minimo');
const maximo = document.getElementById('maximo');
const semRepeticao = document.getElementById('semRepeticao');
const resultadoDiv = document.getElementById('resultado');
const erroDiv = document.getElementById('erro');
const animacao = document.getElementById('animacao');

// Função para validar os campos
function validarCampos() {
    // Verificar campos vazios
    if (!quantidade.value || !minimo.value || !maximo.value) {
        throw new Error('Por favor, preencha todos os campos!');
    }

    const qtd = parseInt(quantidade.value);
    const min = parseInt(minimo.value);
    const max = parseInt(maximo.value);

    // Verificar se máximo é maior que mínimo
    if (max <= min) {
        throw new Error('O valor máximo deve ser maior que o valor mínimo!');
    }

    // Verificar quantidade vs intervalo quando não repetir
    if (semRepeticao.checked && qtd > (max - min + 1)) {
        throw new Error('Quantidade de números maior que o intervalo disponível!');
    }

    return { qtd, min, max };
}

// Função para sortear números
function sortearNumeros(qtd, min, max, semRepetir) {
    const numerosSorteados = [];

    if (semRepetir) {
        while (numerosSorteados.length < qtd) {
            const numero = Math.floor(Math.random() * (max - min + 1)) + min;
            if (!numerosSorteados.includes(numero)) {
                numerosSorteados.push(numero);
            }
        }
    } else {
        for (let i = 0; i < qtd; i++) {
            const numero = Math.floor(Math.random() * (max - min + 1)) + min;
            numerosSorteados.push(numero);
        }
    }

    return numerosSorteados;
}

// Função para exibir os resultados com animação
function exibirResultado(numeros) {
    resultadoDiv.innerHTML = '';
    
    numeros.forEach((numero, index) => {
        setTimeout(() => {
            const numeroElement = document.createElement('span');
            numeroElement.className = 'numero-sorteado';
            numeroElement.textContent = numero;
            resultadoDiv.appendChild(numeroElement);
        }, index * 100); // Atraso para cada número aparecer sequencialmente
    });
}

// Função principal
function realizarSorteio() {
    // Esconder mensagem de erro
    erroDiv.classList.remove('mostrar');
    
    // Iniciar animação
    animacao.classList.add('sorteando');
    
    try {
        // Validar campos
        const { qtd, min, max } = validarCampos();
        
        // Limpar resultado anterior
        resultadoDiv.innerHTML = '';
        
        // Pequeno atraso para a animação
        setTimeout(() => {
            // Sortear números
            const numeros = sortearNumeros(qtd, min, max, semRepeticao.checked);
            
            // Exibir resultado
            exibirResultado(numeros);
            
            // Parar animação
            animacao.classList.remove('sorteando');
        }, 500);
        
    } catch (error) {
        // Se houver erro, parar animação e mostrar mensagem
        setTimeout(() => {
            animacao.classList.remove('sorteando');
            erroDiv.textContent = error.message;
            erroDiv.classList.add('mostrar');
        }, 500);
    }
}

// Event listener
btnSortear.addEventListener('click', realizarSorteio);

// Permitir sorteio com a tecla Enter
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        realizarSorteio();
    }
});