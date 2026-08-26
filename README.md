# Avaliação para Estágio - Desenvolvedor TypeScript

## Etapa 1: Lógica de Programação (`etapa1.js`)

- **somaArray** - Percorre o array somando cada elemento em uma variável.
- **inverterArray** - Percorre o array de trás para frente, adicionando os elementos em um novo array.
- **rotacionarArray** - Usa `slice` para separar os n primeiros elementos e o resto, depois concatena no final. Trata array vazio, n negativo e n maior que o tamanho do array usando módulo.

## Etapa 2: JavaScript (`etapa2.js`)

- **filtrarPares** - Percorre o array e adiciona em um novo array apenas os números divisíveis por 2.
- **frequenciaPalavras** - Converte a frase para minúsculas, separa por espaço e conta a ocorrência de cada palavra usando um objeto.

## Etapa 3: TypeScript (`etapa3.ts`)

- **Interface Usuario** + **filtrarMaioresDeIdade** - Define a estrutura de um usuário com tipagem e filtra apenas os com idade >= 18.
- **embaralharArray\<T\>** - Função genérica que usa o algoritmo Fisher-Yates para embaralhar qualquer tipo de array.
- **CadastroProdutos** - Classe com métodos cadastrar, listar, buscarPorId e remover, utilizando interface Produto e controle de ID automático.

## Como executar cada etapa

```bash
node etapa1.js
node etapa2.js
npx tsx etapa3.ts
````