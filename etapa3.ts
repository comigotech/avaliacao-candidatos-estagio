// ==========================================
// ETAPA 3 - TYPESCRIPT
// ==========================================

// ------------------------------------------
// DESAFIO 1: Interface de Usuário e Filtro
// ------------------------------------------

interface Usuario {
    id: number;
    nome: string;
    idade: number;
}

function filtrarMaioresDeIdade(usuarios: Usuario[]): Usuario[] {
    return usuarios.filter(usuario => usuario.idade >= 18);
}

// ------------------------------------------
// DESAFIO 2: Função Genérica para Embaralhar
// ------------------------------------------

function embaralharArray<T>(itens: T[]): T[] {
    return [...itens].sort(() => Math.random() - 0.5);
}

// ------------------------------------------
// DESAFIO 3: Sistema de Cadastro de Produtos
// ------------------------------------------

interface IProduto {
    id: number;
    nome: string;
    preco: number;
}

class GerenciadorProdutos {
    private produtos: IProduto[] = [];

    adicionarProduto(produto: IProduto): void {
        this.produtos.push(produto);
    }

    listarProdutos(): IProduto[] {
        return this.produtos;
    }

    buscarPorId(id: number): IProduto | undefined {
        return this.produtos.find(prod => prod.id === id);
    }
}

// ==========================================
// EXEMPLOS DE USO (3 chamadas por desafio)
// ==========================================

console.log("=== 1. TESTES: FILTRAR MAIORES DE IDADE ===");
const grupo1: Usuario[] = [
    { id: 1, nome: "Ana", idade: 17 },
    { id: 2, nome: "Carlos", idade: 22 },
    { id: 3, nome: "Beatriz", idade: 15 }
];
console.log("Teste 1:", filtrarMaioresDeIdade(grupo1));

const grupo2: Usuario[] = [
    { id: 1, nome: "Lucas", idade: 19 },
    { id: 2, nome: "Mariana", idade: 30 }
];
console.log("Teste 2:", filtrarMaioresDeIdade(grupo2));

const grupo3: Usuario[] = [
    { id: 1, nome: "Enzo", idade: 12 },
    { id: 2, nome: "Valentina", idade: 14 }
];
console.log("Teste 3:", filtrarMaioresDeIdade(grupo3));


console.log("\n=== 2. TESTES: EMBARALHAR ARRAY (GENÉRICO) ===");
console.log("Teste 1 (Números):", embaralharArray([1, 2, 3, 4, 5]));
console.log("Teste 2 (Strings):", embaralharArray(["React", "Node", "TypeScript", "JavaScript"]));
console.log("Teste 3 (Booleanos):", embaralharArray([true, false, true, false, true]));


console.log("\n=== 3. TESTES: SISTEMA DE PRODUTOS ===");
const estoque = new GerenciadorProdutos();

estoque.adicionarProduto({ id: 1, nome: "Teclado Mecânico", preco: 250.0 });
estoque.adicionarProduto({ id: 2, nome: "Mouse Gamer", preco: 150.0 });
estoque.adicionarProduto({ id: 3, nome: "Monitor 24pol", preco: 890.0 });

console.log("Teste 1 (Produtos Cadastrados):", estoque.listarProdutos());
console.log("Teste 2 (Busca ID 2):", estoque.buscarPorId(2));
console.log("Teste 3 (Busca ID inexistente):", estoque.buscarPorId(99));