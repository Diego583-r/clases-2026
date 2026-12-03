const letras = [
    "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m",
    "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
    "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M",
    "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"
];
function generarContraseña(longitud) {
    let contrasena = "";
    for (let i = 0; i < longitud; i++) {
        const indiceAleatorio = Math.floor(Math.random() * letras.length);
        contrasena += letras[indiceAleatorio];
    }
    return contrasena;
}
let entrada = prompt("Introduce un número entero para la longitud de la contraseña:");
let numUsuario = Number(entrada);

while (entrada === null || entrada.trim() === "" || isNaN(numUsuario) || numUsuario <= 0) {
    entrada = prompt("Dato no válido. Vuelve a intentarlo (introduce un número mayor que 0):");
    numUsuario = Number(entrada);
}
let resultado = generarContraseña(numUsuario)
console.log("Tu contraseña de " + numUsuario + " caracteres es: " + resultado)
