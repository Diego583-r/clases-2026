// Crea una función juegoAdivinaNumero  que reciba el intento del usuario, genere un número aleatorio entre 1 y 10 y devuelva un mensaje indicando si el intento es menor, mayor o igual al número generado. Solicita el intento y muestra el resultado desde el programa principal.
let contador = 1
const MENSAJES = {
    ganador: "¡Has ganado! intentos: ",
    mayor: "El número es mayor turno: ",
    menor: "El número es menor turno: "
};
function juegoAdivinaNumero() {
    const random = Math.floor(Math.random() * 10) + 1;
    let contador = 1;
    let intento;
    do {
        intento = Number(prompt("Intenta adivinar el número entre 1 y 10:\nIntento: " + contador));
        if (intento < random) {
            alert(MENSAJES.mayor + intento);
            contador++;
        } else if (intento > random) {
            alert(MENSAJES.menor + intento);
            contador++;
        }
    } while (intento !== random);
    return MENSAJES.ganador + contador;
}
const resultado = juegoAdivinaNumero();
console.log(resultado);