export {};

interface Usuario {
    nome: string;
    idade: number;

}

const filtrarMaioresDeIdade = (usuarios: Usuario[]) => {
    return usuarios.filter((usuario) => usuario.idade >= 18);
}

const listarUsuarios: Usuario[] = [
    { nome: "Eduardo", idade: 21 },
    { nome: "Giovani", idade: 17 },
    { nome: "Karina", idade: 26 },
    { nome: "Liz", idade: 15 },
    { nome: "Lucas", idade: 18 }
]

console.log("Testando função filtrarMaioresDeIdade");
console.log(filtrarMaioresDeIdade(listarUsuarios));

//////////////

const embaralharArray = <T>(array: T[]): T[] => {
    const aux = [...array];

    aux.sort(() => Math.random() - 0.5);
    return aux;
}

const numeros: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const frutas: string[] = ["banana", "manga", "laranja", "uva", "abacaxi", "kiwi"];

console.log("Testando função embaralharArray");
console.log(embaralharArray(listarUsuarios));
console.log(embaralharArray(numeros));
console.log(embaralharArray(frutas));