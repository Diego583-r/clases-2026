// Crea una función llamada menorDeTres  que reciba tres números y devuelva el menor de los tres.

function menorDeTres(numero1, numero2, numero3) {

    return (numero1 < numero2 && numero1 < numero3)
        ? numero1
        : (numero2 < numero3 ? numero2 : numero3);

}

let numUsuario = Number(prompt("Introduce el número: "));
let numUsuario2 = Number(prompt("Introduce el número dos: "));
let numUsuario3 = Number(prompt("Introduce el número tres: "));


console.log("El menor de " + numUsuario + " y " + numUsuario2 + " y " + numUsuario3 + " es " + menorDeTres(numUsuario, numUsuario2, numUsuario3));