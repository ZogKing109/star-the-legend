function calcularFrete(peso, tamanho) {
    const custo100gramas = 0.56;
    var frete = (peso / 100) * custo100gramas;

    if (tamanho > 2) {
        frete *= 2;
    } else if (tamanho > 1) {
        frete *= 1.5;
    }

    return frete.toFixed(2);

}

const pesoProduto = prompt("Digite o peso em gramas do produto.")
const tamanhoProduto = prompt("Digite o tamanho do produto.")

const valorFrete = calcularFrete(pesoProduto, tamanhoProduto);
alert(`O valor do frete é: R$ ${valorFrete}`);
