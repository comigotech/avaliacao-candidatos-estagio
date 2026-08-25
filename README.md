# Desafio Fullstack JavaScript e TypeScript

## Objetivo

Resolver desafios de lógica de programação, JavaScript e TypeScript utilizando boas práticas de desenvolvimento, organização de projeto e tipagem estática.

## Requisitos

- Node.js LTS
- npm
- Git

## Instalação

Instale as dependências do projeto:

```bash
npm install
```

## Scripts disponíveis

### Executar Etapa 1

```bash
npm run start:etapa1
```

### Executar Etapa 2

```bash
npm run start:etapa2
```

### Verificar tipos TypeScript

```bash
npm run typecheck
```

### Compilar TypeScript

```bash
npm run build
```

### Executar Etapa 3

```bash
npm run start:etapa3
```

## Estrutura do projeto

```txt
.
├── etapa1.js
├── etapa2.js
├── etapa3.ts
├── README.md
├── package.json
├── package-lock.json
├── tsconfig.json
└── .gitignore
```

## Etapa 1 - Lógica de programação

Arquivo:

```txt
etapa1.js
```

Funcionalidades implementadas:

- Soma dos elementos de um array de números.
- Inversão dos elementos de um array de números.
- Movimentação dos primeiros `n` elementos de um array para o final.

Casos tratados:

- Validação para garantir que o parâmetro principal seja um array.
- Validação para garantir que os elementos sejam números válidos.
- Validação para garantir que `n` seja um número inteiro.
- Validação para impedir valor negativo em `n`.
- Tratamento para array vazio.

## Etapa 2 - JavaScript

Arquivo:

```txt
etapa2.js
```

Funcionalidades implementadas:

- Filtro de números pares em um array.
- Contagem da frequência de palavras em uma frase.

Casos tratados:

- Validação para garantir que o parâmetro de números seja um array.
- Validação para garantir que todos os elementos sejam números válidos.
- Normalização da frase para letras minúsculas.
- Remoção de pontuações simples.
- Tratamento de frase vazia.

## Etapa 3 - TypeScript

Arquivo:

```txt
etapa3.ts
```

Funcionalidades implementadas:

- Interface `Usuario`.
- Função para retornar apenas usuários maiores de idade.
- Função genérica `embaralharArray<T>` para embaralhar arrays de qualquer tipo.
- Interface `Produto`.
- Interface `CadastraProduto`.
- Classe `SistemaCadastraProdutos`.

## Sistema de cadastro de produtos

A classe `SistemaCadastraProdutos` implementa a interface `CadastraProduto` e representa um cadastro simples de produtos em memória.

Recursos implementados:

- Adicionar produtos com validação de preço e estoque.
- Listar produtos cadastrados.
- Buscar produto por ID.
- Atualizar quantidade em estoque.
- Calcular o valor total em estoque.
- Listar produtos com estoque baixo.

Exemplos de teste executados:

- Cadastro de três produtos.
- Busca por produto existente.
- Busca por produto inexistente.
- Atualização de estoque de um produto.
- Cálculo do valor total em estoque.
- Listagem de produtos com estoque menor ou igual a um limite.

## Controle de versionamento

Este projeto mantém versionados apenas os arquivos fonte e de configuração necessários para instalação, execução e avaliação do desafio.

- `node_modules/` não é versionado, pois é recriado com `npm install`.
- `dist/` não é versionado, pois é gerado pelo comando `npm run build`.
- `package-lock.json` é versionado para manter instalações reproduzíveis.