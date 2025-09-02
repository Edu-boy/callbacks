let num = [2, 4, 6, 8];

let newNum = num.map(num => num * 2);
console.log(newNum);

const age = [12, 18, 20, 14, 25, 30];

const newAge = age.filter(age => age > 17);

console.log(newAge);

const score = [5, 10, 15];

const newScore = score.reduce((accumulation, element) => accumulation + element);
console.log(newScore);


const product = [
    {
        name: 'books',
        price: 15
    },
    {
        name: 'laptop',
        price: 800
    },
    {
        name: 'pen',
        price: 3
    },
    {
        name: 'phone',
        price: 600
    }
];

const newProduct = product.filter(product => product.price);
console.log(newProduct);

const productName = product.map(product => product.name);
console.log(productName);

const totalPrice = product.reduce((accumulation, product) => accumulation + product.price, 0);
console.log(totalPrice);












