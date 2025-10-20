let cantNumeros=parseFloat(prompt('Ingrese la cantidad de numeros en la serie'));
let a=0;
let b=1;
let salida='', siguiente;

console.log('Los primeros '+cantNumeros+ ' numeros son :')
for(let i=0;i<cantNumeros;i++){
    if(i==0){
        salida+=a;
    }else{
        if(i==1){
            salida+=(', '+b);
        }else{
            salida+=(', '+(a+b))
            siguiente=(a+b);
            a=b;
            b=siguiente;
        }
    }
}
console.log(salida)