let nota=parseFloat(prompt('Ingrese su nota (1-100)'));
let calificacion;

if(nota>=0&&nota<=59)
    calificacion='F';
if(nota>=60&&nota<=69)
    calificacion='D';
if(nota>=70&&nota<=79)
    calificacion='C';
if(nota>=80&&nota<=89)
    calificacion='B';
if(nota>=90&&nota<=100)
    calificacion='A';

console.log('Su calificacion es de '+ calificacion);