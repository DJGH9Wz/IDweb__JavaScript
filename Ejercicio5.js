let velocidadkm=parseFloat(prompt('Ingrese la velocidad(km/h)'));

let velocidadMs=velocidadkm*5/16;
let velocidadmh=velocidadkm/1.60934;

console.log('Velocidad en metros por segundo: '+velocidadMs);
console.log('Velocidad en millas por hora: '+velocidadmh);