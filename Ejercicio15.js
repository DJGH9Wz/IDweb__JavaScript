let numRandom=parseInt(Math.random()*100+1);
let intentos=0;
let adivinado=false;

for(let i=0;i<6;i++){
    let numAdivinado=parseInt(prompt('Ingrese el numero que cree que es'));
    intentos++;

    if(numAdivinado==numRandom){
        alert('Numero adivinado en '+ intentos + ' intentos');
        adivinado=true;
        break;
    }

    if(numAdivinado<numRandom){
        alert('El numero es mayor');
    }

    if(numAdivinado>numRandom){
        alert('El numero es menor');
    }
}
if(!adivinado)
    alert('Numero no adivinado. El numero era '+numRandom);