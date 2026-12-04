function caraOCruz() {
    let resultado = "Cruz";
    if (Math.floor(Math.random() * 2) === 0) {
        resultado = "Cara";
    }
    return resultado;
}
function simularLanzamientoHastaTresCaras() {
    let historial = [];
    let contadorCaras = 0;
    do {
        let tirada = caraOCruz();
        if (tirada == "Cara") {
            contadorCaras++;
        } else {
            contadorCaras = 0;
        }
        historial.push(tirada);
    } while (contadorCaras < 3);
    return historial;
}
//MAIN----------
let simulacion = simularLanzamientoHastaTresCaras();
alert("Historial de lanzamientos:\n" + simulacion + "\nIntentos totales " + simulacion.length,);