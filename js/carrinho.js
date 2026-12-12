import { produtos } from "./produtos.js";

export const carrinho = [];

export function adicionarProduto(id) {

    const produto = produtos.find(function(item) {
        return item.id === id;
    });

    if (!produto) {
        console.log("Produto não encontrado!");
        return;
    }

    carrinho.push(produto);

    console.log(`${produto.nome} adicionado ao carrinho!`);
}

export function removerProduto(indice) {

    if (indice < 0 || indice >= carrinho.length) {
        return;
    }

    carrinho.splice(indice, 1);
}

export function calcularTotal() {

    let total = 0;

    carrinho.forEach(function(produto) {
        total += produto.preco;
    });

    return total;
}