import {unique, groupBy, sumBy} from './arrayUtils.js';

console.log("Aplicação da função unique: ");

const arr = [1, 1, 3, 4, 4, 1, 5, 6, 2];

console.log("Array Original: ", arr);

console.log("Array com elementos únicos: ", unique(arr));

console.log("Aplicação 2 da função unique: ");

const compras = ["Leite", "Pão", "Leite", "Ovos", "Pão"];

console.log("Array Original: ", compras);
console.log("Array com elementos únicos: ", unique(compras));

console.log("\nAplicação da função groupBy: ");

const pessoas = [
  { nome: 'Ana Ju', idade: 21 },
  { nome: 'Feitoza', idade: 22 },
  { nome: 'Gabriel', idade: 120 },
  { nome: 'Nathalie', idade: 22 }
];

console.log("Array Original: ", pessoas);

console.log("Array agrupado por idade: ", groupBy(pessoas, 'idade'));

console.log("\nAplicação 2 da função groupBy: ");

const produtos = [
    { nome: 'Camiseta', categoria: 'Roupas', valor: 50 },
    { nome: 'Calça', categoria: 'Roupas', valor: 80 },
    { nome: 'Tênis', categoria: 'Sapatos', valor: 120 },
    { nome: 'Sandália', categoria: 'Sapatos', valor: 90 }
];

console.log("Array Original: ", produtos);
console.log("Array agrupado por categoria: ", groupBy(produtos, 'categoria'));

console.log("\nAplicação 1 e 2 da função sumBy: ");

console.log("Soma dos valores dos produtos: ", sumBy(produtos, 'valor'));
console.log("Soma das idades das pessoas: ", sumBy(pessoas, 'idade'));
