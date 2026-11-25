// Haz una función llamada factorial  que reciba un número y devuelva su factorial calculado de forma iterativa.

function factorial(numero) {
    let resultado = 1

    for (let i = 1; i <= numero; i++) {
        resultado *= i
    }
    return resultado
}
let numUsuario = Number(prompt("Introduce el número del que quieres el factorial: "));
let estado = factorial(numUsuario)
console.log(estado);
