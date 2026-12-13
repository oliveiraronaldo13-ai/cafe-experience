
import { produtos } from "./produtos.js";

import {
    carrinho,
    adicionarProduto,
    removerProduto,
    contarUnidades,
    calcularTotal
} from "./carrinho.js";

import {
    validarNome,
    validarPreco,
    validarProduto
} from "./validacoes.js";

/* ========================================
   1. CONFIGURAÇÕES
======================================== */

const numeroWhatsApp = 5575992398721;
const nomeCliente = "Visitante";

const formatoReal = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

/* ========================================
   2. ELEMENTOS DO HTML
======================================== */

const header = document.querySelector(".header");
const botaoMenu = document.querySelector("#botao-menu");
const menu = document.querySelector("#menu-principal");

const gaveta = document.querySelector("#carrinho");
const lista = document.querySelector("#lista-carrinho");
const totalElemento = document.querySelector("#total-carrinho");
const contadorCarrinho = document.querySelector("#quantidade-carrinho");
const botaoCarrinho = document.querySelector("#abrir-carrinho");
const botaoFechar = document.querySelector("#fechar-carrinho");
const statusCarrinho = document.querySelector("#status-carrinho");
const aviso = document.querySelector("#aviso");
const botaoFinalizar = document.querySelector("#finalizar-pedido");
const mensagemPedido = document.querySelector("#mensagem-pedido");

const linkWhatsApp = document.querySelector(
    '.contact-actions a[href^="https://wa.me/"]'
);

/* ========================================
   3. AVISOS
======================================== */

let temporizadorAviso;

function mostrarAviso(mensagem) {
    aviso.textContent = mensagem;
    aviso.classList.add("is-visible");

    clearTimeout(temporizadorAviso);

    temporizadorAviso = setTimeout(function() {
        aviso.classList.remove("is-visible");
    }, 3500);
}

/* ========================================
   4. INTERFACE DO CARRINHO
======================================== */

function criarItem(produto, quantidade) {
    return `
        <li class="item-carrinho">
            <div>
                <p class="item-nome">${produto.nome}</p>
                <p class="item-preco">
                    ${formatoReal.format(produto.preco)} cada
                </p>
            </div>

            <p class="item-subtotal">
                ${formatoReal.format(produto.preco * quantidade)}
            </p>

            <div class="item-controles">
                <div class="quantidade">

                    <button type="button"
                        data-acao="diminuir"
                        data-id="${produto.id}"
                        aria-label="Diminuir ${produto.nome}">
                        −
                    </button>

                    <span>${quantidade}</span>

                    <button type="button"
                        data-acao="aumentar"
                        data-id="${produto.id}"
                        aria-label="Aumentar ${produto.nome}">
                        +
                    </button>

                </div>

                <button type="button"
                    class="remover-produto"
                    data-acao="remover"
                    data-id="${produto.id}">
                    Remover
                </button>
            </div>
        </li>
    `;
}

function atualizarCarrinho() {
    let itens = "";

    produtos.forEach(function(produto) {
        const quantidade = contarUnidades(produto.id);

        if (quantidade > 0) {
            itens += criarItem(produto, quantidade);
        }
    });

    lista.innerHTML = itens
        ? `<ul>${itens}</ul>`
        : '<p class="cart-empty">Seu carrinho está vazio.</p>';

    totalElemento.textContent = formatoReal.format(calcularTotal());

    contadorCarrinho.textContent = carrinho.length;

    botaoFinalizar.disabled = carrinho.length === 0;

    mensagemPedido.textContent = "";

    botaoCarrinho.setAttribute(
        "aria-label",
        `Carrinho, ${carrinho.length} ${
            carrinho.length === 1 ? "item" : "itens"
        }`
    );
}

/* ========================================
   5. ADICIONAR PRODUTOS
======================================== */

document.querySelectorAll(".add-to-cart").forEach(function(botao) {

    botao.addEventListener("click", function() {

        const id = Number(botao.dataset.id);

        const produto = adicionarProduto(id);

        if (!produto) return;

        atualizarCarrinho();

        mostrarAviso(
            `${produto.nome} adicionado ao carrinho!`
        );

    });

});

/* ========================================
   6. CONTROLES DO CARRINHO
======================================== */

