/*

Etapa 3: TypeScript

Objetivos:

1. Criar uma interface Usuario e filtrar maiores de idade.
2. Criar uma função genérica para embaralhar arrays;
3. Criar um sistema simples de cadastro de produtos com classes e interfaces.

*/

interface Usuario {
    id: number;
    nome: string;
    idade: number;
    email: string;
}

function filtrarMaioresDeIdade(usuarios: Usuario[]): Usuario[]{

    return usuarios.filter((usuario) => usuario.idade >= 18);

}

const usuarios: Usuario[] = [

    {id: 1, nome: "Ana", idade: 17, email: "ana@gmail.com"},
    {id: 2, nome: "Jhonathan", idade: 30, email: "jhonathan@gmail.com"},
    {id: 3, nome: "Carliene", idade: 18, email: "cali@gmail.com"},
    {id: 4, nome: "Davi", idade: 9, email: "davi@gmail.com"}

];

console.log("==== Usuários maiores de idade ====");
console.log("Maiores 1:", filtrarMaioresDeIdade(usuarios));
console.log("Maiores 2:", filtrarMaioresDeIdade([{id: 5, nome: "Dominick", idade: 31, email: "dominick@gmail.com"}]));
console.log("Maiores 3:", filtrarMaioresDeIdade([]));


function embaralharArray<T>(itens: T[]): T[]{

    const itensEmbaralhados = [...itens];

    for(let i = itensEmbaralhados.length - 1; i > 0; i--){
        const indiceAleatorio = Math.floor(Math.random() * (i + 1));
    
       const itenAtual = itensEmbaralhados[i];
       const itemAleatorio = itensEmbaralhados[indiceAleatorio];

       if(itenAtual === undefined || itemAleatorio === undefined){
        continue;
       }

       itensEmbaralhados[i] = itemAleatorio;
       itensEmbaralhados[indiceAleatorio] = itenAtual;
    }
    return itensEmbaralhados;
}

console.log("\n==== Embaralhar arrays ====");
console.log("Embaralhado 1:", embaralharArray([1, 2, 3, 4, 5, 6]));
console.log("Embaralhado 2:", embaralharArray(["azul", "verde", "amarelo", "branco"]));
console.log("Embaralhado 3:", embaralharArray(usuarios));



interface Produto {
    id: number;
    nome: string;
    preco: number;
    quantidadeEmEstoque: number;
}

interface CadastraProduto {
    adicionar(produto: Produto): void;
    listar(): Produto[];
    buscarPorId(id: number): Produto | undefined;
    atualizarEstoque(id: number, novaQuantidade: number): void;
    calcularValorTotalEmEstoque(): number;
    listarProdutosComEstoqueBaixo(limite: number): Produto[];
}

class SistemaCadastraProdutos implements CadastraProduto {

    private produtos: Produto[] = [];

    adicionar(produto: Produto): void {
        if(produto.preco < 0){
            throw new RangeError("O preço do produto não pode ser negativo.");
        }

        if(produto.quantidadeEmEstoque < 0){
            throw new RangeError("A quantidade em estoque não pode ser negativa.");
        }

        const produtoExiste = this.buscarPorId(produto.id);

        if(produtoExiste){
            throw new Error("Esse produto já está cadastrado.");
        }

        this.produtos.push(produto);
    }

    listar(): Produto[] {
        return [...this.produtos];
    }

    buscarPorId(id: number): Produto | undefined{
        return this.produtos.find((produto) => produto.id === id);
    }

    atualizarEstoque(id: number, novaQuantidade: number): void {

        if(novaQuantidade < 0){
            throw new RangeError("O valor para atualizar o estoque não pode ser negativo");
        }

        const produto = this.buscarPorId(id);

        if(!produto){
            throw new Error("Produto não encontrado");
        }

        produto.quantidadeEmEstoque = novaQuantidade;
    }

    calcularValorTotalEmEstoque(): number {
        return this.produtos.reduce((total, produto) => {
            return total + produto.preco * produto.quantidadeEmEstoque;
        }, 0);
    }

    listarProdutosComEstoqueBaixo(limite: number): Produto[] {
        if(limite < 0){
            throw new RangeError("O limite de estoque baixo não pode ser negativo");
        }

        return this.produtos.filter((produto) => produto.quantidadeEmEstoque <= limite);
    }
}

const cadastro = new SistemaCadastraProdutos();

cadastro.adicionar({id: 1, nome: "Computador", preco: 15000, quantidadeEmEstoque: 8});
cadastro.adicionar({id: 2, nome: "Teclado", preco: 300, quantidadeEmEstoque: 23});
cadastro.adicionar({id: 3, nome: "Monitor", preco: 1200, quantidadeEmEstoque: 14});

console.log("\n==== Cadastro de Produtos ====");
console.log("Produtos cadastrados:", cadastro.listar());
console.log("Buscar produto 1:", cadastro.buscarPorId(1));
console.log("Buscar produto não cadastrado:", cadastro.buscarPorId(11));

cadastro.atualizarEstoque(2, 5);

console.log("Produto 2 depois de atualizar estoque:", cadastro.buscarPorId(2));
console.log("Valor total em estoque:", cadastro.calcularValorTotalEmEstoque());
console.log("Produtos com estoque baixo:", cadastro.listarProdutosComEstoqueBaixo(10));
