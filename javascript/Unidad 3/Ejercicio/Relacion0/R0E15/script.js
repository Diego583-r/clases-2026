// Crea una función llamada filtrarNumerosMayores  que reciba un array de números y un valor, y de‐vuelva un nuevo array con los números mayores que el valor dado.

let numeros = []
let numeroIgual = []

function filtrarNumerosMayores(array, limite) {
    let numerosMayores = []
    for (let i = 0; i < array.length; i++) {
        if (array[i] > limite) {
            numerosMayores.push(array[i])
        }
        if (array[i] <= limite) {
            numeroIgual.push(array[i])
        }
    }
    return numerosMayores
}

let numUsuario
let valorUsuario = Number(prompt("Introduce el valor de referencia: ").toLowerCase().trim())
let finPrograma = false
do {
    numUsuario = prompt("Introduce los numeros: \nfin para terminar ").toLowerCase().trim()
    if (numUsuario === "fin") {
        finPrograma = true
    } else {
        numUsuario = Number(numUsuario)
        numeros.push(numUsuario)
    }
} while (!finPrograma)
let numerosMayores = filtrarNumerosMayores(numeros, valorUsuario)
console.log(numeros)
console.log("Los numeros mayores que " + valorUsuario + " son: " + numerosMayores)
console.log("Los numeros iguales o menores que " + valorUsuario + " son: " + numeroIgual)