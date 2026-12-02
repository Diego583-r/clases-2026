// Escribe una función arrayAleatorioEnRango  que reciba tres parámetros: cantidad  (cuántos números generar), min  y max  (el rango de cada número). Esta función debe devolver un array que contenga cantidad  de números aleatorios entre min  y max . Por ejemplo, si cantidad  es 4, min  es 10 y max  es 30, el array podría ser [15, 22, 11, 29]

function arrayAleatorioEnRango(cantidad, max, min) {
    let numerosArray = [];
    for (let i = 0; i < cantidad; i++) {
        let numeroAleatorio = Math.floor(Math.random() * (max - min + 1)) + min;
        numerosArray.push(numeroAleatorio);
    }
    return numerosArray;
}
let cantidadNumeros = Number(prompt("Introduce la cantidad maxima que debe haber en el array: "))
let maximoNumeros = Number(prompt("Introduce el limite maximo que debe ser la cantidad de un numero: "))
let minimoNumeros = Number(prompt("Introduce el limite minimo que debe ser la cantidad de un numero: "))
const resultado = arrayAleatorioEnRango(cantidadNumeros, maximoNumeros, minimoNumeros);
console.log("Resultado:" + resultado);