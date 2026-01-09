import { hello, helloName } from './display.js';
import { sum, subtract, multiply, divide } from './compute.js';

hello();
helloName('Alyssa');

console.log("The sum is:", sum(1, 2));
console.log("The difference is:", subtract(5, 2));
console.log("The product is:", multiply(3, 4));
console.log("The quotient is:", divide(10, 2));
