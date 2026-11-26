// Haz una función llamada celsiusAFahrenheit  que reciba un valor en grados Celsius y devuelva su conversión a Fahrenheit usando la fórmula (Celsius * 9/5) + 32
function celsiusAFahrenheit(grados) {
    let fahrenheit = grados * (9 / 5) + 32
    return fahrenheit

}
let numeroUsuario = Number(prompt("Introduce numero"))
console.log(numeroUsuario + "ºF son " + celsiusAFahrenheit(numeroUsuario) + "ºC");