
// Valida o nome de um produto
export function validarNome(nome) {
    if (typeof nome !== "string" || nome.trim() === "") {
        return false;
    }

    return true;
}

// Valida o preço de um produto
export function validarPreco(preco) {
    if (
        typeof preco !== "number" ||
        !Number.isFinite(preco) ||
        preco <= 0
    ) {
        return false;
    }

    return true;
}

// Valida um produto completo
export function validarProduto(nome, preco) {
    if (!validarNome(nome)) {
        return "O nome do produto é obrigatório!";
    }

    if (!validarPreco(preco)) {
        return "O preço precisa ser maior que zero!";
    }

    return "Produto válido!";
}
