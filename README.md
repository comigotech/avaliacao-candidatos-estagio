Markdown# Avaliação para Candidatos a Estágio - Desenvolvedor TypeScript

Este repositório contém a resolução dos desafios técnicos propostos para a vaga de estágio de desenvolvimento. O projeto aborda fundamentos de lógica de programação, manipulação de estruturas em JavaScript e aplicação de recursos do TypeScript (tipagem estática, generics, interfaces e classes).

---

## 🛠️ Tecnologias Utilizadas

- **JavaScript (ES6+)**
- **TypeScript**
- **Node.js** (v20+)
- **Git & GitHub**

---

## 📁 Estrutura do Repositório

```text
├── etapa1.js       # Etapa 1: Lógica de Programação
├── etapa2.js       # Etapa 2: Fundamentos de JavaScript
├── etapa3.ts       # Etapa 3: TypeScript (Interfaces, Generics e POO)
├── package.json    # Dependências de desenvolvimento
└── README.md       # Documentação do projeto
🚀 Como ExecutarPré-requisitosTer o Node.js instalado na máquina.Passo a PassoClone o repositório e acesse a pasta do projeto:Bashgit clone [https://github.com/johnysantos22/avaliacao-candidatos-estagio.git](https://github.com/johnysantos22/avaliacao-candidatos-estagio.git)
cd avaliacao-candidatos-estagio
Instale as dependências de desenvolvimento:Bashnpm install
Execute cada etapa no terminal:Bash# Executar Etapa 1
node etapa1.js

# Executar Etapa 2
node etapa2.js

# Executar Etapa 3 (usando tsx ou Node nativo)
npx tsx etapa3.ts

📌 Explicação das SoluçõesEtapa 1: Resolução de Problemas (etapa1.js)somarElementos(numeros): Percorre a lista numérica acumulando os valores em uma variável de soma e retorna o total consolidado.inverterArray(numeros): Itera o array de trás para frente inserindo os valores em uma nova lista com .push(), garantindo a imutabilidade do array original.moverParaFinal(numeros, n): Utiliza o método .slice() para separar os $n$ primeiros elementos do restante da lista e os concatena no final. Trata valores de $n$ maiores que o tamanho da lista aplicando o operador de resto (n % numeros.length).

Etapa 2: JavaScript (etapa2.js)filtrarPares(numeros): Emprega o método .filter() para retornar apenas os elementos cujo resto da divisão por 2 seja igual a zero (num % 2 === 0).contarFrequencia(frase): Divide o texto recebido em palavras utilizando .split(' ') e percorre cada termo com a estrutura for...of, contabilizando a quantidade de repetições em um objeto chave-valor.

Etapa 3: TypeScript (etapa3.ts)Usuario & filtrarMaioresDeIdade: Define um contrato de tipos através da interface Usuario (id, nome, idade) e implementa a filtragem de candidatos com idade igual ou superior a 18 anos.embaralharArray<T>: Função com tipagem genérica (<T>) que aceita coleções de qualquer tipo de dado (números, textos, objetos) e realiza a ordenação aleatória sem perder a integridade dos tipos.IProduto & GerenciadorProdutos: Modela um sistema de catálogo em memória com a interface IProduto. A classe GerenciadorProdutos encapsula a lista de itens com visibilidade private e disponibiliza métodos públicos para cadastro (adicionarProduto), listagem geral (listarProdutos) e consulta individual por ID (buscarPorId).

🧪 Casos de TesteCada arquivo possui ao menos 3 cenários de execução com saídas impressas no console, cobrindo fluxos principais e tratamentos de casos de borda (como listas vazias ou buscas por identificadores inexistentes).