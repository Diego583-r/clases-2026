// Crea una función juegoAdivinaNumero  que reciba el intento del usuario, genere un número aleatorio entre 1 y 10 y devuelva un mensaje indicando si el intento es menor, mayor o igual al número generado. Solicita el intento y muestra el resultado desde el programa principal.
const MENSAJES = {
    ganador: "¡Has ganado! Intentos: ",
    mayor: "El número es mayor. Turno: ",
    menor: "El número es menor. Turno: "
};
function juegoAdivinaNumero(intento, numeroSecreto, turno) {
    if (intento < numeroSecreto) {
        return MENSAJES.mayor + turno;
    } else if (intento > numeroSecreto) {
        return MENSAJES.menor + turno;
    } else {
        return MENSAJES.ganador + turno;
    }
}
const random = Math.floor(Math.random() * 10) + 1;
let contador = 1;
let intento;
do {
    intento = Number(prompt("Intenta adivinar el número entre 1 y 10:\nIntento: " + contador));
    const mensaje = juegoAdivinaNumero(intento, random, contador);

    if (intento === random) {
        console.log(mensaje);
    } else {
        alert(mensaje);
        contador++;
    }
} while (intento !== random);
