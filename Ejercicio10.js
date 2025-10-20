let lado1=parseFloat(prompt('Ingrese el lado 1'));
let lado2=parseFloat(prompt('Ingrese el lado 2'));
let lado3=parseFloat(prompt('Ingrese el lado 3'));

if((lado1+lado2)>lado3 && (lado3+lado2)>lado1 && (lado1+lado3)>lado2){
    console.log('Es un triangulo valido');
    if(lado1==lado2&&lado2==lado3){
        console.log('Es un triangulo equilatero');
    }else{
        if(lado1==lado2||lado2==lado3||lado3==lado1){
            console.log('Es un triangulo isosceles');
        }else{
            console.log('Es un triangulo escaleno');
        }
    }
}else{
    console.log('No es un triangulo valido');
}