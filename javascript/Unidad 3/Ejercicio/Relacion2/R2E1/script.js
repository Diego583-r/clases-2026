
function numeroAleatorio() {
    let aleatorio = "";
    let limite = 3
    for (let i = 0; i < limite; i++) {
        aleatorio += Math.floor(Math.random() * 10);
    }
    return aleatorio;
}
function generarNombre(nombre, apellido) {
    let parteApellido = apellido.toLowerCase()
    let parteNombre = nombre.toLowerCase()
    if (parteNombre.length < 3) {
        parteNombre = nombre
    }
    else if (parteNombre.length > 3) {
        parteNombre = nombre.slice(0, 3)
    }
    if (parteApellido.length < 3) {
        parteApellido = apellido.toLowerCase()
    } else if (parteApellido.length > 3) {
        parteApellido = apellido.slice(0, 3)
    }
    const nombreFinal = parteNombre + parteApellido + numeroAleatorio()
    return nombreFinal
}
let nombre = prompt("Introduce tu nombre:")
let apellido = prompt("Introduce tu apellido:")

let resultado = generarNombre(nombre, apellido)
console.log(resultado)

