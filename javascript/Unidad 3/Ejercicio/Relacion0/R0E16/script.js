// Crea una función llamada verificarNumeroEnArray  que reciba un número y un array, y devuelva true  si el número está presente en el array o false  si no lo está.

let numeros = []
let numeroPresente = false
function verificarNumeroEnArray(arr) {
    let numUsuario = Number(prompt("Introduce el numero a verificar: ").toLowerCase().trim())
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === numUsuario) {
            numeroPresente = true
        }
    }
    return numeroPresente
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

let verificar = verificarNumeroEnArray(numeros)

if (verificar) {
    console.log(numeroPresente)
    console.log("El numero esta presente en el array")
} else {
    console.log(numeroPresente)
    console.log("El numero no esta presente en el array")
}