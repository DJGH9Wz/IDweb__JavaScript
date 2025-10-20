let capital=parseFloat(prompt('Ingrese el capital'));
let tasa=parseFloat(prompt('Ingrese la tasa de interes anual'));
let años=parseFloat(prompt('Ingrese el numero de años'));

let monto=capital*((1+tasa/100)**años);

console.log('El monto total es de '+monto);

