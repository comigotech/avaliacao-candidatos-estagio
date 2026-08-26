interface Usuario {
  nome: string;
  idade: number;
  email: string;
}

function filtrarMaioresDeIdade(usuarios: Usuario[]): Usuario[] {
  const maiores = [];
  for (const u of usuarios) {
    if (u.idade >= 18) {
      maiores.push(u);
    }
  }
  return maiores;
}

console.log("==== Filtrar Maiores de Idade ====");
const usuarios: Usuario[] = [
  { nome: "Kelvin", idade: 24, email: "kelvinmarquesdev@gmail.com" },
  { nome: "Pedro", idade: 17, email: "pedro@email.com" },
  { nome: "Maria", idade: 18, email: "maria@email.com" },
  { nome: "Lucas", idade: 15, email: "lucas@email.com" },
  { nome: "Ana", idade: 22, email: "ana@email.com" },
];
console.log(filtrarMaioresDeIdade(usuarios));
console.log(filtrarMaioresDeIdade([usuarios[0], usuarios[3]]));
console.log(filtrarMaioresDeIdade([usuarios[1], usuarios[2]]));

function embaralharArray<T>(array: T[]): T[] {
  const resultado = [...array];
  for (let i = resultado.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = resultado[i];
    resultado[i] = resultado[j];
    resultado[j] = temp;
  }
  return resultado;
}

console.log("\n==== Embaralhar Array ====");
console.log(embaralharArray([1, 2, 3, 4, 5]));
console.log(embaralharArray(["a", "b", "c", "d", "e"]));
console.log(embaralharArray([true, false, true]));

interface Produto {
  id: number;
  nome: string;
  preco: number;
}

class CadastroProdutos {
  private produtos: Produto[] = [];
  private proximoId = 1;

  cadastrar(nome: string, preco: number): Produto {
    const produto: Produto = { id: this.proximoId++, nome, preco };
    this.produtos.push(produto);
    return produto;
  }

  listar(): Produto[] {
    return this.produtos;
  }

  buscarPorId(id: number): Produto | undefined {
    return this.produtos.find((p) => p.id === id);
  }

  remover(id: number): boolean {
    const index = this.produtos.findIndex((p) => p.id === id);
    if (index !== -1) {
      this.produtos.splice(index, 1);
      return true;
    }
    return false;
  }
}

console.log("\n=== Cadastro de Produtos ===");
const cadastro = new CadastroProdutos();
cadastro.cadastrar("Notebook", 3700);
cadastro.cadastrar("PC Gamer", 4800);
cadastro.cadastrar("Teclado", 270);
cadastro.cadastrar("Mouse", 130);
console.log(cadastro.listar());
console.log(cadastro.buscarPorId(2));
console.log(cadastro.remover(1));
console.log(cadastro.listar());
