export {};

interface Produto{
    id: number;
    nome: string;
    preco: number;
}

class CadastroDeProdutos{
    private produtos: Produto[] = [];

    public adicionarProduto(produto: Produto): void{
        this.produtos.push(produto);
    }

    public listarProdutos(): Produto[]{
        return this.produtos;
    }
}

const Sistema = new CadastroDeProdutos();

Sistema.adicionarProduto({id: 1, nome: "Arroz", preco: 20.00});
Sistema.adicionarProduto({id: 2, nome: "Feijão", preco: 10.00});
Sistema.adicionarProduto({id: 3, nome: "Macarrão", preco: 5.00});
Sistema.adicionarProduto({id: 4, nome: "Milho", preco: 3.00});

console.log("Testando CadastroDeProdutos");
console.log(Sistema.listarProdutos());