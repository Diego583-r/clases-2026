// Crea una función llamada arrayAleatorio  que reciba dos parámetros: cantidad(que indica cuántos números generar) y max(que es el valor máximo de cada número).Esta función debe devolver un array que contenga cantidad  de números enteros aleatorios entre 0 y max.Por ejemplo, si cantidad  es 5 y max  es 20, podría devolver[5, 12, 19, 8, 3].
function arrayAleatorio(cantidad, max) {
    let numerosArray = [];

    for (let i = 0; i < cantidad; i++) {
        let numeroAleatorio = Math.floor(Math.random() * (max + 1));
        numerosArray.push(numeroAleatorio);
    }

    return numerosArray;
}

let cantidadNumeros = Number(prompt("Introduce la cantidad maxima que debe haber en el array: "))
let maximoNumeros = Number(prompt("Introduce el limite maximo que debe ser la cantidad de un numero: "))

const resultado = arrayAleatorio(cantidadNumeros, maximoNumeros);
console.log("Resultado:" + resultado);