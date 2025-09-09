var vetor = [];
var temporario = []
var quantidade = 0
var contador = 0
var vezes = 6
var numero = 0
var letra = []
var pekka = 0
function gravar(){
    var palavra = prompt("Digite uma palavra: ");
    for(var i = 0; i <= palavra.length; i++){
        vetor.push(palavra[i])
    }
    quantidade = vetor.length;
    for(let j = 0; j < quantidade; j++){
        temporario.push('_')
    }
    temporario.pop()
    console.log(`${temporario}`)
}
function comparar(){
    var tentativa = prompt("Chute uma letra: ")
    for(var j = 0; j < vetor.length - 1; j++){
    while(letra.includes(tentativa)){
            var tentativa = prompt("Chute outra letra: ")
            temporario[j] = `${vetor[j]} `
            numero = 1
        }
    }  
        
    letra.push(tentativa);
    for(var j = 0; j < vetor.length - 1; j++){
        if(vetor[j] == tentativa){
            console.log(`Existe a letra ${tentativa} na posição ${j} da palavra`)
            temporario[j] = `${vetor[j]} `
            numero = 1
            
            
        }
        console.log(`${temporario}`)
    }
    for(var j = 0; j < vetor.length - 1; j++){
    if(temporario[j] !== vetor[j] ){
        pekka = 2
    }
    }
    if(numero == 0){
        vezes -= 1;
        console.log(`Você ainda tem ${vezes}`)            
        }

    contador = 0
    for(let i = 0; i < temporario.length - 1; i++){
        if(temporario[i] != '_'){
            contador += 1
        }
    }
    numero = 0
    return contador
}

gravar()

while(contador != quantidade - 1){
    comparar()
    if(vezes == 0){
        console.log('Você perdeu')
        break;
    }if(pekka == 2){
        console.log('Você ganhou')
        break;
    }
}