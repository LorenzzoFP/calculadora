var botao = document.getElementById('botao');
var quadrados = document.getElementsByClassName('quadrado');

botao.addEventListener('click', function() {
    for (var i = 0; i < quadrados.length; i++) {
        var corAtual = quadrados[i].style.backgroundColor;
        if (corAtual === 'blue') {
            quadrados[i].style.backgroundColor = 'red';
        } else {
            quadrados[i].style.backgroundColor = 'blue';
        }
    }   
});