/*
function fun(num,por){
    por = por/100;
    var res = 0;
    res = num + num*por;
    return res;

}
num = parseFloat(prompt('Escolha seu numero: '));
por = parseFloat(prompt('Escolha a porcentagem: '));
rs = fun(num,por)
alert(rs);
*/

function tam(t1, t2, t3) {
    var maior = t1;
    if (t2.length > maior.length) {
        maior = t2;
    }
    if (t3.length > maior.length) {
        maior = t3;
    }
    return maior;
}

var t1 = prompt('Digite a primeira string: ');
var t2 = prompt('Digite a segunda string: ');
var t3 = prompt('Digite a terceira string: ');

var maiorString = tam(t1, t2, t3);
alert('A maior string é: ' + maiorString);
