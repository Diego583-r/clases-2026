function saludar(nombre) {
  return "Hola, " + nombre + "!";
}
let pregunta = prompt("Introduce tu nombre")
const mensaje = saludar(pregunta);
console.log(mensaje);