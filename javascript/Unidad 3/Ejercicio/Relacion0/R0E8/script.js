// Crea una función llamada mayor  que reciba dos números y devuelva el mayor de los dos.

function mayor(numero1, numero2) {
    return numero1 > numero2 ? numero1 : numero2
}

let numUsuario = Number(prompt("Introduce el número: "));
let numUsuario2 = Number(prompt("Introduce el número dos: "));

console.log("El mayor de " + numUsuario + " y " + numUsuario2 + " es " + mayor(numUsuario, numUsuario2));

