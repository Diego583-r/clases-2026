// Crea una función llamada mayor  que reciba dos números y devuelva el mayor de los dos.
let numerosIguales = false;

function mayor(numero1, numero2) {
    let numeroMayor = numero1 > numero2 ? numero1 : numero2;
    if (numero1 == numero2) {
        numerosIguales = true;
    }
    return numeroMayor;
}

let numUsuario = Number(prompt("Introduce el número: "));
let numUsuario2 = Number(prompt("Introduce el número dos: "));
let resultado = mayor(numUsuario, numUsuario2);

if (numerosIguales == false) {
    console.log("El mayor de " + numUsuario + " y " + numUsuario2 + " es " + resultado);
}

if (numerosIguales == true) {
    console.log("Los numeros son iguales");
}



