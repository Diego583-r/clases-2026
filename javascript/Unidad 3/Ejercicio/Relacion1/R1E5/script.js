// Escribe una función llamada caraOCruz  que devuelva "Cara" o "Cruz" al azar. Luego, crea otra función llamada listaCarasOCruces  que use caraOCruz  10 veces para generar una lista de 10 resultados de "Cara" o "Cruz".

function caraOCruz() {
    let resultado = "Cara"
    let random = Math.floor(Math.random() * (1 + 1))
    if (random == 1) {
        cara = true
        console.log(resultado)
    } else {
        console.log("Cruz")
    }
    return random
}


function listaCarasOCruces() {
    let lista = []
    const MAX = 10;
    for (let i = 0; i < MAX; i++) {
        lista.push(caraOCruz())
    }
}
console.log(listaCarasOCruces())
