/* ========================================
   CAFÉ EXPERIENCE - JAVASCRIPT
======================================== */

/* 1. DADOS */

// TROQUE pelo número da loja, só com dígitos: 55 + DDD + número
const numeroWhatsApp = 5575992398721;

// Catálogo: o "id" precisa ser igual ao data-id do botão no HTML
const produtos = [
    { id: "1", nome: "Café Espresso", preco: 8.00 },
    { id: "2", nome: "Cappuccino", preco: 12.00 },
    { id: "3", nome: "Café Gelado", preco: 15.00 }
];

// Guarda um id para cada unidade adicionada
const carrinho = [];

const nomeCliente = "Visitante";

// Formata números como moeda brasileira: 8 -> "R$ 8,00"
const formatoReal = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});


/* 2. ELEMENTOS DA PÁGINA */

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
const linkWhatsApp = document.querySelector('.contact-actions a[href^="https://wa.me/"]');


/* 3. AVISOS */

let temporizadorAviso;

function mostrarAviso(mensagem) {
    aviso.textContent = mensagem;
    aviso.classList.add("is-visible");

    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(function () {
        aviso.classList.remove("is-visible");
    }, 3500);
}


/* 4. CARRINHO */

// Monta o HTML de uma linha do carrinho
function criarItem(produto, quantidade) {
    return `
        <li class="item-carrinho">
            <div>
                <p class="item-nome">${produto.nome}</p>
                <p class="item-preco">${formatoReal.format(produto.preco)} cada</p>
            </div>
            <p class="item-subtotal">${formatoReal.format(produto.preco * quantidade)}</p>
            <div class="item-controles">
                <div class="quantidade">
                    <button type="button" data-acao="diminuir" data-id="${produto.id}"
                        aria-label="Diminuir quantidade de ${produto.nome}">−</button>
                    <span>${quantidade}</span>
                    <button type="button" data-acao="aumentar" data-id="${produto.id}"
                        aria-label="Aumentar quantidade de ${produto.nome}">+</button>
                </div>
                <button type="button" class="remover-produto" data-acao="remover" data-id="${produto.id}"
                    aria-label="Remover ${produto.nome}">Remover</button>
            </div>
        </li>
    `;
}

// Quantas unidades de um produto estão no carrinho
function contarUnidades(idProduto) {
    return carrinho.filter(function (id) {
        return id === idProduto;
    }).length;
}

// Redesenha a lista, o total e o contador
function atualizarCarrinho() {
    let total = 0;
    let itens = "";

    produtos.forEach(function (produto) {
        const quantidade = contarUnidades(produto.id);

        if (quantidade > 0) {
            total += produto.preco * quantidade;
            itens += criarItem(produto, quantidade);
        }
    });

    lista.innerHTML = itens
        ? `<ul>${itens}</ul>`
        : '<p class="cart-empty">Seu carrinho está vazio.</p>';

    totalElemento.textContent = formatoReal.format(total);
    contadorCarrinho.textContent = carrinho.length;
    botaoFinalizar.disabled = carrinho.length === 0;
    mensagemPedido.textContent = "";
    botaoCarrinho.setAttribute("aria-label", `Carrinho, ${carrinho.length} ${carrinho.length === 1 ? "item" : "itens"}`);
}

function adicionarProduto(id) {
    carrinho.push(id);
    atualizarCarrinho();
}

// Retira uma unidade ou, com "todas", o produto inteiro
function removerProduto(id, todas) {
    for (let i = carrinho.length - 1; i >= 0; i--) {
        if (carrinho[i] === id) {
            carrinho.splice(i, 1);
            if (!todas) break;
        }
    }
    atualizarCarrinho();
}

// Botões "Adicionar ao carrinho"
document.querySelectorAll(".add-to-cart").forEach(function (botao) {
    botao.addEventListener("click", function () {
        adicionarProduto(botao.dataset.id);

        const produto = produtos.find(function (item) {
            return item.id === botao.dataset.id;
        });
        mostrarAviso(`${produto.nome} adicionado ao carrinho!`);
    });
});

