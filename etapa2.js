// ==========================================
// ETAPA 2 - JAVASCRIPT
// ==========================================

// Desafio 1: Filtrar números pares de um array
function filtrarPares(numeros) {
    return numeros.filter(num => num % 2 === 0);
}

// Desafio 2: Contar a frequência de cada palavra em uma frase
function contarFrequencia(frase) {
    const palavras = frase.split(' ');
    const frequencia = {};
    for (const palavra of palavras) {
        frequencia[palavra] = (frequencia[palavra] || 0) + 1;
    }
    return frequencia;
}

// ==========================================
// EXEMPLOS DE USO (3 chamadas por função)
// ==========================================

console.log("=== 1. TESTES: FILTRAR PARES ===");
console.log("Teste 1 [1, 2, 3, 4, 5, 6]   ->", filtrarPares([1, 2, 3, 4, 5, 6]));
console.log("Teste 2 [10, 15, 20, 25, 30] ->", filtrarPares([10, 15, 20, 25, 30]));
console.log("Teste 3 [1, 3, 5, 7]         ->", filtrarPares([1, 3, 5, 7]));

console.log("\n=== 2. TESTES: FREQUÊNCIA DE PALAVRAS ===");
console.log("Teste 1:");
console.log(contarFrequencia("JavaScript é incrível e JavaScript é poderoso"));

console.log("\nTeste 2:");
console.log(contarFrequencia("Hoje o dia está lindo um ótimo dia para estudar"));

console.log("\nTeste 3:");
console.log(contarFrequencia("teste teste outro teste"));