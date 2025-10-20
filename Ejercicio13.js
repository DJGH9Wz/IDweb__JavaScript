let edad, suma=0, mayores=0, cantidad=0;

edad = parseInt(prompt('Ingrese la edad de la persona'));

while(edad!==-1){
    if(edad>=18){
        mayores++;
    }
    suma+=edad;
    cantidad++;
    edad = parseInt(prompt('Ingrese la edad de la persona'));
}

let promedio =suma/cantidad;
console.log('El promedio de edad es de '+promedio+
            '\nLas personas mayores son '+mayores)