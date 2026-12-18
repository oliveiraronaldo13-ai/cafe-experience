
const CHAVE_PRODUTOS = "cafeExperienceProdutos";

// Catálogo original

export const produtosIniciais = [
    {
        id: 1,
        nome: "Café Espresso",
        preco: 8.00,
        categoria: "Café especial",
        descricao: "Intenso, encorpado e com aroma marcante. Uma experiência para os amantes de café.",
        imagem: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=700&q=80&auto=format",
        alt: "Xícara de café espresso"
    },
    {
        id: 2,
        nome: "Cappuccino",
        preco: 12.00,
        categoria: "Café especial",
        descricao: "Uma combinação cremosa de café, leite e uma textura irresistível.",
        imagem: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=700&q=80&auto=format",
        alt: "Cappuccino com arte de leite"
    },
    {
        id: 3,
        nome: "Café Gelado",
        preco: 15.00,
        categoria: "Café especial",
        descricao: "Refrescante, equilibrado e perfeito para momentos especiais.",
        imagem: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700&q=80&auto=format",
        alt: "Café gelado servido em copo de vidro"
    }
];


// Recupera os produtos salvos no navegador
function carregarProdutos() {
    try {
        const dadosSalvos = localStorage.getItem(CHAVE_PRODUTOS);

        if (!dadosSalvos) {
            return [...produtosIniciais];
        }

        const produtosSalvos = JSON.parse(dadosSalvos);

        if (!Array.isArray(produtosSalvos)) {
            return [...produtosIniciais];
        }

        return produtosSalvos
    .filter(function(produto) {
        return (
            Number.isInteger(produto.id) &&
            typeof produto.nome === "string" &&
            produto.nome.trim() !== "" &&
            Number.isFinite(produto.preco) &&
            produto.preco > 0
        );
    })
    
    .map(function(produto) {
        const original = produtosIniciais.find(function(item) {
            return (
                item.id === produto.id ||
                item.nome.toLowerCase() === produto.nome.trim().toLowerCase()
            );
        });

        return original
            ? {
                ...original,
                ...produto,
                imagem: original.imagem,
                categoria: original.categoria,
                descricao: original.descricao,
                alt: original.alt
            }
            : produto;
    });


    } catch (erro) {
        console.error("Erro ao carregar produtos:", erro);
        return [...produtosIniciais];
    }
}

// Salva o catálogo completo
function salvarProdutos() {
    try {
        localStorage.setItem(
            CHAVE_PRODUTOS,
            JSON.stringify(produtos)
        );

        return true;

    } catch (erro) {
        console.error("Erro ao salvar produtos:", erro);

        return false;

    } finally {
        console.log("Operação de armazenamento finalizada.");
    }
}

// Catálogo carregado ao iniciar o sistema
export const produtos = carregarProdutos();

// Cadastra um novo produto
export function cadastrarNovoProduto(nome, preco, imagem) {
    const novoProduto = {
        id: Date.now(),
        nome: nome,
        preco: preco,
        imagem: imagem,
        categoria: "Café especial",
        descricao: "Preparado com qualidade especial.",
        alt: `Imagem de ${nome}`
    };

    produtos.push(novoProduto);

    const salvou = salvarProdutos();

    if (!salvou) {
        produtos.pop();
        throw new Error("Não foi possível salvar o produto.");
    }

    return novoProduto;
}
// Edita um produto existente
export function editarProduto(id, novoNome, novoPreco) {
    const produto = produtos.find(function(item) {
        return item.id === id;
    });

    if (!produto) {
        throw new Error("Produto não encontrado!");
    }

    const nomeAnterior = produto.nome;
    const precoAnterior = produto.preco;

    produto.nome = novoNome;
    produto.preco = novoPreco;

    const salvou = salvarProdutos();

    if (!salvou) {
        produto.nome = nomeAnterior;
        produto.preco = precoAnterior;

        throw new Error("Não foi possível salvar a edição.");
}

return produto;
}

// Exclui um produto do catálogo
export function excluirProduto(id) {
    const indice = produtos.findIndex(function(item) {
        return item.id === id;
    });

    if (indice === -1) {
        throw new Error("Produto não encontrado!");
    }

    const produtoRemovido = produtos.splice(indice, 1)[0];

    const salvou = salvarProdutos();

    if (!salvou) {
        produtos.splice(indice, 0, produtoRemovido);

        throw new Error("Não foi possível salvar a exclusão.");
}

return true;
}