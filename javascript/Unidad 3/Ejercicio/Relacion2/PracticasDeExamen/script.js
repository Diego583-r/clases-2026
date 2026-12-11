// Escribe aquí tus funciones.

function pesoBarra(numDiscos, pesoDisco, pesoBarra = 20) {
    let peso = -1
    if (numDiscos < 0) {
        peso = pesoBarra + numDiscos * pesoDisco;
    }
    return peso
}

function puedeLevantar(pesoTotal, levantamientoMaximo) {
    /* let loLevanta = false
         if (pesoTotal <= levantamientoMaximo) {
            loLevanta = true
        }
        return loLevanta */
    return pesoTotal <= levantamientoMaximo
}

function contarLevantamientos(pesosTotales, levantamientoMaximo) {
    let pesosLevantados = 0
    for (let i = 0; i < pesosTotales.length; i++) {
        if (puedeLevantar(pesosTotales[i], levantamientoMaximo)) {
            pesosLevantados++
        }
    }
    return pesosLevantados

}
// PROGRAMA PRINCIPAL
// Descomenta cada bloque completo cuando hayas implementado su función.

// BLOQUE 1 - Calcular el peso de la barra

let pesoA = pesoBarra(3, 5);
let pesoB = pesoBarra(2, 10, 15);
if (pesoA != -1) {
    console.log("La primera barra pesa " + pesoA + " kg (esperado: 50).");
} else {
    console.log("Vuelve a introducir los valores.");
}
console.log("La segunda barra pesa " + pesoB + " kg (esperado: 55).");

// BLOQUE 2 - Comprobar el límite de fuerza

console.log("¿Puede levantar 50 kg con límite 55? " + puedeLevantar(50, 55));
console.log("¿Puede levantar 60 kg con límite 55? " + puedeLevantar(60, 55));
console.log("¿Puede levantar justo 55 kg? " + puedeLevantar(55, 55));

// BLOQUE 3 - Contar los levantamientos posibles

let calentamiento = [40, 55, 60, 20];
console.log("De los pesos " + calentamiento.join(", ") +
    ", Santa puede levantar " + contarLevantamientos(calentamiento, 55) +
    " con un límite de 55 kg (esperado: 3).");
console.log("Con una lista vacía: " + contarLevantamientos([], 55));
