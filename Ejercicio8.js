let peso=parseFloat(prompt('Ingrese su peso en kg'));
let estatura=parseFloat(prompt('Ingrese su estatura en m'));

let imc= peso/(estatura**2);

console.log('Su IMC es '+imc+' \nCategoria:');

if(imc<18.5)
    console.log('Bajo peso');
if(imc>=18.5&&imc<25)
    console.log('Normal');
if(imc>=25&&imc<30)
    console.log('Sobrepeso');
if(imc>=30)
    console.log('Obesidad');