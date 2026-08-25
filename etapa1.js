/*

Etapa 1: Lógica de programação

Objetivos: 

1. Somar os elementos de um array de números.
2. Inverter os elementos de um array de números.
3. Mover os primeiros elementos para final do array.

*/

function somarElementos(numeros){

    if(!Array.isArray(numeros)){
        throw new TypeError("O parâmetro deve ser um array válido.");
    }

    return numeros.reduce((soma, numero) =>{
        if (typeof numero !== "number" || Number.isNaN(numero)){
            throw new TypeError("Todos elementos devem ser números válidos.");
        }

        return soma + numero;
    }, 0);
}

console.log("==== Soma dos Elementos ====");

console.log("Soma 1:", somarElementos([11, 8, 21, 33]));
console.log("Soma 2:", somarElementos([11, -3, 8]));
console.log("Soma 3:", somarElementos([]));



function inverterElementos(numeros){

    if(!Array.isArray(numeros)){
        throw new TypeError("O parâmetro deve ser um array válido.");
    }

    return[...numeros].reverse();
}

console.log("\n==== Inversão dos Elementos ====");

console.log("Inversão 1:", inverterElementos([1, 2, 3, 4, 5]));
console.log("Inversão 2:", inverterElementos([10, 20, 30, 40, 50]));
console.log("Inversão 3:", inverterElementos([]));



function moverPrimeirosParaFinal(numeros, n){

    if(!Array.isArray(numeros)){
        throw new TypeError("O parâmetro numeros deve ser um array válido.");
    }

    if(!Number.isInteger(n)){
        throw new TypeError("O parâmetro n deve ser um número inteiro.");
    }

    if(n < 0){
        throw new RangeError("O parâmetro n não pode ser negativo.");
    }

    if(numeros.length === 0){
        return[];
    }

    const quantidade = n % numeros.length;
    const inicio = numeros.slice(0, quantidade);
    const final = numeros.slice(quantidade);

    return final.concat(inicio);
}

console.log("\n==== Mover primeiros Elementos para o final ====");

console.log("Mover 1:", moverPrimeirosParaFinal([1, 2, 3, 4, 5, 6], 2));
console.log("Mover 2:", moverPrimeirosParaFinal([10, 20, 30, 40, 50], 1));
console.log("Mover 3:", moverPrimeirosParaFinal([4, 6, 11], 3));