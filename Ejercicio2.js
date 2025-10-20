let grados=parseFloat(prompt('Ingrese la temperatura en grados Celsius'));

let tempFa= (grados*9)/5 + 32;
let tempKe= grados +273.15;

console.log('La temperatura Fahrenheit es '+tempFa);
console.log('La temperatura Kelvin es '+tempKe);