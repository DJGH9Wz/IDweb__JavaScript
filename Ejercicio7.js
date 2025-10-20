let num1=parseFloat(prompt('Ingrese el numero 1'));
let num2=parseFloat(prompt('Ingrese el numero 2'));
let operador=prompt('Ingresa el operador');
let resultado;

switch (operador){
    case '+':
        resultado=num1+num2;
        break;
    case '-':
        resultado=num1-num2;
        break;
    case '*':
        resultado=num1*num2;
        break;
    case '/':
        resultado=num1/num2;
        break;
    case '%':
        resultado=num1%num2;
        break;
    case '**':
        resultado=num1**num2;
        break;
    default:
        console.log('No existe este operador');       
}

if(resultado !== undefined)
   console.log('El resultado es '+resultado);

