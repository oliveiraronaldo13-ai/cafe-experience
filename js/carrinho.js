
import { produtos } from "./produtos.js";

// Nome utilizado para identificar o carrinho no navegador
const CHAVE_CARRINHO = "cafeExperienceCarrinho";

// Recupera os produtos salvos
function carregarCarrinho() {
    try {
        const dadosSalvos = localStorage.getItem(CHAVE_CARRINHO);

        if (!dadosSalvos) {
            return [];
        }

        const idsSalvos = JSON.parse(dadosSalvos);

        if (!Array.isArray(idsSalvos)) {
            return [];
        }

        // Recupera os produtos do catálogo pelos seus IDs
        return idsSalvos
            .filter(id => Number.isInteger(id))
            .map(id => produtos.find(produto => produto.id === id))
            .filter(produto => produto !== undefined);

    } catch (erro) {
        console.error("Não foi possível recuperar o carrinho:", erro);
        return [];
    }
}

// Salva apenas os IDs dos produtos
function salvarCarrinho() {
    const ids = carrinho.map(produto => produto.id);

    localStorage.setItem(
        CHAVE_CARRINHO,
        JSON.stringify(ids)
    );
}

// O carrinho começa com os dados recuperados
export const carrinho = carregarCarrinho();

// Adiciona um produto ao carrinho
export function adicionarProduto(id) {
    try {
        const produto = produtos.find(function(item) {
            return item.id === id;
        });

        if (!produto) {
            throw new Error("Produto não encontrado!");
        }

        if (produto.preco <= 0) {
            throw new Error("O preço do produto deve ser maior que zero!");
        }

        carrinho.push(produto);

        salvarCarrinho();

        return produto;

    } catch (erro) {
        console.error("Erro ao adicionar produto:", erro.message);
        return null;
    }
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

    salvarCarrinho();
}

// Remove todas as unidades de um produto pelo ID
export function removerProdutoDoCarrinho(id) {
    for (let i = carrinho.length - 1; i >= 0; i--) {
        if (carrinho[i].id === id) {
            carrinho.splice(i, 1);
        }
    }

    salvarCarrinho();
}

// Calcula o valor total
export function calcularTotal() {
    let total = 0;

    carrinho.forEach(function(produto) {
        total += produto.preco;
    });

    return total;
}
