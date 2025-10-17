var resultado = document.getElementById('resultado');
var numeroAnterior = 0;
var simboloAtual = null;

function adicionar(tecla, tipo) {
    if (tipo === 'simbolo') {
        simboloAtual = tecla;
        numeroAnterior = Number(resultado.value); // guarda o número atual
        resultado.value = ''; // limpa a tela para digitar o próximo número
    }

    if (tipo === 'numero') {
        if (Number(resultado.value) === 0) {
            resultado.value = tecla; 
        } else{
            resultado.value += tecla; // adiciona o número na tela
        }
    }
}


function calcular() {
    let numeroAtual = Number(resultado.value);
    let total = 0;

    if (simboloAtual === '+') total = numeroAnterior + numeroAtual;
    if (simboloAtual === '-') total = numeroAnterior - numeroAtual;
    if (simboloAtual === '*') total = numeroAnterior * numeroAtual;
    if (simboloAtual === '/') total = numeroAnterior / numeroAtual;

    resultado.value = total; // mostra o resultado
}

function limpar() { 
    resultado.value = 0;
}