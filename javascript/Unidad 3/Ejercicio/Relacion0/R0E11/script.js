// Crea una función llamada sumarArray  que reciba un ar    ray de números y devuelva la suma de todos sus elementos
let numeros = []
let sumaNumeros = 0;
function sumarArray() {
    
    for (i = 0; i < numeros.length; i++) {
        sumaNumeros += numeros[i]
    }
    return sumaNumeros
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
console.log(sumarArray())