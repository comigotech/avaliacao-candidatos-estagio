function somaArray(numeros) {
    let soma = 0;
    for (const num of numeros) {
        soma += num;
    }
    return soma;
}

console.log("==== Soma do Array ====");
console.log(somaArray([1, 2, 3, 4, 5]));   // 15
console.log(somaArray([15, 25, 35]));     // 75
console.log(somaArray([7, -7, 7]));      // 0
// teste vazio
console.log(somaArray([]));             // 0

// Inverter Array
function inverterArray(numeros) {
    const invertido = [];
    for (let i = numeros.length - 1; i >= 0; i--) {
        invertido.push(numeros[i]);
    }
    return invertido;
}

console.log("==== Inverter Array ====");
console.log(inverterArray([1, 2, 3, 4, 5]));   // [5, 4, 3, 2, 1]
console.log(inverterArray([15, 25, 35]));     // [35, 25, 15]
console.log(inverterArray([7, -7, 7]));      // [7, -7, 7]
console.log(inverterArray([1]));             // [1]
// teste vazio
console.log(inverterArray([]));             // []

//Rotacionar array: move os n primeiros elementos para o final do array
function rotacionarArray(numeros, n) {
    if (numeros.length === 0) return [];
    if (n < 0) return [...numeros];

    const rotacoes = n % numeros.length;
    if (rotacoes === 0) return [...numeros];

    const primeiros = numeros.slice(0, rotacoes);
    const resto = numeros.slice(rotacoes);
    return [...resto, ...primeiros];
}

console.log("==== Rotacionar Array ====");
console.log(rotacionarArray([1, 2, 3, 4, 5], 2));   // [3, 4, 5, 1, 2]
console.log(rotacionarArray([15, 25, 35], 1));     // [25, 35, 15]
console.log(rotacionarArray([1, 2, 3], 5));        // [3, 1, 2] (5 % 3 = 2)
console.log(rotacionarArray([1, 2, 3], 0));        // [1, 2, 3]
console.log(rotacionarArray([], 3));               // []
