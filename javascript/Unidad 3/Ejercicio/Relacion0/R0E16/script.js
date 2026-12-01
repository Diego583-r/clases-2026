// Crea una función llamada verificarNumeroEnArray  que reciba un número y un array, y devuelva true  si el número está presente en el array o false  si no lo está.

let numeros = []
function verificarNumeroEnArray(arr, verificador) {
    let numeroPresente = false
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === verificador) {
            numeroPresente = true
        }
    }
    return numeroPresente
}

let numUsuario
let numUsuario2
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
numUsuario2 = Number(prompt("Introduce el numero a verificar: ").toLowerCase().trim())
let verificar = verificarNumeroEnArray(numeros, numUsuario2)

if (verificar) {
    console.log(verificar)
    console.log("El numero esta presente en el array")
} else {
    console.log(verificar)
    console.log("El numero no esta presente en el array")
}