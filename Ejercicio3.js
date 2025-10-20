let x1=parseFloat(prompt('Ingrese la coordenada x1'));
let y1=parseFloat(prompt('Ingrese la coordenada y1'));

let x2=parseFloat(prompt('Ingrese la coordenada x2'));
let y2=parseFloat(prompt('Ingrese la coordenada y2'));

let distancia=Math.sqrt((x2-x1)**2+(y2-y1)**2);

console.log("la distancia entre los dos puntos es "+ distancia);