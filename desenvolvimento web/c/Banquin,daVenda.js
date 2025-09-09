/*

//Criar uma classe
class Produto{
    //Metodo construtor de objetos
    constructor(codigo, nome, preco, quantidade){
        this.cod = codigo;
        this.nome = nome;
        this.preco = preco;
        this.quant = quantidade;
    }
    //Metodo vender
    vender(quantidade){
        this.quant -= quantidade;
        console.log("Venda realizada. Quantidade atual do produto: "+ this.quant);
    }
    comprar(quantidade){
        this.quant += quantidade;
        console.log("compra realizada. Quantidade atual do produto: "+ this.quant);
    }
    aumentar_preco(preco){
        this.preco += preco;
        console.log("aumento realizado. Quantidade atual do produto: "+ this.preco);
    }
    diminuir_preco(preco){   
        this.preco -= preco;
        console.log("diminuição realizada. Quantidade atual do produto: "+ this.preco);
    }
    quantidade(){
        console.log("compra realizada. Quantidade atual do produto: "+ this.quant);
    }
    
}

//Chama o método construtor para criar um objeto
const laranja = new Produto(1, "laranja", 9.99, 150);
const maca = new Produto(2, "maça", 4.89, 40)

laranja.vender(10);
laranja.comprar(15);
laranja.diminuir_preco(3)
laranja.aumentar_preco(2.01)


class Guerreiro{
    constructor(hp, ataque, defesa, nome){
        this.vida = hp;
        this.dano = ataque;
        this.resist = defesa;
        this.nome = nome;
    }
    //metodo atacar

    atacar(player2){
        player2.vida -= this.dano - player2.resist;
        alert(`Agora a vida ${player2.nome} é ${player2.hp} `);
    }
}

const marco = new Guerreiro(100,30,10,"Marco");
const flavio = new Guerreiro(100,20,20,"Flavio");
var turno = 0;

while(marco.vida > 0 && flavio.vida >0){
    if(turno == 0){
        marco.atacar(flavio);
        turno = 1;
    }
    else{
        flavio.atacar(marco);
        turno = 0;
    }
}

    if(marco.vida <= 0){
        alert(`${player2.nome} morreu!!`)
    }
    else{
        alert(`${player2.nome} morreu!!`)
    }

*/


