// Crea una función llamada esPar  que reciba un número y devuelva true  si es par o false  si es im‐par.
function esPar(numero) {
    let resultado = true
    if (numero % 2 === 0) {
        resultado = " Numero par: " + true
    }
    else {
        resultado = " Numero par: " + false
    }
    return resultado
}
let numUsuario = Number(prompt("Introduce el número que quieras ver si es par o impar:"));
let estado = esPar(numUsuario)
console.log(estado);

