import { produtos } from "./produtos.js";

import {
    carrinho,
    adicionarProduto,
    removerProduto,
    calcularTotal
} from "./carrinho.js";

console.log("Café Experience iniciado!");

console.table(produtos);

// Testando o carrinho
adicionarProduto(1);
adicionarProduto(2);

console.log("Produtos no carrinho:");
console.table(carrinho);

console.log("Total da compra:");
console.log(calcularTotal());

removerProduto(0);

console.log("Carrinho após remoção:");
console.table(carrinho);

console.log("Novo total:");
console.log(calcularTotal());


import {
    carrinho,
    adicionarProduto,
    removerProduto,
    calcularTotal
} from "./carrinho.js";

// Elementos do HTML
const botoesAdicionar = document.querySelectorAll(".add-to-cart");
const listaCarrinho = document.querySelector("#lista-carrinho");
const contadorCarrinho = document.querySelector("#quantidade-carrinho");
const totalCarrinho = document.querySelector("#total-carrinho");

// Atualizar a interface
function atualizarInterface() {

    listaCarrinho.innerHTML = "";

    carrinho.forEach(function(produto, indice) {

        listaCarrinho.innerHTML += `
            <div class="item-carrinho">
                <p>${produto.nome} - R$ ${produto.preco.toFixed(2)}</p>

                <button class="remover-produto"
                    data-indice="${indice}">
                    Remover
                </button>
            </div>
        `;

    });

    if (carrinho.length === 0) {
        listaCarrinho.innerHTML = "<p>Seu carrinho está vazio.</p>";
    }

    contadorCarrinho.textContent = carrinho.length;

    totalCarrinho.textContent = calcularTotal().toFixed(2);
}

// Adicionar produtos
botoesAdicionar.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const id = Number(botao.dataset.id);

        adicionarProduto(id);

        atualizarInterface();

    });

});

// Remover produtos
listaCarrinho.addEventListener("click", function(evento) {

    if (evento.target.classList.contains("remover-produto")) {

        const indice = Number(evento.target.dataset.indice);

        removerProduto(indice);

        atualizarInterface();

    }

});

// Botão de contato
const botaoContato = document.querySelector("#btn-contato");

if (botaoContato) {
    botaoContato.addEventListener("click", function() {
        alert("Olá, Ronaldo! Que bom ter você no Café Experience! ☕");
    });
}

atualizarInterface();

console.log("Café Experience iniciado com sucesso!");