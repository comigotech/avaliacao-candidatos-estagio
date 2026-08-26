//Filtrar números pares de um array
function filtrarPares(numeros) {
    const pares = [];
    for (const num of numeros) {
        if (num % 2 === 0) {
            pares.push(num);
        }
    }
    return pares;
}

console.log("==== Filtrar Números Pares ====");
console.log(filtrarPares([1, 2, 3, 4, 6, 9]));   // [2, 4, 6]
console.log(filtrarPares([10, 15, 20, 25]));     // [10, 20]
console.log(filtrarPares([1, 3, 5]));             // []

//Contar frequência de cada palavra em uma frase
function frequenciaPalavras(frase) {
    const palavras = frase.toLowerCase().split(" ");
    const freq = {};

    for (const palavra of palavras) {
        if (freq[palavra]) {
            freq[palavra]++;
        } else {
            freq[palavra] = 1;
        }
    }
    return freq;
}

console.log("\n==== Frequência de Palavras ====");
console.log(frequenciaPalavras("teste palavra teste repetindo três vezes teste")); // teste: 3
console.log(frequenciaPalavras("a b c a a b")); // a: 3, b: 2, c: 1
console.log(frequenciaPalavras("eu gosto de chocolate e chocolate é muito bom")); // chocolate: 2
