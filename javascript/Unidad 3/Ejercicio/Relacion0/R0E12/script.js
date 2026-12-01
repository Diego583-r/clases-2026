// Crea una función llamada obtenerImpares  que reciba un array y devuelva un nuevo array con los números impares.
let numerosImpares = []
let numeros = []
let numerosPares = []

function obtenerImpares(arr) {
    for (let i = 0; i < arr.length; i++) {
        if (numeros[i] % 2 === 0) {
            numerosPares.push(numeros[i])
        } else {
            numerosImpares.push(numeros[i])
        }
    }
    return numerosImpares
}
let numUsuario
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

obtenerImpares(numeros)

console.log(`Numeros impares: ` + numerosImpares)
console.log(`Numeros pares: ` + numerosPares)

