
import {
    produtos,
    produtosIniciais,
    cadastrarNovoProduto,
    editarProduto,
    excluirProduto
} from "./produtos.js";

import {
    carrinho,
    adicionarProduto,
    removerProduto,
    removerProdutoDoCarrinho,
    contarUnidades,
    calcularTotal
} from "./carrinho.js";

import {
    validarNome,
    validarPreco,
    validarProduto
} from "./validacoes.js";

// Elementos do cadastro de produtos
const formProduto = document.querySelector("#form-produto");
const campoNomeProduto = document.querySelector("#nome-produto");
const campoPrecoProduto = document.querySelector("#preco-produto");
const mensagemCadastro = document.querySelector("#mensagem-cadastro");
const campoImagemProduto = document.querySelector("#imagem-produto");
const previewImagem = document.querySelector("#preview-imagem");
const mensagemImagem = document.querySelector("#mensagem-imagem");

// PRÉ-VISUALIZAÇÃO DA IMAGEM
campoImagemProduto.addEventListener("input", function() {
    const url = campoImagemProduto.value.trim();

    mensagemImagem.textContent = "";

    if (url) {
        previewImagem.src = url;
        previewImagem.style.display = "block";;
    } else {
        previewImagem.src = "";
        previewImagem.style.display = "none";
    }
});

previewImagem.addEventListener("error", function() {
    previewImagem.style.display = "none";

    mensagemImagem.textContent = "Não foi possível carregar esta imagem. Verifique o endereço informado.";
});

// Evento de cadastro de produtos
function validarEnderecoImagem(url) {
    if (!url) {
        return true;
    }

    try {
        const endereco = new URL(url);

        return (
            endereco.protocol === "https:" ||
            endereco.protocol === "http:"
        );

    } catch (erro) {
        return false;
    }
}

formProduto.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = campoNomeProduto.value.trim();
    const preco = Number(campoPrecoProduto.value);
    const imagem = campoImagemProduto.value.trim();

    if (!validarEnderecoImagem(imagem)) {
        mensagemImagem.textContent = "Informe um endereço de imagem válido usando HTTP ou HTTPS.";
        return;
    }

    mensagemImagem.textContent = "";

    const resultado = validarProduto(nome, preco);

    if (resultado !== "Produto válido!") {
        mensagemCadastro.textContent = resultado;
        return;
    }

    const novoProduto = cadastrarNovoProduto(nome, preco, imagem);

    renderizarProdutos();
    atualizarCarrinho();

    formProduto.reset();
    previewImagem.src = "";
    previewImagem.hidden = true;

    mensagemCadastro.textContent =
        "Produto cadastrado com sucesso!";

    console.log("Novo produto cadastrado:", novoProduto);
});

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
const listaProdutos = document.querySelector(".products-grid");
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


function renderizarProdutos() {
    if (!listaProdutos) return;

    listaProdutos.innerHTML = "";

    produtos.forEach(function(produto) {
        const item = document.createElement("li");

        const imagem = produto.imagem || "";
        const textoAlternativo = produto.alt || `Imagem ilustrativa de ${produto.nome}`;
        const categoria = produto.categoria || "Café especial";
        const descricao = produto.descricao || "Preparado com qualidade especial.";

        item.innerHTML = `
            <article class="product-card">

                <div class="product-media">
                    <img
                        src="${imagem}"
                        width="700"
                        height="525"
                        alt="${textoAlternativo}"
                        loading="lazy"
                        decoding="async">
                </div>

                <div class="product-info">

                    <p class="product-category">${categoria}</p>

                    <h3>${produto.nome}</h3>

                    <p class="product-description">
                        ${descricao}
                    </p>

                    <div class="product-footer">
                        <p class="product-price">
                            <span class="sr-only">Preço: </span>
                            ${formatoReal.format(produto.preco)}
                        </p>

                        <a href="#contato" class="product-link">
                            Conhecer
                        </a>
                    </div>

                    <button
                        class="add-to-cart"
                        data-id="${produto.id}"
                        type="button">
                        Adicionar ao carrinho
                    </button>

                    <div class="product-actions">
                        <button
                            class="editar-produto"
                            data-id="${produto.id}"
                            type="button">
                            Editar
                        </button>

                        <button
                            class="excluir-produto"
                            data-id="${produto.id}"
                            type="button">
                            Excluir
                        </button>
                    </div>

                </div>
            </article>
        `;

        listaProdutos.appendChild(item);
    });
}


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

document.addEventListener("click", function(evento) {
    const botao = evento.target.closest(".add-to-cart");

    if (!botao) return;

    const id = Number(botao.dataset.id);

    const produto = adicionarProduto(id);

    if (!produto) return;

    atualizarCarrinho();

    mostrarAviso(
        `${produto.nome} adicionado ao carrinho!`
    );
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

renderizarProdutos();

atualizarCarrinho();

console.log("Café Experience iniciado com sucesso!");

// Testes da validação

document.addEventListener("click", function(evento) {

    const botaoEditar = evento.target.closest(".editar-produto");
    const botaoExcluir = evento.target.closest(".excluir-produto");

    // EDITAR PRODUTO
    if (botaoEditar) {
        const id = Number(botaoEditar.dataset.id);

        const produto = produtos.find(function(item) {
            return item.id === id;
        });

        if (!produto) return;

        const novoNome = prompt("Novo nome:", produto.nome);

        if (novoNome === null) return;

        const novoPreco = prompt("Novo preço:", produto.preco);

        if (novoPreco === null) return;

        const nome = novoNome.trim();
        const preco = Number(novoPreco);

        const resultado = validarProduto(nome, preco);

        if (resultado !== "Produto válido!") {
            alert(resultado);
            return;
        }

        try {
            editarProduto(id, nome, preco);

            renderizarProdutos();
            atualizarCarrinho();

            alert("Produto atualizado com sucesso!");

        } catch (erro) {
            alert(erro.message);
        }
    }

    // EXCLUIR PRODUTO
    if (botaoExcluir) {
        const id = Number(botaoExcluir.dataset.id);

        const confirmar = confirm(
            "Deseja realmente excluir este produto?"
        );

        if (!confirmar) return;

        try {
            excluirProduto(id);

            removerProdutoDoCarrinho(id);

            renderizarProdutos();
            atualizarCarrinho();

            alert("Produto excluído com sucesso!");

        } catch (erro) {
            alert(erro.message);
        }
    }

});