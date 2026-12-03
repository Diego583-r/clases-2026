function LanzarDadoPersonalizado(caras) {
    let resultado = Math.floor(Math.random() * caras) + 1
    return resultado
}

let entrada = prompt("Cuantas caras tiene el dado?")
let caras = Number(entrada)
if (entrada !== null && Number.isInteger(caras) && caras >= 1) {
    let resultado = LanzarDadoPersonalizado(caras)
    alert("Dado de: " + caras + " caras has obtenido un " + resultado + ".")
} else {
    alert("No se ha lanzado el dado.")
}