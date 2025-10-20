let n = parseInt(prompt('Ingresa un número límite:'));
let cantidad = 0;
let texto = '';

for (let i=2;i<=n;i++){
  let esPrimo = true;

  for(let j = 2; j <= Math.sqrt(i); j++){
    if (i % j === 0) {
      esPrimo = false;
      break;
    }
  }

  if(esPrimo){
    texto += i + ' ';
    cantidad++;
  }
}

console.log(
  'Números primos hasta ' + n + ':\n' + texto +
  '\nCantidad de primos encontrados: ' + cantidad
);