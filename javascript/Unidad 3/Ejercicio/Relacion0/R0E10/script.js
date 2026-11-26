// Crea una función llamada areaTriangulo  que reciba la base y la altura de un triángulo y devuelva su área calculada con la fórmula (base * altura) / 2

function areaTriangulo(base, altura) {
    return (base * altura) / 2
}

let numUsuario = Number(prompt("Introduce la base del triangulo: "));
let numUsuario2 = Number(prompt("Introduce la altura del triangulo: "));

console.log("El area del triangulo es " + areaTriangulo(numUsuario, numUsuario2));