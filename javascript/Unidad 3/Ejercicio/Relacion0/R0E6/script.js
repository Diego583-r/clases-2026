// Crea una función llamada esPositivo  que reciba un número y devuelva true  o false  dependien‐do de su valor.
function esPositivo(numero) {

    return numero >= 0 ? true : false;

    /*  let resultado = false
     if (numero >= 0) {
         resultado = true
     } */

}
let numeroUsuario = Number(prompt("Introduce numero"))

/*        
let mostrar = "El numero " + numeroUsuario + " es negativo"
if (esPositivo(numeroUsuario)) {
    mostrar = "El numero " + numeroUsuario + " es positivo";
} */

let mostrar = "El numero " + numeroUsuario + " es "
mostrar += esPositivo(numeroUsuario) ? "positivo" : "negativo";

console.log(mostrar);