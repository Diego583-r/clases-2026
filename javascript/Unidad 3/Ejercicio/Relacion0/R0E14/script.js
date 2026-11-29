// Crea una función llamada promedioArray  que reciba un array de números y devuelva su promedio.
let numeros = []
function promedioArray(array) {
    let suma = 0
    for (let i = 0; i < array.length; i++) {
        suma += array[i]
    }
    return suma / array.length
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
console.log(numeros)
console.log("El promedio es: " + promedioArray(numeros))