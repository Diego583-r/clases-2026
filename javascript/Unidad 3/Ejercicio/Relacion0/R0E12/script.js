// Crea una función llamada obtenerImpares  que reciba un array y devuelva un nuevo array con los números impares.
let numerosImpares = []
let numeros = []
let numerosPares = []

function obtenerImpares() {
    for (i = 0; i < numeros.length; i++) {
        let resultado = true
        if (numero % 2 === 0) {
            resultado = true
            numeros[i].push(numerosPares)

        }
        else {
            resultado = false
            numeros[i].push(numerosImpares)
        }
    }
    return resultado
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

console.log(`Numeros impares: ` + numerosImpares)
console.log(`Numeros pares: ` + numerosPares)
