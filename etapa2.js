/*  

Etapa 2: JavaScript

Objetivos: 

1. Filtrar números pares de um array.
2. Contar a frequência de cada palavra em uma frase.

*/

function filtrarNumerosPares(numeros){
    if(!Array.isArray(numeros)){
        throw new TypeError("O parâmetro deve ser um array válido.");
    }

    return numeros.filter((numero) =>{
        if(typeof numero != "number" || Number.isNaN(numero)){
            throw new TypeError("Todos os elementos devem ser números válidos.");
        }

        return numero % 2 === 0;
    });
}

console.log("==== Números pares ====");
console.log("Pares 1:", filtrarNumerosPares([1, 2, 3, 4, 5, 6]));
console.log("Pares 2:", filtrarNumerosPares([10, 11, 31, 44]));
console.log("Pares 3:", filtrarNumerosPares([1, 3, 5, 7, 9]));


function contarFrequenciaPalavras(frase){
    if(typeof frase !== "string"){
        throw new TypeError("O parâmetro deve ser uma frase válida.");
    }

    const palavras = frase
    .toLowerCase()
    .replace(/[.,!?;]/g, "")
    .split(" ")
    .filter((palavra) => palavra.length > 0);

    return palavras.reduce((frequencia, palavra) => {
        frequencia[palavra] = (frequencia[palavra] || 0) + 1;
        return frequencia;
    }, {});
}

console.log("\n==== Frequência de palavras ====");
console.log("Frequência 1:", contarFrequenciaPalavras("Testando para validar se deu certo, somente testando conseguimos validar."));
console.log("Frequência 2:", contarFrequenciaPalavras("Azul, verde, branco, amarelo, azul, Branco."));
console.log("Frequência 3:", contarFrequenciaPalavras(""));