// Crea una función llamada lanzarDosDados  que lance dos dados, es decir, que genere dos númerosaleatorios entre 1 y 6 y los sume. La función debe devolver la suma de estos dos números. Por ejemplo, si los dados muestran 3 y 4, el resultado será 7.
let numeros = []
function lanzarDosDados() {
    numeros = []
    let num1 = Math.floor(Math.random() * (6) + 1);
    numeros.push(num1)
    let num2 = Math.floor(Math.random() * (6) + 1);
    numeros.push(num2)
    return num1 + num2
}
const suma = lanzarDosDados()
console.log(`Dado 1: ${numeros[0]}\nDado 2: ${numeros[1]}\nSuma: ${suma}`)