"use strict";
const filtrarMaioresDeIdade = (usuarios) => {
    return usuarios.filter((usuario) => usuario.idade >= 18);
};
const listarUsuarios = [
    { nome: "Eduardo", idade: 21 },
    { nome: "Giovani", idade: 17 },
    { nome: "Karina", idade: 26 },
    { nome: "Liz", idade: 15 },
    { nome: "Lucas", idade: 18 }
];
console.log(filtrarMaioresDeIdade(listarUsuarios));