lista.addEventListener("click", function(evento) {

    const botao = evento.target.closest("button[data-acao]");

    if (!botao) return;

    const { acao, id } = botao.dataset;

    const idProduto = Number(id);

    if (acao === "aumentar") {
        adicionarProduto(idProduto);
    }

    if (acao === "diminuir") {
        removerProduto(idProduto, false);
    }

    if (acao === "remover") {
        removerProduto(idProduto, true);
    }

    atualizarCarrinho();

    const mesmoBotao = lista.querySelector(
        `[data-acao="${acao}"][data-id="${id}"]`
    );

    (mesmoBotao || botaoFechar).focus();

    statusCarrinho.textContent =
        `Carrinho atualizado. Total: ${totalElemento.textContent}`;

});

/* ========================================
   7. ABRIR E FECHAR CARRINHO
======================================== */

botaoCarrinho.addEventListener("click", function() {

    fecharMenu();

    aviso.classList.remove("is-visible");

    gaveta.showModal();

});

botaoFechar.addEventListener("click", function() {
    gaveta.close();
});

document.querySelector("#continuar-comprando")
    .addEventListener("click", function() {
        gaveta.close();
    });

gaveta.addEventListener("click", function(evento) {

    if (evento.target === gaveta) {
        gaveta.close();
    }

});

/* ========================================
   8. PEDIDO PELO WHATSAPP
======================================== */

function montarMensagem() {

    const linhas = [];

    produtos.forEach(function(produto) {

        const quantidade = contarUnidades(produto.id);

        if (quantidade > 0) {

            const subtotal = produto.preco * quantidade;

            linhas.push(
                `• ${quantidade}x ${produto.nome}: ${formatoReal.format(subtotal)}`
            );

        }

    });

    return [
        "Olá! Gostaria de fazer um pedido no Café Experience:",
        "",
        ...linhas,
        "",
        `*Total: ${formatoReal.format(calcularTotal())}*`
    ].join("\n");

}

botaoFinalizar.addEventListener("click", function() {

    if (!/^55\d{10,11}$/.test(numeroWhatsApp)) {

        mensagemPedido.textContent =
            "O número de WhatsApp da loja ainda não foi configurado.";

        return;

    }

    const endereco =
        `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(montarMensagem())}`;

    window.open(endereco, "_blank", "noopener");

});

linkWhatsApp.href = `https://wa.me/${numeroWhatsApp}`;

/* ========================================
   9. MENU E CABEÇALHO
======================================== */

function fecharMenu() {

    botaoMenu.setAttribute("aria-expanded", "false");

    header.classList.remove("menu-open");

}

botaoMenu.addEventListener("click", function() {

    const aberto =
        botaoMenu.getAttribute("aria-expanded") === "true";

    botaoMenu.setAttribute("aria-expanded", String(!aberto));

    header.classList.toggle("menu-open", !aberto);

});

menu.addEventListener("click", function(evento) {

    if (evento.target.closest("a")) {
        fecharMenu();
    }

});

document.addEventListener("keydown", function(evento) {

    if (
        evento.key === "Escape" &&
        header.classList.contains("menu-open")
    ) {

        fecharMenu();

        botaoMenu.focus();

    }

});

/* ========================================
   10. DESTAQUE DA SEÇÃO ATUAL
======================================== */

const linksMenu = menu.querySelectorAll("a");

const observador = new IntersectionObserver(function(entradas) {

    entradas.forEach(function(entrada) {

        if (!entrada.isIntersecting) return;

        linksMenu.forEach(function(link) {

            if (link.getAttribute("href") === `#${entrada.target.id}`) {

                link.setAttribute("aria-current", "true");

            } else {

                link.removeAttribute("aria-current");

            }

        });

    });

}, {
    rootMargin: "-45% 0px -50% 0px"
});

document.querySelectorAll("main section[id]").forEach(function(secao) {

    observador.observe(secao);

});

/* ========================================
   11. CONTATO
======================================== */

document.querySelector("#btn-contato")
    .addEventListener("click", function() {

        mostrarAviso(
            `Olá, ${nomeCliente}! Que bom ter você no Café Experience! ☕`
        );

    });

/* ========================================
   12. INICIALIZAÇÃO
======================================== */

document.documentElement.classList.add("js");

atualizarCarrinho();

console.log("Café Experience iniciado com sucesso!");





function cadastrarProduto(nome, preco) {
    try {
        if (!validarNome(nome)) {
            throw new Error("O nome do produto é obrigatório!");
        }

        if (!validarPreco(preco)) {
            throw new Error("O preço precisa ser maior que zero!");
        }

        console.log("Produto cadastrado com sucesso!");

    } catch (erro) {
        console.error("Falha no cadastro:", erro.message);
    }
}

// Testes da validação



