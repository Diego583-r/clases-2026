// Crea una función llamada saludar  que reciba un nombre como parámetro y devuelva un mensaje de saludo personalizado.

function saludar(nombre) {
  return "Hola, " + nombre + "!";
}
let pregunta = prompt("Introduce tu nombre")
const mensaje = saludar(pregunta);
console.log(mensaje);