// ==========================================
// ETAPA 1 - LÓGICA DE PROGRAMAÇÃO
// ==========================================

// Desafio 1: Somar todos os elementos de um array de números
function somarElementos(numeros) {
    let soma = 0;
    for (let i = 0; i < numeros.length; i++) {
        soma += numeros[i];
    }
    return soma;
}

// Desafio 2: Inverter a ordem dos elementos de um array
function inverterArray(numeros) {
    let arrayInvertido = [];
    for (let i = numeros.length - 1; i >= 0; i--) {
        arrayInvertido.push(numeros[i]);
    }
    return arrayInvertido;
}

// Desafio 3: Mover os N primeiros números para a cauda (final) do array
function moverParaFinal(numeros, n) {
    if (!Array.isArray(numeros) || numeros.length === 0) {
        return [];
    }
    if (n <= 0) {
        return numeros;
    }


    const corte = n % numeros.length;

    const arrayPrimeiros = numeros.slice(0, corte);
    const arrayCauda = numeros.slice(corte);

    return arrayCauda.concat(arrayPrimeiros);
}

// ==========================================
// EXEMPLOS DE USO (3 chamadas por função)
// ==========================================

console.log("=== 1. TESTES: SOMAR ELEMENTOS ===");
console.log("Entrada: [1, 2, 3, 4, 5]  | Saída:", somarElementos([1, 2, 3, 4, 5]));
console.log("Entrada: [10, -5, 20]     | Saída:", somarElementos([10, -5, 20]));
console.log("Entrada: [100, 200, 300]  | Saída:", somarElementos([100, 200, 300]));

console.log("\n=== 2. TESTES: INVERTER ARRAY ===");
console.log("Entrada: [1, 2, 3, 4, 5]  | Saída:", inverterArray([1, 2, 3, 4, 5]));
console.log("Entrada: [10, 20, 30]     | Saída:", inverterArray([10, 20, 30]));
console.log("Entrada: [7, 8, 9]        | Saída:", inverterArray([7, 8, 9]));

console.log("\n=== 3. TESTES: MOVER N PARA A CAUDA ===");
console.log("Entrada: [1, 2, 3, 4, 5], n = 2  | Saída:", moverParaFinal([1, 2, 3, 4, 5], 2));
console.log("Entrada: [10, 20, 30, 40], n = 1 | Saída:", moverParaFinal([10, 20, 30, 40], 1));
console.log("Entrada: [1, 2, 3], n = 5        | Saída:", moverParaFinal([1, 2, 3], 5));     