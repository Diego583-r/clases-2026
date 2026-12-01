// Crea una función llamada invertirArray  que reciba un array y devuelva un nuevo array con los elementos en orden inverso.
let numeros = []
let numerosInvertidos = []
function invertirArray(arr) {
    let ultimoNumero
    let totalElementos = arr.length
    for (let i = arr.length - 1; i >= 0; i--) {
        numerosInvertidos.push(arr[i])
    }
    return numerosInvertidos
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
let numerosCopy = [...numeros]

invertirArray(numeros)

console.log(`Array original: ${numerosCopy} `)
console.log(`resultado: ${numerosInvertidos}`)
