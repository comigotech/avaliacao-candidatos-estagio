const filtrarPar = (nums) => {
    return nums.filter((num) => num % 2 === 0);
}

console.log("Testando função filtrarPar");
console.log(filtrarPar([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])); 
console.log(filtrarPar([11, 13, 15, 17, 19, 21, 33]));
console.log(filtrarPar([10, 20, 30, 40, 50, 60, 70, 80])); 

const frequenciaPalavra = (text) => {
    const cont = {};
    text.toLowerCase().split(' ').forEach((palavra) => {
        if (cont[palavra]){
            cont[palavra] += 1;
        } else {
            cont[palavra] = 1;
        }
    });

    return cont;
}

console.log("Testando função frequenciaPalavra");
console.log(frequenciaPalavra("Estagio Grupo Comigo comigo estagio grupo estagio"));
console.log(frequenciaPalavra("A esperança é a última que morre"));
console.log(frequenciaPalavra("O rato roeu a roupa do rei de Roma e O RATO ROEU A ROUPA DA RAINHA DE ROMA"));


    

