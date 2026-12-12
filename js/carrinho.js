
import { produtos } from "./produtos.js";

export const carrinho = [];

// Adiciona um produto
export function adicionarProduto(id) {
    const produto = produtos.find(function(item) {
        return item.id === id;
    });

    if (!produto) {
        console.log("Produto não encontrado!");
        return null;
    }

    carrinho.push(produto);

    return produto;
}

// Conta quantas unidades existem de um produto
export function contarUnidades(id) {
    return carrinho.filter(function(produto) {
        return produto.id === id;
    }).length;
}

// Remove uma unidade ou todas as unidades
export function removerProduto(id, todas = false) {
    for (let i = carrinho.length - 1; i >= 0; i--) {
        if (carrinho[i].id === id) {
            carrinho.splice(i, 1);

            if (!todas) {
                break;
            }
        }
    }
}

// Calcula o valor total
export function calcularTotal() {
    let total = 0;

    carrinho.forEach(function(produto) {
        total += produto.preco;
    });

    return total;
}
