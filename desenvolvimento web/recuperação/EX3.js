/* Faça um algoritmo que valide login e senha, comparando sempre a
primeira letra do login em maiúsculo. */

function formatar(nome) {
    const palavrasIgnoradas = ["de", "do", "da"]; 
    var palavras = nome.split(' ');
    for (var i = 0; i < palavras.length; i++) {
        if (!palavrasIgnoradas.includes(palavras[i].toLowerCase()) && palavras[i].length > 0) {
            palavras[i] = palavras[i][0].toUpperCase() + palavras[i].substring(1).toLowerCase();
        }
    }
    return palavras.join(' '); // retornar a lista para uma string normal
}
function salvar(senha){
    const palavrasIgnoradas = prompt(' '); 
    var palavras = senha.split(' ');
    nome1 = nome;
    for (var i = 0; i < palavras.length; i++) {
        if (!palavrasIgnoradas.includes(palavras[i].toLowerCase())) {
            palavras[i] = palavras[i][0].toUpperCase() + palavras[i].substring(1).toLowerCase();
        }
    }
    return palavras.join(' ');
}

if (login1 == ) {
    alert('Login e senha válidos!')
}
else {
    alert('Login ou senha inválidos!')
}
