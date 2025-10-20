let cantNumeros=parseInt(prompt('Ingrese la cantidad de numeros que ingresara'));
let suma=0;

for(let i=1;i<=cantNumeros;i++){
    suma+=parseFloat(prompt('Ingrese el numero '+i));
}

let promedio=suma/cantNumeros;

console.log('La suma es de '+ suma+'\nEl promedio es de '+promedio.toFixed(2));