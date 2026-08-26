## Etapa 1: Java
* **Arquivo:** Etapa1.java
* **Descrição:** resolução dos problemas utilizando arrays primitivos e laços de repetição for. Foram implementadas funções para somar elementos, inverter arrays e deslocar itens para o final da fila.
* **Compilador:** JDK (Java Development Kit) - javac

**Como compilar e executar:**
1. Abra o terminal na pasta do projeto.
2. Compile o código com o comando: `javac Etapa1.java`
3. Execute o programa com o comando: `java Etapa1`

---

## Etapa 2: JavaScript
* **Arquivo:** etapa2.js
* **Descrição:** o código usa o .filter() para encontrar números pares e métodos de manipulação de strings junto com objetos literais para contar a frequência de palavras em uma frase.

**Como executar:**
1. Ter o Node.js instalado.
2. No terminal, rode o comando: `node etapa2.js`

---

## Etapa 3: TypeScript
* **Arquivos:** etapa3.ts e etapa3_sistema.ts
* **Descrição:** criação de uma interface Usuario para definir a estrutura de dados obrigatória (como nome e idade). A função principal foi tipada para receber e retornar estritamente um array de usuários (Usuario[]), utilizando o método funcional .filter() para garantir que apenas os usuários maiores de idade sejam retornados. Para demonstrar a flexibilidade da linguagem, foi implementada uma função utilizando Generics. Isso permite que a lógica de embaralhamento (baseada em .sort() e Math.random()) seja aplicada com segurança em arrays de qualquer tipo (sejam listas de números, strings ou objetos completos), mantendo a inferência de tipo intacta.
* **Sistema da etapa 3:** o arquivo etapa3_sistema.ts contém um sistema simples de estoque. Ele utiliza a interface Produto (id, nome, preco) como contrato e a classe CadastroDeProdutos para encapsulamento.A classe possui um array privado e os métodos adicionarProduto() e listarProdutos(). Os testes simulam o cadastro de produtos e a leitura do estoque.
* **Compilador:** TypeScript (tsc) via Node.js

**Como compilar e executar:**
1. Compile o arquivo TypeScript utilizando o npx: `npx tsc etapa3.ts` (repita para o arquivo do sistema).
2. Isso gerará arquivos .js. Execute-os com o Node: `node etapa3.js` e `node etapa3_sistema.js`.
