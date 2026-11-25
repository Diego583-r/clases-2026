// Haz una función llamada alCuadrado  que reciba un número y devuelva su cuadrado.

function alCuadrado (num1) {
    return num1 * num1
}
let num1 = Number(prompt("Introduce el numero que quieras al cuadrado:"))
const RESULTADO = alCuadrado(num1)
console.log("El resultado es: " + RESULTADO);