// Um único "ouvinte" para todos os botões dentro do carrinho (delegação de eventos)
lista.addEventListener("click", function (evento) {
    const botao = evento.target.closest("button[data-acao]");
    if (!botao) return;

    const { acao, id } = botao.dataset;

    if (acao === "aumentar") adicionarProduto(id);
    if (acao === "diminuir") removerProduto(id, false);
    if (acao === "remover") removerProduto(id, true);

    // A lista foi redesenhada: devolve o foco para quem usa teclado
    const mesmoBotao = lista.querySelector(`[data-acao="${acao}"][data-id="${id}"]`);
    (mesmoBotao || botaoFechar).focus();

    statusCarrinho.textContent = `Carrinho atualizado. Total: ${totalElemento.textContent}`;
});

// Abrir e fechar o painel
botaoCarrinho.addEventListener("click", function () {
    fecharMenu();
    aviso.classList.remove("is-visible");
    gaveta.showModal();
});

botaoFechar.addEventListener("click", function () {
    gaveta.close();
});

document.querySelector("#continuar-comprando").addEventListener("click", function () {
    gaveta.close();
});

// Clique no fundo escuro também fecha (a tecla Esc já fecha sozinha)
gaveta.addEventListener("click", function (evento) {
    if (evento.target === gaveta) gaveta.close();
});


/* 5. PEDIDO PELO WHATSAPP */

// Escreve o texto do pedido com os itens e o total
function montarMensagem() {
    const linhas = [];
    let total = 0;

    produtos.forEach(function (produto) {
        const quantidade = contarUnidades(produto.id);

        if (quantidade > 0) {
            const subtotal = produto.preco * quantidade;
            total += subtotal;
            linhas.push(`• ${quantidade}x ${produto.nome}: ${formatoReal.format(subtotal)}`);
        }
    });

    return [
        "Olá! Gostaria de fazer um pedido no Café Experience:",
        "",
        ...linhas,
        "",
        `*Total: ${formatoReal.format(total)}*`
    ].join("\n");
}

botaoFinalizar.addEventListener("click", function () {
    // 55 + DDD (2 dígitos) + número (8 ou 9 dígitos)
    if (!/^55\d{10,11}$/.test(numeroWhatsApp)) {
        mensagemPedido.textContent = "O número de WhatsApp da loja ainda não foi configurado.";
        return;
    }

    // encodeURIComponent prepara acentos, espaços e quebras de linha para o link
    const endereco = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(montarMensagem())}`;
    window.open(endereco, "_blank", "noopener");
});


/* 6. MENU E CABEÇALHO */

function fecharMenu() {
    botaoMenu.setAttribute("aria-expanded", "false");
    header.classList.remove("menu-open");
}

botaoMenu.addEventListener("click", function () {
    const aberto = botaoMenu.getAttribute("aria-expanded") === "true";
    botaoMenu.setAttribute("aria-expanded", String(!aberto));
    header.classList.toggle("menu-open", !aberto);
});

menu.addEventListener("click", function (evento) {
    if (evento.target.closest("a")) fecharMenu();
});

document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && header.classList.contains("menu-open")) {
        fecharMenu();
        botaoMenu.focus();
    }
});

// Destaca no menu a seção que está na tela
const linksMenu = menu.querySelectorAll("a");

const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;

        linksMenu.forEach(function (link) {
            if (link.getAttribute("href") === `#${entrada.target.id}`) {
                link.setAttribute("aria-current", "true");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    });
}, { rootMargin: "-45% 0px -50% 0px" });

document.querySelectorAll("main section[id]").forEach(function (secao) {
    observador.observe(secao);
});


/* 7. CONTATO */

document.querySelector("#btn-contato").addEventListener("click", function () {
    mostrarAviso(`Olá, ${nomeCliente}! Que bom ter você no Café Experience! ☕`);
});


/* 8. INICIALIZAÇÃO */

// O link da seção de contato usa o mesmo número
linkWhatsApp.href = `https://wa.me/${numeroWhatsApp}`;


// Avisa o CSS que o JavaScript está ativo (sem ele, o menu fica sempre visível)
document.documentElement.classList.add("js");
atualizarCarrinho();